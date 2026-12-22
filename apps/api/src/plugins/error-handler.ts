import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { AppError } from "@app/core";

/** แปลง error ทุกชนิดให้เป็นรูปแบบ response เดียวกัน: { error: { code, message, details? } } */
export function errorHandler(
  error: FastifyError | Error,
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      error: { code: error.code, message: error.message, details: error.details },
    });
  }

  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: { code: "VALIDATION_ERROR", message: "Invalid input", details: error.issues },
    });
  }

  const statusCode = "statusCode" in error && error.statusCode ? error.statusCode : 500;
  if (statusCode >= 500) {
    request.log.error({ err: error }, "unhandled error");
    return reply.status(500).send({
      error: { code: "INTERNAL_ERROR", message: "Internal server error" },
    });
  }

  return reply.status(statusCode).send({
    error: { code: "REQUEST_ERROR", message: error.message },
  });
}
