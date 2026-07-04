<script>
  import { onMount } from 'svelte';

  let {
    title,
    width = '280px',
    icon = null,
    appName = null,
    children
  } = $props();

  let visible = $state(false);
  let left = $state(180);
  let top = $state(120);
  let zIndex = $state(100);
  let dragging = $state(false);
  let dragOffset = $state({ x: 0, y: 0 });

  function bringToFront() {
    window._zCounter = (window._zCounter || 100) + 1;
    zIndex = window._zCounter;
  }

  function handleMouseDown(e) {
    bringToFront();
    dragOffset = { x: e.clientX - left, y: e.clientY - top };
    dragging = true;
    e.preventDefault();
  }

  function handleMouseMove(e) {
    if (!dragging) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    left = Math.max(0, Math.min(vw - 100, e.clientX - dragOffset.x));
    top = Math.max(0, Math.min(vh - 60, e.clientY - dragOffset.y));
  }

  function handleMouseUp() {
    dragging = false;
  }

  function close() {
    visible = false;
    if (appName) {
      window.dispatchEvent(new CustomEvent('window-close', { detail: appName }));
    }
  }

  function handleLaunch(e) {
    if (e.detail === appName) {
      if (visible) {
        bringToFront();
      } else {
        visible = true;
        bringToFront();
        window.dispatchEvent(new CustomEvent('window-open', { detail: appName }));
      }
    }
  }

  function handleFocus(e) {
    if (e.detail === appName && visible) {
      bringToFront();
    }
  }

  function handleCloseApp(e) {
    if (e.detail === appName && visible) {
      close();
    }
  }

  onMount(() => {
    if (!appName) { visible = true; return; }
    window.addEventListener('launch-app', handleLaunch);
    window.addEventListener('focus-app', handleFocus);
    window.addEventListener('close-app', handleCloseApp);
    return () => {
      window.removeEventListener('launch-app', handleLaunch);
      window.removeEventListener('focus-app', handleFocus);
      window.removeEventListener('close-app', handleCloseApp);
    };
  });
</script>

<svelte:window onmousemove={handleMouseMove} onmouseup={handleMouseUp} />

{#if visible}
  <div
    role="dialog"
    aria-label={title}
    onmousedown={bringToFront}
    style="position:fixed;left:{left}px;top:{top}px;width:{width};z-index:{zIndex};box-shadow:4px 4px 15px rgba(0,0,0,0.4);font-family:'Tahoma','MS Sans Serif','Segoe UI',sans-serif;"
  >
    <div
      role="toolbar"
      onmousedown={handleMouseDown}
      style="background:linear-gradient(90deg,#000080,#1084d0);color:#ffffff;padding:4px 6px;font-size:12px;font-weight:bold;display:flex;align-items:center;gap:6px;cursor:move;user-select:none;"
    >
      {#if icon}
        <img src={icon} alt="" style="width:16px;height:16px;" />
      {/if}
      <span style="flex:1;">{title}</span>
      <span style="display:flex;gap:2px;">
        <button type="button"
          style="display:inline-block;width:16px;height:14px;padding:0;background:#c0c0c0;border:1px outset #ffffff;font-size:10px;line-height:14px;text-align:center;color:#000000;cursor:pointer;user-select:none;font-family:inherit;"
          onclick={close}
        >X</button>
      </span>
    </div>
    <div style="background:#ffffff;border:2px solid;border-color:#ffffff #808080 #808080 #ffffff;padding:0;">
      {@render children?.()}
    </div>
  </div>
{/if}
