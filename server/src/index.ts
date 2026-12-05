// shonhe-dev server (long-lived: lokal / Render): listen + health loop.
// Pembuatan aplikasi Express tinggal di ./app.ts (dipakai juga oleh api/index.ts
// untuk Vercel Serverless Function).
import { config } from "./lib/config.js";
import { log } from "./lib/logger.js";
import { listProviders } from "./proxy/registry.js";
import { startHealthLoop } from "./health/checker.js";
import app from "./app.js";

app.listen(config.port, () => {
  log("info", "shonhe-dev berjalan", { port: config.port, env: config.nodeEnv, providers: listProviders().length });
  startHealthLoop();
});
