# Lumacut growth plan: 50,000 PKR (~$185) a month from AdSense

Branch: `growth-plan`. Nothing here is merged until it's approved.

Revised after a review: fewer features, demand checked before building, measurement first, and
safer wording on passport photos, "works offline", Reddit and privacy.

## 1. Where we stand

- 9 browser-based tools: background remover and editor, compressor, converter, crop/resize, upscaler, watermark, social-media sizes, batch.
- 12 long-form guides with diagrams, 8 tool landing pages, 11 exact-search pages, 53 URLs in the sitemap.
- AdSense: Auto ads, `ads.txt` live, a hook for the consent (CMP) message already in the footer.
- **AdSense: site added and verified, review in progress ("Getting ready").** Not approved yet.

## 2. Step 0: gates before any new feature

Nothing else starts until these are done. Without them we're guessing.

1. **AdSense review (in progress).** Approval comes first.
   - While the review runs, the live site only gets new content (guides) and fixes. No big structural changes.
   - New features are built and tested on this branch in the meantime, and merged only after approval.
   - If the review is rejected, we fix the reasons Google gives before anything else.
2. **Measurement.** Search Console and Bing Webmaster Tools with the sitemap submitted, and Cloudflare
   Web Analytics live. After 4 weeks we have real numbers for: visitors by country, pages per visit,
   and which pages get impressions.
3. **Consent message.** Turn on the GDPR message in AdSense → Privacy & messaging (a certified CMP is
   required for visitors from the EEA, UK and Switzerland).
4. **Speed.** Split the 500 KB+ JavaScript bundle; load each AI model only when its tool is used.
   Every new feature below follows the same rule.

## 3. The core idea

Generic keywords ("remove background", "compress image", "resize image") belong to remove.bg, iLoveIMG,
TinyPNG and Canva. A new domain won't rank for them for years.

**Instead:** own narrow searches, mostly from US, UK and Canadian visitors, where someone needs a file
that meets an exact rule right now. For each one, build:

1. a page with the exact rule, a table and the official source, and
2. a one-click preset that produces a file meeting the rule, with a pass-or-warn check.

Candidate niches (each still to be checked against real search volume, see section 4):

| Niche | Example searches |
| --- | --- |
| Photo requirements | US passport photo, US visa photo, DV lottery photo, 4x6 passport print sheet |
| Print and craft | Cricut print then cut size, sublimation mug size, image DPI for print |
| Marketplace listing images | Amazon product image requirements, Etsy/eBay/Shopify photo size |
| Fun and shareable | sticker maker online, WhatsApp sticker maker, online photo booth |

## 4. How we decide what to build

Before building any feature:

1. **Check demand** with the Keyword Tool connector: monthly searches in the US/UK, and related questions.
2. **Check competition**: look at the top 5 results. We only build if we can be clearly better
   (faster, private, free print sheet, a pass-or-warn check), not just equal.
3. **Write down the target pages** the feature will rank for before writing code.

If a feature fails steps 1 or 2, it moves to the "later" list.

## 5. What we build: five features, in order

### 1. Passport and visa photo tool (two releases)

**Release 1: upload, crop, check, print**
- Choose a document. Start with 4 that we've verified against the official source: US passport, US visa,
  DV lottery, UK passport. Add more only once these work well.
- Upload a photo. The face is found in the browser, then the photo is cropped to the exact head size
  and exported at the exact pixels and file size.
- A pass-or-warn checklist: head height, background brightness and evenness, pixel size, file size.
- **Free 4×6 print sheet** to print at a pharmacy for about $0.35.
- **Background: coach, don't alter.** The US State Department doesn't allow digitally altered photos.
  The tool tells people to stand against a plain white or off-white wall and warns when the background
  fails, asking for a retake. It never edits the background (see Decisions).
- Wording on every page: "prepares your photo to the published rules; it isn't an official approval".
  Each rule links to its official source, with a "last checked" date.
- Each document gets its own page: spec table, sources, FAQ, the tool at the top.

**Release 2: live camera**
- The camera opens with a face-shaped outline and live hints ("move closer", "too dark"). The outline
  turns green when everything is right, and the photo is taken automatically.
