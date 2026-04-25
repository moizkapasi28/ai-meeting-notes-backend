import { env } from "@config/env.js";
import type { FastifyJWTOptions } from "@fastify/jwt";

export const jwtOptions: FastifyJWTOptions = {
  secret: env.JWT_SECRET,
  sign: {
    expiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
    algorithm: "HS256",
  },
};
