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

  function statusLabel(experimentNo, field) {
    if (saving[`${experimentNo}-${field}`]) return '...';
    return isChecked(experimentNo, field) ? '\u2713' : '';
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

  function guideUrl(experimentNo) {
    return `/subjects/${subjectId}/experiments/exp-${String(experimentNo).padStart(2, '0')}`;
  }
</script>

<div style="overflow-x:auto;">
  <table style="width:100%;font-size:12px;border-collapse:collapse;">
    <thead>
      <tr style="background:#000080;color:#ffffff;text-align:center;">
        <th style="padding:5px 6px;font-weight:bold;width:36px;">#</th>
        <th style="padding:5px 6px;font-weight:bold;text-align:left;">Experiment</th>
        <th style="padding:5px 6px;font-weight:bold;width:76px;">Understood</th>
        <th style="padding:5px 6px;font-weight:bold;width:80px;">Record</th>
        <th style="padding:5px 6px;font-weight:bold;width:96px;">Observation</th>
        <th style="padding:5px 6px;font-weight:bold;width:80px;">Record PDF</th>
        <th style="padding:5px 6px;font-weight:bold;width:80px;">Obs PDF</th>
        <th style="padding:5px 6px;font-weight:bold;width:64px;">Code</th>
        <th style="padding:5px 6px;font-weight:bold;width:56px;">Guide</th>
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
              style="cursor:pointer;width:15px;height:15px;padding:0;margin:0;display:inline-flex;align-items:center;justify-content:center;background:#ffffff;border:2px inset #d4d0c8;font-size:11px;font-weight:bold;color:{isChecked(num, 'learned') ? '#000000' : '#ffffff'};line-height:1;"
            >
              {statusLabel(num, 'learned')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(num, 'recordWritten')}
              style="cursor:pointer;width:15px;height:15px;padding:0;margin:0;display:inline-flex;align-items:center;justify-content:center;background:#ffffff;border:2px inset #d4d0c8;font-size:11px;font-weight:bold;color:{isChecked(num, 'recordWritten') ? '#000000' : '#ffffff'};line-height:1;"
            >
              {statusLabel(num, 'recordWritten')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <button
              onclick={() => toggle(num, 'observationWritten')}
              style="cursor:pointer;width:15px;height:15px;padding:0;margin:0;display:inline-flex;align-items:center;justify-content:center;background:#ffffff;border:2px inset #d4d0c8;font-size:11px;font-weight:bold;color:{isChecked(num, 'observationWritten') ? '#000000' : '#ffffff'};line-height:1;"
            >
              {statusLabel(num, 'observationWritten')}
            </button>
          </td>
          <td style="padding:5px 6px;text-align:center;">
            {#if hasResource(num, 'record')}
              <a href={resLink(num, 'record')} target="_blank" rel="noopener" style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px outset #ffffff;text-decoration:none;color:#000080;font-weight:bold;">PDF</a>
            {:else}
              <span style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px inset #ffffff;color:#808080;">PDF</span>
            {/if}
          </td>
          <td style="padding:5px 6px;text-align:center;">
            {#if hasResource(num, 'observation')}
              <a href={resLink(num, 'observation')} target="_blank" rel="noopener" style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px outset #ffffff;text-decoration:none;color:#000080;font-weight:bold;">PDF</a>
            {:else}
              <span style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px inset #ffffff;color:#808080;">PDF</span>
            {/if}
          </td>
          <td style="padding:5px 6px;text-align:center;">
            {#if sourceCodeUrl(num)}
              <a href={sourceCodeUrl(num)} target="_blank" rel="noopener" style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px outset #ffffff;text-decoration:none;color:#000080;font-weight:bold;">Code</a>
            {:else}
              <span style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px inset #ffffff;color:#808080;">Code</span>
            {/if}
          </td>
          <td style="padding:5px 6px;text-align:center;">
            <a href={guideUrl(num)} style="font-size:10px;background:#d4d0c8;padding:1px 5px;border:1px outset #ffffff;text-decoration:none;color:#000080;font-weight:bold;">Read</a>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
