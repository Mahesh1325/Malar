import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { CatalogueService } from "./catalogue.service";
import { CatalogueController } from "./catalogue.controller";
@Module({imports:[DatabaseModule],providers:[CatalogueService],controllers:[CatalogueController]})
export class CatalogueModule {}
