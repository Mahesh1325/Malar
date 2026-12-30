# Malar Traders · மலர்

Malar’s bilingual flower and gift storefront. Gifts use 68 supplied photos for 50 products. The catalogue includes filtering, product details, and a shopping bag that persists in the browser.

## Build and preview

Run these commands from the repository root with Node.js and npm installed.

```sh
npm ci
npm run build
```

Open `index.html` for a local preview. The build also creates a standalone site in `dist/`. GitHub Pages serves the root of `main`, so regenerate and commit `storefront.js` whenever the JavaScript or catalogue changes.

## Catalogue

- `product-images/products.json` maps supplier product IDs to their branded web images.
- `gift-catalogue.js` holds the bilingual descriptions, display names, and the `giftPrices` lookup. Add confirmed prices in rupees using the product ID as the key. Unpriced gifts display “Price on request.”
- Flower listings and flower checkout use the sample data. Live fulfilment and payment are future work.

See the [project audit](PROJECT_AUDIT.md) for the original storefront and asset inventory.

## New stack migration

A parallel Next.js + TypeScript / Tailwind + GSAP / NestJS / PostgreSQL + Prisma implementation is under apps/. The existing static site remains active until cutover. See [migration architecture and setup](docs/ARCHITECTURE.md) for structure, API endpoints, setup, verification, and migration gaps.

The Next.js catalogue includes 50 gifts, 11 bouquets and 17 garlands. Each bouquet and garland has five labelled WebP concept photos and bilingual descriptions. Prices are on request until confirmed. See the [catalogue and photo workflow](docs/ARCHITECTURE.md#catalogue-and-product-photos).
