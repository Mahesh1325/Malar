"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Dialog from "@/components/dialog";
import { Icon, Photo } from "@/components/visuals";
import { displayImages, hasImagePreviews, localize, previewLabel, type Language, type Product } from "./types";

export function ProductGallery({product, lang}: {product: Product; lang: Language}) {
  const images = displayImages(product);
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const touch = useRef<{id: number; x: number; y: number} | null>(null);

  const t = (en: string, ta: string) => lang === "ta" ? ta : en;
  const description = t("Product photos", "பொருளின் படங்கள்");
  const previous = t("Previous photo", "முந்தைய படம்");
  const next = t("Next photo", "அடுத்த படம்");
  const openLabel = t("Open fullscreen photo", "படத்தை முழுத்திரையில் திறக்கவும்");

  const select = (target: number, instant = false) => {
    const selected = Math.max(0, Math.min(target, images.length - 1));
    const track = carousel.current;
    if (!track || !track.clientWidth) return;
    track.scrollTo({left: selected * track.clientWidth, behavior: instant ? "instant" : "auto"});
    if (instant) setIndex(selected);
  };
  const move = (target: number) => {
    if (target < 0 || target >= images.length) return;
    if (viewing) setZoomed(false);
    select(target, viewing);
  };
  const closeViewer = () => {
    setViewing(false);
    setZoomed(false);
    requestAnimationFrame(() => {
      select(index, true);
      (carousel.current?.children[index] as HTMLElement | undefined)?.focus({preventScroll: true});
    });
  };
  const arrows = (event: KeyboardEvent) => {
    if (zoomed) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(index + (event.key === "ArrowRight" ? 1 : -1));
    }
  };
  const controls = images.length > 1 && <>
    <button className="icon gallery-arrow previous" aria-label={previous} aria-disabled={index === 0} onClick={() => move(index - 1)}><Icon name="previous"/></button>
    <button className="icon gallery-arrow next" aria-label={next} aria-disabled={index === images.length - 1} onClick={() => move(index + 1)}><Icon name="next"/></button>
  </>;

  useEffect(() => {
    const rail = thumbnails.current;
    const selected = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !selected) return;
    const left = selected.offsetLeft - rail.offsetLeft;
    const right = left + selected.offsetWidth;
    if (left < rail.scrollLeft) rail.scrollTo({left});
    if (right > rail.scrollLeft + rail.clientWidth) rail.scrollTo({left: right - rail.clientWidth});
  }, [index]);

  useEffect(() => {
    const surface = viewer.current;
    if (viewing && zoomed && surface) surface.scrollTo({
      left: (surface.scrollWidth - surface.clientWidth) / 2,
      top: (surface.scrollHeight - surface.clientHeight) / 2,
    });
  }, [viewing, zoomed]);

  if (!images.length) return <div className="gallery-stage"><Photo product={product} lang={lang}/></div>;

  const preview = hasImagePreviews(product);
  return <section className="product-gallery" aria-label={description} onKeyDown={arrows}>
    <div className="gallery-stage">
      <div className="gallery-track" ref={carousel} onScroll={event => {
        const {scrollLeft, clientWidth} = event.currentTarget;
        if (clientWidth) setIndex(Math.round(scrollLeft / clientWidth));
      }}>
        {images.map((src, i) => <button key={src} className="gallery-frame" tabIndex={i === index ? 0 : -1} aria-label={openLabel} aria-hidden={i !== index} onClick={() => {select(i, true);setViewing(true);}}>
          <Photo product={product} lang={lang} index={i} sizes="(max-width: 480px) 90vw, 420px" eager={i === index}/>
          <span className="gallery-open"><Icon name="expand"/></span>
        </button>)}
      </div>
      {controls}
      {preview && <span className="preview-tag">{previewLabel(lang)}</span>}
    </div>
    {images.length > 1 && <div className="gallery-thumbnails" ref={thumbnails} role="group" aria-label={description}>
      {images.map((src, i) => <button className="thumbnail" key={src} aria-label={t("Photo", "படம்")+` ${i + 1} / ${images.length}`} aria-pressed={index === i} onClick={() => select(i)}>
        <Photo product={product} lang={lang} index={i} sizes="54px" seal={false} decorative/>
      </button>)}
    </div>}
    {viewing && <Dialog title={localize(product.name, lang)} closeLabel={t("Close fullscreen photo", "முழுத்திரைப் படத்தை மூடுக")} className="photo-viewer" onClose={closeViewer}>
      <div className="viewer-stage">
        <div className={"viewer-scroll"+(zoomed ? " zoomed" : "")} ref={viewer} tabIndex={zoomed ? 0 : undefined} aria-label={description}
          onPointerDown={event => {if (event.pointerType === "touch" && !zoomed) touch.current = {id: event.pointerId, x: event.clientX, y: event.clientY};}}
          onPointerCancel={() => {touch.current = null;}}
          onPointerUp={event => {
            const start = touch.current;
            touch.current = null;
            if (!start || start.id !== event.pointerId) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(index + (dx < 0 ? 1 : -1));
          }}>
          <div className="viewer-image" key={images[index]}>
            <Photo product={product} lang={lang} index={index} sizes={zoomed ? "180vw" : "100vw"} eager/>
          </div>
        </div>
        {controls}
      </div>
      <div className="viewer-controls">
        <button className="icon" aria-label={zoomed ? t("Zoom out", "சிறிதாக்குக") : t("Zoom in", "பெரிதாக்குக")} aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}><Icon name={zoomed ? "minus" : "plus"}/></button>
        <span aria-live="polite">{index + 1} / {images.length}</span>
        {preview && <span>{previewLabel(lang)}</span>}
      </div>
    </Dialog>}
  </section>;
}
