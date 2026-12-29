"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Leaf } from "./visuals";
import type { Language } from "../features/catalogue/types";

export default function Hero({lang,onShop}:{lang:Language;onShop:()=>void}) {
  const root=useRef<HTMLElement>(null);
  useEffect(() => {
    const mm=gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      if (!section) return;
      const petals: gsap.core.Tween[] = [];
      const ctx=gsap.context(() => {
        gsap.from("#intro > *",{opacity:0,y:12,duration:.65,stagger:.09,ease:"power2.out"});
        gsap.utils.toArray<HTMLElement>(".petal").forEach((petal,i) => {
          petals.push(gsap.fromTo(petal,{y:-35,rotation:0,opacity:0,x:0},{y:()=> section.clientHeight+40,x:i%2?36:-26,rotation:i%2?210:-180,opacity:.65,duration:7+i%4,delay:i*.85,repeat:-1,ease:"none"}));
        });
      },section);
      const observer = new IntersectionObserver(([entry]) => {
        const paused = !entry.isIntersecting;
        section.classList.toggle("hero-paused", paused);
        petals.forEach(petal => petal.paused(paused));
      });
      observer.observe(section);
      return () => {
        observer.disconnect();
        section.classList.remove("hero-paused");
        ctx.revert();
      };
    });
    return () => mm.revert();
  },[]);
  return <section className="hero hero-moving" ref={root}>
    <picture><source media="(max-width:680px)" srcSet="/assets/images/hero/mobile-480.webp 480w, /assets/images/hero/mobile-780.webp 780w, /assets/images/hero/mobile.webp 1122w" sizes="100vw"/>
      <img src="/assets/images/hero/bouquet.webp" srcSet="/assets/images/hero/bouquet-1440.webp 1440w, /assets/images/hero/bouquet.webp 2021w" sizes="100vw" width="2021" height="778" alt="" fetchPriority="high"/></picture>
    {["blush","dusty-rose","raspberry","peach","burgundy","cream"].map((color,i)=><img key={color} className="petal" alt="" src={"/assets/petals/"+color+".svg"} style={{top:0,left:56+i*7+"%",width:18+i%3*7}}/>)}
    <div className="wrap"><div id="intro">
      <div className="eyebrow"><Leaf/>{lang==="ta"?"மலர் டிரேடர்ஸ்":"Malar Traders"}</div>
      <h1>{lang==="ta"?"ஒவ்வொரு விழாவிற்கும்":"Gifts for"}<br/><em>{lang==="ta"?"அழகிய பரிசுகள்.":"every occasion."}</em></h1>
      <p>{lang==="ta"?"மறுபரிசுகள், விழாத் தொகுப்புகள், பரிசுப் பைகளைப் பாருங்கள்.":"Explore return gifts, festive sets and gift bags."}</p>
      <button className="primary" onClick={onShop}>{lang==="ta"?"பரிசுகளைப் பாருங்கள்":"Shop gifts"}</button>
    </div></div>
  </section>;
}

