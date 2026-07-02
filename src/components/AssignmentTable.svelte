<script>
  import { toast } from 'svelte-sonner';

  let { assignments: initialAssignments, subjectId } = $props();
  let assignList = $state(initialAssignments.map(a => ({...a})));

  let editing = $state({});
  let saving = $state(false);

  const marksVals = $state({});
  const dueVals = $state({});
  const subDateVals = $state({});
  const subToVals = $state({});

  function f(d) {
    return d ? new Date(d).toISOString().split('T')[0] : '';
  }

  function disp(d) {
    if (!d) return '';
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  async function save(no, field, value) {
    saving = true;
    try {
      const res = await fetch('/assignments/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, assignmentNo: no, field, value }),
      });
      if (!(await res.json()).ok) throw new Error('Failed');
      toast.success(`Assignment ${no} updated`);
    } catch { toast.error('Failed to save'); }
    saving = false;
  }

  function tog(no, cur) {
    const next = !cur;
    save(no, 'submitted', next);
    const a = assignList.find(x => x.assignmentNo === no);
    if (a) a.submitted = next;
  }

  function get(n) { return assignList.find(x => x.assignmentNo === n); }
</script>

<table style="width:100%;font-size:12px;border-collapse:collapse;">
  <thead>
    <tr style="background:#000080;color:#ffffff;text-align:center;">
      <th style="padding:4px 4px;font-weight:bold;">#</th>
      <th style="padding:4px 4px;font-weight:bold;" title="Toggle to mark as done/pending">Status</th>
      <th style="padding:4px 4px;font-weight:bold;" title="Marks out of 10">Marks</th>
      <th style="padding:4px 4px;font-weight:bold;" title="Due date given by faculty">Due</th>
      <th style="padding:4px 4px;font-weight:bold;" title="When you submitted">Submitted On</th>
      <th style="padding:4px 4px;font-weight:bold;" title="Who you submitted to (faculty/student/etc.)">To</th>
      <th style="padding:4px 4px;font-weight:bold;" title="Assignment question PDF">Q PDF</th>
      <th style="padding:4px 4px;font-weight:bold;" title="Your answer PDF">A PDF</th>
    </tr>
  </thead>
  <tbody>
    {#each [1, 2, 3] as no}
      {@const a = get(no)}
      <tr style="border-bottom:1px solid #d4d0c8;">
        <td style="padding:4px 4px;font-size:12px;color:#808080;text-align:center;">{no}</td>

        <td style="padding:4px 4px;text-align:center;">
          <button onclick={() => tog(no, a?.submitted ?? false)} disabled={saving}
            style={`padding:1px 8px;font-size:11px;font-weight:bold;cursor:pointer;background:none;border:2px outset;border-color:#ffffff #808080 #808080 #ffffff;${a?.submitted ? 'color:#008000;' : 'color:#808080;'}`}>
            {a?.submitted ? 'Done' : '\u2014'}
          </button>
        </td>

        <td style="padding:4px 4px;text-align:center;">
          {#if editing[`m${no}`]}
            <input type="number" bind:value={marksVals[no]} min="0" max="10" step="0.5"
              onblur={() => { editing = { ...editing, [`m${no}`]: false }; const v = marksVals[no]; const o = a?.marks?.toString() ?? ''; if (v !== o) save(no, 'marks', v === '' ? null : parseFloat(v)); }}
              onkeydown={(e) => e.key === 'Enter' && (document.activeElement?.blur())}
              class="win-input" style="width:50px;font-size:12px;text-align:center;" autofocus />
          {:else}
            <button onclick={() => { marksVals[no] = a?.marks?.toString() ?? ''; editing = { ...editing, [`m${no}`]: true }; }}
              style="background:none;border:none;cursor:pointer;font:inherit;color:inherit;font-size:12px;" title="Click to set marks">
              {#if a?.marks != null}{a.marks}/10{:else}<span style="color:#808080;font-style:italic;">Set</span>{/if}
            </button>
          {/if}
        </td>

        <td style="padding:4px 4px;text-align:center;">
          {#if editing[`d${no}`]}
            <input type="date" bind:value={dueVals[no]}
              onblur={() => { editing = { ...editing, [`d${no}`]: false }; const v = dueVals[no]; const o = a?.dueDate ? f(a.dueDate) : ''; if (v !== o) save(no, 'dueDate', v || null); }}
              onkeydown={(e) => e.key === 'Enter' && (document.activeElement?.blur())}
              class="win-input" style="width:105px;font-size:12px;" autofocus />
          {:else}
            <button onclick={() => { dueVals[no] = a?.dueDate ? f(a.dueDate) : ''; editing = { ...editing, [`d${no}`]: true }; }}
              style="background:none;border:none;cursor:pointer;font:inherit;color:inherit;font-size:12px;" title="Click to set due date">
              {#if a?.dueDate}{disp(a.dueDate)}{:else}<span style="color:#808080;font-style:italic;">Set due</span>{/if}
            </button>
          {/if}
        </td>

        <td style="padding:4px 4px;text-align:center;">
          {#if editing[`s${no}`]}
            <input type="date" bind:value={subDateVals[no]}
              onblur={() => { editing = { ...editing, [`s${no}`]: false }; const v = subDateVals[no]; const o = a?.submittedDate ? f(a.submittedDate) : ''; if (v !== o) save(no, 'submittedDate', v || null); }}
              onkeydown={(e) => e.key === 'Enter' && (document.activeElement?.blur())}
              class="win-input" style="width:105px;font-size:12px;" autofocus />
          {:else}
            <button onclick={() => { subDateVals[no] = a?.submittedDate ? f(a.submittedDate) : ''; editing = { ...editing, [`s${no}`]: true }; }}
              style="background:none;border:none;cursor:pointer;font:inherit;color:inherit;font-size:12px;" title="Click to set submitted date">
              {#if a?.submittedDate}{disp(a.submittedDate)}{:else}<span style="color:#808080;font-style:italic;">Set date</span>{/if}
            </button>
          {/if}
        </td>

        <td style="padding:4px 4px;text-align:center;">
          {#if editing[`t${no}`]}
            <input type="text" bind:value={subToVals[no]}
              onblur={() => { editing = { ...editing, [`t${no}`]: false }; const v = subToVals[no]; const o = a?.submittedTo ?? ''; if (v !== o) save(no, 'submittedTo', v || null); }}
              onkeydown={(e) => e.key === 'Enter' && (document.activeElement?.blur())}
              class="win-input" style="width:80px;font-size:12px;" placeholder="e.g. Prof." autofocus />
          {:else}
            <button onclick={() => { subToVals[no] = a?.submittedTo ?? ''; editing = { ...editing, [`t${no}`]: true }; }}
              style="background:none;border:none;cursor:pointer;font:inherit;color:inherit;font-size:12px;" title="Click to set who you submitted to">
              {#if a?.submittedTo}{a.submittedTo}{:else}<span style="color:#808080;font-style:italic;">Who?</span>{/if}
            </button>
          {/if}
        </td>

        <td style="padding:4px 4px;text-align:center;">
          {#if a?.questionPdfUrl}
            <a href={a.questionPdfUrl} target="_blank" rel="noopener noreferrer" class="win-button" style="padding:1px 6px;font-size:11px;text-decoration:none;">PDF</a>
          {:else}
            <span style="font-size:11px;color:#808080;" title="Question PDF not available">-</span>
          {/if}
        </td>

        <td style="padding:4px 4px;text-align:center;">
          {#if a?.answerPdfUrl}
            <a href={a.answerPdfUrl} target="_blank" rel="noopener noreferrer" class="win-button" style="padding:1px 6px;font-size:11px;text-decoration:none;">PDF</a>
          {:else}
            <span style="font-size:11px;color:#808080;" title="Answer PDF not available">-</span>
          {/if}
        </td>
      </tr>
    {/each}
  </tbody>
</table>
