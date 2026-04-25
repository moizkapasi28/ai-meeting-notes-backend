import { registerSchema } from "@/validations/auth-validations.js";
import { type FastifyInstance, type FastifyPluginOptions } from "fastify";
import {
  googleAuthController,
  loginController,
  logoutController,
  registerController,
} from "@/controllers/auth-controller.js";

const authRoutes = async (
  app: FastifyInstance,
  _opts: FastifyPluginOptions,
) => {
  app.post(
    "/register",
    {
      schema: {
        body: registerSchema,
      },
    },
    registerController,
  );

  app.post("/login", loginController);

  app.post("/logout", logoutController);

  app.post("/google", googleAuthController);
};

export default authRoutes;
