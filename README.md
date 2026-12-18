# Matha Fancy

Online shop for Matha Fancy, a 1 gram gold jewellery shop in Erode.

Next.js (App Router), Tailwind CSS, Lenis, GSAP, WebGL2.

## Run

```bash
npm install
npm run dev
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live address before deploying, so shared links show the right preview image.

While `npm run dev` is running, every file you save shows up in the browser at once.

## What to edit

| To change | Edit |
| --- | --- |
| A product, its price, sizes or text | `src/models/product.model.ts` |
| Delivery charge, free-delivery amount, ways to pay | `src/models/store.model.ts` |
| Address, hours, WhatsApp number, social links | `src/models/shop.model.ts` |
| A product photo | the file in `public/photos`, named after the product's slug, and the same piece with its background removed in `public/pieces` (and a 320 x 400 copy in `public/pieces/small`; every other size is made by itself when the site is built) |
| An offer, or a sold-out piece | `was: 1200` (the old price) or `soldOut: true` on the product |
| The New arrivals and For the wedding shelves | the two lists at the end of `src/models/product.model.ts` |
| The gold news line at the top, the price bands | `src/models/store.model.ts` |
| Help page answers | `src/models/help.model.ts` |

A new product needs one entry in `product.model.ts`, one photo, and one cut-out. It then appears in the shop, in search, and in its family.

## How an order works

There is no server and no online payment yet. The tray, wishlist, orders and account details live in the buyer's own browser (`src/lib/shop-state.ts`). Checkout opens WhatsApp with the order written out to the shop's number, and the shop confirms stock and payment there. A single piece, or a whole tray, can also be sent without the checkout.

## The scroll scene

Only the hero moves with the scroll. Everything else holds still. `src/views/home/Hero.tsx` is the page, `PendantStage.tsx` the movement, `pendant.shader.ts` the drawing, and `public/pendant` its two cut-out pictures (with and without the ruby).

The loading screen is `src/views/layout/Loader.tsx`; its kolam is worked out in `src/lib/kolam.ts`.

## Structure (MVC)

- `src/models`: shop details, store rules, categories, products. Edit content here.
- `src/controllers`: turn models into what pages need, add up the tray, check the order form, and build the WhatsApp links.
- `src/views`: the interface, grouped by page.
- `src/app`: routes only.
- `src/lib`: scroll, GSAP setup, frame player, WebGL helper.

## Replacing media

Raw files live in `media-src/` (not in git, keep a backup). `node scripts/media.mjs [spin] [hero] [products] [brand]` converts them into `public/`. Product photos are named by product slug. Jhumka stills are cached for a week, so put a changed set in a new folder name.

## Before launch

- Replace the generated photos and product names with the real stock.
- Replace every price marked `priceFrom: "sample"` in `product.model.ts`, and confirm the delivery and payment rules in `store.model.ts`.
- Confirm address and the 1 gram gold description with the shop.
- Read and agree every answer in `help.model.ts`, above all Returns and Delivery.
- Remove `robots: noindex` in `src/app/layout.tsx`.
