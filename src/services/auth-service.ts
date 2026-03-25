import { ApiError } from "@/utils/api-error.js";
import { comparePassword, hashPassword } from "@/utils/helper.js";
import type {
  LoginSchemaType,
  RegisterSchemaType,
} from "@/validations/auth-validations.js";
import { PrismaClient } from "@prisma/client";
import type { TokenService } from "@/services/token-service.js";

export class AuthService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly tokenService: TokenService,
  ) {}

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
        "User already exists with this email",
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

  async loginUser(input: LoginSchemaType) {
    const user = await this.getUserByEmail(input.email);

    if (!user) {
      throw new ApiError(
        401,
        "INVALID_CREDENTIALS",
        "Invalid email or password",
      );
    }

    const isValid = await comparePassword(user.password, input.password);

    if (!isValid) {
      throw new ApiError(
        401,
        "INVALID_CREDENTIALS",
        "Invalid email or password",
      );
    }

    const token = this.tokenService.signUserAccessToken({
      id: user.id,
      email: user.email,
    });

    // Never return password hashes to clients.
    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    };
  }
}
