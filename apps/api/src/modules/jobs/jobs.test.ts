import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { JobQueue } from "@app/queue";
import { buildApp } from "../../app.js";

const fakeQueue = {
  add: vi.fn(),
  getJob: vi.fn(),
};

describe("jobs module", () => {
  let app: Awaited<ReturnType<typeof buildApp>>;

  beforeAll(async () => {
    app = await buildApp({ queue: fakeQueue as unknown as JobQueue });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("POST /jobs/example enqueues a job and returns 202", async () => {
    fakeQueue.add.mockResolvedValue({ id: "42" });

    const res = await app.inject({
      method: "POST",
      url: "/jobs/example",
      payload: { message: "hello" },
    });

    expect(res.statusCode).toBe(202);
    expect(res.json()).toEqual({ jobId: "42" });
    expect(fakeQueue.add).toHaveBeenCalledWith("example", { message: "hello" }, undefined);
  });

  it("POST /jobs/example rejects invalid body with 400", async () => {
    const res = await app.inject({ method: "POST", url: "/jobs/example", payload: {} });

    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe("VALIDATION_ERROR");
    expect(fakeQueue.add).not.toHaveBeenCalled();
  });

  it("GET /jobs/:id returns the job status", async () => {
    fakeQueue.getJob.mockResolvedValue({
      id: "42",
      name: "example",
      attemptsMade: 1,
      data: { message: "hello" },
      returnvalue: { length: 5 },
      failedReason: undefined,
      getState: vi.fn().mockResolvedValue("completed"),
    });

    const res = await app.inject({ method: "GET", url: "/jobs/42" });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ id: "42", state: "completed", result: { length: 5 } });
  });

  it("GET /jobs/:id returns 404 for unknown job", async () => {
    fakeQueue.getJob.mockResolvedValue(undefined);

    const res = await app.inject({ method: "GET", url: "/jobs/nope" });

    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe("NOT_FOUND");
  });
});
