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
  sample: boolean;
}
export type Filter = { collection: Collection; category?: string };
export const localize = (value: Translation, lang: Language) => value[lang === "ta" ? 1 : 0];
export const money = (price: number) => "₹" + price.toLocaleString("en-IN");
export const matches = (product: Product, query: string) =>
  [product.id,...product.name,...product.description,product.category].join(" ").toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());

