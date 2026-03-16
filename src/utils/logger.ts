import { env } from "@config/env.js";
import pino from "pino";


const isProduction = env.NODE_ENV === "production";

const logger = pino({
    level: isProduction ? "info" : "debug",
    ...(isProduction
        ? {}
        : {
              transport: {
                  target: "pino-pretty",
                  options: {
                      colorize: true,
                      ignore: "pid,hostname",
                      translateTime: "HH:MM:ss Z",
                  },
              },
          }),
});
  
export { logger };
