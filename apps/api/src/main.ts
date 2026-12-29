import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";

async function bootstrap() {
  if(existsSync(".env"))loadEnvFile(".env");
  if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is required");
  const app=await NestFactory.create(AppModule);
  app.setGlobalPrefix("api");
  app.enableShutdownHooks();
  await app.listen(Number(process.env.PORT ?? 3001));
}
bootstrap().catch(error=>{console.error(error);process.exitCode=1;});
