import Fastify from "fastify";
import { logger } from "@app/core";
import type { JobQueue } from "@app/queue";
import { errorHandler } from "./plugins/error-handler.js";
import { queuePlugin } from "./plugins/queue.js";
import { healthRoutes } from "./modules/health/health.route.js";
import { jobsRoutes } from "./modules/jobs/jobs.route.js";

export interface BuildAppOptions {
  /** ส่ง queue ปลอมเข้ามาตอน test เพื่อไม่ต้องต่อ Redis จริง */
  queue?: JobQueue;
}

/** สร้าง app โดยยังไม่ listen เพื่อให้ test ด้วย app.inject() ได้ */
export async function buildApp(options: BuildAppOptions = {}) {
  const app = Fastify({ loggerInstance: logger });

  app.setErrorHandler(errorHandler);
  await app.register(queuePlugin, { queue: options.queue });

  // ลงทะเบียนแต่ละ module ที่นี่
  await app.register(healthRoutes, { prefix: "/health" });
  await app.register(jobsRoutes, { prefix: "/jobs" });

  return app;
}
