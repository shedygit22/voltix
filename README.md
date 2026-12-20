# Voltix

An editorial technology-discovery website for portable power, solar and charging gadgets. Built with **Next.js 15 (App Router)**, **TypeScript** and hand-written CSS. No UI framework, no database, no external services required to run it.

> The brand name lives in one place: `lib/site.ts` (`site.name`). The original brief also mentioned "Wisnotech"; rename the brand there and it updates across the site.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (must pass before deploying)
npm start          # run the production build
```

Node 20+ recommended.

---

## Project structure

```
app/
  layout.tsx                 Root layout, header/footer, Organization + WebSite schema
  page.tsx                   Homepage
  globals.css                The whole design system
  solar-power-stations/      Category pages
  solar-panels/
  power-banks/
  buying-guides/             Guide index + [slug] detail routes
  comparisons/               Comparison index + [slug] detail routes
  products/[slug]/           Product detail pages
  about/ contact/ search/
  privacy-policy/ affiliate-disclosure/ terms/
  api/contact/ api/newsletter/  Form endpoints
  sitemap.ts robots.ts manifest.ts icon.svg
components/                  Reusable UI (cards, header, footer, forms, art, layout)
lib/
  site.ts                    Brand, contact, navigation, affiliate settings
  products.ts                Product catalogue
  categories.ts              Category configuration and editorial content
  articles.ts                Buying guides
  comparisons.ts             Comparison articles + shared article helpers
  seo.ts                     Metadata and JSON-LD helpers
  search.ts                  Search index
  forms.ts                   Validation and rate limiting
  types.ts                   Shared TypeScript types
