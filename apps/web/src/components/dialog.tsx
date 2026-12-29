"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "./visuals";
export default function Dialog({title,children,onClose,closeLabel,className}: {
  title:string;children:ReactNode;onClose:()=>void;closeLabel:string;className?:string;
}) {
  const ref=useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(()=>{const el=ref.current;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close();};},[]);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog?.open && !dialog.contains(document.activeElement)) dialog.querySelector("button")?.focus();
  }, [title]);
  return <dialog className={className} ref={ref} aria-labelledby={titleId} onCancel={event=>{event.preventDefault();event.stopPropagation();onClose();}} onClick={event=>{if(event.target===ref.current){const rect=ref.current.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)onClose();}}}>
    <div className="panelTop"><h2 id={titleId}>{title}</h2><button className="icon" aria-label={closeLabel} onClick={onClose}><Icon name="close"/></button></div><div className="inside">{children}</div>
  </dialog>;
}
