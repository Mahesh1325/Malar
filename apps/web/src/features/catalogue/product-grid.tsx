"use client";
import { Icon, Photo, priceLabel } from "@/components/visuals";
import { localize, type Language, type Product } from "./types";
export function ProductGrid({products,lang,saved,onDetail,onSave,onAdd}:{products:Product[];lang:Language;saved:string[];onDetail:(p:Product)=>void;onSave:(id:string)=>void;onAdd:(id:string)=>void}) {
  return <div className="grid" id="product-grid">{products.map(product=>{
    const name=localize(product.name,lang); const loved=saved.includes(product.id);
    return <article className="card" key={product.id}>
      <button className="art" aria-label={name} onClick={()=>onDetail(product)}><Photo product={product} lang={lang}/></button>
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

