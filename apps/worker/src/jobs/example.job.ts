import type { Job } from "bullmq";
import { logger } from "@app/core";

export const EXAMPLE_JOB = "example";

export interface ExampleJobData {
  message: string;
}

export async function handleExampleJob(job: Job<ExampleJobData>) {
  logger.info({ jobId: job.id, message: job.data.message }, "example job processed");
}
