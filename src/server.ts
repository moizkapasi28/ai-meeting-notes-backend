import { env } from "@config/env.js";
import { buildApp } from "./app.js";


async function start() {
  const app = buildApp();

  try {
    await app.listen({
      port: Number(env.PORT),
      host: "localhost"
    });

    console.log(`Server running on port ${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();