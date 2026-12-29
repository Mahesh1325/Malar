"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Icon, Photo, priceLabel } from "@/components/visuals";
import { hasImagePreviews, localize, previewLabel, type Language, type Product } from "./types";

export function ProductGrid({products,lang,saved,onDetail,onSave,onAdd}:{products:Product[];lang:Language;saved:string[];onDetail:(p:Product)=>void;onSave:(id:string)=>void;onAdd:(id:string)=>void}) {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = Array.from(grid.current?.children ?? []).slice(0, 8);
      if (cards.length) gsap.from(cards, { opacity: 0.5, y: 8, stagger: 0.035, duration: 0.28, ease: "power2.out", clearProps: "opacity,transform" });
    });
    return () => motion.revert();
  }, []);

  return <div className="grid" id="product-grid" ref={grid}>{products.map(product=>{
    const name=localize(product.name,lang); const loved=saved.includes(product.id);
    return <article className="card" key={product.id}>
      <button className="art" aria-label={hasImagePreviews(product) ? `${name}, ${previewLabel(lang)}` : name} onClick={()=>onDetail(product)}>
        <Photo product={product} lang={lang} sizes="(max-width: 680px) 45vw, (max-width: 1100px) 29vw, (max-width: 1600px) 22vw, 330px" decorative/>
        {hasImagePreviews(product) && <span className="preview-tag">{previewLabel(lang)}</span>}
      </button>
      <button className={"icon save"+(loved?" loved":"")} aria-pressed={loved} aria-label={(lang==="ta"?"சேமி ":loved?"Unsave ":"Save ")+name} onClick={()=>onSave(product.id)}><Icon name="heart"/></button>
      <div className="card-copy">
        <button className="name" onClick={()=>onDetail(product)}>{name}</button>
        {product.description.length>0&&<p className="card-description">{localize(product.description,lang)}</p>}
        {product.sample&&<small>{lang==="ta"?"மாதிரி":"Sample"}</small>}
        <div className="price"><div><b>{priceLabel(product,lang)}</b>{product.price!==null&&<small> / {localize(product.unit,lang)}</small>}</div>
          <button className="icon plus" aria-label={(lang==="ta"?"சேர் ":"Add ")+name} onClick={()=>onAdd(product.id)}><Icon name="plus"/></button>
        </div>
      </div>
    </article>;
  })}</div>;
}

