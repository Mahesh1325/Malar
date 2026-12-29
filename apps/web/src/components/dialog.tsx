"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./visuals";
export default function Dialog({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const el=ref.current;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close();};},[]);
  return <dialog id="panel" ref={ref} aria-labelledby="panel-title" onCancel={event=>{event.preventDefault();onClose();}} onClick={event=>{if(event.target===ref.current){const rect=ref.current.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)onClose();}}}>
    <div className="panelTop"><h2 id="panel-title">{title}</h2><button className="icon" aria-label="Close" onClick={onClose}><Icon name="close"/></button></div><div className="inside">{children}</div>
  </dialog>;
}
