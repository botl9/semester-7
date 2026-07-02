import * as Sentry from "@sentry/astro";

Sentry.init({
  dsn: "https://296489204d09d0b332f5cc7c746cba1e@o4510880614776832.ingest.de.sentry.io/4511664061677648",
  dataCollection: {
    // userInfo: false,
    // httpBodies: [],
  },
  enableLogs: true,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 0,
});
