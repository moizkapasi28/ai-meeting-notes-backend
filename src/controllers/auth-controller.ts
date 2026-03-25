import { AuthService } from "@/services/auth-service.js";
import type {
  LoginSchemaType,
  RegisterSchemaType,
} from "@/validations/auth-validations.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import { TokenService } from "@/services/token-service.js";

export async function registerController(
  request: FastifyRequest<{ Body: RegisterSchemaType }>,
  reply: FastifyReply,
) {
  const tokenService = new TokenService(request.server);
  const authService = new AuthService(request.server.prisma, tokenService);
  const user = await authService.registerUser(request.body);

  return reply.success(user, "User registered successfully", 201);
}

export async function loginController(
  request: FastifyRequest<{ Body: LoginSchemaType }>,
  reply: FastifyReply,
) {
  const tokenService = new TokenService(request.server);
  const authService = new AuthService(request.server.prisma, tokenService);
  const result = await authService.loginUser(request.body);

  return reply.success(result, "Login successful");
}

export async function logoutController(
  _request: FastifyRequest,
  reply: FastifyReply,
) {
  return reply.success(null, "Logout endpoint placeholder");
}
