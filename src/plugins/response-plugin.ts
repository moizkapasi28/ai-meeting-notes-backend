import fp from "fastify-plugin";
import type { FastifyInstance, FastifyPluginOptions, FastifyReply } from "fastify";

declare module "fastify" {
  interface FastifyReply {
    success<T>(data: T, message?: string, statusCode?: number): FastifyReply;
    fail(message: string, statusCode?: number, errors?: unknown): FastifyReply;
  }
}

const responsePlugin = async (fastify: FastifyInstance, _opts: FastifyPluginOptions) => {
  fastify.decorateReply(
    "success",
    function <T>(this: FastifyReply, data: T, message = "OK", statusCode = 200) {
      return this.status(statusCode).send({
        success: true,
        message,
        data,
      });
    },
  );

  fastify.decorateReply(
    "fail",
    function (this: FastifyReply, message: string, statusCode = 400, errors?: unknown) {
      return this.status(statusCode).send({
        success: false,
        message,
        errors,
      });
    },
  );
};

export default fp(responsePlugin);

