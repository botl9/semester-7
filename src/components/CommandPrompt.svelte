<script>
  import { onMount, tick } from 'svelte';
  import AppWindow from './AppWindow.svelte';

  let input = $state('');
  let output = $state([]);
  let history = $state([]);
  let historyIndex = $state(-1);
  let outputEl = $state(null);
  let inputEl = $state(null);

  const currentDir = 'C:\\WINDOWS\\DESKTOP';

  const commands = {
    help: () => {
      return `Available commands:
  HELP        Show this help
  DIR         List files in current directory
  ECHO        Display a message
  CLS         Clear screen
  CLEAR       Clear screen
  WHOAMI      Display current user
  DATE        Show current date
  TIME        Show current time
  DASHBOARD   Open dashboard
  SCHEDULE    Open schedule
  SETTINGS    Open settings
  SUBJECTS    List subjects
  NOTEPAD     Open Notepad
  CALCULATOR  Open Calculator
  ABOUTSYSTEM Open About System
  TASKMGR     Open Task Manager
  PAINT       Open Paint
  EXIT        Close Command Prompt
  SHUTDOWN    Shut down the system`;
    },
    dir: () => {
      return ` Volume in drive C has no label
 Volume Serial Number is S7-2026

 Directory of ${currentDir}

04/07/2026  06:00 PM    <DIR>          .
04/07/2026  06:00 PM    <DIR>          ..
04/07/2026  06:00 PM    <DIR>          My Documents
04/07/2026  06:00 PM    <DIR>          Program Files
04/07/2026  06:00 PM    <DIR>          Windows
               0 File(s)              0 bytes
               5 Dir(s)   ∞ bytes free`;
    },
    echo: (args) => args.join(' ') || 'ECHO is on.',
    cls: () => { output = []; return ''; },
    clear: () => { output = []; return ''; },
    whoami: () => 'S7\\user',
    date: () => new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    time: () => new Date().toLocaleTimeString('en-US'),
    dashboard: () => { window.location.href = '/dashboard'; return null; },
    schedule: () => { window.location.href = '/schedule'; return null; },
    settings: () => { window.location.href = '/settings'; return null; },
    subjects: () => { window.location.href = '/subjects'; return 'Opening subjects...'; },
    notepad: () => { window.dispatchEvent(new CustomEvent('launch-app', {detail: 'notepad'})); return null; },
    calculator: () => { window.dispatchEvent(new CustomEvent('launch-app', {detail: 'calculator'})); return null; },
    aboutsystem: () => { window.dispatchEvent(new CustomEvent('launch-app', {detail: 'aboutsystem'})); return null; },
    taskmgr: () => { window.dispatchEvent(new CustomEvent('launch-app', {detail: 'taskmgr'})); return null; },
    paint: () => { window.dispatchEvent(new CustomEvent('launch-app', {detail: 'paint'})); return null; },
    exit: () => {
      window.dispatchEvent(new CustomEvent('close-app', {detail: 'cmd'}));
      return null;
    },
    shutdown: () => {
      window.location.href = '/signout';
      return 'Windows is shutting down...';
    },
  };

  function processCommand(cmd) {
    const parts = cmd.trim().split(/\s+/);
    const cmdName = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (!cmd.trim()) return '';

    history.push(cmd.trim());
    historyIndex = -1;

    if (commands[cmdName]) {
      return commands[cmdName](args);
    }

    return `'${cmdName}' is not recognized as an internal or external command,
operable program or batch file.`;
  }

  async function handleSubmit() {
    const cmd = input;
    const result = processCommand(cmd);
    output = [...output, { type: 'input', text: currentDir + '> ' + cmd }];
    if (result !== null && result !== '') {
      output = [...output, { type: 'output', text: result }];
    }
    input = '';
    await tick();
    if (outputEl) outputEl.scrollTop = outputEl.scrollHeight;
  }

  function handleKeydown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        historyIndex = Math.min(historyIndex + 1, history.length - 1);
        input = history[history.length - 1 - historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input = history[history.length - 1 - historyIndex];
      } else {
        historyIndex = -1;
        input = '';
      }
    }
  }

  function focusInput() {
    if (inputEl) inputEl.focus();
  }

  onMount(() => {
    output = [...output, { type: 'output', text: 'Type HELP for available commands.' }];
  });
</script>

<AppWindow title="Command Prompt" width="540px" appName="cmd">
  <div
    style="background:#000000;color:#c0c0c0;font-family:'Courier New',monospace;font-size:12px;min-height:280px;max-height:70vh;height:380px;display:flex;flex-direction:column;cursor:text;"
    onclick={focusInput}
  >
    <div
      bind:this={outputEl}
      style="flex:1;overflow-y:auto;padding:6px 4px;white-space:pre-wrap;line-height:1.4;"
    >
      <div style="color:#c0c0c0;">Microsoft(R) Windows 2000</div>
      <div style="color:#c0c0c0;">(C) Copyright 2000. All rights reserved.</div>
      <div style="color:#c0c0c0;margin-bottom:4px;">&nbsp;</div>
      {#each output as line}
        <div style="color:{line.type === 'input' ? '#ffffff' : '#c0c0c0'};">{line.text}</div>
      {/each}
      <div style="display:flex;">
        <span style="color:#c0c0c0;flex-shrink:0;">{currentDir}&gt;</span>
        <input
          bind:this={inputEl}
          bind:value={input}
          onkeydown={handleKeydown}
          style="flex:1;background:transparent;border:none;outline:none;color:#ffffff;font-family:'Courier New',monospace;font-size:12px;padding:0;margin:0;caret-color:#ffffff;"
          autofocus
        />
      </div>
    </div>
    <div style="border-top:1px solid #404040;padding:2px 6px;color:#808080;font-size:10px;flex-shrink:0;">
      C:\&gt;
    </div>
  </div>
</AppWindow>
