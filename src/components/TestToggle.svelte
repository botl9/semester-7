<script>
  let { test, subjectId } = $props();

  let attended = $state(test?.attended ?? false);
  let toggling = $state(false);
  let hasData = $state(!!test);

  function getTestNo() {
    return test?.testNo || '';
  }

  async function toggle() {
    toggling = true;
    const prev = attended;
    attended = !attended;
    if (!hasData && !test) {
      const testNo = prompt('Which test number? (1, 2, 3, optional_1, optional_2, optional_3)');
      if (!testNo) {
        attended = prev;
        toggling = false;
        return;
      }
      try {
        const res = await fetch('/tests/toggle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subjectId, testNo, attended: true }),
        });
        const data = await res.json();
        if (data.ok) {
          hasData = true;
        } else {
          attended = prev;
        }
      } catch {
        attended = prev;
      }
    } else {
      try {
        const res = await fetch('/tests/toggle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ testId: test.id, subjectId, attended }),
        });
        const data = await res.json();
        if (!data.ok) attended = prev;
      } catch {
        attended = prev;
      }
    }
    toggling = false;
  }
</script>

<button
  onclick={toggle}
  disabled={toggling}
  class="text-xs transition-colors {toggling ? 'text-muted' : attended ? 'text-accent hover:text-accent-hover' : 'text-muted hover:text-secondary'}"
>
  {toggling ? 'Saving...' : hasData && attended ? 'Mark absent' : hasData && !attended ? 'Mark attended' : '+ Log'}
</button>
