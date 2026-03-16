import type {FastifyPluginAsync,FastifyInstance,FastifyPluginOptions} from "fastify"
import {PrismaClient} from '@prisma/client'
import fp from "fastify-plugin"
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "@config/env.js";


declare module 'fastify' {
 interface FastifyInstance {
     prisma:PrismaClient
 }
}

const dbPlugin : FastifyPluginAsync = async(fastify:FastifyInstance,opts:FastifyPluginOptions) => {
  const adapter = new PrismaPg({connectionString:env.DATABASE_URL})

  const prisma = new PrismaClient({adapter})
  await prisma.$connect()

  fastify.decorate("prisma",prisma)

  fastify.addHook("onClose", async(instance:FastifyInstance)=>{
    await instance.prisma.$disconnect()
  })
}

export default fp(dbPlugin)