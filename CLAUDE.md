# DinDrenering (dindrenering.no)

Norwegian site that compares drainage (drenering) contractors and sends homeowners'
quote requests on to them. Next.js 15 App Router as a fully static export
(`output: "export"` → `out/`), hosted free on Cloudflare Pages, which builds every
push to `main`. There is no CMS and no paid service; keep it that way. (Moved off
Netlify on 2026-10-30, after its credit-based free plan ran out from deploys plus
bot traffic.)

## Goal

Rank on Google for drenering searches in Norway. For roughly two months (from
late October 2026) the job is steady content: new articles plus improving thin
pages. If traffic picks up, the owner will contact drenering contractors and
charge them per lead, so the content also has to be trustworthy enough for a
contractor to want to be listed here.

**Read `STRATEGY.md` before planning any work.** It holds the priorities,
keyword map, city-page approach and owner tasks. `content/PLAN.md` is the
ordered backlog.

## Where content lives

All written content is Markdown with frontmatter, read at build time by
`src/queryFactory/Article.tsx` and rendered by one shared layout
(`src/components/site/ArticleLayout.tsx`):

| Folder | URL | What |
|---|---|---|
| `content/guides/<slug>.md` | `/drenering/<slug>` | Pillar guides (also in the header "Guider" menu, sorted by `order`) |
| `content/tjenester/<slug>.md` | `/tjenester/<slug>` | Service pages |
| `content/blog/<slug>.md` | `/blog/<slug>` | Articles (spokes) |
| `content/avlop/<slug>.md` | `/avlop/<slug>` | Separate avløp section (STRATEGY.md section 10b); never in the header or homepage |

Frontmatter:
```yaml
title: "..."          # H1
metaTitle: "..."      # optional <title> (≤60 chars, keyword first)
navTitle: "..."       # short name for menus and cards
description: "..."    # meta description, ~150 characters
summary: "..."        # 1–3 sentence direct answer shown in the "Kort svar" box
date: "YYYY-MM-DD"
updated: "YYYY-MM-DD" # bump when content changes meaningfully
readingTime: 6
order: 3              # guides/services only: menu order
image: "/illustrations/<name>.svg"
imageAlt: "..."
faq:                  # rendered as an accordion + FAQPage JSON-LD
  - q: "..."
    a: "..."
sources:              # rendered as a "Kilder" list; every specific number needs one
  - name: "..."
    url: "https://..."
```

- In the body, use `##` for sections (they become the table of contents) and
  don't repeat the H1, the FAQ or a closing CTA; the layout adds those.
- City pages: `/drenering/<city>` from `KOMMUNER` in `src/utils/Constants.ts`,
  rendered by `src/components/city/CityPage.tsx`. Guides and cities share the
  `/drenering/[slug]` route, so a guide slug must never equal a city slug.
- Illustrations: `public/illustrations/<name>.svg`, reused across pages where they fit.
- Homepage, hubs (`/drenering`, `/tjenester`, `/om-oss`), the quote flow
  (`src/components/quote/`) and legal pages are TSX.

## Writing

- Norwegian bokmål, written the way a knowledgeable Norwegian tradesperson
  explains things to a homeowner: direct, concrete and practical.
- Avoid the typical AI tells: no "I dagens samfunn…" openers, no emoji bullets
  (✅ ❌), no closing section titled "Konklusjon" that repeats the article, no
  stacks of identical bullet lists, no hype adjectives. Vary sentence length.
  Answer the reader's question early.
- Each article goes after one main search intent (e.g. "drenering pris per meter",
  "drenering på leirgrunn"). Put the main keyword in the title, the H1, the first
  paragraph and the slug, and don't stuff it anywhere else.
- Link to 2–4 related pages on the site (guides, /drenering/pris, relevant city
  pages) and end with a natural pointer to `/tilbud`.
- Don't write an article whose search intent an existing article or page already
  covers. Improve that page instead.

## No made-up facts (most important rule)

Readers and contractors will notice wrong numbers, and one obvious error costs the
whole site its credibility.

- Never invent prices, statistics, regulations, product names, companies,
  customer quotes, testimonials or reviews.
