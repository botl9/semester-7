<script>
  import { onMount } from 'svelte';
  import { Chart, BarController, LinearScale, CategoryScale, BarElement, Title, Tooltip } from 'chart.js';

  Chart.register(BarController, LinearScale, CategoryScale, BarElement, Title, Tooltip);

  let { subjects } = $props();
  let canvas;
  let chart;

  onMount(() => {
    const labels = subjects.map(s => s.subject.code);
    const fullNames = subjects.map(s => s.subject.title);
    const data = subjects.map(s => s.cieTotal);

    chart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'CIE Total / 80',
          data,
          backgroundColor: data.map(v => v >= 60 ? '#008000' : v >= 40 ? '#808000' : '#ff0000'),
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
            text: 'CIE Progress by Subject',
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
              label: (item) => 'CIE Total: ' + item.raw + ' / 80',
            },
          },
        },
        scales: {
          x: {
            ticks: { font: { size: 10 } },
          },
          y: {
            beginAtZero: true,
            max: 80,
            ticks: { font: { size: 10 } },
          },
        },
      },
    });

    return () => chart?.destroy();
  });
</script>

<div class="win-box" style="padding:8px;">
  <canvas bind:this={canvas} style="height:200px;" />
</div>
