import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";

import { AuthRoutes } from "./routes/index.js";
import dbPlugin from "./plugins/db-plugin.js";
import responsePlugin from "./plugins/response-plugin.js";
import { ApiError } from "@/utils/api-error.js";
import jwt from "@fastify/jwt";
import { jwtOptions } from "./utils/jwt-token.js";

export const buildApp = () => {
  const app: FastifyInstance = Fastify({
    logger: {
      level: "info",
      transport: {
        target: "pino-pretty",
        options: {
          translateTime: "HH:MM:ss Z",
          ignore: "pid,hostname",
        },
      },
    },
  }).withTypeProvider<ZodTypeProvider>();

  app.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });
  app.register(helmet);
  app.register(dbPlugin);
  app.register(responsePlugin);
  app.register(jwt, jwtOptions);

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.register(AuthRoutes, { prefix: "/auth" });

  app.setErrorHandler(function (error, request, reply) {
    const err = error as any;

    // Validation errors from fastify-type-provider-zod
    if ("validation" in err && Array.isArray(err.validation)) {
      const validationIssue = err.validation as {
        instancePath: string;
        message: string;
      }[];

      const errors = validationIssue.map((issue) => ({
        field: issue.instancePath.startsWith("/")
          ? issue.instancePath.substring(1)
          : issue.instancePath,
        message: issue.message,
      }));

      return reply.fail("Please pass all required fields.", 422, errors);
    }

    // Domain / API errors thrown from services or controllers
    if (error instanceof ApiError) {
      return reply.fail(error.message, error.statusCode, {
        code: error.code,
        details: error.details,
      });
    }

    request.log.error(err);
    return reply.fail("Internal server error", 500);
  });

  app.get("/health", async () => {
    return { status: "ok" };
  });

  return app;
};
