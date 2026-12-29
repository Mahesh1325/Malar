"use client";
import { useEffect, useRef, useState } from "react";

export function BrandLoader({intro=false}:{intro?:boolean}) {
  return <div className={intro?"brand-loader brand-intro":"brand-loader route-loader"} role={intro?undefined:"status"} aria-hidden={intro?true:undefined} aria-label={intro?undefined:"Loading Malar Traders"}>
    <img src="/assets/images/branding/Loading-Malar.svg" alt="" width="240" height="240" fetchPriority="high"/>
  </div>;
}

export default function BrandIntro() {
  const [visible,setVisible]=useState(false);
  const started=useRef(false);
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    if(!started.current){
      try {
        if(sessionStorage.getItem("malar-brand-intro"))return;
        sessionStorage.setItem("malar-brand-intro","1");
      } catch {}
      started.current=true;
    }
    setVisible(true);
    const finish=()=>setVisible(false);
    const timer=window.setTimeout(finish,1600);
    window.addEventListener("pointerdown",finish,{once:true});
    window.addEventListener("keydown",finish,{once:true});
    return ()=>{window.clearTimeout(timer);window.removeEventListener("pointerdown",finish);window.removeEventListener("keydown",finish);};
  },[]);
  return visible?<BrandLoader intro/>:null;
}
