<script>
  import { onMount } from 'svelte';
  import { Toaster, toast } from 'svelte-sonner';

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const msg = params.get('toast');
    const type = params.get('type') || 'success';
    if (msg) {
      if (type === 'error') toast.error(msg);
      else if (type === 'warning') toast.warning(msg);
      else toast.success(msg);
      params.delete('toast');
      params.delete('type');
      const qs = params.toString();
      const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState({}, '', url);
    }
  });
</script>

<Toaster position="top-right" richColors closeButton />
