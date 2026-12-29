import "server-only";
import catalogue from "../../../../packages/catalogue/catalogue.json";
import type { Product } from "@/features/catalogue/types";

export async function getCatalogue() {
  const api = process.env.MALAR_API_URL;
  if (!api) return { ...catalogue, products: catalogue.products as Product[], preview: true };
  const response = await fetch(api.replace(/\/$/, "") + "/products", { cache: "no-store" });
  if (!response.ok) throw new Error("Catalogue API unavailable: " + response.status);
  const products: Product[] = await response.json();
  return { ...catalogue, products: products.filter(p => ["gifts","bouquets","garlands"].includes(p.collection)), preview: false };
}


