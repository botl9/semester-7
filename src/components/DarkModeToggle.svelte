<script>
  import { onMount } from 'svelte';

  let dark = $state(false);

  onMount(() => {
    dark = document.documentElement.classList.contains('dark');
  });

  function toggle() {
    dark = !dark;
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('darkMode', dark ? 'true' : 'false');
  }
</script>

<button
  onclick={toggle}
  class="rounded-lg border px-3 py-1.5 text-xs transition-colors hover:bg-gray-50"
  aria-label="Toggle dark mode"
>
  {dark ? '\u2600\uFE0F' : '\uD83C\uDF19'}
</button>