- Clear space around the capture button and preview: no ad may sit where people tap quickly.

### 2. Sticker maker
- Cut out a pet, a person or an object and get a die-cut sticker with a white border.
- Export as a WhatsApp sticker (512×512 WEBP), a printable sticker sheet, or a Cricut Print Then Cut file.
- Uses the background remover we already have, so it's quick to build.

### 3. Print-ready checker
- Upload an image, choose a print size (Cricut, mug wrap, tumbler, card, standard photo sizes) and get
  the real DPI with pass or warn.
- One-tap fixes: upscale if it's too small, mirror for sublimation, add bleed for cards. Each shows a
  clear "Fixed" confirmation.
- Links straight to the craft guides we already have.

### 4. Marketplace presets
- Amazon main image: pure white background, 2000 px square, product filling about 85% of the frame,
  checked for pure white. Then Etsy, eBay and Shopify.
- Includes **product photos in a styled scene** (studio backdrop with a realistic shadow) for secondary
  listing images, where Amazon allows backgrounds.

### 5. "Next step" links and the simple smart drop box
- After each result, a "Next step" box (for example, background removed → resize for Amazon → compress
  under 1 MB). Related guides at the end of each tool.
- Keep processed images in the session so moving between tools doesn't mean uploading again.
- **Smart drop box, simple version:** guess what the photo is from its shape, size and transparency
  (portrait-shaped photo with a face → passport; image with transparency → logo; huge phone photo →
  compress) and offer the likely fixes. No extra AI model; add one later only if this works.

**Across all five:** satisfying animations (background dissolving, file size counting down) and a
before/after slider on results. They're cheap to add and make the tools feel polished.

## 6. Later list (only if the data supports it)

| Feature | Why it waits |
| --- | --- |
| Online photo booth strip | Has search demand, but needs the camera work from the passport tool first |
| 3D mug and tumbler mockups | Big download (3D library); check demand first |
| LinkedIn headshot maker | Crowded with AI headshot apps; check whether we can stand out |
| "Works offline" | Only for tools whose models really stay saved on phones; the badge appears only where it's true |
| On-device stats and badges | Nice for returning visitors, brings no search traffic |

**Dropped:** the pet passport card (little search demand, and an official-looking "passport" is
an unnecessary risk).

## 7. Getting visitors (besides Google)

- **Pinterest**: I make the pins (tall 1000×1500 images from our diagrams and tools) and write their titles
  and descriptions. You upload and schedule a week's batch in one sitting with Pinterest's own scheduler.
- **Free-tool directories**: AlternativeTo and "free tools" lists, once the passport tool is live. I write
  every listing; submitting them is a one-off of about an hour.
- **Not planned: Reddit and forums.** There isn't time for them, and posting links without taking part
  breaks most communities' rules.
- **Seasonal pages, 6–8 weeks early**: DV lottery photos (Aug/Sept), Christmas cards (Oct), graduation,
  Mother's Day sublimation.
- **Guides**: 2 a week, each chosen from keyword data, with an original diagram and sources.

**Time needed from you:** about 1 hour a week, for Pinterest only. Everything else (guides, features, pin
images, listings) I prepare. With so little outreach, Google search does most of the work, so expect the
slower end of the timeline below.

## 8. Privacy, AdSense and Google rules we keep

