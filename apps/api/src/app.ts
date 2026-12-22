import Fastify from "fastify";
import { logger } from "@app/core";
import { errorHandler } from "./plugins/error-handler.js";
import { healthRoutes } from "./modules/health/health.route.js";

/** สร้าง app โดยยังไม่ listen เพื่อให้ test ด้วย app.inject() ได้ */
export async function buildApp() {
  const app = Fastify({ loggerInstance: logger });

  app.setErrorHandler(errorHandler);

  // ลงทะเบียนแต่ละ module ที่นี่
  await app.register(healthRoutes, { prefix: "/health" });

  return app;
}
