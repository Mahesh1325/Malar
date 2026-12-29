import { Injectable, NotFoundException } from "@nestjs/common";
import type { Product } from "@prisma/client";
import { PrismaService } from "../database/prisma.service";

const toResponse = (p:Product) => ({
  id:p.id,collection:p.collection,category:p.category,name:[p.nameEn,p.nameTa],
  description:[p.descriptionEn,p.descriptionTa],unit:[p.unitEn,p.unitTa],
  price:p.pricePaise===null?null:p.pricePaise/100,images:p.images,sample:p.sample,
  ...(p.previewImages.length ? { previewImages:p.previewImages } : {})
});
@Injectable()
export class CatalogueService {
  constructor(private readonly db:PrismaService) {}
  async list() {
    const products=await this.db.product.findMany({where:{active:true,collection:{in:["gifts","bouquets","garlands"]}},orderBy:[{displayOrder:"asc"},{id:"asc"}]});
    return products.map(toResponse);
  }
  async find(id:string) {
    const product=await this.db.product.findFirst({where:{id,active:true,collection:{in:["gifts","bouquets","garlands"]}}});
    if(!product)throw new NotFoundException("Product not found");
    return toResponse(product);
  }
}

