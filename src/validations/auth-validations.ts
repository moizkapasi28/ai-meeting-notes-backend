import z from "zod";
import type { id } from "zod/v4/locales";

export const registerSchema = z.object({
  name: z.string().min(6).max(100),
  email: z.email(),
  password: z.string().min(6).max(100),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6).max(100),
});

export const googleAuthSchema = z.object({
  idToken: z.string(),
});

export type RegisterSchemaType = z.infer<typeof registerSchema>;
export type LoginSchemaType = z.infer<typeof loginSchema>;
export type GoogleAuthSchemaType = z.infer<typeof googleAuthSchema>;
