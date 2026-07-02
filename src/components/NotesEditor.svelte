<script>
  import { toast } from 'svelte-sonner';

  let { subjectId, initialContent = '' } = $props();

  let content = $state(initialContent);
  let savedContent = $state(initialContent);
  let saving = $state(false);
  let status = $state('saved');

  let debounceTimer;

  function handleInput() {
    status = 'unsaved';
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => save(), 2000);
  }

  async function save() {
    if (content === savedContent) {
      status = 'saved';
      return;
    }
    saving = true;
    status = 'saving';
    try {
      const res = await fetch(`/subjects/${subjectId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ content }),
      });
      if (!res.ok) throw new Error('Failed');
      savedContent = content;
      status = 'saved';
    } catch {
      status = 'error';
      toast.error('Failed to save notes');
    }
    saving = false;
  }

  function handleKeydown(e) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      save();
    }
  }
</script>

<div>
  <textarea
    bind:value={content}
    oninput={handleInput}
    onkeydown={handleKeydown}
    rows={4}
    class="win-input"
    style="width:100%;resize:none;"
    placeholder="Write your notes here..."
  ></textarea>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
    <span style="font-size:10px;color:#808080;">
      {#if status === 'saving'}
        Saving...
      {:else if status === 'saved'}
        Saved
      {:else if status === 'unsaved'}
        Unsaved changes
      {:else if status === 'error'}
        Save failed
      {/if}
    </span>
    <button onclick={save} disabled={saving || status === 'saved'} class="win-button" style="font-size:11px;padding:2px 12px;">
      {saving ? 'Saving...' : 'Save notes'}
    </button>
  </div>
</div>
