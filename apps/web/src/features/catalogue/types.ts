export type Language = "en" | "ta";
export type Translation = readonly string[];
export type Collection = "gifts" | "bouquets" | "garlands";
export interface Product {
  id: string;
  collection: Collection;
  category: string;
  name: Translation;
  description: Translation;
  unit: Translation;
  price: number | null;
  images: string[];
  previewImages?: string[];
  sample: boolean;
}
export type Filter = { collection: Collection; category?: string };
export const localize = (value: Translation, lang: Language) => value[lang === "ta" ? 1 : 0];
export const displayImages = (product: Product) => product.images.length ? product.images : product.previewImages ?? [];
export const hasImagePreviews = (product: Product) => !product.images.length && Boolean(product.previewImages?.length);
export const previewLabel = (lang: Language) => lang === "ta" ? "வடிவமைப்பு முன்னோட்டம்" : "Concept preview";
export const money = (price: number) => "₹" + price.toLocaleString("en-IN");
export const matches = (product: Product, query: string) =>
  [product.id,...product.name,...product.description,product.category].join(" ").normalize().toLocaleLowerCase().includes(query.trim().normalize().toLocaleLowerCase());

