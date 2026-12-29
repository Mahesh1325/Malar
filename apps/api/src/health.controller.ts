import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { PrismaService } from "./database/prisma.service";
@Controller("health")
export class HealthController {
  constructor(private readonly db:PrismaService) {}
  @Get()
  async check() {
    try {await this.db.$queryRaw`SELECT 1`;return {status:"ok",database:"connected"};}
    catch {throw new ServiceUnavailableException("Database unavailable");}
  }
}
