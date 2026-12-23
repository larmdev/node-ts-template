import type { Job } from "bullmq";
import { JOBS, isJobName, type JobData, type JobName } from "@app/queue";
import { handleExampleJob } from "./example.job.js";

type Handler<N extends JobName> = (data: JobData<N>, job: Job) => Promise<unknown>;

// TypeScript จะบังคับให้ทุก job ใน JOBS (packages/queue) ต้องมี handler ที่นี่
const handlers: { [N in JobName]: Handler<N> } = {
  example: handleExampleJob,
};

export async function processJob(job: Job) {
  if (!isJobName(job.name)) throw new Error(`No handler for job "${job.name}"`);

  // ตรวจข้อมูลซ้ำ เผื่อมี job ที่ไม่ได้มาจาก API (เช่น ส่งตรงเข้า Redis)
  const data = JOBS[job.name].parse(job.data);
  const handler = handlers[job.name] as Handler<JobName>;
  return handler(data, job);
}
