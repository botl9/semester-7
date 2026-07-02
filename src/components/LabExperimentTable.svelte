<script>
  import { onMount } from 'svelte';
  import { toast } from 'svelte-sonner';

  let { experiments = [], subjectId } = $props();

  let progress = $state({});
  let saving = $state({});

  onMount(async () => {
    try {
      const res = await fetch(`/api/lab-experiments?subjectId=${subjectId}`);
      if (res.ok) {
        const rows = await res.json();
        for (const r of rows) {
          progress[r.experimentNo] = {
            learned: r.learned,
            recordWritten: r.recordWritten,
            observationWritten: r.observationWritten,
          };
        }
      }
    } catch {
      // silent
    }
  });

  async function toggle(experimentNo, field) {
    const current = progress[experimentNo]?.[field] ?? false;
    const value = !current;

    if (!progress[experimentNo]) {
      progress[experimentNo] = { learned: false, recordWritten: false, observationWritten: false };
    }
    progress[experimentNo][field] = value;

    saving[`${experimentNo}-${field}`] = true;

    try {
      const res = await fetch('/api/lab-experiments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, experimentNo, field, value }),
      });
      if (!res.ok) {
        progress[experimentNo][field] = !value;
        toast.error('Failed to save');
      }
    } catch {
      progress[experimentNo][field] = !value;
      toast.error('Failed to save');
    }

    saving[`${experimentNo}-${field}`] = false;
  }

  function isChecked(experimentNo, field) {
    return progress[experimentNo]?.[field] ?? false;
  }

  function statusIcon(experimentNo, field) {
    if (saving[`${experimentNo}-${field}`]) return '\u23F3';
    return isChecked(experimentNo, field) ? '\u2713' : '\u2014';
  }

  function statusColor(experimentNo, field) {
    if (saving[`${experimentNo}-${field}`]) return '#808080';
    return isChecked(experimentNo, field) ? '#008000' : '#808080';
  }
</script>

<div style="overflow-x:auto;">
  <table style="width:100%;font-size:12px;border-collapse:collapse;">
    <thead>
      <tr style="background:#000080;color:#ffffff;text-align:center;">
        <th style="padding:5px 6px;font-weight:bold;width:36px;">#</th>
        <th style="padding:5px 6px;font-weight:bold;text-align:left;">Experiment</th>
        <th style="padding:5px 6px;font-weight:bold;width:76px;">Learned</th>
        <th style="padding:5px 6px;font-weight:bold;width:80px;">Record</th>
        <th style="padding:5px 6px;font-weight:bold;width:96px;">Observation</th>
      </tr>
    </thead>
    <tbody>
      {#each experiments as name, i}
        <tr style="border-bottom:1px solid #d4d0c8;">
          <td style="padding:5px 6px;text-align:center;color:#808080;font-size:11px;">{i + 1}</td>
          <td style="padding:5px 6px;">{name}</td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(i + 1, 'learned')}
              style="cursor:pointer;background:none;border:1px solid #808080;border-radius:2px;padding:2px 8px;font-size:12px;color:{statusColor(i + 1, 'learned')};"
            >
              {statusIcon(i + 1, 'learned')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(i + 1, 'recordWritten')}
              style="cursor:pointer;background:none;border:1px solid #808080;border-radius:2px;padding:2px 8px;font-size:12px;color:{statusColor(i + 1, 'recordWritten')};"
            >
              {statusIcon(i + 1, 'recordWritten')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(i + 1, 'observationWritten')}
              style="cursor:pointer;background:none;border:1px solid #808080;border-radius:2px;padding:2px 8px;font-size:12px;color:{statusColor(i + 1, 'observationWritten')};"
            >
              {statusIcon(i + 1, 'observationWritten')}
            </button>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
