"use client";
import { useState, type CSSProperties } from "react";
import coordinates from "../../../../packages/catalogue/seal-layout.json";

const layout:Record<string,number[]>=coordinates;

export default function BrandedPhoto({src,alt}:{src:string;alt:string}) {
  const [loaded,setLoaded]=useState(false);
  const key=src.replace(/^\/assets\/images\/gifts\//,"");
  const position=layout[key];
  if(!position)return <img className="photo gift-photo" src={src} alt={alt} loading="lazy" decoding="async"/>;
  const [x,y,size,width,height]=position;
  return <span className="photo gift-photo branded-photo" style={{"--photo-ratio":width/height} as CSSProperties}>
    <span className="photo-inner">
      <img className="photo-image" ref={element=>{if(element?.complete&&element.naturalWidth)setLoaded(true);}} src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" onLoad={()=>setLoaded(true)} onError={()=>setLoaded(false)}/>
      {loaded&&<img className="rotating-seal" alt="" aria-hidden="true" src="/assets/images/branding/MT-Seal.svg" loading="lazy" decoding="async" style={{
        left:(x-size*.012)*100/width+"%",top:(y-size*.012)*100/height+"%",width:size*1.024*100/width+"%"
      }}/>}
    </span>
  </span>;
}
