import type { FastifyPluginAsync } from "fastify";
import { JOBS } from "@app/queue";
import { jobParamsSchema } from "./jobs.schema.js";
import { enqueueExample, getJobStatus } from "./jobs.service.js";

export const jobsRoutes: FastifyPluginAsync = async (app) => {
  // ส่ง job เข้า queue แล้วตอบทันที (worker จะประมวลผลทีหลัง)
  app.post("/example", async (request, reply) => {
    const data = JOBS.example.parse(request.body);
    const result = await enqueueExample(app.queue, data);
    return reply.status(202).send(result);
  });

  // ดูสถานะของ job: waiting | active | completed | failed | delayed
  app.get("/:id", async (request) => {
    const { id } = jobParamsSchema.parse(request.params);
    return getJobStatus(app.queue, id);
  });
};
