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
</script>

<div class="space-y-4">
  <input
    type="text"
    placeholder="Search subjects..."
    bind:value={query}
    class="w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
  />
  {#if filtered.length === 0}
    <p class="py-8 text-center text-sm text-muted">No subjects match "{query}"</p>
  {:else}
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {#each filtered as { subject, cie1, cie2, cieTotal, submittedCount, totalAssignments, testsAttended } (subject.id)}
        <a
          href={`/subjects/${subject.id}`}
          class="group rounded-xl border bg-white p-5 transition-all hover:shadow-sm hover:border-gray-300"
        >
          <div class="mb-3 flex items-start justify-between">
            <div>
              <span class="text-xs font-medium text-muted">{subject.code}</span>
              <h3 class="mt-0.5 text-sm font-medium text-primary group-hover:text-accent transition-colors">
                {subject.title}
              </h3>
            </div>
            <span class="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-muted">{subject.category}</span>
          </div>
          <div class="space-y-2.5">
            <div>
              <div class="mb-1 flex items-center justify-between text-xs">
                <span class="text-secondary">CIE</span>
                <span class="text-muted">{cieTotal}/80</span>
              </div>
              <div class="h-1.5 rounded-full bg-gray-100">
                <div
                  class="h-1.5 rounded-full bg-accent transition-all"
                  style={`width: ${(cieTotal / 80) * 100}%`}
                />
              </div>
            </div>
            <div class="flex gap-4 text-xs text-secondary">
              <span>Assignments: {submittedCount}/{totalAssignments}</span>
              <span>Tests: {testsAttended}</span>
            </div>
          </div>
        </a>
      {/each}
    </div>
  {/if}
</div>
