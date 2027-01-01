# Mangystau Tour 999 — Expedition Website (EN)

High-performance, SEO-engineered website for **Mangystau Tour 999** (`https://mangystautour999.kz`), built with **Astro 5**, modern fluid Vanilla CSS, and Vercel Serverless Functions.

## Highlights
- **28 Static SEO Pages (EN):** Home, Tours Catalog, 7 dedicated tour routes (`/tours/1-day` through `/tours/7-day`), full 2027 Open Group Departures calendar (61 real dates), Locations Hub, 12 individual Mangystau landmark landing pages (`/locations/bozzhyra`, `/locations/tuzbair`, etc.), About & Fleet (all 7 guides), Reviews, Contact, Privacy Policy, and branded 404.
- **Technical SEO Built for Top-1:** Clean non-`www` canonicals, automatic `sitemap-index.xml`, `robots.txt`, full JSON-LD (`TravelAgency`, `TouristTrip`, `Offer`, `FAQPage`, `TouristAttraction`, `BreadcrumbList`), 1200x630 JPG OpenGraph cover, explicit image dimensions + WebP assets, and 301 redirects from legacy Tilda routes in `vercel.json`.
- **Interactive UX:** Live `USD / EUR / KZT` currency switcher, interactive SVG Mangystau 4x4 route map, 5-step Expedition Configurator with live pricing math, filterable 2027 group calendar, native View Transitions and scroll-driven progress bar.
- **Vercel Serverless Lead API (`/api/inquiry`):** Honeypot spam protection, UTM attribution, optional server-side forwarding to Telegram or CRM webhook, and instant WhatsApp summary handoff.

## Development

```bash
npm install
npm run dev
npm run build
```

## Optional Vercel Environment Variables

Configure these in **Vercel Project Settings -> Environment Variables** to receive booking and review submissions automatically:

- `TELEGRAM_BOT_TOKEN` — Telegram bot token for lead notifications
- `TELEGRAM_CHAT_ID` — Destination chat/group ID for Aktau dispatchers
- `INQUIRY_WEBHOOK_URL` — Optional CRM / Make / Google Sheets server-side webhook URL
