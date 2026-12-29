"use client";
import { useEffect, useState } from "react";
import type { Language, Product } from "../catalogue/types";

type Bag = Record<string, number>;
function read(key: string): unknown {
  try { return JSON.parse(localStorage.getItem("malar-" + key) ?? "null"); } catch { return null; }
}
export function useShop(products: Product[]) {
  const [lang, setLang] = useState<Language>("en");
  const [bag, setBag] = useState<Bag>({});
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const ids = new Set(products.map(p => p.id));
    const stored = read("bag");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) {
      setBag(Object.fromEntries(Object.entries(stored).filter(([id,n]) => ids.has(id) && Number.isSafeInteger(n) && n > 0).map(([id,n]) => [id, Math.min(999,n)])));
    }
    const favorites = read("saved");
    if (Array.isArray(favorites)) setSaved([...new Set(favorites.map(String).filter(id => ids.has(id)))]);
    setLang(read("ta") === true ? "ta" : "en");
    setReady(true);
  }, [products]);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("malar-ta", JSON.stringify(lang === "ta"));
      localStorage.setItem("malar-bag", JSON.stringify(bag));
      localStorage.setItem("malar-saved", JSON.stringify(saved));
    } catch {}
  }, [ready, lang, bag, saved]);
  const change = (id: string, delta: number) => setBag(previous => {
    if (!products.some(p => p.id === id)) return previous;
    const next = { ...previous }; const qty = Math.max(0, Math.min(999, (next[id] ?? 0) + delta));
    if (qty) next[id] = qty; else delete next[id];
    return next;
  });
  return { lang, setLang, bag, saved, change, clear: () => setBag({}),
    toggleSaved: (id: string) => setSaved(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous,id]),
    count: Object.values(bag).reduce((a,b) => a+b,0) };
}
