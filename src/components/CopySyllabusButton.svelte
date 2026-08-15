<script lang="ts">
  interface Unit {
    unitNo: number;
    title: string;
    topics: string[];
  }

  interface Phase {
    phaseNo: number;
    title: string;
    timeline: string;
    goal: string;
    deliverables: string[];
  }

  let { subjectTitle, subjectCode, units = [], experiments = [], phases = [] }: {
    subjectTitle: string;
    subjectCode: string;
    units: Unit[];
    experiments: string[];
    phases: Phase[];
  } = $props();

  let copied = $state(false);

  function formatSyllabus(): string {
    const lines: string[] = [];
    lines.push(`# ${subjectTitle} (${subjectCode})`);
    lines.push('');

    if (experiments.length > 0) {
      lines.push('## Experiments');
      lines.push('');
      experiments.forEach((exp, i) => {
        lines.push(`${i + 1}. ${exp}`);
      });
    } else if (phases.length > 0) {
      const sorted = [...phases].sort((a, b) => a.phaseNo - b.phaseNo);
      sorted.forEach((phase) => {
        lines.push(`## Phase ${phase.phaseNo}: ${phase.title} (${phase.timeline})`);
        lines.push('');
        lines.push(phase.goal);
        lines.push('');
        phase.deliverables.forEach((d) => {
          lines.push(`- ${d}`);
        });
        lines.push('');
      });
    } else if (units.length > 0) {
      const sorted = [...units].sort((a, b) => a.unitNo - b.unitNo);
      sorted.forEach((unit) => {
        lines.push(`## Unit ${unit.unitNo}: ${unit.title}`);
        lines.push('');
        unit.topics.forEach((topic) => {
          lines.push(`- ${topic}`);
        });
        lines.push('');
      });
    }

    return lines.join('\n').trim() + '\n';
  }

  async function copyToClipboard() {
    try {
      const md = formatSyllabus();
      await navigator.clipboard.writeText(md);
      copied = true;
      setTimeout(() => { copied = false; }, 2000);
    } catch {
      // fallback
      const textarea = document.createElement('textarea');
      textarea.value = formatSyllabus();
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      copied = true;
      setTimeout(() => { copied = false; }, 2000);
    }
  }
</script>

<button
  class="win-button"
  style="font-size:11px;padding:2px 8px;white-space:nowrap;"
  onclick={copyToClipboard}
>
  {copied ? '✓ Copied!' : '📋 Copy Syllabus'}
</button>
