<script>
  let { subjects } = $props();

  let query = $state('');

  let filtered = $derived(
    query
      ? subjects.filter(
          (s) =>
            s.title.toLowerCase().includes(query.toLowerCase()) ||
            s.code.toLowerCase().includes(query.toLowerCase())
        )
      : subjects
  );

  function pct(cieTotal) {
    return Math.min((cieTotal / 80) * 100, 100);
  }
</script>

<div>
  <input
    type="text"
    placeholder="Search subjects..."
    bind:value={query}
    class="win-input"
    style="width:100%;margin-bottom:8px;"
  />
  {#if filtered.length === 0}
    <p style="padding:24px 0;text-align:center;font-size:12px;color:#808080;">No subjects match "{query}"</p>
  {:else}
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;">
      {#each filtered as { subject, cie1, cie2, cieTotal, submittedCount, totalAssignments, testsAttended } (subject.id)}
        <a
          href={`/subjects/${subject.id}`}
          class="win-box"
          style="display:block;text-decoration:none;color:inherit;"
        >
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:8px;">
            <div>
              <span style="font-size:11px;color:#808080;">{subject.code}</span>
              <h3 style="margin:0;font-size:13px;font-weight:bold;color:#000000;">{subject.title}</h3>
            </div>
            <span style="font-size:10px;background:#d4d0c8;padding:1px 6px;">{subject.category}</span>
          </div>
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;margin-bottom:4px;">
              <span style="color:#000000;">CIE</span>
              <span style="color:#808080;">{cieTotal}/80</span>
            </div>
            <div style="height:8px;background:#d4d0c8;border:2px inset;border-color:#808080 #ffffff #ffffff #808080;">
              <div
                style={`height:100%;width:${pct(cieTotal)}%;background:#000080;`}
              />
            </div>
          </div>
          <div style="display:flex;gap:12px;font-size:11px;color:#000000;margin-top:6px;">
            <span>AT: {submittedCount}/{totalAssignments}</span>
            <span>ST: {testsAttended}/3</span>
          </div>
        </a>
      {/each}
    </div>
  {/if}
</div>
