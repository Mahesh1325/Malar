import { cp, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root=fileURLToPath(new URL("..",import.meta.url));
const target=join(root,"apps/web/public/assets");
async function copy(source,destination) {
 const path=join(target,destination);
 await mkdir(dirname(path),{recursive:true});
 await cp(join(root,source),path,{recursive:true});
}
await copy("assets/fonts","fonts");
await copy("assets/petals","petals");
for(const name of ["bouquet-1440.webp","bouquet.webp","mobile-480.webp","mobile-780.webp","mobile.webp"]) await copy("assets/images/"+name,"images/hero/"+name);
await copy("assets/images/collections","images/hero");
await copy("assets/images/flowers.webp","images/flowers/flowers.webp");
await copy("assets/images/mt-icon.svg","icons/mt-icon.svg");
for(const name of ["mt.svg","seal-ring.svg","MT-Seal.svg","Loading-Malar.svg"])await copy("assets/images/"+name,"images/branding/"+name);
await copy("bloom.svg","images/branding/bloom.svg");
await copy("malar.svg","images/branding/malar.svg");
const manifest=JSON.parse(await readFile(join(root,"product-images/products.json"),"utf8"));
for(const product of manifest)for(const image of product.images)await copy("product-images/"+image,"images/gifts/"+image);
const {products} = JSON.parse(await readFile(join(root,"packages/catalogue/catalogue.json"),"utf8"));
const newImages = products.filter(product => product.collection !== "gifts").flatMap(product => [...product.images, ...(product.previewImages ?? [])]);
for (const image of new Set(newImages)) {
  const local = /^\/assets\/images\/((?:bouquets|garlands|previews)\/[\w/-]+\.(?:webp|avif|jpe?g|png))$/i.exec(image);
  if (local) await copy("product-images/" + local[1], "images/" + local[1]);
}
console.log("Synced storefront assets");

