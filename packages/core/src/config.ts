import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
  REDIS_URL: z.string().url().default("redis://localhost:6379"),
});

export type Config = z.infer<typeof schema>;

// ตรวจ env ตั้งแต่เริ่มโปรแกรม ถ้าผิดหรือขาดจะ throw ทันที (fail fast)
export const config: Config = schema.parse(process.env);
