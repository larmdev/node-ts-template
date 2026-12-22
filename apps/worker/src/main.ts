import { Worker } from "bullmq";
import { Redis } from "ioredis";
import { config, logger } from "@app/core";
import { processJob } from "./jobs/index.js";

export const QUEUE_NAME = "default";

// BullMQ ต้องการ maxRetriesPerRequest: null สำหรับ worker
const connection = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });

const worker = new Worker(QUEUE_NAME, processJob, { connection, concurrency: 5 });

worker.on("completed", (job) => logger.info({ jobId: job.id, name: job.name }, "job completed"));
worker.on("failed", (job, err) =>
  logger.error({ jobId: job?.id, name: job?.name, err }, "job failed"),
);

logger.info({ queue: QUEUE_NAME }, "worker started");

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, async () => {
    logger.info({ signal }, "shutting down");
    await worker.close();
    await connection.quit();
    process.exit(0);
  });
}
