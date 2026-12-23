import { setTimeout as sleep } from "node:timers/promises";
import type { Job } from "bullmq";
import { logger } from "@app/core";
import type { JobData } from "@app/queue";

export async function handleExampleJob(data: JobData<"example">, job: Job) {
  logger.info({ jobId: job.id, message: data.message }, "example job started");

  // จำลองงานที่ใช้เวลา จะได้เห็นสถานะ "active" ตอนเรียก GET /jobs/:id
  await sleep(2000);
  await job.updateProgress(100);

  // ค่าที่ return จะถูกเก็บเป็นผลลัพธ์ของ job (ดูได้จาก GET /jobs/:id -> result)
  return {
    echo: data.message,
    length: data.message.length,
    processedAt: new Date().toISOString(),
  };
}
