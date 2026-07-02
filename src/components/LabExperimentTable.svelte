<script>
  import { onMount } from 'svelte';
  import { toast } from 'svelte-sonner';

  let { experiments = [], subjectId } = $props();

  let progress = $state({});
  let resources = $state({});
  let saving = $state({});

  onMount(async () => {
    const [progRes, resRes] = await Promise.all([
      fetch(`/api/lab-experiments?subjectId=${subjectId}`),
      fetch(`/api/lab-resources?subjectId=${subjectId}`),
    ]);
    if (progRes.ok) {
      const rows = await progRes.json();
      for (const r of rows) {
        progress[r.experimentNo] = {
          learned: r.learned,
          recordWritten: r.recordWritten,
          observationWritten: r.observationWritten,
        };
      }
    }
    if (resRes.ok) {
      resources = await resRes.json();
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

  function resLink(experimentNo, type) {
    const base = `/subjects/${subjectId}/exp-${String(experimentNo).padStart(2, '0')}`;
    if (type === 'record') return `${base}/record.pdf`;
    if (type === 'observation') return `${base}/observation.pdf`;
    return '';
  }

  function hasResource(experimentNo, key) {
    return resources[experimentNo]?.[key] === true;
  }

  function sourceCodeUrl(experimentNo) {
    return resources[experimentNo]?.sourceCode || '';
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
        <th style="padding:5px 6px;font-weight:bold;width:80px;">Record PDF</th>
        <th style="padding:5px 6px;font-weight:bold;width:80px;">Obs PDF</th>
        <th style="padding:5px 6px;font-weight:bold;width:64px;">Code</th>
      </tr>
    </thead>
    <tbody>
      {#each experiments as name, i}
        {@const num = i + 1}
        <tr style="border-bottom:1px solid #d4d0c8;">
          <td style="padding:5px 6px;text-align:center;color:#808080;font-size:11px;">{num}</td>
          <td style="padding:5px 6px;">{name}</td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(num, 'learned')}
              style="cursor:pointer;background:none;border:1px solid #808080;border-radius:2px;padding:2px 8px;font-size:12px;color:{statusColor(num, 'learned')};"
            >
              {statusIcon(num, 'learned')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(num, 'recordWritten')}
              style="cursor:pointer;background:none;border:1px solid #808080;border-radius:2px;padding:2px 8px;font-size:12px;color:{statusColor(num, 'recordWritten')};"
            >
              {statusIcon(num, 'recordWritten')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(num, 'observationWritten')}
              style="cursor:pointer;background:none;border:1px solid #808080;border-radius:2px;padding:2px 8px;font-size:12px;color:{statusColor(num, 'observationWritten')};"
            >
              {statusIcon(num, 'observationWritten')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            {#if hasResource(num, 'record')}
              <a href={resLink(num, 'record')} target="_blank" rel="noopener" style="text-decoration:none;font-size:14px;" title="Record PDF">📄</a>
            {:else}
              <span style="color:#d4d0c8;font-size:14px;" title="Not available">📄</span>
            {/if}
          </td>
          <td style="padding:5px 6px;text-align:center;">
            {#if hasResource(num, 'observation')}
              <a href={resLink(num, 'observation')} target="_blank" rel="noopener" style="text-decoration:none;font-size:14px;" title="Observation PDF">📄</a>
            {:else}
              <span style="color:#d4d0c8;font-size:14px;" title="Not available">📄</span>
            {/if}
          </td>
          <td style="padding:5px 6px;text-align:center;">
            {#if sourceCodeUrl(num)}
              <a href={sourceCodeUrl(num)} target="_blank" rel="noopener" style="text-decoration:none;font-size:14px;" title="Source Code">🔗</a>
            {:else}
              <span style="color:#d4d0c8;font-size:14px;" title="Not available">🔗</span>
            {/if}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
