import { z } from "zod";

export const jobParamsSchema = z.object({
  id: z.string().min(1),
});

export interface EnqueueResponse {
  jobId: string;
}

export interface JobStatusResponse {
  id: string;
  name: string;
  state: string;
  attemptsMade: number;
  data: unknown;
  result: unknown;
  failedReason?: string;
}
