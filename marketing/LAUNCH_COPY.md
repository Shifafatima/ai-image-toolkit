# PixelForge launch copy kit

Replace `https://your-domain.com` with the real domain before posting. Graphics are in `marketing/graphics/`.

**Positioning in one line:** Free AI image tools that run 100% in your browser. Your photos never leave your device.

**Honest proof points:** use only these. Never invent user counts or reviews.

- No upload. Processing happens on-device with WebAssembly and ONNX.
- No sign-up, no watermark, no daily limit.
- 9 tools: background remover, compressor (to an exact KB size), converter, crop/resize, upscaler, background editor, watermark, batch processing, social media sizes.
- Works on phones.

---

## Product Hunt

- **Name:** PixelForge
- **Tagline (60 chars max):** Free AI background remover that never uploads your photos
- **Topics:** Design Tools, Photography, Privacy, Artificial Intelligence

**Description:**

> PixelForge is a free image toolkit that runs entirely in your browser. You can remove backgrounds with on-device AI, compress to an exact size (20KB, 50KB, 100KB), convert PNG/JPG/WEBP, resize for social media, upscale, and add watermarks. There is no upload, no account and no watermark on your results.

**Maker's first comment:**

> Hi PH 👋 Most "free" background removers upload your photo to a server, add a watermark, or limit you to low resolution unless you pay. I wanted one that does the work on your own device, so private photos (IDs, signatures, family pictures) never leave your computer.
>
> The background model runs in WebAssembly in the browser. The first run downloads the model once and caches it. After that it works even on slow connections.
>
> I'd love feedback on what tool to add next. HEIC → JPG and a passport-photo maker are at the top of my list.

Gallery: `og-image-1200x630.png`, then screenshots of the tool pages at 1270×760.

---

## Show HN

**Title:** Show HN: PixelForge – background removal and image tools that run fully in the browser

> I built a set of image tools (background removal, compress-to-target-size, format conversion, resize, upscale) where all processing happens client-side. Background removal uses an ONNX model via WebAssembly, with a cross-origin-isolation service worker for multi-threading on static hosting.
>
> Nothing is uploaded, so it's usable for sensitive images like signatures or ID scans. The compressor binary-searches JPEG/WEBP quality and then scales down to hit an exact KB target, which is what job and visa portals often require.
>
> Happy to talk about the tradeoffs: model size vs. quality, first-load time, and Safari quirks.

HN tip: post Tuesday–Thursday, 8–10am US Eastern. Stay in the thread and answer every comment. Don't ask anyone for upvotes.

---

## Reddit

Read each subreddit's self-promotion rules first. Lead with value and disclose that you built it.

| Subreddit | Angle |
|---|---|
| r/InternetIsBeautiful | "A free background remover that works offline in your browser — nothing is uploaded" |
| r/SideProject, r/webdev | Build story: client-side ML, wasm, prerendered SEO |
| r/privacy | Only as a helpful answer when someone asks for a private image tool |
| r/Etsy, r/EtsySellers, r/AmazonSeller | "/product-photo-white-background — free white backgrounds for listings" |
| r/IndiaInvestments / r/developersIndia / exam & visa subs | "/compress-image-to-50kb" for form uploads. This is a huge long-tail need. |

**Template:**

> I made a free tool for [problem]. It runs in your browser, so your image is never uploaded, and there's no watermark or sign-up. [link] — I built it, so feedback welcome.

---

## Social captions

**X / Threads:**

> Removed this background in 5 seconds — and the photo never left my laptop. 🔒
> PixelForge is free, no sign-up, no watermark.
> 👉 https://your-domain.com/tool/background-remover

> Need a photo under 50KB for a job or visa form?
> Drop it here → pick 50KB → download. Done.
> https://your-domain.com/compress-image-to-50kb

**Instagram** (graphic: `instagram-post-1080.png`):

> Remove any background in 5 seconds ✨ 100% free · no upload · no watermark. Link in bio.
> #removebackground #productphotography #etsyseller #smallbusinesstips #photoediting #aitools #canvatips #contentcreator

**Pinterest** (graphic: `pinterest-pin-compress.png`):

- **Link:** https://your-domain.com/compress-image-to-50kb
- **Title:** Compress Image to 50KB, 100KB or 200KB — Free Online
- **Description:** Shrink a photo to an exact file size for job applications, visa forms and exam portals. Free, no sign-up, and your image never leaves your device.

**LinkedIn:**

> I shipped a small side project: PixelForge, a free image toolkit where all the AI runs in your browser. No uploads means it's safe for signatures, ID scans and client work. Would love feedback from designers and marketers. 🔗 https://your-domain.com

---

## Press / directory blurb

**50 words:**

> PixelForge is a free, privacy-first image toolkit. It removes backgrounds with on-device AI, compresses photos to an exact KB size, converts between PNG, JPG and WEBP, and resizes for social media, all inside the browser. Images are never uploaded, and there's no sign-up and no watermark.

**25 words:**

> Free browser-based image tools: AI background removal, compress to KB, convert, resize. Nothing uploaded, no sign-up, no watermark.

---

## Directories to submit to (free backlinks and AI-engine mentions)

**Major listings:**

- [ ] Product Hunt
- [ ] AlternativeTo: list as an alternative to remove.bg, TinyPNG and iLoveIMG
- [ ] SaaSHub
- [ ] Futurepedia
- [ ] There's An AI For That
- [ ] Toolify.ai
- [ ] AI Tools Directory (aitoolsdirectory.com)
- [ ] Uneed

**Smaller listings:**

- [ ] BetaList
- [ ] Indie Hackers (product page and a milestone post)
- [ ] Microlaunch
- [ ] Peerlist Launchpad
- [ ] DevHunt

**Community:**

- [ ] GitHub awesome-lists: awesome-privacy, awesome-webassembly, awesome-design-tools. Open a PR with a one-line entry.
- [ ] Quora and Stack Exchange (Graphic Design): answer real questions and link only when it helps.

**Order:** directories first (week 1), then Reddit, HN and PH once you have 2–3 guides and the OG image is live.
