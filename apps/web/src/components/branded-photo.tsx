"use client";
import Image from "next/image";
import { useState, type CSSProperties, type SyntheticEvent } from "react";
import coordinates from "../../../../packages/catalogue/seal-layout.json";

const layout:Record<string,number[]>=coordinates;

export default function BrandedPhoto({src,alt,sizes,seal,eager}:{src:string;alt:string;sizes:string;seal:boolean;eager:boolean}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState(1);
  const key=src.replace(/^\/assets\/images\/gifts\//,"");
  const position = layout[key];
  const [x,y,size,width,height] = position ?? [];
  const dimensions = position ? {width, height} : {fill: true as const};
  const imageProps = {className: "photo-image", src, alt, sizes, loading: eager ? "eager" as const : "lazy" as const,
    onLoad: (event: SyntheticEvent<HTMLImageElement>) => {
      const {naturalWidth, naturalHeight} = event.currentTarget;
      if (!position && naturalHeight) setRatio(naturalWidth / naturalHeight);
      setLoaded(true);
    }, onError: () => setFailed(true)};
  return <span className="photo gift-photo branded-photo" style={{"--photo-ratio":position ? width/height : ratio} as CSSProperties}>
    <span className={position ? "photo-inner" : "photo-fluid"}>
      {!failed && (src.startsWith("/assets/") ? <Image {...imageProps} {...dimensions} /> : <img {...imageProps} decoding="async" />)}
      {seal && loaded && !failed && <img className={"rotating-seal"+(position?" seal-on-gift":" seal-on-photo")} alt="" src="/assets/images/branding/MT-Seal.svg" loading="lazy" decoding="async" style={position ? {
        left:(x-size*.012)*100/width+"%",top:(y-size*.012)*100/height+"%",width:size*1.024*100/width+"%"
      } : undefined}/>}
    </span>
  </span>;
}
