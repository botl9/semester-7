<script>
  import { onMount } from 'svelte';
  import AppWindow from './AppWindow.svelte';

  let content = $state('');
  let saveStatus = $state('Ready');
  let debounceTimer = $state(null);

  function loadContent() {
    try {
      const saved = localStorage.getItem('notepad-content');
      if (saved !== null) content = saved;
    } catch {}
  }

  function handleInput() {
    saveStatus = 'Unsaved';
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      try {
        localStorage.setItem('notepad-content', content);
        saveStatus = 'Saved';
      } catch {}
    }, 500);
  }

  function newFile() {
    if (content.trim() && saveStatus === 'Unsaved') {
      if (!confirm('Save changes to Untitled?')) return;
      saveContent();
    }
    content = '';
    saveStatus = 'Ready';
    try { localStorage.removeItem('notepad-content'); } catch {}
  }

  function saveContent() {
    try {
      localStorage.setItem('notepad-content', content);
      saveStatus = 'Saved';
    } catch {}
  }

  function getLineCount() {
    if (!content) return 1;
    return content.split('\n').length;
  }

  onMount(loadContent);
</script>

<AppWindow title="Notepad - Untitled" width="440px" icon="/win95-logo.png" appName="notepad">
  <div style="border-bottom:1px solid #d4d0c8;background:#ece9d8;padding:4px 8px;display:flex;gap:12px;font-size:11px;">
    <button type="button" onclick={newFile} style="background:none;border:none;padding:0;cursor:pointer;text-decoration:underline;color:#0000cc;font-family:inherit;font-size:inherit;">File</button>
    <button type="button" onclick={saveContent} style="background:none;border:none;padding:0;cursor:pointer;text-decoration:underline;color:#0000cc;font-family:inherit;font-size:inherit;">Save</button>
    <span style="color:#808080;">Edit</span>
    <span style="color:#808080;">Search</span>
    <span style="color:#808080;">Help</span>
  </div>
  <div style="padding:0;">
    <textarea
      bind:value={content}
      oninput={handleInput}
      style="width:100%;height:220px;border:none;border-bottom:1px solid #d4d0c8;padding:6px 8px;font-family:'Fixedsys','Courier New',monospace;font-size:12px;resize:none;outline:none;background:#ffffff;box-sizing:border-box;"
    ></textarea>
  </div>
  <div style="background:#ece9d8;border-top:1px solid #d4d0c8;padding:3px 8px;display:flex;justify-content:space-between;font-size:10px;color:#808080;">
    <span>{saveStatus}</span>
    <span>Ln {getLineCount()}</span>
  </div>
</AppWindow>
