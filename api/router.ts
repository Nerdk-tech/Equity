import { createRouter, publicQuery } from "./middleware.js";
import { applicationRouter } from "./routers/application.js";
import { settingsRouter } from "./routers/settings.js";
import { emailRouter } from "./routers/email.js";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  application: applicationRouter,
  settings: settingsRouter,
  email: emailRouter,
});

export type AppRouter = typeof appRouter;
