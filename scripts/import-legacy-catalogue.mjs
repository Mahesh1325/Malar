import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
const result=await build({entryPoints:["gift-catalogue.js"],bundle:true,format:"esm",platform:"node",write:false});
const {gifts,giftCategories}=await import("data:text/javascript;base64,"+Buffer.from(result.outputFiles[0].text).toString("base64"));
const catalogue={giftCategories,products:gifts.map(p=>({...p,images:p.images.map(path=>"/assets/images/gifts/"+path.replace("product-images/","")),sample:false}))};
await writeFile("packages/catalogue/catalogue.json",JSON.stringify(catalogue,null,2)+"\n");
console.log("Imported",catalogue.products.length,"gift products");
