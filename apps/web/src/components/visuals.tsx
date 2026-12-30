import BrandedPhoto from "./branded-photo";
import { displayImages, localize, money, type Product, type Language } from "../features/catalogue/types";

const paths = {
  menu: "M3 6h18M3 12h18M3 18h18",
  search: "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  heart: "M20.6 5.6c-2.3-2.4-6.1-2.4-8.6.4-2.5-2.8-6.3-2.8-8.6-.4C.8 8.4 1.9 12.3 4.7 15L12 21l7.3-6c2.8-2.7 3.9-6.6 1.3-9.4Z",
  bag: "M4 7h16l1 14H3L4 7Zm4 0V6a4 4 0 0 1 8 0v1",
  plus: "M5 12h14M12 5v14", minus: "M5 12h14", close: "m5 5 14 14M5 19 19 5",
  home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  shop: "M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z",
  bouquet: "M12 7c-5-7-12 1-6 5l6 9 6-9c6-4-1-12-6-5Zm-6 5h12M12 21v-9",
  garland: "M3 3v6a9 9 0 0 0 18 0V3M3 6h3m12 0h3M6 13l-2 2m14-2 2 2M9 17l-1 3m7-3 1 3",
  previous: "m15 5-7 7 7 7", next: "m9 5 7 7-7 7",
  play: "M8 5l12 7-12 7Z", pause: "M9 5v14m6-14v14",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
  check: "m5 12 4 4L19 6"
};
export function Icon({name}: {name:keyof typeof paths}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"><path d={paths[name]}/></svg>;
}
export function Leaf() {
  return <svg aria-hidden="true" viewBox="0 0 48 26" fill="currentColor"><path d="M2 20Q22 19 43 7" fill="none" stroke="currentColor" strokeWidth="1.3"/><path d="M16 18Q13 9 4 10q4 7 12 8M27 14Q24 5 15 4q1 6 12 10M31 13Q33 2 46 3Q42 11 31 13M21 17Q26 25 36 20Q32 15 21 17"/></svg>;
}
export function Photo({product, lang, index=0, decorative=false, sizes="64px", seal=true, eager=false}: {
  product:Product;lang:Language;index?:number;decorative?:boolean;sizes?:string;seal?:boolean;eager?:boolean;
}) {
  const images = displayImages(product);
  const src = images[index];
  const name = localize(product.name,lang);
  if (src) return <BrandedPhoto key={src} src={src} alt={decorative ? "" : name} sizes={sizes} seal={seal} eager={eager}/>;
  return <span className="photo photo-unavailable" aria-hidden={decorative}>
    <Icon name={product.collection === "gifts" ? "shop" : product.collection === "bouquets" ? "bouquet" : "garland"}/>
    {!decorative && <span>{lang === "ta" ? "படம் இல்லை" : "Photo unavailable"}</span>}
  </span>;
}
export function priceLabel(product:Product,lang:Language,quantity=1) {
  return product.price === null ? (lang==="ta"?"விலையைக் கேட்கவும்":"Price on request") : money(product.price*quantity);
}

