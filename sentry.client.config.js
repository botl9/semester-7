import * as Sentry from "@sentry/astro";

Sentry.init({
  dsn: "https://cafe89e2a06cd582744d2a1c6047218d@o4510880614776832.ingest.de.sentry.io/4511664018358352",
  dataCollection: {
    // userInfo: false,
    // httpBodies: [],
  },
  enableLogs: true,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 0,
});
