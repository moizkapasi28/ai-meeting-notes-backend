import type { FastifyInstance } from "fastify";

export type AccessTokenPayload = {
  sub: string;
  email: string;
};

export class TokenService {
  constructor(private readonly fastify: FastifyInstance) {}

  async signAccessToken(payload: AccessTokenPayload): Promise<string> {
    return this.fastify.jwt.sign(payload);
  }

  async signUserAccessToken(user: {
    id: string;
    email: string;
  }): Promise<string> {
    return this.signAccessToken({ sub: user.id, email: user.email });
  }

  async verifyAccessToken(token: string): Promise<AccessTokenPayload> {
    return this.fastify.jwt.verify(token) as AccessTokenPayload;
  }

  /**
   * Extracts a `Bearer <token>` value from a typical Authorization header.
   * Returns `null` when the header is missing or malformed.
   */
  async extractBearerToken(
    authorization?: string | null,
  ): Promise<string | null> {
    if (!authorization) return null;

    const [scheme, token] = authorization.split(" ");
    if (scheme !== "Bearer" || !token) return null;
    return token;
  }
}
