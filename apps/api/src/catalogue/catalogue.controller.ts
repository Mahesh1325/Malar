import { Controller, Get, Param } from "@nestjs/common";
import { CatalogueService } from "./catalogue.service";
@Controller("products")
export class CatalogueController {
  constructor(private readonly catalogue:CatalogueService) {}
  @Get() list() {return this.catalogue.list();}
  @Get(":id") find(@Param("id") id:string) {return this.catalogue.find(id);}
}
