<script>
  let timeLeft = $state(25 * 60);
  let running = $state(false);
  let mode = $state('focus');
  let cycles = $state(0);
  let topic = $state('');
  let editingMinutes = $state(false);
  let minutesInput = $state('25');
  let interval;
  let actualElapsed = $state(0);
  let plannedDuration = $state(25 * 60);
  let todayStats = $state({ totalSeconds: 0, focusSeconds: 0, breakSeconds: 0, todaySeconds: 0, sessionCount: 0 });

  const FOCUS_TIME = 25;
  const BREAK_TIME = 5;

  function beep() {
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch {}
  }

  function saveSession() {
    const duration = Math.ceil(plannedDuration / 60);
    fetch('/api/pomodoro/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: topic.trim() || null,
        durationMinutes: duration,
        actualSeconds: actualElapsed,
        source: mode,
      }),
    }).catch(() => {});
  }

  $effect(() => {
    if (running) {
      const startTick = Date.now();
      interval = setInterval(() => {
        actualElapsed += 1;
        if (timeLeft <= 1) {
          clearInterval(interval);
          running = false;
          beep();
          saveSession();
          fetchStats();
          if (mode === 'focus') {
            cycles += 1;
            mode = 'break';
            timeLeft = BREAK_TIME * 60;
            plannedDuration = BREAK_TIME * 60;
          } else {
            mode = 'focus';
            timeLeft = FOCUS_TIME * 60;
            plannedDuration = FOCUS_TIME * 60;
          }
          editingMinutes = false;
          actualElapsed = 0;
        } else {
          timeLeft -= 1;
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  });

  async function fetchStats() {
    try {
      const res = await fetch('/api/pomodoro/stats');
      if (res.ok) todayStats = await res.json();
    } catch {}
  }

  function toggle() {
    if (timeLeft <= 0) {
      timeLeft = (mode === 'focus' ? FOCUS_TIME : BREAK_TIME) * 60;
    }
    if (!running) {
      actualElapsed = 0;
      if (mode === 'focus' && !topic.trim()) {
        topic = `Focus session ${cycles + 1}`;
      }
    }
    running = !running;
  }

  function reset() {
    running = false;
    clearInterval(interval);
    timeLeft = (mode === 'focus' ? FOCUS_TIME : BREAK_TIME) * 60;
    plannedDuration = (mode === 'focus' ? FOCUS_TIME : BREAK_TIME) * 60;
    actualElapsed = 0;
    editingMinutes = false;
  }

  function switchMode(m) {
    running = false;
    clearInterval(interval);
    mode = m;
    timeLeft = (m === 'focus' ? FOCUS_TIME : BREAK_TIME) * 60;
    plannedDuration = (m === 'focus' ? FOCUS_TIME : BREAK_TIME) * 60;
    actualElapsed = 0;
    minutesInput = String(m === 'focus' ? FOCUS_TIME : BREAK_TIME);
    editingMinutes = false;
  }

  function startEdit() {
    if (running) return;
    minutesInput = String(Math.ceil(timeLeft / 60));
    editingMinutes = true;
  }

  function commitEdit() {
    const val = parseInt(minutesInput, 10);
    if (!isNaN(val) && val >= 1 && val <= 999) {
      timeLeft = val * 60;
      plannedDuration = val * 60;
    }
    editingMinutes = false;
  }

  function handleKeydown(e) {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') editingMinutes = false;
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  let minutes = $derived(Math.floor(timeLeft / 60));
  let seconds = $derived(timeLeft % 60);
  let total = $derived(plannedDuration);
  let progress = $derived(((total - timeLeft) / total) * 100);

  fetchStats();
</script>

<div class="win-box" style="padding:0;">
  <div style="background:linear-gradient(90deg,#000080,#1084d0);color:#fff;padding:4px 8px;font-size:12px;font-weight:bold;display:flex;justify-content:space-between;align-items:center;">
    <span>Pomodoro Timer</span>
    <span style="font-size:10px;font-weight:normal;">
      {todayStats.sessionCount} session{todayStats.sessionCount !== 1 ? 's' : ''} today
    </span>
  </div>
  <div style="padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px;">
    <div style="display:flex;gap:4px;">
      <button
        onclick={() => switchMode('focus')}
        style="padding:2px 12px;font-size:11px;border:1px outset #fff;background:{mode === 'focus' ? '#000080' : '#d4d0c8'};color:{mode === 'focus' ? '#fff' : '#000'};cursor:pointer;font-weight:bold;">Focus</button>
      <button
        onclick={() => switchMode('break')}
        style="padding:2px 12px;font-size:11px;border:1px outset #fff;background:{mode === 'break' ? '#808000' : '#d4d0c8'};color:{mode === 'break' ? '#fff' : '#000'};cursor:pointer;font-weight:bold;">Break</button>
    </div>

    {#if editingMinutes}
      <input
        type="number"
        bind:value={minutesInput}
        onblur={commitEdit}
        onkeydown={handleKeydown}
        min="1"
        max="999"
        autofocus
        style="width:100px;text-align:center;font-size:48px;font-family:'Courier New',Courier,monospace;font-weight:bold;border:2px inset #808080;background:#fff;padding:2px 4px;color:{mode === 'focus' ? '#000080' : '#808000'};"
      />
    {:else}
      <div
        onclick={startEdit}
        style="cursor:{running ? 'default' : 'pointer'};font-size:48px;font-family:'Courier New',Courier,monospace;font-weight:bold;letter-spacing:4px;color:{mode === 'focus' ? '#000080' : '#808000'};line-height:1;{!running ? 'border:1px dashed transparent;padding:2px 8px;' : ''}"
        title={!running ? 'Click to edit minutes' : ''}
      >
        {pad(minutes)}:{pad(seconds)}
      </div>
    {/if}

    <div style="width:100%;height:14px;background:#d4d0c8;border:1px inset #808080;position:relative;">
      <div style="height:100%;width:{progress}%;background:linear-gradient(90deg,#000080,#1084d0);transition:width 1s linear;"></div>
    </div>

    <div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;">
      <input
        type="text"
        bind:value={topic}
        placeholder="What are you working on?"
        disabled={running}
        style="width:100%;padding:3px 6px;font-size:11px;border:2px inset #808080;background:#fff;font-family:Trebuchet MS,Tahoma,sans-serif;"
      />

      <div style="display:flex;align-items:center;gap:8px;font-size:11px;color:#808080;flex-wrap:wrap;justify-content:center;">
        <span>
          {mode === 'focus' ? 'Focus' : 'Break'} &mdash;
          {Math.ceil(timeLeft / 60)} min
        </span>
        <span style="color:#808080;">&middot;</span>
        <span>Today: {(todayStats.focusSeconds / 3600).toFixed(1)}h focus / {(todayStats.breakSeconds / 3600).toFixed(1)}h break</span>
        <span style="color:#808080;">&middot;</span>
        <span>Total: {(todayStats.totalSeconds / 3600).toFixed(1)}h</span>
      </div>

      <div style="display:flex;gap:8px;align-items:center;">
        <button
          onclick={toggle}
          style="padding:4px 20px;font-size:12px;font-weight:bold;border:1px outset #fff;background:#d4d0c8;cursor:pointer;min-width:70px;">
          {running ? 'Pause' : timeLeft <= 0 ? 'Restart' : 'Start'}
        </button>
        <button
          onclick={reset}
          style="padding:4px 16px;font-size:11px;border:1px outset #fff;background:#d4d0c8;cursor:pointer;">
          Reset
        </button>
        <a href="/pomodoro/history" style="font-size:11px;color:#000080;text-decoration:underline;">History</a>
      </div>
    </div>
  </div>
</div>
