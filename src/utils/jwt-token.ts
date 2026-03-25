import type { FastifyJWTOptions } from "@fastify/jwt";

export const jwtOptions: FastifyJWTOptions = {
  secret: process.env.JWT_SECRET || "secret",
  sign: {
    expiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
    algorithm: "HS256",
  },
};
