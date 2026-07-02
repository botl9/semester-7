<script>
  let { children, class: className = '' } = $props();
  let loading = $state(false);

  function handleClick() {
    loading = true;
  }
</script>

<button
  type="submit"
  class={className}
  disabled={loading}
  onclick={handleClick}
>
  {#if loading}
    <span class="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
  {/if}
  {@render children?.()}
</button>
