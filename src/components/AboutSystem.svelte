<script>
  import { onMount } from 'svelte';
  import AppWindow from './AppWindow.svelte';

  let os = $state('Unknown');
  let browser = $state('Unknown');
  let platform = $state('Unknown');
  let screenRes = $state('Unknown');
  let lang = $state('Unknown');
  let userAgent = $state('');

  function detectBrowser(ua) {
    if (ua.includes('Firefox')) return 'Mozilla Firefox';
    if (ua.includes('Edg')) return 'Microsoft Edge';
    if (ua.includes('Chrome')) return 'Google Chrome';
    if (ua.includes('Safari')) return 'Apple Safari';
    return 'Unknown';
  }

  function detectOS(ua) {
    if (ua.includes('Windows NT 10.0')) return 'Windows 10';
    if (ua.includes('Windows NT 11.0')) return 'Windows 11';
    if (ua.includes('Windows NT 6.3')) return 'Windows 8.1';
    if (ua.includes('Windows NT 6.1')) return 'Windows 7';
    if (ua.includes('Windows')) return 'Windows';
    if (ua.includes('Mac OS X')) return 'macOS';
    if (ua.includes('iPhone')) return 'iOS';
    if (ua.includes('iPad')) return 'iPadOS';
    if (ua.includes('Android')) return 'Android';
    if (ua.includes('Linux')) return 'Linux';
    return 'Unknown';
  }

  function detectPlatform(ua) {
    if (ua.includes('Win64') || ua.includes('Windows')) return 'x86_64';
    if (ua.includes('Mac')) return 'Apple Silicon / x86_64';
    if (ua.includes('Linux arm')) return 'ARM';
    if (ua.includes('Linux')) return 'x86_64 / ARM';
    return 'Unknown';
  }

  function init() {
    const ua = navigator.userAgent;
    userAgent = ua;
    browser = detectBrowser(ua);
    os = detectOS(ua);
    platform = detectPlatform(ua);
    screenRes = screen.width + ' x ' + screen.height;
    lang = navigator.language;
  }

  onMount(init);
</script>

<AppWindow title="About System" width="360px" icon="/win95-logo.png" appName="aboutsystem">
  <div style="padding:12px 14px;font-size:12px;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #d4d0c8;">
      <div style="width:40px;height:40px;background:#000080;border:2px outset #ffffff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:#ffffff;flex-shrink:0;">S7</div>
      <div>
        <div style="font-weight:bold;font-size:14px;color:#000080;">Semester 7</div>
        <div style="font-size:11px;color:#808080;">Version 1.0</div>
      </div>
    </div>

    <table style="width:100%;border-collapse:collapse;font-size:11px;">
      <tbody>
        <tr>
          <td style="padding:3px 6px 3px 0;color:#808080;white-space:nowrap;width:90px;">Operating System</td>
          <td style="padding:3px 0;"><strong>{os}</strong></td>
        </tr>
        <tr>
          <td style="padding:3px 6px 3px 0;color:#808080;white-space:nowrap;">Browser</td>
          <td style="padding:3px 0;"><strong>{browser}</strong></td>
        </tr>
        <tr>
          <td style="padding:3px 6px 3px 0;color:#808080;white-space:nowrap;">Platform</td>
          <td style="padding:3px 0;"><strong>{platform}</strong></td>
        </tr>
        <tr>
          <td style="padding:3px 6px 3px 0;color:#808080;white-space:nowrap;">Screen</td>
          <td style="padding:3px 0;"><strong>{screenRes}</strong></td>
        </tr>
        <tr>
          <td style="padding:3px 6px 3px 0;color:#808080;white-space:nowrap;">Language</td>
          <td style="padding:3px 0;"><strong>{lang}</strong></td>
        </tr>
      </tbody>
    </table>

    <div style="margin-top:10px;padding-top:8px;border-top:1px solid #d4d0c8;font-size:10px;color:#808080;text-align:center;">
      Built with Astro 5 &amp; Svelte 5
    </div>
  </div>
</AppWindow>
