# Malar — migration architecture

## Current state and target

| Layer | Existing | New implementation |
| --- | --- | --- |
| Frontend | Static HTML and Preact | Next.js App Router, React and strict TypeScript |
| Styling | Custom responsive CSS | Tailwind CSS + retained Malar styling |
| Motion | Canvas and Web Animations | GSAP for hero entrance/petals, CSS for transitions |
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

The new image tree contains gifts by supplier category, branding (including the original loading and rotating seal SVGs), hero photos, petal artwork, and local fonts. Bouquets and Garlands have empty menu sections until real products and photos are supplied. Legacy flower samples are not exposed by the Next.js storefront or API. Asset copies are generated and excluded from Git; originals remain the source until the legacy site is retired. Do not publish the separate private photo-editing workspace.

## Local setup (PowerShell)

Node.js 20.19+ or 22/24 LTS and npm are recommended. Install dependencies from the repository root:

    npm.cmd ci
    npm.cmd --prefix apps/web install
    npm.cmd --prefix apps/api install

The apps have their own lockfiles; use npm ci for reproducible builds.

### Frontend-only preview

    npm.cmd run dev:web

Open http://localhost:3000. Without an API URL, the server reads the shared sample catalogue. This mode is a preview, not a real inventory service.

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

The frontend fetches products on the server. An unavailable configured API fails visibly instead of silently displaying potentially stale prices. The seed creates missing products without overwriting existing database data. Prices are stored as paise in PostgreSQL and returned as rupees to the storefront. Unconfirmed gift prices are null and prevent checkout. No live credentials are committed.

### Checks

    npm.cmd run test:migration
    npm.cmd --prefix apps/web run typecheck
    npm.cmd --prefix apps/api run db:generate
    npm.cmd --prefix apps/api run typecheck
    npm.cmd run build:web
    npm.cmd run build:api

Migration checks cover source catalogue count, stable IDs, photo files, translated fields, and TS/TSX syntax. They are not a substitute for full framework build, database migration, API requests, and browser regression tests.

## Remaining work before cutover

1. Run both builds and type checks.
2. Run PostgreSQL, apply and verify the migration, seed, and exercise the API.
3. Compare old/new storefronts at mobile and desktop widths; confirm bilingual search, sorting, gallery, favourites, bag persistence and keyboard-accessible dialogs. GSAP hero petals replace the old canvas; the original branded loading SVG and the rotating gift-photo seals are restored; wishlist burst/bag flight animation is not yet ported.
4. Confirm gift prices, bouquet/garland inventory, photo publication rights and stock before exposing live shopping.
5. Add customer/order/inventory modules, server-side quote validation, delivery and payment only when real requirements are decided.
6. Decide hosting and deploy the new applications; retire the old static entry point only after sign-off.

## Gift-first requirement (2026-12-29)

- Primary catalogue: 50 gift products, 68 original images.
- Navigation: Home, Gifts, Bouquets, Garlands (desktop and mobile). The old flower-shop and daily-price menus and sample flower products are excluded.
- Bouquets and Garlands return an empty collection until real listings arrive. PostgreSQL's collection enum supports both; existing flower rows are archived rather than deleted.
- The original MT-Seal SVG overlays each already-branded image using the stored dimensions and seal position in packages/catalogue/seal-layout.json. The original photo bytes are unchanged. Reduced-motion preferences show the baked static logo instead.
- The original Loading-Malar SVG is shown during route loading and as a brief first-session brand intro. The intro can be dismissed by input and is skipped for reduced motion.
