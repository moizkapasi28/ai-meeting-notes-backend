import type { FastifyReply, FastifyRequest } from "fastify";
import type { RegisterSchemaType } from "@/validations/auth-validations.js";
import { AuthService } from "@/services/auth-service.js";

export async function registerController(
  request: FastifyRequest<{ Body: RegisterSchemaType }>,
  reply: FastifyReply,
) {
  const authService = new AuthService(request.server.prisma);
  const user = await authService.registerUser(request.body);

  return reply.success(user, "User registered successfully", 201);
}

export async function loginController(_request: FastifyRequest, reply: FastifyReply) {
  return reply.success(null, "Login endpoint placeholder");
}

export async function logoutController(_request: FastifyRequest, reply: FastifyReply) {
  return reply.success(null, "Logout endpoint placeholder");
}

