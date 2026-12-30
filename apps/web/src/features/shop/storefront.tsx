"use client";
import { useState, useRef, useEffect, type CSSProperties } from "react";
import Hero from "@/components/hero";
import Dialog from "@/components/dialog";
import { Icon, Photo, priceLabel } from "@/components/visuals";
import { ProductGallery } from "../catalogue/product-gallery";
import { ProductGrid } from "../catalogue/product-grid";
import { hasImagePreviews, localize, matches, money, previewLabel, type Collection, type Product, type Filter, type Translation } from "../catalogue/types";
import { useShop } from "./use-shop";

type Catalogue = { products: Product[]; giftCategories: Record<string, Translation>; collectionCategories: Record<Exclude<Collection, "gifts">, Record<string, Translation>> };
type Panel = "search"|"saved"|"bag"|"detail"|"menu"|"checkout"|"done"|null;
const collectionNames = ["gifts", "bouquets", "garlands"] as const;

export default function Storefront({catalogue}:{catalogue:Catalogue}) {
  const {products,giftCategories,collectionCategories}=catalogue;
  const shop=useShop(products);
  const {lang,bag,saved,count}=shop;
  const t=(en:string,ta:string)=>lang==="ta"?ta:en;
  const name=(p:Product)=>localize(p.name,lang);
  const [filter,setFilter]=useState<Filter>({collection:"gifts"});
  const [scrolled,setScrolled]=useState(false);
  const [panel,setPanel]=useState<Panel>(null);
  const [active,setActive]=useState<Product|null>(null);
  const [quantity,setQuantity]=useState(1);
  const [query,setQuery]=useState("");
  const [toast,setToast]=useState("");
  const [bagMessage,setBagMessage]=useState("");
  const [fulfil,setFulfil]=useState<"pickup"|"delivery">("pickup");
  const [time,setTime]=useState("today");
  const [whatsapp,setWhatsapp]=useState(false);
  const [receipt,setReceipt]=useState("");
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);},[]);
  useEffect(() => {
    const syncScroll = () => setScrolled(window.scrollY > 24);
    syncScroll();
    window.addEventListener("scroll", syncScroll, {passive:true});
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);
  const byId=new Map(products.map(p=>[p.id,p]));
  const entries=Object.entries(bag).flatMap(([id,qty])=>{const product=byId.get(id);return product?[{product,qty}]:[];});
  const subtotal=entries.reduce((total,{product,qty})=>total+(product.price??0)*qty,0);
  const pending=entries.some(({product})=>product.price===null);
  const items=products.filter(p=>p.collection===filter.collection&&(!filter.category||p.category===filter.category));
  const categoryLabels = filter.collection === "gifts" ? giftCategories : collectionCategories[filter.collection];
  const results = panel === "search" ? products.filter(p => matches(p, query)) : [];
  const savedProducts = panel === "saved" ? products.filter(p => saved.includes(p.id)) : [];
  const navigate=(next:Filter,home=false)=>{setFilter(next);setPanel(null);requestAnimationFrame(()=>home?window.scrollTo({top:0}):document.getElementById("shop")?.scrollIntoView());};
  const open=(next:Panel)=>{setQuery("");setBagMessage("");setPanel(next);};
  const detail=(product:Product)=>{setActive(product);setQuantity(1);setPanel("detail");};
  const add=(id:string,qty=1)=>{
    const product=byId.get(id);
    if (!product) return;
    shop.change(id,qty);
    const message = name(product)+t(" added to bag"," கூடையில் சேர்க்கப்பட்டது");
    if (panel === "detail") { setBagMessage(message); setPanel("bag"); return; }
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current=setTimeout(()=>setToast(""),2300);
  };
  const toggleLanguage=()=>{shop.setLang(lang==="ta"?"en":"ta");setPanel(null);};
  const button=(label:string,fn:()=>void,cls="line")=><button className={cls} onClick={fn}>{label}</button>;
  const rows=(list:Product[])=>list.map(p=><button className="line" key={p.id} onClick={()=>detail(p)}><Photo product={p} lang={lang} decorative seal={false}/><span className="grow">{name(p)}<small>{priceLabel(p,lang)}{hasImagePreviews(p)&&` · ${previewLabel(lang)}`}</small></span></button>);
  const counter=(qty:number,change:(delta:number)=>void)=><div className="counter"><button className="icon" aria-label={t("Decrease","குறைக்க")} onClick={()=>change(-1)}><Icon name="minus"/></button><span aria-live="polite">{qty}</span><button className="icon" aria-label={t("Increase","சேர்க்க")} onClick={()=>change(1)}><Icon name="plus"/></button></div>;
  const collectionLabels={gifts:t("Gifts","பரிசுகள்"),bouquets:t("Bouquets","பூங்கொத்துகள்"),garlands:t("Garlands","மாலைகள்")};
  const dockLabels={...collectionLabels,bouquets:t("Bouquets","பூங்கொத்து"),garlands:t("Garlands","மாலை")};
  const nav=[{name:t("Home","முகப்பு"),act:()=>navigate({collection:"gifts"},true)},...collectionNames.map(collection=>({name:collectionLabels[collection],act:()=>navigate({collection})}))];
  const navIndex = scrolled ? 1 + collectionNames.indexOf(filter.collection) : 0;
  const allLabel = {gifts:t("All gifts","அனைத்துப் பரிசுகள்"),bouquets:t("All bouquets","அனைத்துப் பூங்கொத்துகள்"),garlands:t("All garlands","அனைத்து மாலைகள்")};
  const title=panel==="detail"&&active?name(active):({search:t("Find products","பொருட்களைத் தேடுக"),saved:t("Saved products","விருப்பப் பொருட்கள்"),bag:t("Your bag","உங்கள் கூடை"),menu:t("Menu","பட்டியல்"),checkout:t("Checkout preview","முன்னோட்டம்"),done:t("Demo complete","மாதிரி முடிந்தது"),detail:""}[panel??"detail"]);
  const fee=fulfil==="delivery"?50:0;
  return <>
    <header className="site-header" data-scrolled={scrolled}><div className="wrap top">
      <button className="icon mobile" aria-label={t("Menu","பட்டியல்")} onClick={()=>open("menu")}><Icon name="menu"/></button>
      <a href="#" className="brand" onClick={e=>{e.preventDefault();navigate({collection:"gifts"},true);}}><img className="brand-flower" src="/assets/images/branding/bloom.svg" alt="" width="25" height="25"/><img className="brand-wordmark" src="/assets/images/branding/malar.svg" alt="Malar Traders" width="148" height="74"/></a>
      <nav className="site-nav" aria-label={t("Main navigation","வழிசெலுத்தல்")} style={{"--nav-index":navIndex} as CSSProperties}>
        <span className="nav-indicator" aria-hidden="true"/>
        {nav.map((n,index)=><button key={n.name} aria-pressed={navIndex===index} onClick={n.act}>{n.name}</button>)}
      </nav>
      <div className="actions"><button className="lang" onClick={toggleLanguage} lang={lang === "en" ? "ta" : "en"}>{t("தமிழ்","English")}</button><button className="icon" aria-label={t("Search","தேடுக")} onClick={()=>open("search")}><Icon name="search"/></button><button className={"icon fav "+(saved.length?"loved":"")} aria-label={t("Wishlist","விருப்பங்கள்")} onClick={()=>open("saved")}><Icon name="heart"/></button><button className="icon" aria-label={t("Shopping bag","கூடை")+" "+count} onClick={()=>open("bag")}><Icon name="bag"/>{count>0&&<span key={count} className="count">{count}</span>}</button></div>
    </div></header>
    <main><Hero lang={lang} onShop={collection=>navigate({collection})}/>
      <section id="shop" className="wrap" aria-labelledby="catalogue-title">
        <div className="collection-switch" role="group" aria-label={t("Collections","தொகுப்புகள்")}>
          {collectionNames.map(collection => <button key={collection} aria-pressed={filter.collection === collection} onClick={() => setFilter({collection})}>{collectionLabels[collection]}</button>)}
        </div>
        <div className="heading"><h2 id="catalogue-title">{collectionLabels[filter.collection]}</h2>
          <div className="category-filters" role="group" aria-label={t("Categories","வகைகள்")}>
            {[["",allLabel[filter.collection]],...Object.entries(categoryLabels).map(([key,value])=>[key,localize(value,lang)])].map(([key,label])=><button key={key} className="category-filter" aria-pressed={(filter.category??"")===key} onClick={()=>setFilter({collection:filter.collection,category:key||undefined})}>{label}</button>)}
          </div>
        </div>
        <p id="catalogue-count" aria-live="polite">{t(`${items.length} ${items.length === 1 ? "product" : "products"}`,`${items.length} பொருட்கள்`)}</p>
        {!items.length&&<div className="collection-empty"><h3>{t("No products found","பொருட்கள் இல்லை")}</h3>{filter.category&&<button className="primary" onClick={()=>setFilter({collection:filter.collection})}>{allLabel[filter.collection]}</button>}</div>}
        <ProductGrid key={`${filter.collection}:${filter.category ?? ""}`} products={items} lang={lang} saved={saved} onDetail={detail} onSave={shop.toggleSaved} onAdd={add}/>
      </section>
    </main>
    <footer><div className="wrap"><a href="#"><img src="/assets/images/branding/malar.svg" alt="Malar Traders" width="148" height="74"/></a><span>{t("Malar Traders · Gifts, bouquets & garlands","மலர் டிரேடர்ஸ் · பரிசுகள், பூங்கொத்துகள் மற்றும் மாலைகள்")}</span></div></footer>
    <nav id="dock" aria-label={t("Shop navigation","கடை வழிசெலுத்தல்")}>
      <button aria-pressed={navIndex===0} onClick={()=>navigate({collection:"gifts"},true)}><Icon name="home"/>{t("Home","முகப்பு")}</button>
      {collectionNames.map((collection,index) => <button key={collection} aria-pressed={navIndex===index+1} onClick={()=>navigate({collection})}><Icon name={collection === "gifts" ? "shop" : collection === "bouquets" ? "bouquet" : "garland"}/>{dockLabels[collection]}</button>)}
      <button onClick={()=>open("saved")}><Icon name="heart"/>{t("Saved","விருப்பம்")}</button><button onClick={()=>open("bag")}><Icon name="bag"/>{t("Bag","கூடை")}{count>0&&<span key={count} className="count">{count}</span>}</button>
    </nav>
    {panel&&<Dialog title={title} closeLabel={t("Close","மூடுக")} className={panel === "detail" ? "product-panel" : undefined} onClose={()=>setPanel(null)}>
      {panel==="menu"&&<>{nav.map(n=><button key={n.name} className="line" onClick={n.act}>{n.name}</button>)}{button(t("Wishlist","விருப்பங்கள்"),()=>open("saved"))}{button(t("தமிழ்","English"),toggleLanguage)}</>}
      {panel==="search"&&<><input type="search" autoFocus placeholder={t("Try gift bag, rose or jasmine","பரிசுப் பை, ரோஜா அல்லது மல்லிகை")} aria-label={t("Search","தேடுக")} value={query} onChange={e=>setQuery(e.target.value)}/><div className="mt-3">{rows(results)}</div>{!results.length&&<p role="status">{t("No products found.","பொருட்கள் இல்லை.")}</p>}</>}
      {panel==="saved"&&(savedProducts.length?rows(savedProducts):<p>{t("Tap a heart to save a product.","பொருளைச் சேமிக்க இதயத்தைத் தொடவும்.")}</p>)}
      {panel==="detail"&&active&&<>
        <ProductGallery key={active.id} product={active} lang={lang}/>
        <p>{localize(active.description,lang)}</p>{active.collection==="gifts"&&<p className="muted">{t("Product code ","பொருள் எண் ")}{active.id.slice(5)}</p>}
        <div className="price"><b>{priceLabel(active,lang)}</b><button className={"icon "+(saved.includes(active.id)?"loved":"")} aria-label={t("Save product","சேமி")} aria-pressed={saved.includes(active.id)} onClick={()=>shop.toggleSaved(active.id)}><Icon name="heart"/></button></div>
        <div className="price">{counter(quantity,delta=>setQuantity(q=>Math.max(1,Math.min(999,q+delta))))}{active.price!==null&&<b>{priceLabel(active,lang,quantity)}</b>}</div>
        {button(t("Add to bag","கூடையில் சேர்"),()=>add(active.id,quantity),"primary")}
      </>}
      {panel==="bag"&&<>{entries.length?<>
        {bagMessage&&<p className="bag-feedback" role="status"><Icon name="check"/>{bagMessage}</p>}
        {entries.map(({product,qty})=><div className="line bag-line" key={product.id}><Photo product={product} lang={lang} decorative seal={false}/><div className="grow">{name(product)}<small>{priceLabel(product,lang,qty)} · {qty} × {localize(product.unit,lang)}</small>{hasImagePreviews(product)&&<small>{previewLabel(lang)}</small>}</div>{counter(qty,delta=>shop.change(product.id,delta))}</div>)}
        <div className="price"><b>{t("Subtotal","மொத்தம்")}</b><b>{pending?t("Price on request","விலையைக் கேட்கவும்"):money(subtotal)}</b></div>
        {pending?<p className="notice">{t("Please confirm prices with the shop before checkout.","தொடர்வதற்கு முன் விலையைக் கடையில் உறுதிப்படுத்தவும்.")}</p>:button(t("Checkout preview","முன்னோட்டம்"),()=>setPanel("checkout"),"primary")}
        {button(t("Continue shopping","மேலும் வாங்க"),()=>setPanel(null))}
      </>:<p>{t("Your bag is empty.","கூடை காலியாக உள்ளது.")}</p>}</>}
      {panel==="checkout"&&<><p className="notice">{t("Demo only. No payment, order or message will be sent.","இது மாதிரி மட்டுமே. பணம், ஆர்டர் அல்லது செய்தி அனுப்பப்படாது.")}</p>
        <div className="choices">{button(t("Store pickup","நேரில் பெற"),()=>setFulfil("pickup"),fulfil==="pickup"?"selected":"")}{button(t("Delivery","டெலிவரி"),()=>setFulfil("delivery"),fulfil==="delivery"?"selected":"")}</div>
        <select aria-label={t("Time","நேரம்")} value={time} onChange={e=>setTime(e.target.value)}><option value="today">{t("Today","இன்று")} · 5–7 PM</option><option value="tomorrow">{t("Tomorrow","நாளை")} · 8–10 AM</option></select><div className="price">{t("Items","பொருட்கள்")}<span>{money(subtotal)}</span></div><div className="price">{t("Delivery fee","டெலிவரி கட்டணம்")}<span>{money(fee)}</span></div><div className="price"><b>{t("Total","மொத்தம்")}</b><b>{money(subtotal+fee)}</b></div>
        <label><input type="checkbox" checked={whatsapp} onChange={e=>setWhatsapp(e.target.checked)}/>{t("Preview a WhatsApp update","WhatsApp செய்தி முன்னோட்டம்")}</label>
        {button(t("Place demo order","மாதிரி ஆர்டர்"),()=>{if(pending||!entries.length){setPanel("bag");return;}setReceipt(money(subtotal+fee));shop.clear();setPanel("done");},"primary")}{button(t("Edit bag","கூடையை மாற்றவும்"),()=>setPanel("bag"))}</>}
      {panel==="done"&&<><img className="confirmation-flower" src="/assets/images/branding/bloom.svg" width="80" height="80" alt=""/><p>{t("Sample order","மாதிரி ஆர்டர்")} · {receipt}</p>{whatsapp&&<p className="notice">WhatsApp · {t("Preview only","முன்னோட்டம்")} · {receipt}</p>}<p className="muted">{t("No real order was placed or message sent.","ஆர்டர் பதிவாகவில்லை. செய்தி அனுப்பப்படவில்லை.")}</p>{button(t("Back to home","முகப்பு"),()=>navigate({collection:"gifts"},true),"primary")}</>}
    </Dialog>}
    <div id="toast" role="status" className={toast&&!panel?"show":""}>{panel?"":toast}</div>
  </>;
}
