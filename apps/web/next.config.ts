import type { NextConfig } from "next";
import { resolve } from "node:path";

const config: NextConfig = {
  outputFileTracingRoot: resolve(__dirname, "../.."),
  images: { formats: ["image/webp"] },
};

export default config;
