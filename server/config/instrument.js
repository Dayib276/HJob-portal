// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
 import * as Sentry from "@sentry/node"
Sentry.init({
    integrations: [Sentry.mongooseIntegration()],
  dsn: "https://64cf4a687f5cec417af5818b02aaf25e@o4510789402034176.ingest.us.sentry.io/4510795091214336",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});