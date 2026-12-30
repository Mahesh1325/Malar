import { PrismaClient, type Collection } from "@prisma/client";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const prisma = new PrismaClient();
type SeedProduct = { id:string;collection:Collection;category:string;name:string[];description:string[];unit:string[];price:number|null;images:string[];previewImages?:string[];sample:boolean };
async function main() {
  const {products}=JSON.parse(readFileSync(resolve(__dirname,"../../../packages/catalogue/catalogue.json"),"utf8")) as {products:SeedProduct[]};
  for (const [displayOrder,p] of products.entries()) {
    await prisma.product.upsert({
      where:{id:p.id},
      create:{id:p.id,collection:p.collection,category:p.category,nameEn:p.name[0],nameTa:p.name[1],descriptionEn:p.description[0],descriptionTa:p.description[1],unitEn:p.unit[0],unitTa:p.unit[1],pricePaise:p.price===null?null:Math.round(p.price*100),images:p.images,previewImages:p.previewImages??[],sample:p.sample,displayOrder},
      update:{}
    });
    if (p.previewImages?.length === 5) {
      // Upgrade only existing galleries that still match the two bundled concepts.
      await prisma.product.updateMany({
        where: {id:p.id, collection:p.collection, previewImages:{equals:p.previewImages.slice(0,2)}},
        data: {previewImages:p.previewImages},
      });
    }
  }
  console.log("Catalogue seed complete:",products.length);
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>prisma.$disconnect());
