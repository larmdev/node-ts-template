import fp from "fastify-plugin";
import { createQueue, type JobQueue } from "@app/queue";

declare module "fastify" {
  interface FastifyInstance {
    queue: JobQueue;
  }
}

export interface QueuePluginOptions {
  /** ถ้าส่งมาจะใช้ตัวนี้ (เช่น queue ปลอมตอน test) ถ้าไม่ส่งจะสร้างใหม่และปิดให้ตอน app.close() */
  queue?: JobQueue;
}

export const queuePlugin = fp<QueuePluginOptions>(
  async (app, opts) => {
    if (opts.queue) {
      app.decorate("queue", opts.queue);
      return;
    }

    const created = createQueue();
    app.decorate("queue", created.queue);
    app.addHook("onClose", created.close);
  },
  { name: "queue" },
);
