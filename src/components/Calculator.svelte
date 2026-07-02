<script>
  import AppWindow from './AppWindow.svelte';

  let display = $state('0');
  let previousValue = $state(null);
  let operation = $state(null);
  let newInput = $state(false);
  let justEvaluated = $state(false);

  function appendDigit(digit) {
    if (justEvaluated) {
      display = '0';
      previousValue = null;
      operation = null;
      justEvaluated = false;
    }
    if (newInput) {
      display = digit;
      newInput = false;
    } else {
      if (display === '0' && digit !== '.') {
        display = digit;
      } else {
        display += digit;
      }
    }
  }

  function appendDecimal() {
    if (justEvaluated) {
      display = '0.';
      previousValue = null;
      operation = null;
      justEvaluated = false;
      newInput = false;
      return;
    }
    if (newInput) {
      display = '0.';
      newInput = false;
    } else if (!display.includes('.')) {
      display += '.';
    }
  }

  function setOperation(op) {
    if (operation && !newInput) {
      calculate();
    }
    previousValue = parseFloat(display);
    operation = op;
    newInput = true;
    justEvaluated = false;
  }

  function calculate() {
    if (previousValue === null || !operation) return;
    const prev = previousValue;
    const curr = parseFloat(display);
    let result = 0;
    switch (operation) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': result = curr !== 0 ? prev / curr : 0; break;
    }
    display = String(result);
    previousValue = null;
    operation = null;
    newInput = true;
    justEvaluated = true;
  }

  function clearAll() {
    display = '0';
    previousValue = null;
    operation = null;
    newInput = false;
    justEvaluated = false;
  }

  function toggleSign() {
    if (display !== '0') {
      display = display.startsWith('-') ? display.slice(1) : '-' + display;
    }
  }

  function percent() {
    const val = parseFloat(display);
    display = String(val / 100);
  }

  function handleKeydown(e) {
    if (e.key >= '0' && e.key <= '9') { appendDigit(e.key); return; }
    if (e.key === '.') { appendDecimal(); return; }
    if (e.key === '+') { setOperation('+'); return; }
    if (e.key === '-') { setOperation('-'); return; }
    if (e.key === '*') { setOperation('*'); return; }
    if (e.key === '/') { setOperation('/'); return; }
    if (e.key === 'Enter' || e.key === '=') { calculate(); return; }
    if (e.key === 'Escape') { clearAll(); return; }
    if (e.key === '%') { percent(); return; }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<AppWindow title="Calculator" width="216px" icon="/win95-logo.png" appName="calculator">
  <div style="padding:6px;background:#d4d0c8;">
    <div style="background:#ffffff;border:2px inset;border-color:#808080 #ffffff #ffffff #808080;padding:4px 8px;text-align:right;font-size:20px;font-family:'Tahoma','MS Sans Serif',sans-serif;margin-bottom:6px;min-height:28px;overflow:hidden;">
      {display}
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={clearAll}>C</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={toggleSign}>+/-</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={percent}>%</button>
      <button class="win-button" style="padding:4px;font-size:11px;background:#c0c0c0;" onclick={() => setOperation('/')}>÷</button>

      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('7')}>7</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('8')}>8</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('9')}>9</button>
      <button class="win-button" style="padding:4px;font-size:11px;background:#c0c0c0;" onclick={() => setOperation('*')}>×</button>

      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('4')}>4</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('5')}>5</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('6')}>6</button>
      <button class="win-button" style="padding:4px;font-size:11px;background:#c0c0c0;" onclick={() => setOperation('-')}>−</button>

      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('1')}>1</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('2')}>2</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={() => appendDigit('3')}>3</button>
      <button class="win-button" style="padding:4px;font-size:11px;background:#c0c0c0;" onclick={() => setOperation('+')}>+</button>

      <button class="win-button" style="padding:4px;font-size:11px;grid-column:span 2;" onclick={() => appendDigit('0')}>0</button>
      <button class="win-button" style="padding:4px;font-size:11px;" onclick={appendDecimal}>.</button>
      <button class="win-button" style="padding:4px;font-size:11px;background:#000080;color:#ffffff;font-weight:bold;" onclick={calculate}>=</button>
    </div>
  </div>
</AppWindow>
