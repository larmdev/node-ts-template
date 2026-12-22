import { config, logger } from "@app/core";
import { buildApp } from "./app.js";

const app = await buildApp();

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, async () => {
    logger.info({ signal }, "shutting down");
    await app.close();
    process.exit(0);
  });
}

await app.listen({ port: config.PORT, host: "0.0.0.0" });
