import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import { join } from "node:path";
import { transform } from "esbuild";
const catalogue=JSON.parse(await readFile("packages/catalogue/catalogue.json","utf8"));
const manifest=JSON.parse(await readFile("product-images/products.json","utf8"));
const gifts=catalogue.products.filter(p=>p.collection==="gifts");
test("all legacy gifts and photos have stable IDs and intact paths",async()=>{
  assert.equal(gifts.length,50);
  assert.equal(gifts.flatMap(p=>p.images).length,68);
  assert.equal(catalogue.products.length,50,"Only confirmed gift listings should be displayed");
  assert.equal(new Set(catalogue.products.map(p=>p.id)).size,50);
  for(const p of gifts){
    const source=manifest.find(s=>"gift-"+s.id===p.id);
    assert.ok(source,p.id);
    assert.deepEqual(p.images,source.images.map(image=>"/assets/images/gifts/"+image));
    for(const image of p.images)await access(join("apps/web/public",image.slice(1)));
    assert.equal(p.price,null,"Unconfirmed gift price: "+p.id);
    assert.equal(p.sample,false);
  }
});
test("localizations and gift categories are valid",()=>{
  for(const p of catalogue.products){
    for(const translated of [p.name,p.description,p.unit]){
      assert.equal(translated.length,2);
      assert.ok(translated.every(value=>typeof value==="string"&&value.trim()));
    }
    if(p.collection==="gifts")assert.ok(catalogue.giftCategories[p.category]);
    else assert.fail("Unexpected sample product: "+p.id);
  }
});
async function scan(root){
  const entries=await readdir(root,{withFileTypes:true});
  return (await Promise.all(entries.map(entry=>entry.isDirectory()?scan(join(root,entry.name)):[join(root,entry.name)]))).flat();
}
test("new TS and TSX source parses with esbuild (syntax only)",async()=>{
  const files=(await Promise.all(["apps/web/src","apps/api/src","apps/api/prisma"].map(scan))).flat().filter(p=>/\.tsx?$/.test(p));
  for(const file of files){
    await transform(await readFile(file,"utf8"),{loader:file.endsWith(".tsx")?"tsx":"ts",sourcefile:file,tsconfigRaw:{compilerOptions:{experimentalDecorators:true}}});
  }
  assert.ok(files.length>=15);
});

test("each gift image has the original valid seal placement and animated assets exist",async()=>{
  const seals=JSON.parse(await readFile("packages/catalogue/seal-layout.json","utf8"));
  for(const p of manifest){
    for(const image of p.images){
      assert.ok(seals[image],"Missing seal coordinates: "+image);
      const [x,y,size,width,height]=seals[image];
      assert.ok([x,y,size,width,height].every(Number.isFinite));
      assert.ok(x>=0&&y>=0&&size>0&&x+size<=width&&y+size<=height,image);
    }
  }
  const base="apps/web/public/assets/images/branding/";
  const sealSvg=await readFile(base+"MT-Seal.svg","utf8");
  const loadSvg=await readFile(base+"Loading-Malar.svg","utf8");
  assert.match(sealSvg,/animation:turn/);
  assert.match(loadSvg,/animation:spin/);
});
