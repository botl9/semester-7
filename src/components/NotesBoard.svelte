<script lang="ts">
  import { toast } from 'svelte-sonner';

  let { subjectId, initialNotes = [] } = $props();

  type Note = {
    id: string;
    title: string | null;
    content: string;
    updatedAt: string;
  };

  let notes: Note[] = $state(
    initialNotes.map((n: any) => ({
      id: n.id,
      title: n.title,
      content: n.content,
      updatedAt: n.updatedAt,
    }))
  );
  let expandedIds = $state<Set<string>>(new Set());
  let editingId = $state<string | null>(null);
  let draftTitle = $state('');
  let draftContent = $state('');
  let saving = $state(false);

  function isExpanded(noteId: string): boolean {
    return expandedIds.has(noteId);
  }

  function needsTruncation(content: string): boolean {
    return content.length > 220;
  }

  function toggleExpand(noteId: string) {
    const next = new Set(expandedIds);
    if (next.has(noteId)) next.delete(noteId);
    else next.add(noteId);
    expandedIds = next;
  }

  function startCreate() {
    editingId = 'new';
    draftTitle = '';
    draftContent = '';
  }

  function startEdit(note: Note) {
    editingId = note.id;
    draftTitle = note.title || '';
    draftContent = note.content;
  }

  function cancelEdit() {
    editingId = null;
    draftTitle = '';
    draftContent = '';
  }

  async function saveDraft() {
    if (saving) return;
    if (!draftContent.trim()) {
      toast.error('Note is empty');
      return;
    }
    saving = true;
    try {
      const isNew = editingId === 'new';
      const res = await fetch(`/subjects/${subjectId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: isNew ? 'create' : 'update',
          noteId: isNew ? undefined : editingId,
          title: draftTitle.trim() || null,
          content: draftContent,
        }),
      });
      if (!res.ok) throw new Error('Failed');
      if (isNew) {
        const localId = `local-${Date.now()}`;
        notes = [{
          id: localId,
          title: draftTitle.trim() || null,
          content: draftContent,
          updatedAt: new Date().toISOString(),
        }, ...notes];
      } else {
        notes = notes.map((n) =>
          n.id === editingId
            ? { ...n, title: draftTitle.trim() || null, content: draftContent, updatedAt: new Date().toISOString() }
            : n
        );
      }
      cancelEdit();
      toast.success(isNew ? 'Note added' : 'Note updated');
    } catch {
      toast.error('Failed to save note');
    }
    saving = false;
  }

  async function deleteNote(note: Note) {
    if (!confirm(`Delete this note${note.title ? ` "${note.title}"` : ''}?`)) return;
    try {
      const res = await fetch(`/subjects/${subjectId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', noteId: note.id }),
      });
      if (!res.ok) throw new Error('Failed');
      notes = notes.filter((n) => n.id !== note.id);
      toast.success('Note deleted');
    } catch {
      toast.error('Failed to delete note');
    }
  }

  function preview(text: string): string {
    if (text.length <= 220) return text;
    return text.slice(0, 220).trimEnd() + '…';
  }
</script>

<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
  <span style="font-size:11px;color:#808080;">
    {notes.length} note{notes.length === 1 ? '' : 's'}
  </span>
  <button onclick={startCreate} class="win-button" style="font-size:11px;padding:2px 10px;">
    + New note
  </button>
</div>

{#if editingId === 'new'}
  <div style="background:#ffffcc;border:1px solid #c8b900;padding:8px;margin-bottom:8px;">
    <input
      bind:value={draftTitle}
      class="win-input"
      placeholder="Title (optional)"
      style="width:100%;font-size:12px;margin-bottom:6px;background:#ffffe0;"
    />
    <textarea
      bind:value={draftContent}
      rows={4}
      class="win-input"
      placeholder="Write your note here..."
      style="width:100%;resize:none;font-size:12px;background:#ffffe0;"
    ></textarea>
    <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:6px;">
      <button onclick={cancelEdit} class="win-button" style="font-size:11px;padding:2px 10px;">Cancel</button>
      <button onclick={saveDraft} disabled={saving} class="win-button" style="font-size:11px;padding:2px 10px;">
        {saving ? 'Saving...' : 'Save'}
      </button>
    </div>
  </div>
{/if}

{#if notes.length > 0}
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">
    {#each notes as note (note.id)}
      {#if editingId === note.id}
        <div style="background:#ffffcc;border:1px solid #c8b900;padding:8px;">
          <input
            bind:value={draftTitle}
            class="win-input"
            placeholder="Title (optional)"
            style="width:100%;font-size:12px;margin-bottom:6px;background:#ffffe0;"
          />
          <textarea
            bind:value={draftContent}
            rows={6}
            class="win-input"
            placeholder="Write your note here..."
            style="width:100%;resize:none;font-size:12px;background:#ffffe0;"
          ></textarea>
          <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:6px;">
            <button onclick={cancelEdit} class="win-button" style="font-size:11px;padding:2px 10px;">Cancel</button>
            <button onclick={saveDraft} disabled={saving} class="win-button" style="font-size:11px;padding:2px 10px;">
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      {:else}
        <div
          style="background:#ffffcc;border:1px solid #c8b900;padding:8px 10px;display:flex;flex-direction:column;min-height:120px;"
        >
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:6px;margin-bottom:4px;">
            <span style="font-size:12px;font-weight:bold;color:#5a5300;overflow-wrap:anywhere;line-height:1.4;">
              {note.title || 'Untitled'}
            </span>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button
                onclick={() => startEdit(note)}
                aria-label="Edit note"
                style="font-size:11px;color:#000080;cursor:pointer;background:none;border:none;padding:0;"
              >Edit</button>
              <button
                onclick={() => deleteNote(note)}
                aria-label="Delete note"
                style="font-size:11px;color:#ff0000;cursor:pointer;background:none;border:none;padding:0;"
              >X</button>
            </div>
          </div>
          <div
            style="font-size:11px;color:#4a4400;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;flex:1;"
          >
            {#if isExpanded(note.id)}
              {note.content}
            {:else}
              {preview(note.content)}
            {/if}
          </div>
          {#if needsTruncation(note.content)}
            <button
              onclick={() => toggleExpand(note.id)}
              style="font-size:10px;color:#000080;text-decoration:underline;cursor:pointer;background:none;border:none;padding:0;margin-top:4px;text-align:left;"
            >
              {isExpanded(note.id) ? 'Show less' : 'Show more'}
            </button>
          {/if}
          <span style="font-size:9px;color:#8a8400;margin-top:4px;">
            {new Date(note.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      {/if}
    {/each}
  </div>
{:else if editingId !== 'new'}
  <p style="font-size:11px;color:#808080;">
    No notes yet. Click “+ New note” to add a sticky note for this subject.
  </p>
{/if}
