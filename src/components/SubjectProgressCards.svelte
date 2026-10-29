<script>
  import { onMount } from 'svelte';
  import Fuse from 'fuse.js';

  let subjects = $state([]);
  let loading = $state(true);
  let query = $state('');

  let fuse = $derived(new Fuse(subjects, {
    keys: ['subject.title', 'subject.code'],
    threshold: 0.4,
  }));

  let filtered = $derived(
    query
      ? fuse.search(query).map((r) => r.item)
      : subjects
  );

  onMount(async () => {
    try {
      const res = await fetch('/api/subject-progress');
      subjects = await res.json();
    } catch {
      // Keep empty on error
    }
    loading = false;
  });

  function pct(value, max) {
    return Math.min((value / max) * 100, 100);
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

  {#if loading}
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;">
      {#each Array(6) as _}
        <div class="win-box" style="padding:8px;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:8px;">
            <div style="flex:1;">
              <div style="height:10px;width:60px;background:#d4d0c8;margin-bottom:4px;"></div>
              <div style="height:14px;width:160px;background:#d4d0c8;"></div>
            </div>
            <div style="height:14px;width:40px;background:#d4d0c8;"></div>
          </div>
          <div style="margin-bottom:4px;">
            <div style="height:8px;width:30px;background:#d4d0c8;margin-bottom:3px;"></div>
            <div style="height:8px;background:#d4d0c8;border:2px inset;border-color:#808080 #ffffff #ffffff #808080;">
              <div style="height:100%;width:0%;background:#d4d0c8;"></div>
            </div>
          </div>
          <div style="display:flex;gap:12px;margin-top:6px;">
            <div style="height:11px;width:80px;background:#d4d0c8;"></div>
            <div style="height:11px;width:60px;background:#d4d0c8;"></div>
          </div>
        </div>
      {/each}
    </div>
  {:else if filtered.length === 0}
    <p style="padding:24px 0;text-align:center;font-size:12px;color:#808080;">
      {query ? `No subjects match "${query}"` : 'No data loaded'}
    </p>
  {:else}
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;">
      {#each filtered as { subject, cieComponent, bestAssignAvg, bestTestAvg, internalTotal, thing1, thing2 } (subject.id)}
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
              <span style="color:#808080;">{cieComponent}/20</span>
            </div>
            <div style="height:8px;background:#d4d0c8;border:2px inset;border-color:#808080 #ffffff #ffffff #808080;">
              <div
                style={`height:100%;width:${pct(cieComponent, 20)}%;background:#000080;`}
              />
            </div>
          </div>
          <div style="display:flex;gap:12px;font-size:11px;color:#000000;margin-top:6px;">
            <span>AT: {bestAssignAvg}/10</span>
            <span>ST: {bestTestAvg}/10</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#000000;margin-top:4px;padding-top:4px;border-top:1px dotted #808080;">
            <span style="font-weight:bold;">Internal Total</span>
            <span style="font-weight:bold;">{internalTotal}/40</span>
          </div>
          <div style="font-size:10px;color:#808080;margin-top:2px;">
            T1 {thing1?.filled ? thing1.total.toFixed(1) : '—'} · T2 {thing2?.filled ? thing2.total.toFixed(1) : '—'}
          </div>
        </a>
      {/each}
    </div>
  {/if}
</div>
