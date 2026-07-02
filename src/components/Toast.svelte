<script>
  import { onMount } from 'svelte';
  import { Toaster, toast } from 'svelte-sonner';

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
  }

  function clearCookie(name) {
    document.cookie = name + '=; path=/; max-age=0';
  }

  onMount(() => {
    const msg = getCookie('_toast');
    const type = getCookie('_toast_type') || 'success';
    if (msg) {
      if (type === 'error') toast.error(msg);
      else if (type === 'warning') toast.warning(msg);
      else toast.success(msg);
      clearCookie('_toast');
      clearCookie('_toast_type');
    }
  });
</script>

<Toaster position="top-right" richColors closeButton />
