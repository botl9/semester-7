<script>
  import { onMount } from 'svelte';

  let { assignmentNo, assignment, subjectId } = $props();

  let editingMarks = $state(false);
  let editingDue = $state(false);
  let editingSubmitted = $state(false);
  let editingSubmittedDate = $state(false);

  let marks = $state(assignment?.marks?.toString() ?? '');
  let dueDate = $state(assignment?.dueDate ? formatDateInput(assignment.dueDate) : '');
  let submittedDate = $state(assignment?.submittedDate ? formatDateInput(assignment.submittedDate) : '');
  let submitted = $state(assignment?.submitted ?? false);
  let saving = $state(false);

  function formatDateInput(d) {
    const date = new Date(d);
    return date.toISOString().split('T')[0];
  }

  function displayDate(d) {
    if (!d) return '\u2014';
    const date = new Date(d);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  async function save(field, value) {
    saving = true;
    try {
      const body = { subjectId, assignmentNo, field, value };
      const res = await fetch('/assignments/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!data.ok) throw new Error('Failed to save');
    } catch {
      alert('Failed to save');
    }
    saving = false;
  }

  async function toggleSubmitted() {
    submitted = !submitted;
    await save('submitted', submitted);
  }

  async function saveMarks() {
    editingMarks = false;
    if (marks === (assignment?.marks?.toString() ?? '')) return;
    await save('marks', marks === '' ? null : parseFloat(marks));
  }

  async function saveDue() {
    editingDue = false;
    if (dueDate === (assignment?.dueDate ? formatDateInput(assignment.dueDate) : '')) return;
    await save('dueDate', dueDate || null);
  }

  async function saveSubmittedDate() {
    editingSubmittedDate = false;
    if (submittedDate === (assignment?.submittedDate ? formatDateInput(assignment.submittedDate) : '')) return;
    await save('submittedDate', submittedDate || null);
  }
</script>

<tr class="border-b last:border-0">
  <td class="py-2.5 text-secondary">{assignmentNo}</td>
  <td class="py-2.5">
    <button
      onclick={toggleSubmitted}
      disabled={saving}
      class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs transition-colors {submitted ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-500'} {saving ? 'opacity-50' : ''}"
    >
      {submitted ? 'Done' : 'Pending'}
    </button>
  </td>
  <td class="py-2.5">
    {#if editingDue}
      <input
        type="date"
        bind:value={dueDate}
        onblur={saveDue}
        onkeydown={(e) => e.key === 'Enter' && saveDue()}
        class="w-32 rounded border px-2 py-1 text-xs outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        autofocus
      />
    {:else}
      <button
        onclick={() => editingDue = true}
        class="text-secondary transition-colors hover:text-primary"
      >
        {displayDate(dueDate)}
      </button>
    {/if}
  </td>
  <td class="py-2.5">
    {#if editingMarks}
      <input
        type="number"
        bind:value={marks}
        min="0"
        max="20"
        step="0.5"
        onblur={saveMarks}
        onkeydown={(e) => e.key === 'Enter' && saveMarks()}
        class="w-16 rounded border px-2 py-1 text-xs outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        autofocus
      />
    {:else}
      <button
        onclick={() => editingMarks = true}
        class="text-secondary transition-colors hover:text-primary"
      >
        {marks !== '' && marks !== null ? `${marks}/20` : '\u2014'}
      </button>
    {/if}
  </td>
  <td class="py-2.5">
    {#if editingSubmittedDate}
      <input
        type="date"
        bind:value={submittedDate}
        onblur={saveSubmittedDate}
        onkeydown={(e) => e.key === 'Enter' && saveSubmittedDate()}
        class="w-32 rounded border px-2 py-1 text-xs outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        autofocus
      />
    {:else}
      <button
        onclick={() => editingSubmittedDate = true}
        class="text-secondary transition-colors hover:text-primary"
      >
        {displayDate(submittedDate)}
      </button>
    {/if}
  </td>
</tr>
