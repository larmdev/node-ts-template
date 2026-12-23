import { Queue, type JobsOptions } from "bullmq";
import { Redis } from "ioredis";
import { config, logger } from "@app/core";
import { JOBS, QUEUE_NAME, type JobData, type JobName } from "./jobs.js";

export type JobQueue = Queue;

/** สร้าง Queue ฝั่ง producer (เช่น API) พร้อมฟังก์ชันปิด connection */
export function createQueue() {
  const connection = new Redis(config.REDIS_URL);
  connection.on("error", (err) => logger.error({ err }, "queue redis error"));

  const queue = new Queue(QUEUE_NAME, {
    connection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: "exponential", delay: 1000 },
      // จำกัดจำนวน job ที่เก็บไว้ ไม่ให้ Redis โตไม่หยุด
      removeOnComplete: 1000,
      removeOnFail: 5000,
    },
  });

  return {
    queue,
    close: async () => {
      await queue.close();
      await connection.quit();
    },
  };
}

/** ตรวจข้อมูลด้วย schema ของ job นั้นแล้วส่งเข้า queue (ข้อมูลผิดจะ throw ZodError) */
export async function enqueue<N extends JobName>(
  queue: JobQueue,
  name: N,
  data: JobData<N>,
  opts?: JobsOptions,
) {
  const parsed = JOBS[name].parse(data);
  return queue.add(name, parsed, opts);
}
