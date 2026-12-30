# Malar — migration architecture

## Current state and target

| Layer | Existing | New implementation |
| --- | --- | --- |
| Frontend | Static HTML and Preact | Next.js App Router, React and strict TypeScript |
| Styling | Custom responsive CSS | Tailwind CSS + retained Malar styling |
| Motion | Canvas and Web Animations | GSAP for hero and card copy, CSS for crossfades, navigation and page-wide petals |
| Backend | None | NestJS catalogue and health API |
| Database | JSON and localStorage | PostgreSQL with Prisma schema, migration and seed |
| Commerce | Browser-only demo | Browser bag and demo checkout, no live orders/payment |

The Next.js project is the gift-first migration candidate. The root legacy files still serve the current GitHub Pages site; do not remove them until end-to-end browser verification and a deployment decision. GitHub Pages alone cannot run the NestJS server or a server-rendered Next.js app.

## Structure

    Malar/
      apps/
        web/
          src/
            app/                  # layout, routes, global CSS
            components/           # reusable UI and hero motion
            features/
              catalogue/          # product types, product grid, filtering helpers
              shop/               # shop state, navigation, dialogs and checkout preview
            lib/                  # server-side catalogue loading
            styles/               # existing responsive brand and motion CSS
          public/assets/          # generated from current source images and fonts
        api/
          src/
            catalogue/            # Nest module, controller, service
            database/             # Prisma lifecycle and module
            health.controller.ts
            app.module.ts
            main.ts
          prisma/                 # schema, migration, seed
      packages/
        catalogue/
          catalogue.json         # gift-first initial catalogue, prices are unconfirmed
      scripts/                   # asset sync, one-time import, migration checks
      docs/
      compose.yaml               # local PostgreSQL
      index.html                 # legacy deployment entry point (retained temporarily)

The image tree contains gifts by supplier category, generated bouquet and garland concepts, branding (including the original loading and rotating seal SVGs), hero photos, petal artwork, and local fonts. The storefront syncs referenced assets into its ignored `public/assets` directory before development and production builds.

## Local setup (PowerShell)

Node.js 20.19+ or 22/24 LTS and npm are recommended. Install dependencies from the repository root:

    npm.cmd ci
    npm.cmd --prefix apps/web install
    npm.cmd --prefix apps/api install

The apps have their own lockfiles; use npm ci for reproducible builds.

### Frontend-only preview

    npm.cmd run dev:web

Open http://localhost:3000. Without an API URL, the server reads the shared sample catalogue. This mode is a preview, not a real inventory service.

### Deploy the storefront on Vercel

For the Next.js storefront, set the Vercel project's **Root Directory** to `apps/web`. Enable **Include source files outside of the Root Directory in the Build Step** so the build can read the shared catalogue, asset sources, and sync script. Use the **Next.js** framework preset and turn off the **Output Directory** override. The app's `npm run build` runs the asset sync before `next build`.

When the Vercel project uses the repository root, the root `vercel.json` publishes the legacy storefront from `dist`.

### Database and API

Docker is optional: an existing PostgreSQL installation works with an appropriate connection string. For local Docker:

    docker compose up -d postgres
    Copy-Item apps/api/.env.example apps/api/.env
    Set-Location apps/api
    npm.cmd run db:generate
    npm.cmd run db:deploy
    npm.cmd run db:seed
    npm.cmd run dev

API: http://localhost:3001/api/products, /api/products/gift-147, /api/health.

From the repository root, to connect the frontend to the API:

    Set-Content apps/web/.env.local 'MALAR_API_URL=http://localhost:3001/api'
    npm.cmd run dev:web

The frontend fetches products on the server. An unavailable configured API fails visibly instead of silently displaying potentially stale prices. The seed creates missing products and upgrades the original bundled two-image concept galleries to five. Prices are stored as paise in PostgreSQL and returned as rupees to the storefront. Unconfirmed prices are null and prevent checkout. No live credentials are committed.

### Checks

    npm.cmd run test:migration
    npm.cmd --prefix apps/web run typecheck
    npm.cmd --prefix apps/api run db:generate
    npm.cmd --prefix apps/api run typecheck
    npm.cmd run build:web
    npm.cmd run build:api

Migration checks cover collection counts, stable gift IDs, image files, distinct previews, translated fields, and TS/TSX syntax.

## Remaining work before cutover

1. Review bouquet and garland concepts and supply or approve product photography. Confirm prices and availability before live shopping.
2. Add customer, order and inventory workflows, delivery, and payment when requirements are decided.
3. Decide hosting and deploy the new applications, then retire the static entry point after sign-off.

## Catalogue and product photos

- The central `packages/catalogue/catalogue.json` supplies 50 gifts, 11 bouquets and 17 garlands for local previews and fresh seeds. Gift product IDs, data and 68 original photos are preserved.
- Both `/api/products` and `/api/products/:id` expose the ordered, approved `images` array. The additional `previewImages` field is returned when concept assets exist. The storefront uses the concept gallery when the approved list is empty and labels the images in English or Tamil.
- Add authorized local WebP or AVIF photos under `product-images/bouquets/` or `product-images/garlands/`. Use `/assets/images/bouquets/…` or `/assets/images/garlands/…` URLs in the catalogue, in the desired display order. For an existing database update the corresponding product’s `images` array after approval. `npm run db:seed` updates concept galleries that exactly match the original two bundled photos and preserves approved photos, confirmed prices and customized galleries.
- `product-images/previews/` contains 140 concept WebPs, five per bouquet or garland. The built-in image generation prompts specified one named product per square studio frame, warm daylight, muted stone or fabric backgrounds, and different arrangements from overhead, front and three-quarter angles. The concepts await shop approval.
- The Gifts hero retains the original photo. The Bouquets and Garlands slides use generated editorial photos saved under `assets/images/collections/` with separate panoramic and mobile crops. Prompts placed the featured arrangement on the right with a clear warm peach area for copy. The hero pauses offscreen, in a background tab and during hover or keyboard interaction. The carousel and ambient petals respect reduced-motion preference.
- The original MT-Seal SVG overlays the gift photos using the coordinates in `packages/catalogue/seal-layout.json` and is also applied to the new product photos. With reduced motion the gift photos show their baked seal and the new photos show the static seal.
- The original Loading-Malar SVG is shown during route loading and as a brief first-session brand intro. The intro can be dismissed by input and is skipped for reduced motion.
