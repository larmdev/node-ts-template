import type { HealthResponse } from "./health.schema.js";

export function getHealth(): HealthResponse {
  return {
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  };
}
