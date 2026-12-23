import { z } from "zod";

export const QUEUE_NAME = "default";

/**
 * นิยามของทุก job: ชื่อ job (key) -> schema ของข้อมูล
 * API ใช้ตรวจ input ก่อนส่งเข้า queue, worker ใช้ตรวจซ้ำก่อนประมวลผล
 */
export const JOBS = {
  example: z.object({
    message: z.string().min(1).max(1000),
  }),
} as const;

export type JobName = keyof typeof JOBS;
export type JobData<N extends JobName> = z.infer<(typeof JOBS)[N]>;

export function isJobName(name: string): name is JobName {
  return Object.hasOwn(JOBS, name);
}
