# Lumacut — Launch, SEO/GEO & Ad Monetization Plan

## 0. What is already done in the code

- **Every route is prerendered** as its own `index.html`, with a unique title, description, canonical, Open Graph and Twitter tags, JSON-LD and a crawlable text snapshot. JSON-LD types: WebApplication, HowTo, FAQPage, BreadcrumbList, Organization, WebSite.
- **`sitemap.xml`, `robots.txt` and `llms.txt` are generated on every build.** `robots.txt` explicitly allows AI crawlers: GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others.
- **Each tool page has a visible "About / How to use / FAQ / More tools" section.** This gives Google and AI engines real text to rank and quote.
- **Each tool is lazy-loaded** as a separate chunk.
- **Unknown URLs return a real 404** marked noindex, instead of redirecting to the home page.
- **Single source of truth:** all copy lives in `src/seo/content.ts`. Edit it there to change titles, descriptions or FAQs.
- **12 search-intent landing pages** are defined in `src/seo/landings.ts`. Each one opens the real tool with a preset and is prerendered and listed in the sitemap.
  - `/compress-image-to-20kb`, `/compress-image-to-50kb`, `/compress-image-to-100kb`, `/compress-image-to-200kb`
  - `/png-to-jpg`, `/jpg-to-png`, `/webp-to-jpg`, `/jpg-to-webp`, `/webp-to-png`
  - `/remove-background-from-logo`, `/remove-background-from-signature`, `/product-photo-white-background`
  - To add one, copy an entry. No other code changes are needed.
- **The compressor can hit an exact size target**: 20KB, 50KB, 100KB, 200KB, 500KB or 1MB.
- **Ads, consent and analytics are wired in and switched by env vars** (see `.env.example`):
  - **AdSense:** setting `VITE_ADSENSE_CLIENT` injects the AdSense script and verification meta, and generates `ads.txt`.
  - **Ad slots:**
    - There are 3 responsive slots (`src/ads/AdSlot.tsx`): below the tool, inside the help content, and on the home page.
    - They are never inside the upload or editing area.
    - Each reserves its height (no layout shift) and lazy-loads.
    - In `npm run dev` they show as dashed placeholders. In production they render nothing until configured.
  - **Google Consent Mode v2:** defaults to *denied* in the EEA, UK and Switzerland and *granted* elsewhere. A "Privacy & cookie choices" link in the footer and on the Privacy page reopens Google's consent message.
  - **Analytics:** Cloudflare Web Analytics (cookieless) and/or GA4. Search Console and Bing verification metas are optional.
- **The Privacy Policy and Terms disclose advertising**, covering Google AdSense, cookies, consent, opt-out links, and GDPR/CCPA rights.
- **Marketing kit:**
  - Branded OG image at `public/og-image.png`
  - Promo graphics in `marketing/graphics/`; re-render with `marketing/graphics/render.sh`
  - Launch copy for Product Hunt, HN, Reddit and social, plus a directory list, in `marketing/LAUNCH_COPY.md`
  - A share bar on every tool page

## 1. Domain (week 0)

- **Choice:** **`lumacuttools.com`**, registered on Cloudflare Registrar (at-cost renewals, same dashboard as hosting). The brand stays "Lumacut"; lumacut.com was already taken, and the old "PixelForge" name was dropped because every pixelforge .com variant was taken.
- **Registrar:** **Cloudflare Registrar**, which sells at cost with no markup on renewals, or Porkbun or Namecheap. Turn on WHOIS privacy and auto-renew.
- **Budget:** about $10–15 per year for a `.com`. `.app` and `.io` cost more.

## 2. Hosting (free tier is enough to start)

The app is 100% static and all image processing runs in the visitor's browser, so there are no server costs.

| Option | Why |
|---|---|
| **Cloudflare Pages (recommended)** | Free, unlimited bandwidth, global CDN, same dashboard as the domain. Our largest file (ONNX wasm, about 24 MB) is under its 25 MiB per-file limit. |
| Vercel | Also excellent. The Hobby plan is **non-commercial**, so ads require Pro at $20/mo. |
| Netlify | Fine. The free bandwidth cap (100 GB) can be hit by the 24 MB model downloads. |

**Cloudflare Pages setup:**

1. Push the repo to GitHub.
2. In Pages, connect the repo.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Add the env var `VITE_SITE_URL=https://lumacuttools.com`.
5. Add the custom domain. Redirect apex to `www`, or the reverse, but pick one and keep it.

## 3. Before launch checklist

- [ ] Set `VITE_SITE_URL` (see `.env.example`). The build warns until you do.
- [x] Contact email is support@lumacuttools.com (Cloudflare Email Routing forwards it; `VITE_CONTACT_EMAIL` overrides).
- [ ] Add an `/about` byline with a real person or company name. This counts toward E-E-A-T and AdSense trust.
- [ ] Run Lighthouse on the home page and one tool page. Target 90+ on Performance, SEO and Accessibility.

## 4. Get indexed (day 1)

1. **Google Search Console:** verify via DNS TXT, submit `https://lumacuttools.com/sitemap.xml`, then use URL Inspection → *Request indexing* on the home page and the top 3 tools.
2. **Bing Webmaster Tools:** import from GSC in one click. Bing also feeds ChatGPT search, DuckDuckGo and Copilot, which matters for GEO.
3. **IndexNow** (optional): Cloudflare has a one-toggle "Crawler Hints" setting that pings Bing and Yandex on changes.

## 5. Content strategy (the part that actually brings traffic)

