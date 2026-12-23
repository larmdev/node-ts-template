import { AppError } from "@app/core";
import { enqueue, type JobData, type JobQueue } from "@app/queue";
import type { EnqueueResponse, JobStatusResponse } from "./jobs.schema.js";

export async function enqueueExample(
  queue: JobQueue,
  data: JobData<"example">,
): Promise<EnqueueResponse> {
  const job = await enqueue(queue, "example", data);
  return { jobId: String(job.id) };
}

export async function getJobStatus(queue: JobQueue, id: string): Promise<JobStatusResponse> {
  const job = await queue.getJob(id);
  if (!job) throw AppError.notFound(`Job ${id} not found`);

  return {
    id: String(job.id),
    name: job.name,
    state: await job.getState(),
    attemptsMade: job.attemptsMade,
    data: job.data,
    result: job.returnvalue,
    failedReason: job.failedReason,
  };
}