- Auto ads only. Never ask anyone to click ads, never click our own, no ads on pages with no content.
- Clear space between ads and anything people tap: Download, capture and camera buttons.
- No buying traffic, no traffic exchanges, no bots.
- No mass-produced thin pages: every page has its own real data and sources (Google's scaled-content-abuse policy).
- No copied content or images; only our own diagrams and properly licensed photos.
- **Face data:** the privacy policy says plainly that photos and face positions are processed only on
  the device and are never uploaded or stored. Some US states have strict laws on face data, so this
  must stay true in the code, not just in the policy.
- **Honest claims:** no "government approved", no "works offline" where it doesn't, no "guaranteed acceptance".

## 9. Making the site feel made by people

Google and AdSense don't punish a site for using AI. They punish content that feels generic and shows
no real experience. The goal is to show real people, real tests and real choices, never to fake them.

What a scan of the code found: 261 long dashes (—) in the site text, 24 gradient backgrounds (including
violet, fuchsia and pink, the default look of AI templates), and "in seconds" 7 times. No emoji.

1. **Wording**
   - Replace the long dashes with normal punctuation; cut stock phrases ("in seconds", "effortlessly").
   - Write specific, opinionated lines ("our upscaler struggles with small text; use 2× there, not 4×").
   - State our limits openly.
2. **Look**
   - Drop the purple and pink gradients. One brand colour, a typeface with character, flat surfaces.
   - Use our own diagrams and real screenshots of the tools instead of decorative shapes.
3. **Proof we tested things**
   - A short "We tested it" box in each guide with real numbers from our own tools
     ("this 4.2 MB phone photo became 380 KB at quality 80").
   - Now and then, a few real phone photos from you (a printed 4×6 passport sheet next to a ruler,
     a printed mug). About 15 minutes each time, optional.
4. **Signs of a living site**
   - "Last checked" dates on every rule and guide; a public "What's new" page with dated changes.
   - An About page with a real story: why the site exists and who runs it. A real contact email.
5. **Small, cared-for touches**
   - Helpful empty states and error messages, a friendly 404, and defaults the tool explains
     ("we picked 80% because…").

**Never:** a fake team, stock "team" photos, made-up reviews or user counts, or AI-generated photos
passed off as real. They break Google's and AdSense's rules and destroy trust.

## 10. The money maths (estimates, not promises)

What we know: nothing yet about our own traffic. These are typical figures to replace with real data
after step 0.

- Utility pages with US, UK, Canada and Australia visitors typically earn **$2–8 per 1,000 page views**
  (tool pages at the low end, because people focus on the tool and Auto ads place fewer ads).
  Other countries usually earn under $1.
- If 60% of visitors come from those countries, the blend is roughly **$2–5 per 1,000 page views**.
- **Target: $185 a month needs roughly 37,000–90,000 page views a month (about 1,200–3,000 a day).**
  We'll narrow this range once analytics shows our real earnings per 1,000 views.
- Timeline: a new domain often takes **6–12 months**; Google can be slow to trust new tool sites. With
  outreach limited to Pinterest, plan for the 9–12 month end.
- Checkpoints:
  - month 2: Search Console impressions growing every week;
  - month 4: 200+ visitors a day;
  - month 6: earnings per 1,000 views known, and the plan re-checked against the target.

## 11. Phases

| When | Work |
| --- | --- |
| Week 0 | Wording and look clean-up (section 9). Step 0: Search Console + Bing, analytics, GDPR message, split the bundle. Live site: guides only until AdSense approves |
| Weeks 1–3 | Demand check; passport tool release 1 (4 documents, checks, print sheet, a page each) |
| Weeks 3–4 | Sticker maker; animations and before/after slider |
| Weeks 4–6 | Passport tool release 2 (live camera); print-ready checker |
| Weeks 6–8 | Marketplace presets and product scenes; "Next step" links; simple smart drop box |
| Month 3 | Review the data; pick from the later list only what the numbers support |
| Ongoing | 2 guides a week, a weekly batch of pins (1 hour of your time), seasonal pages |

## 12. Decisions

- **AdSense:** under review. Features are built on this branch and merged after approval; the live site
  only gets guides and fixes until then.
- **Your time:** about 1 hour a week, for Pinterest only. No Reddit or forums.
- **Passport backgrounds: coach and check, never alter.**
  - Official rules (US especially) don't allow digitally edited photos, and a rejected photo costs people
    money and time. If our tool edited the background and the photo got rejected, that would be on us.
  - So the tool tells people where to stand (a plain white or off-white wall, even light), checks the
    background, and says "retake" if it fails. It never paints the background white.
  - It still crops to the exact head size and pixel size, which the rules allow.
  - We can revisit this later for documents whose rules clearly allow background changes.
- **About page:** how much the owner shows (first name, city, photo) is still to decide. Until then
  it tells the site's story without personal details.
