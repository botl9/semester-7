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
  onclick={handleClick}
>
  {#if loading}
    <span style="margin-right:4px;">...</span>
  {/if}
  {@render children?.()}
</button>
