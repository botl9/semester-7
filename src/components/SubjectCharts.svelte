<script>
  import { onMount } from 'svelte';
  import { Chart, BarController, LinearScale, CategoryScale, BarElement, Title, Tooltip } from 'chart.js';

  Chart.register(BarController, LinearScale, CategoryScale, BarElement, Title, Tooltip);

  let canvas;
  let chart;
  let subjects = $state([]);
  let loading = $state(true);

  onMount(async () => {
    try {
      const res = await fetch('/api/subject-progress');
      subjects = await res.json();
    } catch {
      // Keep empty
    }
    loading = false;

    if (subjects.length === 0) return;

    const labels = subjects.map(s => s.subject.code);
    const fullNames = subjects.map(s => s.subject.title);
    const data = subjects.map(s => s.cieComponent);

    chart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'CIE Component / 20',
          data,
          backgroundColor: data.map(v => v >= 15 ? '#008000' : v >= 10 ? '#808000' : '#ff0000'),
          borderColor: '#000000',
          borderWidth: 1,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'CIE Component by Subject',
            font: { size: 13 },
          },
          legend: {
            labels: { font: { size: 11 } },
          },
          tooltip: {
            callbacks: {
              title: (items) => {
                const i = items[0].dataIndex;
                return fullNames[i] + ' (' + labels[i] + ')';
              },
              label: (item) => 'CIE Component: ' + item.raw + ' / 20',
            },
          },
        },
        scales: {
          x: {
            ticks: { font: { size: 10 } },
          },
          y: {
            beginAtZero: true,
            max: 20,
            ticks: { font: { size: 10 } },
          },
        },
      },
    });

    return () => chart?.destroy();
  });
</script>

<div class="win-box" style="padding:8px;">
  {#if loading}
    <div style="height:200px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#808080;">Loading chart...</div>
  {:else}
    <canvas bind:this={canvas} style="height:200px;" />
  {/if}
</div>
