"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Icon, Leaf } from "./visuals";
import { localize, type Collection, type Language } from "../features/catalogue/types";

const imageRoot = "/assets/images/hero/";
const slides = [
  {
    collection: "gifts",
    label: ["Gifts", "பரிசுகள்"],
    heading: ["Gifts for", "ஒவ்வொரு விழாவிற்கும்"],
    emphasis: ["every occasion.", "அழகிய பரிசுகள்."],
    description: ["Explore return gifts, festive sets and gift bags.", "மறுபரிசுகள், விழாத் தொகுப்புகள், பரிசுப் பைகளைப் பாருங்கள்."],
    action: ["Shop gifts", "பரிசுகளைப் பாருங்கள்"],
    image: "bouquet.webp",
    desktop: `${imageRoot}bouquet-1440.webp 1440w, ${imageRoot}bouquet.webp 2021w`,
    mobile: `${imageRoot}mobile-480.webp 480w, ${imageRoot}mobile-780.webp 780w, ${imageRoot}mobile.webp 1122w`,
    width: 2021,
    height: 778,
  },
  {
    collection: "bouquets",
    label: ["Bouquets", "பூங்கொத்துகள்"],
    heading: ["Say it with", "உணர்வுகளைச் சொல்லும்"],
    emphasis: ["a bouquet.", "பூங்கொத்துகள்."],
    description: ["Find a bouquet for warm welcomes and heartfelt wishes.", "வரவேற்புக்கும் மனமார்ந்த வாழ்த்துகளுக்கும் பூங்கொத்துகளைப் பாருங்கள்."],
    action: ["Shop bouquets", "பூங்கொத்துகளைப் பாருங்கள்"],
    image: "bouquets-hero-1440.webp",
    desktop: `${imageRoot}bouquets-hero-960.webp 960w, ${imageRoot}bouquets-hero-1440.webp 1440w`,
    mobile: `${imageRoot}bouquets-hero-mobile-480.webp 480w, ${imageRoot}bouquets-hero-mobile-760.webp 760w`,
    width: 1440,
    height: 960,
  },
  {
    collection: "garlands",
    label: ["Garlands", "மாலைகள்"],
    heading: ["Garlands for", "சிறப்புத் தருணங்களுக்கு"],
    emphasis: ["your traditions.", "அழகிய மாலைகள்."],
    description: ["Explore garlands for ceremonies, welcomes and celebrations.", "சடங்குகள், வரவேற்பு, விழாக்களுக்கான மாலைகளைப் பாருங்கள்."],
    action: ["Shop garlands", "மாலைகளைப் பாருங்கள்"],
    image: "garlands-hero-1440.webp",
    desktop: `${imageRoot}garlands-hero-960.webp 960w, ${imageRoot}garlands-hero-1440.webp 1440w`,
    mobile: `${imageRoot}garlands-hero-mobile-480.webp 480w, ${imageRoot}garlands-hero-mobile-760.webp 760w`,
    width: 1440,
    height: 960,
  },
] as const;

export default function Hero({lang,onShop}: {lang:Language;onShop:(collection:Collection)=>void}) {
  const root = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [ready, setReady] = useState<number[]>([0]);
  const [canAnimate, setCanAnimate] = useState(false);
  const [visible, setVisible] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const slide = slides[active];
  const t = (en: string, ta: string) => lang === "ta" ? ta : en;

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const syncMotion = () => setCanAnimate(motion.matches);
    const syncVisibility = () => setDocumentVisible(document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: 0.25});
    syncMotion();
    syncVisibility();
    const decoded = Array.from(section.querySelectorAll<HTMLImageElement>(".hero-slide img"))
      .flatMap((image, index) => image.complete && image.naturalWidth ? [index] : []);
    setReady(previous => [...new Set([...previous, ...decoded])]);
    observer.observe(section);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (ready.includes(active)) setImageIndex(active);
  }, [active, ready]);

  useEffect(() => {
    if (!canAnimate || !visible || !documentVisible || hovered || focused || paused) return;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 7200);
    return () => window.clearTimeout(timer);
  }, [active, canAnimate, visible, documentVisible, hovered, focused, paused]);

  useEffect(() => {
    if (!canAnimate || !copy.current) return;
    const animation = gsap.fromTo(copy.current, { opacity: 0.64, y: 8 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "opacity,transform" });
    return () => { animation.revert(); };
  }, [active, canAnimate]);

  return <section className="hero hero-carousel" data-slide={slide.collection} ref={root}
    aria-label={t("Featured collections", "சிறப்புத் தொகுப்புகள்")}
    onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
    onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="hero-media" aria-hidden="true">
      {slides.map(({collection, mobile, desktop, image, width, height}, index) => <div className="hero-slide" data-visible={imageIndex === index} data-collection={collection} key={collection}>
        <picture>
          <source media="(max-width: 680px)" srcSet={mobile} sizes="100vw"/>
          <img src={imageRoot + image} srcSet={desktop} sizes="100vw" width={width} height={height} alt=""
            loading={index === 0 || index === active ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "low"} decoding="async"
            onLoad={() => setReady(previous => previous.includes(index) ? previous : [...previous, index])}/>
        </picture>
      </div>)}
    </div>
    <div className="wrap hero-wrap">
      <div id="intro">
        <div className="eyebrow"><Leaf/>{t("Malar Traders", "மலர் டிரேடர்ஸ்")}</div>
        <div ref={copy} className="hero-copy">
          <h1>{localize(slide.heading, lang)}<br/><em>{localize(slide.emphasis, lang)}</em></h1>
          <p>{localize(slide.description, lang)}</p>
        </div>
        <button className="primary hero-action" onClick={() => onShop(slide.collection)}>{localize(slide.action, lang)}<Icon name="next"/></button>
      </div>
      <div className="hero-controls" role="group" aria-label={t("Featured collection slides", "சிறப்புத் தொகுப்புப் படங்கள்")}>
        {slides.map((item, index) => <button className="hero-step" key={item.collection} type="button"
          aria-label={`${t("Show", "காண்க")} ${localize(item.label, lang)}`} aria-pressed={active === index}
          onClick={() => setActive(index)}><span/></button>)}
        {canAnimate && <button className="icon hero-playback" type="button"
          aria-label={paused ? t("Play slideshow", "படக்காட்சியை இயக்குக") : t("Pause slideshow", "படக்காட்சியை நிறுத்துக")}
          onClick={() => {setPaused(!paused);if (paused) setFocused(false);}}><Icon name={paused ? "play" : "pause"}/></button>}
      </div>
    </div>
  </section>;
}