public/                      og.png (social image), og.svg (source)
```

---

## Managing products

All product data lives in `lib/products.ts`. Pages render it; nothing is hard-coded in the components.

```ts
{
  id: "ecoflow-delta-2",
  slug: "ecoflow-delta-2",          // URL: /products/ecoflow-delta-2
  name: "DELTA 2 Portable Power Station",
  brand: "EcoFlow",
  category: "solar-power-stations", // must match a category slug
  useCase: "Home backup power",     // groups products on the category page
  tagline: "Short card description.",
  description: "Longer description for the detail page.",
  art: "station-large",            // illustration fallback
  image: "/images/my-photo.webp",   // optional real photo
  specs: { capacityWh: 1024, outputW: 1800, chemistry: "LiFePO4", solarInputW: 500 },
  advantages: ["..."],
  limitations: ["..."],
  bestFor: ["..."],
  source: "Manufacturer-published specifications",
  affiliateUrl: null,              // see below
  price: null,                     // null renders "Check latest price"
  currency: "USD",
  lastVerified: null,              // ISO date once checked, e.g. "2026-12-19"
  availability: "check",
  featured: true,
  preview: true,                   // shows the "Preview" badge
}
```

**Rules the site is built around:** leave a field `null` rather than guessing. Never add a price, rating or review you cannot verify. If a product has no verified image, the illustration fallback is used and the detail page says so.

Adding a category later: add it to `lib/categories.ts`, create `app/<slug>/page.tsx`, and point products at it. The nav is in `lib/site.ts`.

---

## AliExpress affiliate links

Everything is centralised in `lib/site.ts`:

```ts
export const affiliate = {
  enabled: false,          // flip to true after approval
  network: "AliExpress Affiliate Program",
  trackingId: null,        // your affiliate tracking ID
  disclosurePath: "/affiliate-disclosure",
};
```

Then paste the approved link into each product:

```ts
affiliateUrl: "https://s.click.aliexpress.com/e/_YOUR_APPROVED_LINK",
```

What happens automatically:

- Links open in a new tab with `rel="sponsored nofollow noopener noreferrer"`.
- If `trackingId` is set, `withAffiliateTracking()` adds `aff_id` (and an optional campaign parameter) to the URL.
- Products **without** an affiliate URL show an internal “View Product” / “Read the buying guide” action instead of a buy button. Nothing is presented as an affiliate offer before it exists.

**Do not** invent tracking IDs, prices or discounts. Update the affiliate disclosure page wording once the programme is approved.

---

## Imagery

The site ships with a cohesive set of **original SVG illustrations** (`components/product-art.tsx`), not photographs. No AI-generated images are presented as real product photos, and no product imagery is scraped.

To use real photography:

1. Use genuine product images from the manufacturer, an authorised supplier, an approved affiliate feed, or properly licensed lifestyle photography.
2. Save optimised files (WebP/AVIF preferred) to `public/images/`.
3. Set `image: "/images/file.webp"` on the product. `ProductMedia` renders it instead of the illustration.
4. Keep a consistent 4:3 ratio for cards, write meaningful alt text, and record the source/licence in your notes or in the product's `source` field.

The social share image is `public/og.png` (1200×630), generated from `public/og.svg`.

---

## Forms

- `POST /api/contact` validates name, email and message, uses a honeypot field and per-IP rate limiting.
- `POST /api/newsletter` validates the email, honeypot and rate limit.
- Without configuration, submissions are appended to `.data/*.ndjson` (local development only; **not persistent on Vercel**).
- For production set either:
  - `RESEND_API_KEY` + `CONTACT_TO_EMAIL` for contact email delivery, and/or
  - `NEWSLETTER_WEBHOOK_URL` for newsletter signups (Zapier, Make, Mailchimp, etc.).

Copy `.env.example` to `.env.local` and fill in what you use.

---

## SEO

- Per-page titles, descriptions, canonicals, Open Graph and Twitter cards via `lib/seo.ts`.
- `app/sitemap.ts` and `app/robots.ts` are generated from the same data as the pages.
- JSON-LD: Organization, WebSite (with SearchAction), BreadcrumbList, Article, FAQPage, and Product (without fabricated offers/ratings).
- Set `NEXT_PUBLIC_SITE_URL` to your real domain before deploying so canonical URLs are correct.

---

## Deploying to Vercel

1. Push the project to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project**, import the repository. Framework preset is detected as Next.js; no special build settings needed.
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, optional email/webhook keys).
4. Deploy. `npm run build` is the same command Vercel runs, so if it passes locally it will pass there.
5. Custom domain: **Project → Settings → Domains → Add**, enter your domain, then create the DNS records Vercel shows (typically an `A` record for the apex and a `CNAME` for `www`). DNS can take a while to propagate; Vercel issues the certificate automatically.

> If the `*.vercel.app` URL asks you to log in to Vercel (or returns 404), the team has **Deployment Protection** enabled. Disable Vercel Authentication under Team/Project → Settings → Deployment Protection, or simply connect a custom domain, which is exempt from that protection by default.

---

## Advertising (Adsterra)

The ad system is scaffolded but off by default: nothing renders until real ad codes are added.

1. **Apply** at adsterra.com as a publisher and add your site. A custom domain is strongly recommended; `*.vercel.app` subdomains are often reviewed less favourably.
2. **ads.txt (optional):** Adsterra does not provide an ads.txt line by default, because its advertisers don't require one. If you want one, ask Adsterra support for the details and add the line to `public/ads.txt`.
3. **Create ad units** in the Adsterra dashboard and copy the full HTML snippet for each.
4. **Paste the snippets** into `lib/ads.ts`, e.g. `"article-inline": "<script>...</script>"`, and set `enabled: true`.
5. Slots are already placed on article pages (inline + sidebar) and the homepage, via `components/ad-slot.tsx`, with reserved height to limit layout shift.
6. **Before going live with ads:** update the privacy policy (already mentions ad partners), add a cookie-consent banner if you serve EU/UK visitors, and keep ads away from navigation and buttons to comply with network placement rules.

Verify with `npm run build` and check the live page after deploy.

## Honest notes

- This is a **preview catalogue**: products have manufacturer-published specs, no prices, no ratings and no affiliate links yet.
- No analytics or cookie banner is installed. Add your preferred analytics (and consent handling where required) before launch, and update the privacy policy to match.
- The legal pages are practical templates, not legal advice. Have them reviewed for your jurisdiction before going live.
- The site does not claim hands-on product testing anywhere, and it should stay that way unless products are actually tested.