- Prices: give wide national ranges, say what drives the price (meters of wall,
  depth, ground conditions, access, rock, disposal), and say that local quotes
  vary. Never claim a specific price for a specific city ("i Kristiansand koster det
  X kr") unless a cited source states it.
- Local content (city pages): only facts that are well established and checkable,
  such as marine clay being common around Oslo and Trondheim, heavy rainfall in
  Bergen, or frost and snowmelt in Northern Norway. When unsure, leave it out.
- Specific numbers or rules need a real source that you have actually checked,
  linked in the text (e.g. SINTEF Byggforsk, NVE, the Norwegian Meteorological
  Institute, SSB, TEK17 at dibk.no, Finance Norway, the municipality). If you can't
  verify it, write around it.
- Hedge honestly ("typisk", "ofte", "avhenger av") instead of being falsely precise.
- Never make claims about the service itself that aren't true today: no
  "#1", no savings figures, no ratings or stars, no example companies, no network
  size ("tusenvis", "stort nettverk"), no "verifisert/lisensiert", no response-time
  promises ("innen 24 timer"), no 24/7. The site is run by one person and is only
  just signing up contractors. The other direction matters just as much: never
  write that the site has no, few or only new partner firms, that it is
  "under oppbygging", or that coverage is thin (owner, 2026-12-12: it would
  kill trust). For each lead the owner finds firms in that area; describe
  that neutrally ("firma som jobber i ditt område", "opptil 3 firma"). On 2026-10-27 the owner found an invented
  "spart 8500 kr i gjennomsnitt" badge and a whole set of claims like these had to
  be removed.
- Owner and contact details live in `OWNER` in `src/utils/Constants.ts`; reuse
  it instead of hardcoding them.
- Forms post JSON to the Cloudflare Pages Function `functions/api/[form].ts` via
  `src/utils/submitForm.ts`. It emails the lead to the owner through Resend
  (free: 100 emails a day). A new form or field must be added to `FORMS` there.
- Analytics: PostHog (EU cloud, session replay on every visit, inputs masked)
  loads from the inline snippet in `src/utils/posthogSnippet.ts`, rendered in
  `<head>` by `app/layout.tsx`. Keep the loader line verbatim. There is no
  consent banner yet (the owner's temporary choice); the privacy page
  describes the setup, so update it if the tracking changes.
- Custom events go through `track()` in `src/utils/track.ts` (never names,
  phone, email or address). Current events: `quote_form_viewed`,
  `quote_step_completed`, `quote_submitted`, `quote_submit_failed`,
  `quote_quickstart_submitted`, `calculator_used`, `offer_compare_used`, plus `quote_cta_clicked` and
  `faq_opened` from the site-wide listener in `src/components/site/Analytics.tsx`.
  A new link to `/tilbud` is tracked automatically; give prominent ones a
  `data-cta="<location>"` attribute so they can be told apart.
- Static export means no Next.js server features: no middleware, no
  `redirects()`, no route handlers that take POST, no server actions, no image
  optimisation, no ISR. Redirects go in `public/_redirects`.

## Images

- Only SVG illustrations, written by hand as SVG code. Never photos and never
  realistic AI-generated images.
- Style: flat, simple vector, slightly playful (a small twist, e.g. a house wearing
  rain boots or a pipe with a face) but clearly about the topic. Use the brand
  blues (`#1e3a8a` `#2563eb` `#60a5fa` `#bfdbfe` `#eff6ff`), with earth tones for
  soil and gravel. No text inside the image.
- Set `viewBox` (1200×600 for article headers), keep files small (<30 KB) and
  write a descriptive `imageAlt`.

## Shipping changes

- Run `npm run build` before committing; it writes the site plus sitemap and
  robots.txt to `out/` (git-ignored). To check pages locally, serve `out/` with
  `npx serve out`.
- Commit to `main` and push. Cloudflare Pages builds and deploys automatically
  (free plan: 500 builds a month). Don't wait for or poll the live deploy.
- Old city URLs (`/drenering/Oslo`) 301 to slugs in `public/_redirects`. Every
  indexable page sets `alternates.canonical`.
- The canonical host is `https://www.dindrenering.no` (the apex redirects to www).
  Hardcoded absolute URLs must use www.
