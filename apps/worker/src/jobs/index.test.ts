import { describe, expect, it, vi } from "vitest";
import type { Job } from "bullmq";
import { processJob } from "./index.js";

vi.mock("node:timers/promises", () => ({ setTimeout: vi.fn().mockResolvedValue(undefined) }));

function fakeJob(name: string, data: unknown) {
  return { id: "1", name, data, updateProgress: vi.fn() } as unknown as Job;
}

describe("processJob", () => {
  it("runs the example handler and returns its result", async () => {
    const result = await processJob(fakeJob("example", { message: "hello" }));
    expect(result).toMatchObject({ echo: "hello", length: 5 });
  });

  it("rejects invalid data", async () => {
    await expect(processJob(fakeJob("example", { message: "" }))).rejects.toThrow();
  });

  it("rejects unknown job names", async () => {
    await expect(processJob(fakeJob("unknown", {}))).rejects.toThrow(/No handler/);
  });
});
