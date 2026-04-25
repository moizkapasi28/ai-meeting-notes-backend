import { env } from "@config/env.js";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export class GoogleService {
  async verifyToken(token: string) {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw new Error("Invalid google token");
    }

    return {
      googleId: payload.sub,
      name: payload.name,
      email: payload.email!,
      avatar: payload.picture,
    };
  }
}
