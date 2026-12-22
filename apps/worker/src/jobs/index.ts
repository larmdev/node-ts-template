import type { Job } from "bullmq";
import { EXAMPLE_JOB, handleExampleJob } from "./example.job.js";

// เพิ่ม job ใหม่โดยสร้างไฟล์ *.job.ts แล้วลงทะเบียนที่นี่
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handlers: Record<string, (job: Job<any>) => Promise<unknown>> = {
  [EXAMPLE_JOB]: handleExampleJob,
};

export async function processJob(job: Job) {
  const handler = handlers[job.name];
  if (!handler) throw new Error(`No handler for job "${job.name}"`);
  return handler(job);
}
