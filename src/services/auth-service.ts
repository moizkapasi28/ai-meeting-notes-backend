import { PrismaClient } from "@prisma/client";
import type { RegisterSchemaType } from "@/validations/auth-validations.js";
import { hashPassword } from "@/utils/helper.js";
import { ApiError } from "@/utils/api-error.js";

export class AuthService {
  constructor(private readonly prisma: PrismaClient) {}

  async getUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async registerUser(input: RegisterSchemaType) {
    const existing = await this.getUserByEmail(input.email);

    if (existing) {
      throw new ApiError(
        409,
        "USER_ALREADY_EXISTS",
        "User already exists with this email"
      );
    }

    const hashed = await hashPassword(input.password);

    const user = await this.prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password: hashed,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return user;
  }
}

// Prefer constructing AuthService where you have access
// to the Fastify Prisma instance (e.g. in controllers).