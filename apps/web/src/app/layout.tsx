import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import BrandIntro from "@/components/brand-loader";
import PetalBreeze from "@/components/petal-breeze";
export const metadata: Metadata = {
  title: "Malar Traders · Gifts, bouquets & garlands",
  description: "Browse return gifts, festive gift sets, gift bags, bouquets and garlands.",
  icons: { icon: "/assets/icons/mt-icon.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head><link rel="stylesheet" href="/assets/fonts/fonts.css" /></head><body><BrandIntro/>{children}<PetalBreeze/></body></html>;
}



