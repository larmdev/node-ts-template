import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { JobQueue } from "@app/queue";
import { buildApp } from "../../app.js";
import { healthResponseSchema } from "./health.schema.js";

describe("GET /health", () => {
  let app: Awaited<ReturnType<typeof buildApp>>;

  beforeAll(async () => {
    app = await buildApp({ queue: {} as JobQueue });
  });

  afterAll(async () => {
    await app.close();
  });

  it("returns ok", async () => {
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    expect(healthResponseSchema.parse(res.json()).status).toBe("ok");
  });

  it("returns a formatted error for unknown routes", async () => {
    const res = await app.inject({ method: "GET", url: "/nope" });
    expect(res.statusCode).toBe(404);
  });
});
