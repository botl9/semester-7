<script>
  import { onMount } from 'svelte';

  const COOLDOWN_MS = 20 * 60 * 1000; // 20 minutes
  const LS_KEY = 'bootVideoLastPlayed';

  // Start visible so the overlay is in the initial SSR HTML.
  // This prevents the dashboard flash — the first paint is always black.
  let visible = $state(true);
  let fading = $state(false);
  let started = $state(false);
  let videoEl = $state(null);

  function shouldPlay() {
    const last = localStorage.getItem(LS_KEY);
    if (!last) return true;
    return Date.now() - Number(last) > COOLDOWN_MS;
  }

  function markPlayed() {
    localStorage.setItem(LS_KEY, String(Date.now()));
  }

  function playVideo() {
    if (started) return;
    started = true;
    requestAnimationFrame(() => {
      if (videoEl) {
        videoEl.currentTime = 0;
        videoEl.playbackRate = 2.0;
        videoEl.play().catch(() => {});
      }
    });
  }

  function dismiss(fast = false) {
    if (fading) return;
    fading = true;
    const delay = fast ? 150 : 700;
    setTimeout(() => {
      markPlayed();
      visible = false;
    }, delay);
  }

  function onEnded() {
    dismiss();
  }

  function handleInteraction(e) {
    if (e.type === 'keydown' && e.key === 'Escape') {
      dismiss(); // normal fade
      return;
    }
    if (!started) playVideo();
  }

  onMount(() => {
    if (!shouldPlay()) {
      // Cooldown still active — dismiss instantly (no flash).
      // requestAnimationFrame ensures we wait one frame so the DOM is settled,
      // but the black overlay was already the first paint, so no dashboard flash.
      requestAnimationFrame(() => {
        visible = false;
      });
      return;
    }

    // 20+ minutes since last boot — show prompt and wait for interaction
    document.addEventListener('click', handleInteraction);
    document.addEventListener('keydown', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
  });
</script>

{#if visible}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div
    style="position:fixed;inset:0;z-index:9999;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;opacity:{fading ? 0 : 1};transition:opacity 0.5s ease-out;cursor:{started ? 'default' : 'pointer'};"
    onclick={started ? undefined : playVideo}
  >
    <video
      bind:this={videoEl}
      src="/boot-video.mp4"
      preload="auto"
      playsinline
      onended={onEnded}
      style="width:100vw;height:100vh;object-fit:cover;display:{started ? 'block' : 'none'};"
    ></video>

    {#if !started}
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#c0c0c0;font-family:'Tahoma','MS Sans Serif',sans-serif;user-select:none;">
        <div style="font-size:14px;margin-bottom:24px;letter-spacing:1px;">Press any key to boot…</div>
        <div style="font-size:10px;color:#606060;">ESC to skip</div>
      </div>
    {/if}
  </div>
{/if}
