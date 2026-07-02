<script>
  import { toast } from 'svelte-sonner';

  let { subjectId, cie1, cie2 } = $props();

  let editing1 = $state(false);
  let editing2 = $state(false);
  let marks1 = $state(cie1?.marksObtained?.toString() ?? '');
  let marks2 = $state(cie2?.marksObtained?.toString() ?? '');
  let saving = $state(false);

  async function save(examNo, value) {
    saving = true;
    try {
      const res = await fetch('/marks/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId,
          examNo,
          marksObtained: parseFloat(value),
          maxMarks: 20,
          date: new Date().toISOString().split('T')[0],
        }),
      });
      if (!res.ok) throw new Error('Failed to save');
      toast.success(`CIE ${examNo} saved`);
    } catch {
      toast.error('Failed to save marks');
    }
    saving = false;
  }

  function save1() {
    editing1 = false;
    if (marks1 !== (cie1?.marksObtained?.toString() ?? '')) save(1, marks1);
  }

  function save2() {
    editing2 = false;
    if (marks2 !== (cie2?.marksObtained?.toString() ?? '')) save(2, marks2);
  }
</script>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
  <div class="win-box">
    <span style="font-size:11px;font-weight:bold;">CIE 1</span>
    {#if editing1}
      <input
        type="number"
        bind:value={marks1}
        min="0"
        max="20"
        step="0.5"
        onblur={save1}
        onkeydown={(e) => e.key === 'Enter' && save1()}
        class="win-input"
        style="width:100%;margin-top:4px;"
        autofocus
      />
    {:else}
      <p style="margin:2px 0 0 0;font-size:14px;font-weight:bold;">
        <button onclick={() => editing1 = true} style="cursor:pointer;background:none;border:none;padding:0;font:inherit;color:inherit;">
          {marks1 !== '' ? marks1 : '\u2014'}<span style="font-size:11px;font-weight:normal;color:#808080;">/20</span>
        </button>
      </p>
    {/if}
  </div>
  <div class="win-box">
    <span style="font-size:11px;font-weight:bold;">CIE 2</span>
    {#if editing2}
      <input
        type="number"
        bind:value={marks2}
        min="0"
        max="20"
        step="0.5"
        onblur={save2}
        onkeydown={(e) => e.key === 'Enter' && save2()}
        class="win-input"
        style="width:100%;margin-top:4px;"
        autofocus
      />
    {:else}
      <p style="margin:2px 0 0 0;font-size:14px;font-weight:bold;">
        <button onclick={() => editing2 = true} style="cursor:pointer;background:none;border:none;padding:0;font:inherit;color:inherit;">
          {marks2 !== '' ? marks2 : '\u2014'}<span style="font-size:11px;font-weight:normal;color:#808080;">/20</span>
        </button>
      </p>
    {/if}
  </div>
</div>
