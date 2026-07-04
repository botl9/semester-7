<script>
  import { onMount, tick } from 'svelte';
  import AppWindow from './AppWindow.svelte';

  let activeTab = $state('apps');
  let runningApps = $state([]);
  let selectedApp = $state(null);

  const appLabels = {
    calculator: 'Calculator',
    notepad: 'Notepad',
    aboutsystem: 'About System',
    cmd: 'Command Prompt',
    taskmgr: 'Task Manager',
    paint: 'Paint',
    welcome: 'semester 7',
  };

  function handleWindowOpen(e) {
    const name = e.detail;
    if (appLabels[name] && !runningApps.find(a => a.name === name)) {
      runningApps = [...runningApps, { name, label: appLabels[name] }];
    }
  }

  function handleWindowClose(e) {
    const name = e.detail;
    runningApps = runningApps.filter(a => a.name !== name);
    if (selectedApp === name) selectedApp = null;
  }

  function endTask() {
    if (!selectedApp) return;
    window.dispatchEvent(new CustomEvent('close-app', { detail: selectedApp }));
    selectedApp = null;
  }

  onMount(() => {
    // Seed currently open apps — welcome window is always shown initially
    runningApps = [{ name: 'welcome', label: appLabels.welcome }];

    window.addEventListener('window-open', handleWindowOpen);
    window.addEventListener('window-close', handleWindowClose);
    return () => {
      window.removeEventListener('window-open', handleWindowOpen);
      window.removeEventListener('window-close', handleWindowClose);
    };
  });
</script>

<AppWindow title="Windows Task Manager" width="420px" appName="taskmgr">
  <div style="background:#d4d0c8;font-family:'Tahoma','MS Sans Serif',sans-serif;font-size:11px;min-height:280px;display:flex;flex-direction:column;">
    <!-- Tabs -->
    <div style="display:flex;gap:0;padding:4px 4px 0;border-bottom:1px solid #808080;">
      <button
        onclick={() => activeTab = 'apps'}
        style="padding:3px 12px;font-size:11px;background:{activeTab === 'apps' ? '#d4d0c8' : '#c0c0c0'};border:1px solid #808080;border-bottom:{activeTab === 'apps' ? '1px solid #d4d0c8' : '1px solid #808080'};cursor:pointer;font-family:inherit;margin-bottom:-1px;"
      >Applications</button>
      <button
        onclick={() => activeTab = 'perf'}
        style="padding:3px 12px;font-size:11px;background:{activeTab === 'perf' ? '#d4d0c8' : '#c0c0c0'};border:1px solid #808080;border-bottom:{activeTab === 'perf' ? '1px solid #d4d0c8' : '1px solid #808080'};cursor:pointer;font-family:inherit;margin-bottom:-1px;"
      >Performance</button>
    </div>

    {#if activeTab === 'apps'}
      <div style="flex:1;padding:4px;display:flex;flex-direction:column;">
        <div style="background:#ffffff;border:1px inset;border-color:#808080 #ffffff #ffffff #808080;flex:1;overflow-y:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:11px;">
            <thead>
              <tr style="background:#c0c0c0;">
                <th style="padding:2px 6px;text-align:left;border-bottom:1px solid #808080;font-weight:normal;">Task</th>
              </tr>
            </thead>
            <tbody>
              {#if runningApps.length === 0}
                <tr>
                  <td style="padding:8px;color:#808080;text-align:center;">No tasks running</td>
                </tr>
              {:else}
                {#each runningApps as app}
                  <tr
                    class="task-row"
                    onclick={() => selectedApp = selectedApp === app.name ? null : app.name}
                    style="cursor:pointer;background:{selectedApp === app.name ? '#000080' : 'transparent'};color:{selectedApp === app.name ? '#ffffff' : '#000000'};"
                  >
                    <td style="padding:2px 6px;">{app.label}</td>
                  </tr>
                {/each}
              {/if}
            </tbody>
          </table>
        </div>
        <div style="display:flex;gap:4px;margin-top:4px;justify-content:flex-end;">
          <button
            onclick={endTask}
            disabled={!selectedApp}
            style="padding:3px 14px;font-size:11px;background:#c0c0c0;border:2px outset #ffffff;cursor:{selectedApp ? 'pointer' : 'default'};font-family:inherit;opacity:{selectedApp ? 1 : 0.5};"
          >End Task</button>
        </div>
      </div>
    {:else}
      <div style="flex:1;padding:8px;background:#ffffff;border:1px inset;border-color:#808080 #ffffff #ffffff #808080;margin:4px;font-size:11px;">
        <div style="margin-bottom:8px;font-weight:bold;color:#000080;">System Resources</div>
        <table style="width:100%;border-collapse:collapse;">
          <tbody>
            <tr>
              <td style="padding:2px 8px 2px 0;color:#808080;">CPU Cores</td>
              <td><strong>{typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 'N/A' : 'N/A'}</strong></td>
            </tr>
            <tr>
              <td style="padding:2px 8px 2px 0;color:#808080;">Platform</td>
              <td><strong>{typeof navigator !== 'undefined' ? navigator.platform || 'N/A' : 'N/A'}</strong></td>
            </tr>
            <tr>
              <td style="padding:2px 8px 2px 0;color:#808080;">User Agent</td>
              <td style="word-break:break-all;font-size:10px;"><strong>{typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A'}</strong></td>
            </tr>
            <tr>
              <td style="padding:2px 8px 2px 0;color:#808080;">Running Tasks</td>
              <td><strong>{runningApps.length}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    {/if}

    <div style="border-top:1px solid #808080;padding:3px 8px;font-size:10px;color:#808080;display:flex;justify-content:space-between;">
      <span>Processes: {runningApps.length}</span>
      <span>CPU Usage: N/A</span>
    </div>
  </div>
</AppWindow>

<style>
  :global(.task-row:hover) {
    background: #000080 !important;
    color: #ffffff !important;
    cursor: pointer;
  }
</style>