Tool sites rank on **tool pages** and win long-tail searches with **guides**.

- **Expand pages per intent.** Each page targets one search intent, uses the same tool component, and gets its own copy in `content.ts`:
  - `/remove-background-from-logo`
  - `/remove-background-from-signature`
  - `/passport-photo-white-background`
  - `/png-to-jpg`, `/webp-to-png`, `/heic-to-jpg`
  - `/compress-image-to-100kb`, `/compress-image-to-20kb`
  - `/instagram-post-size`, `/youtube-thumbnail-size`
- **Add a `/blog` with 2–4 genuinely useful articles a month.** Examples: "How to make a product photo white background for Amazon" and "Best image size for Instagram in 2027". Each article links to the matching tool.
- **Use keyword research to choose pages.** The KeywordTool.io connector here can return search volumes. Pick terms with real volume and weak competition.
- **GEO, so ChatGPT, Perplexity, Claude and Google AI Overviews cite you:**
  - Keep answers short, factual and quotable. The FAQ blocks already do this.
  - Add comparison and "best free X" content with honest tables.
  - Keep `llms.txt` current.
  - Get mentioned on Reddit, Product Hunt, AlternativeTo, "free tools" lists and GitHub awesome-lists. AI engines lean heavily on these third-party mentions.
- **Get backlinks.** Launch on Product Hunt, list on AlternativeTo as an alternative to remove.bg, post a "Show HN" (the privacy and on-device AI angle is a strong hook), and answer relevant Reddit and Quora questions.

## 6. Ads — the monetization path

**Stage A: Google AdSense, from launch to about 10k sessions a month.**

- **Apply once the site has real content:** all tool pages, about 10+ guides, About, Contact, Privacy and Terms. Thin "tool-only" sites often get rejected for "low value content", so the SEO text sections and guides help here.
- **Step-by-step (the code side is done; these are dashboard steps):**
  1. **Sign up** at adsense.google.com with the live domain.
  2. **Copy your publisher ID** (`ca-pub-…`) into `VITE_ADSENSE_CLIENT` on your host, then redeploy. The script, verification meta and `ads.txt` appear automatically. Check `https://lumacuttools.com/ads.txt`.
  3. **Click "Request review"** in AdSense. Approval usually takes days to a few weeks.
  4. **Set up the consent message:** Privacy & messaging → European regulations → create a GDPR message. Use the **3-choice** layout (Consent / Do not consent / Manage options), add your Privacy Policy URL, and publish. Do the same for "US state regulations" if offered. The site's footer link reopens this message.
  5. **Create 3 ad units** once approved. Each should be a Display ad, Responsive, named `after-tool`, `in-content` and `home`. Put their slot IDs into `VITE_AD_SLOT_AFTER_TOOL`, `VITE_AD_SLOT_IN_CONTENT` and `VITE_AD_SLOT_HOME`, then redeploy.
  6. **Leave Auto ads OFF.** Our fixed slots keep ads away from the editor.
- **Placement that keeps Core Web Vitals and UX healthy:**
  - Never place ads inside the upload or editing area. Users must not mis-click.
  - Put one responsive unit below the tool result or download button. That is the highest-intent moment, when the user has just got what they came for.
  - Put one unit in the SEO and FAQ section below.
  - Add a sidebar unit on desktop only.
  - Reserve fixed-height slots with CSS `min-height` to avoid layout shift (CLS).
  - Lazy-load ads below the fold.
  - Skip Auto ads at first. They tend to inject into the tool UI.
- **Expect** a background-remover audience to earn roughly $1–5 RPM. The range is wide because Tier-1 country traffic (US, UK, CA, AU) pays several times more than other countries.

**Stage B: higher-paying networks.**

- **Ezoic:** no traffic minimum. AI-optimized placements.
- **Journey by Mediavine:** from about 1k sessions a month.
- **Raptive or Mediavine:** from 25k–50k+ sessions a month. These usually pay 2–4× AdSense RPM.

**Stage C: diversify revenue.**

- An optional **"Pro" tier**, about $3–5/mo via Lemon Squeezy or Stripe, could offer:
  - HD batch processing
  - No ads
  - A higher-quality ML upscaler
- **Affiliate links** in guides: Canva Pro, Photoroom, stock photo sites.

## 7. Measure

- **Cloudflare Web Analytics:** free and cookieless, so no consent is needed.
- **Google Search Console:** queries, CTR and indexing.
- **AdSense:** RPM per page. Double down on the pages that earn.
- **Weekly loop:**
  1. Find GSC queries in positions 5–20 with high impressions.
  2. Improve those pages' title and description and add FAQ entries.
  3. Re-check in 2–4 weeks.

## 8. Timeline

| When | What |
|---|---|
| Week 0 | Buy the domain, deploy to Cloudflare Pages, set `VITE_SITE_URL`, `VITE_CONTACT_EMAIL` and `VITE_CF_BEACON_TOKEN` |
| Week 1 | Set up GSC and Bing, launch on Product Hunt, AlternativeTo and Reddit |
| Weeks 2–6 | Add more intent landing pages (HEIC→JPG, passport photo, Instagram sizes) and 8–10 guides |
| About week 6 | Apply to AdSense: set `VITE_ADSENSE_CLIENT`, publish the consent message, create the 3 ad units |
| Month 3+ | Iterate on GSC data, then apply to Ezoic or Journey |
| 25k+ sessions | Move to Raptive or Mediavine and consider a Pro tier |
