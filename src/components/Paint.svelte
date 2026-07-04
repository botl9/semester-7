<script>
  import { onMount } from 'svelte';
  import AppWindow from './AppWindow.svelte';

  let canvasEl = $state(null);
  let ctx = $state(null);
  let drawing = $state(false);
  let color = $state('#000000');
  let brushSize = $state(4);
  let tool = $state('pencil');
  let lastX = $state(0);
  let lastY = $state(0);

  function initCanvas() {
    if (!canvasEl) return;
    ctx = canvasEl.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    // Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);
  }

  function getPos(e) {
    if (!canvasEl) return { x: 0, y: 0 };
    const rect = canvasEl.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvasEl.width / rect.width),
      y: (clientY - rect.top) * (canvasEl.height / rect.height),
    };
  }

  function startDraw(e) {
    if (!ctx) return;
    e.preventDefault();
    drawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e) {
    if (!drawing || !ctx) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastX = pos.x;
    lastY = pos.y;
  }

  function stopDraw() {
    drawing = false;
    if (ctx) ctx.beginPath();
  }

  function clearCanvas() {
    if (!ctx || !canvasEl) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);
  }

  function updateColor(e) {
    color = e.target.value;
    if (ctx) ctx.strokeStyle = color;
  }

  function updateBrushSize(e) {
    brushSize = parseInt(e.target.value);
    if (ctx) ctx.lineWidth = brushSize;
  }

  onMount(() => {
    initCanvas();
    window.addEventListener('resize', initCanvas);
    return () => window.removeEventListener('resize', initCanvas);
  });
</script>

<AppWindow title="Paint" width="520px" appName="paint">
  <div style="background:#d4d0c8;font-family:'Tahoma','MS Sans Serif',sans-serif;">
    <!-- Toolbar -->
    <div style="display:flex;align-items:center;gap:6px;padding:3px 4px;border-bottom:1px solid #808080;flex-wrap:wrap;">
      <label style="font-size:11px;display:flex;align-items:center;gap:3px;">
        Color:
        <input type="color" value={color} oninput={updateColor} style="width:24px;height:20px;padding:0;border:1px inset #808080;cursor:pointer;" />
      </label>
      <label style="font-size:11px;display:flex;align-items:center;gap:3px;">
        Size:
        <input type="range" min="1" max="20" value={brushSize} oninput={updateBrushSize} style="width:60px;height:16px;" />
        <span style="font-size:10px;color:#808080;min-width:16px;">{brushSize}</span>
      </label>
      <button
        onclick={clearCanvas}
        style="padding:2px 10px;font-size:11px;background:#c0c0c0;border:2px outset #ffffff;cursor:pointer;font-family:inherit;"
      >Clear</button>
    </div>
    <!-- Canvas -->
    <div style="padding:4px;background:#c0c0c0;">
      <div style="border:2px inset;border-color:#808080 #ffffff #ffffff #808080;overflow:hidden;">
        <canvas
          bind:this={canvasEl}
          width="500"
          height="300"
          onmousedown={startDraw}
          onmousemove={draw}
          onmouseup={stopDraw}
          onmouseleave={stopDraw}
          ontouchstart={startDraw}
          ontouchmove={draw}
          ontouchend={stopDraw}
          style="display:block;width:100%;height:300px;cursor:crosshair;background:#ffffff;touch-action:none;"
        ></canvas>
      </div>
    </div>
    <!-- Status bar -->
    <div style="border-top:1px solid #808080;padding:3px 8px;font-size:10px;color:#808080;display:flex;justify-content:space-between;">
      <span>{tool === 'pencil' ? 'Pencil' : 'Brush'}</span>
      <span>{brushSize}px</span>
    </div>
  </div>
</AppWindow>
