# SEO strategy: dindrenering.no

Written 2026-10-27. This is the "why" and the priorities. `CLAUDE.md` has the
rules for writing, facts and images; `content/PLAN.md` is the ordered to-do list.
Read all three before doing any work. When something here proves wrong (GSC data
contradicts it, say), update this file and note why in PLAN.md's Done log.

## 1. The goal and how we win

**Business:** homeowners request quotes, and contractors pay per lead. Google
ranking is the means, not the goal. Success, in order: **leads per month** >
Google clicks to commercial pages (pris, rundt hus, cities, /tilbud) > queries
in the top 10 > impressions > indexed pages.

**The opening:** in October 2026, the results for core drenering searches were
dominated by forum threads (byggebolig.no), a few Huseierne.no articles,
Finansklagenemnda PDF rulings and directory listings (1881, Gulesider). Google
ranks forums when it lacks good dedicated pages, and no site owns this topic.
We become **the most useful and most trustworthy place in Norway to understand
drenering and get it done right**. A specialist that goes deep beats
generalist marketplaces on the long tail, and that depth eventually earns the
head terms.

**Realistic timeline** (the domain has little authority):
- Long-tail guides (TG2 drenering, pumpekum, knotteplast): can rank in weeks to 3 months.
- "drenering pris" and "drenering rundt hus": 3–9 months and needs links.
- "drenering + by": hardest. Needs real local value, links and eventually real
  local contractors listed.
- So contractor conversations must not wait for rankings (see section 10).

**What would sink us:**
- Mass-produced thin pages. Google's "scaled content abuse" spam policy
  targets these regardless of how they're written.
- Wrong facts, and templated city pages.
- Invented people, reviews or companies.
- Keyword stuffing, or multiple pages competing for the same query.

## 2. Principles for every piece of work

1. **One URL per search intent.** Check the keyword map (section 4) and grep
   `content/` and `app/` before writing. If a page already covers the intent,
   improve that page instead of adding a new one.
2. **Information gain.** Each page adds something the current top results lack:
   - an explanatory SVG diagram (a cross-section of correct drainage, step by step),
   - a checklist, comparison table or decision guide,
   - sourced numbers, or a worked example ("40 m grunnmur: dette bør tilbudet inneholde").
   Note the info-gain element in the PLAN.md Done log.
3. **Answer first.** The first 2–3 sentences answer the query directly. This
   matters for featured snippets and for AI Overviews, ChatGPT and Perplexity,
   which quote clear, self-contained answers. Then go deep, using
   question-shaped H2s where natural.
4. **Trust.**
   - Cite and link sources, and show "Sist oppdatert".
   - Say where things vary or are uncertain.
   - Be open that we are a comparison service and that contractors pay for leads.
5. **Conversion.** Every page ends with a CTA to `/tilbud` that fits its intent:
   - problem pages: "få en fagperson til å vurdere det"
   - price pages: "få 3 tilbud å sammenligne"
   - process pages: "finn firma som gjør dette"
6. **Internal links, both directions.**
   - A new page links up to its pillar and to 2–4 related pages.
   - Also edit 2 or more existing pages so they link to the new page, with
     descriptive anchor text (never "les mer" or "klikk her").
   - Orphan pages don't rank.
7. **Quality over quantity.** One strong item per run, and one new article a
   week (see the weekly rhythm in section 10). Use the length the
   intent needs (often 1 200–2 000 words for guides) and never pad.
8. **Titles** ≤ 60 characters with the keyword at the front. Descriptions are
   ≤ 155 characters and contain a concrete promise. One H1 per page.

## 3. Site architecture (target)

```
/                         home: pillars, cities, CTA
/drenering                HUB: everything about drenering, links all guides + all cities (#byer)
  /drenering/hva-er-drenering       pillar: basics
  /drenering/pris                   pillar: price ("drenering pris", "pris per meter", "hva koster")
  /drenering/drenering-rundt-hus    pillar: how it's done
  /drenering/vanninntrenging        pillar: water/damp in basement
  /drenering/typer-drenering, /drenerings-renne, /fordeler, /baerekraftig, /klimaendringer
  /drenering/<city>                 local pages
/blog/<slug>              spokes (Markdown in content/blog), each linked from a pillar
/tjenester                HUB + 4 service pages (content/tjenester)
/om-oss                   HUB: who we are, how it works, contact
/tilbud                   the conversion page
```

`/drenering/<slug>` serves both guides (`content/guides`) and cities, so a new
pillar guide can live there; supporting articles go under `/blog/<slug>`. Don't
change existing URLs; if you must, add a 301 in `public/_redirects`.

## 4. Keyword map (one URL per primary keyword)

Status: ✔ exists and is good, ◐ exists but needs work, ○ planned.

| Cluster | Primary keyword (and close variants) | URL | Status |
|---|---|---|---|
| Head + basics | drenering, hva er drenering, drenering definisjon | /drenering/hva-er-drenering (Google already ranks this for "drenering"; `/drenering` is a navigation hub only) | ✔ sourced + rewritten 2026-11-06 |
| Basics | typer drenering | /drenering/typer-drenering | ◐ sourced 2026-11-06; still thin |
| Materials | drenerende masser, drensmasser, pukk drenering | /blog/drenerende-masser | ● (2026-11-11) |
| Price tool | drenering kalkulator | /drenering/kalkulator | ✔ 2026-11-12 (Huseierne range only) |
| Overvann | overvannshåndtering, overvann tomt, drenering av overvann, overvannsanlegg | /tjenester/overvannshandtering | ◐ expanded 2026-11-05 |
| Overvann | overflatedrenering, dreneringsrenne | /drenering/drenerings-renne | ◐ basic, needs sources |
| Price | drenering pris, hva koster drenering, drenering pris per meter | /drenering/pris | ◐ sourced Huseierne range + lifetime added 2026-10-31; needs recent quote data |
| Price | drenering og isolering pris / etterisolering grunnmur | /blog/drenering-og-etterisolering-av-grunnmur | ✓ 2026-11-19 |
| Process | drenering rundt hus, hvordan drenere hus | /drenering/drenering-rundt-hus | ◐ basic, needs sources |
| Process | grunnmursplate, knotteplast | /blog/grunnmursplate-knotteplast | ✓ 2026-11-23 |
| Process | drenering uten graving | /blog/drenering-uten-graving | ✓ rewritten 2026-11-24 |
| Process | drenering egeninnsats | /blog/drenering-egeninnsats | ○ |
| Process | hvor lang tid tar drenering | section in rundt-hus pillar | ○ |
| Process | drensrør spyling / rørinspeksjon | /tjenester/drensror-installasjon | ✓ 2026-12-18 |
| Process | pumpekum, pumpesump | /blog/pumpekum | ✓ 2026-12-11 |
| Process | dreneringsrenne | /drenering/drenerings-renne | ◐ |
| Problem | vann i kjeller, vanninntrenging | /drenering/vanninntrenging | ✓ (2026-11-10) |
| Problem | fukt i kjeller (damp, smell, mould; not running water) | /blog/fukt-i-kjeller | ✓ (2026-11-26) |
| Problem | saltutslag grunnmur | /blog/saltutslag-pa-grunnmur | ○ |
| Problem | tegn på dårlig drenering, levetid drenering, når bør man drenere | /blog/tegn-pa-at-boligen-trenger-ny-drenering | ✓ (2026-11-13) |
| Problem | vann i kjeller snøsmelting / vårflom | /blog/vann-i-kjeller-ved-snosmelting | ✓ published 2026-12-09 |
| Problem | drenering leirgrunn | /blog/drenering-pa-leirgrunn | ✓ (2026-11-25) |
| Housing | TG2 drenering, TG3 drenering, tilstandsrapport drenering | /blog/tg2-tg3-drenering-tilstandsrapport | ✓ published 2026-11-09 |
| Housing | forsikring vann i kjeller, eierskifteforsikring drenering | /blog/dekker-forsikringen-drenering | ✓ published 2026-11-30 |
| Hiring | dreneringsfirma, velge dreneringsfirma, kontrakt drenering | /blog/hvordan-velge-riktig-dreneringsfirma | ✓ rewritten 2026-11-18 |
| Hiring | søknadsplikt drenering | /blog/soknadsplikt-drenering | ○ (dibk.no only) |
| Outdoor | takrenner nedløp, takvann drenering | /blog/takrenner-og-overvann | ✓ 2026-12-10 |
| Outdoor | drenering hage plen | /blog/drenering-av-hage-og-plen | ○ |
| Services | drensrør installasjon / industriell drenering | /tjenester/* | ◐ thin |
| Services | boligdrenering | /tjenester/boligdrenering | ✔ expanded 2026-11-17 |
| Local | drenering <by> | /drenering/<city> | ◐ 15 cities have SSB housing data (incl. Bærum, Asker, Larvik, Lillehammer 2026-11-27; Hamar 2026-12-04); rest still templated |

Add rows when you add pages. If GSC shows two URLs ranking for the same query,
merge them (301 the weaker one) and update this table.

## 5. City pages

Today all 20 pages share the same text with only the name swapped. That makes
them doorway-like and a risk to the whole site. Fix them with **verifiable,
sourced data**, never invented "local insight":

- Build a per-city data file (e.g. `src/utils/cityData.ts`). Each field holds
  `{ value, sourceName, sourceUrl }`, and the components render only fields
  that exist. A city with no data stays short and generic. That's acceptable;
  a fabricated city page is not.
- Data that is good, real and unique per city:
  - **Ground conditions:** NGU's "Mulighet for marin leire" map and løsmassekart
    (marine clay below the marine limit). Describe the municipality
    qualitatively, link the map, and never claim conditions for a specific address.
  - **Rainfall:** the normal annual precipitation at a station in or near the
    city, from met.no / seklima (Norsk Klimaservicesenter). Give the station name.
  - **Housing stock:** SSB statbank. Number of detached houses (eneboliger) and
    the share built before roughly 1980–1990. Tie this to drainage lifetime,
    which is typically 20–60 years per Finansklagenemnda rulings; confirm with
    SINTEF where possible.
  - **Municipal rules:** link the municipality's own pages on overvann,
    gravemelding and stikkledninger. Quote only what they say.
- Never put prices, named companies, reviews or "vanlige problemer i <by>" on
  a city page without a source.
- **Order:** the big detached-house markets first. Check SSB for the real
  ranking. Likely Oslo, Bergen, Trondheim, Stavanger, Kristiansand. **Bærum and
  Asker** are huge villa markets with no page yet. Add new cities only when
  they get real data at launch.
- **Later**, once contractors join: a real "Dreneringsfirma i <by>" section
  with actual partners. That is the strongest local signal we can ever have.

## 6. Our data moat (prices without inventing them)

- **Now:** price content may cite
  - forum-reported quotes, labelled as anecdotal user reports with the year
    (byggebolig.no threads report roughly 2 000–4 000 kr per meter ex. VAT,
    widely varying, often older),
  - Huseierne.no articles,
  - SSB's construction cost index for the trend.
  Always show what drives the price and what a quote should itemise.
- **Once leads flow:** collect anonymised quote data from partner contractors
  (municipality, meters, depth, job type, price) and publish a "DinDrenering
  prisindeks" twice a year. Only we have that data, so it earns links, can be
  quoted by AI answers, and lets us state real local prices honestly. Never
  publish a city figure based on fewer than about 10 quotes.

## 7. Technical SEO

**Done:**
- Markdown blog and Article JSON-LD
- lowercase city slugs with 301s
- canonicals on every page
- sitemap cleanup
- `www` as the canonical host (the apex domain 301s to `www.dindrenering.no`)
- Hosting moved from Netlify to Cloudflare Pages as a static export (2026-10-30). Netlify's free
  credits ran out from deploys plus about 140k bot requests a month; on Cloudflare,
  static requests are free and unlimited.

Also done in the 2026-10-30 redesign: hub pages, all guides and services as
Markdown with one shared layout, Organization + WebSite JSON-LD, breadcrumbs
(BreadcrumbList), `faq:` frontmatter (FAQPage JSON-LD), and a custom 404.

**To do** (in PLAN.md):
- PNG Open Graph images via `next/og`. Facebook and LinkedIn don't render SVG
  og:images, and this matters for the Facebook ads.
- An IndexNow ping after deploy (free; Bing and the AI search tools built on Bing).
- A PageSpeed Insights check about once a month (the API is free and needs no
  key at low volume).

## 8. Off-page: links and brand

Content won't rank for competitive terms without other sites linking to it.
Free tactics, in order of return:

1. **Linkable assets** the routine can build:
   - **Data stories from SSB:** e.g. how many detached houses are past typical
     drainage lifetime, by county. Verify every number.
   - **The price index** (section 6).
   - **A "sjekkliste før du signerer med dreneringsfirma" page** that's genuinely
     worth sharing.
2. **Owner outreach** with those assets:
   - local newspapers' housing sections and housing bloggers;
   - timed to autumn rain (Sep–Nov) and snowmelt (Feb–Apr).
3. **Community:** the owner answers drenering questions in Facebook groups for
   homeowners and on byggebolig.no, linking a guide only when it truly answers
   the question.
4. **Partner badges:** contractors get "Listet på DinDrenering" and link to
   their profile.
5. **Basic citations:** Proff, 1881, Gulesider and a Google Business Profile,
   but only for a real registered company.

Never use paid links, link networks or link exchanges at scale.

## 9. Seasonality

| When | Searches peak for | Do |
|---|---|---|
| Sep–Nov | rain, vann i kjeller, takrenner | refresh problem pages, publish overvann content |
| Feb–Apr | snowmelt, vårflom, water in basement | snowmelt article live by early Feb; refresh vanninntrenging |
| Apr–Oct | the frost-free digging season: price, process, choosing a firm | push pris, rundt hus and hiring content; owner runs Facebook ads Mar–Sep |

## 10. Measurement and the daily run

- **Weekly rhythm (owner, 2026-12-19).** One new article a week; the other
  days improve what exists. Every run starts with the data fixes below, then:
  - Monday: the week's one new article (drenering and avløp alternate weeks),
    built on Wednesday's research note.
  - Tuesday and Friday: improve one existing page with the biggest
    opportunity in GSC/PostHog data, or a fact audit.
  - Wednesday: research for next Monday's article in
    `content/research/<slug>.md` (intent, what ranking pages miss, outline,
    every fact with exact wording, URL and date).
  - Thursday: a link-worthy asset (section 8) or a fact audit.
  Runs use Opus and should take the time they need (20–40 minutes is normal;
  the 2–3 minute runs before 2026-12-19 were too thin). Never prices or
  intervals from a contractor's own page.

- **GSC data, every weekday:** the owner's Mac fetches Search Console at about
  09:00 Oslo (`scripts/gsc.mjs`, local task "dindrenering-gsc-daily") into
  `content/data/gsc/YYYY-MM/`: last 90 days of Queries, Pages, PageQueries
  (page × query), Countries, Devices, Chart (per day), plus Indexing.csv
  (Google's index status and chosen canonical for every sitemap URL) and
  Sitemaps.csv. If the Mac is off, the newest folder is a few days old;
  Filters.csv says the date range.
- **Fix mistakes the same day (owner, 2026-12-13).** New articles go at an
  interval; mistakes don't wait. Every daily run starts with the data, before
  its content item, and fixes what it finds in the same run:
  1. a sitemap URL that isn't indexed, or where Google picked another canonical;
  2. two of our pages splitting one query, with the less fitting page ahead
     (fix with headings, anchors and links, not by deleting content);
  3. a page at positions 5–15 with a title or description that doesn't match
     the query people actually use;
  4. 404s and broken internal links.
  Queries with no matching page go to the backlog, not into a rushed page.
- **Change log and follow-up:** every data-driven change goes in
  `content/data/gsc/CHANGES.md` with the before-numbers and two check dates
  (about +14 and +28 days). Each run checks rows whose date has passed,
  writes the result and decides keep/adjust/revert. Don't change the same
  page again before its 14-day check unless something is broken.
- **Visitor behaviour:** a local job writes a PostHog report every Monday to
  `content/data/posthog/YYYY-WW.md` (what's read, scroll depth, quote-form
  drop-off, quote-flow replays, bot traffic, 3 suggestions). The daily run
  carries out its suggestions the same day (blog/guide links and CTAs, and
  quote-flow or calculator fixes in TSX), before the PLAN.md item, and logs
  each one, or why it declined, in `content/data/posthog/CHANGES.md` with
  check dates. Small samples are hints, not proof, so prefer cheap,
  reversible changes (owner, 2026-12-19: findings must be acted on, not just
  reported).
- **Refresh runs:** PLAN.md mixes in refresh and fact-audit runs. Old pages
  with unsourced claims hurt trust more than missing pages do.
- **Leads:** if a run notices the quote form failing, put it at the top of
  PLAN.md and say so in the final summary.
- **Content ceiling (decided 2026-10-31):** drenering supports roughly 40–60
  genuinely distinct articles (price, method, problems, rules, overvann,
  hiring) plus sourced city pages for perhaps 20–40 of the largest
  municipalities. Past that, new pages split hairs and cannibalise existing
  ones. Page count is not the goal; being the most useful result for each
  search is. So:
  1. Before adding a new page, ask whether it serves a search intent no
     existing page covers. If an existing page could answer it with a new
     section or FAQ, extend that page instead.
  2. Once the core clusters in the keyword map (section 4) are mostly ✔, and
     at the latest when Expansion in PLAN.md is used up, runs stop defaulting
     to new articles. They switch to, in this order: GSC optimisation of pages
     at positions 5–20; deepening and re-sourcing existing pages (bump
     `updated`); city data for the next municipalities; linkable assets
     (section 8); and only then adjacent topics that bring the same customer
     (kjellerrehabilitering, fukt og mugg i kjeller, etterisolering av
     grunnmur, radonsikring ved graving), each checked against the keyword map
     first.
  3. Never publish a city page that only swaps the name (section 5), and never
     pad the backlog with near-duplicate keyword variants; those belong as
     sections, FAQs or synonyms on the page that already ranks.

### 10b. Avløp section (decided 2026-12-12)

The owner chose avløp (private avløpsanlegg, minirenseanlegg, slamavskiller,
infiltrasjon, stikkledning, separering of wastewater and overvann) as the
second lead niche, inside this site rather than on a new domain: the same
excavation firms do drenering and avløp, demand is forced by municipal
pålegg with deadlines, and a new domain would start with no trust. Research
summary (owner's Claude chat research, December 2026, rough Keyword Planner
ranges): about 4 500 relevant searches a month vs about 8 800 for drenering;
roughly 500 a month each for avløp, minirenseanlegg, minirenseanlegg pris,
infiltrasjonsanlegg, slamavskiller, stikkledning; no volume data for
separering, pålegg or tilknytning terms (likely question searches); no
dedicated avløp lead site found. None of these figures go on the site.

Rules so the site stays a drenering site:
- Pages live only in `content/avlop/` → `/avlop/<slug>`, with the hub at
  `/avlop`. Never in the header menu, the homepage or the "Guider" menu. The
  only sitewide link is "Avløp" in the footer's Tjenester column (added
  automatically once the section has pages).
- Link between drenering and avløp only where the topics genuinely meet
  (overvann, separering, stikkledning in the same trench as drenering,
  gravemelding, municipal rules).
- Same source and writing rules as everything else. Regulations come from
  Lovdata (forurensningsforskriften kapittel 12 and 13), Miljødirektoratet,
  Norsk Vann or the municipality; prices only from a source that states them.
- Pace: avløp and drenering alternate as the one new article of the week,
  4–5 strong pages first. Then check the next GSC export: if drenering pages
  hold or improve, continue; if they drop, pause avløp and tell the owner.
- Suggested first pages, one search intent each: minirenseanlegg (what it is,
  when it's required, what drives the price), pålegg om oppgradering av
  privat avløp (what the letter means, deadlines, what to do), separering av
  avløp og overvann (pålegg in towns, what the job involves, overlap with
  drenering), stikkledning (bytte/rehabilitere, owner responsibility),
  slamavskiller og infiltrasjon. Check search results first; adjust.
- The quote form has an "Avløp" job type (`?jobb=avlop`, full form only, not
  the homepage/city quick start); avløp pages link to `/tilbud?jobb=avlop`.
- Full research (owner's Claude Doc, 12 Dec 2026, not in the repo):
  https://claude.ai/artifact/BLrTuMnoVz5paZbPCSY3gL. Points that matter here:
  rørleggertilbud.no is the only lead site that recurs on avløp terms (5 of 8,
  each with a dated price guide), so a page must beat a price guide, not a
  thin page. Rørfornying (bids up to 153 NOK) and rørinspeksjon (up to 202)
  are the best-paying related terms and belong in the avløp section.
  Separering results are almost all municipal pages: room for a clear
  homeowner guide. Unverified claims in it that must be sourced before use:
  the national 2027/2033 deadline for private systems, Oslo's 600 m
  tilknytning rule, forurensningsloven § 22 for separering orders.
- No new websites (owner, 2026-12-12): drenering plus the avløp section only.
- Later candidates from the same research, NOT to start without the owner:
  støttemur (1k–10k searches a month, same excavation firms, only one lead
  site seen; could become a second small section here once avløp is proven),
  and radon (dropped by the owner 2026-12-12: established radon firms and
  directories already rank; no radon site or section).
  Muggsopp has volume but DIY intent: use it as content inside existing fukt
  pages, not as a section. Skip tak, asbest, pipe, oljetank, brønnboring,
  kledning/etterisolering for now.

## 10c. AI answers (ChatGPT, Copilot, Perplexity, Claude, Google AI Overviews) (decided 2026-12-15)

No separate content track: the same pages that rank on Google are the ones AI
answers quote. What we do on top:
1. **Be crawlable.** robots.txt allows every bot (GPTBot, OAI-SearchBot,
   ClaudeBot, PerplexityBot, Google-Extended, Bingbot all got 200 on
   2026-12-15 with a spoofed user agent; Cloudflare's "AI Crawler and Agent access
   policies" checked by the owner 2026-12-15: Search, Training and Agents all
   "Allow", Bot Preference Sync off). Never block AI search bots.
2. **Be in Bing.** ChatGPT search and Copilot lean on Bing's index: Bing
   Webmaster Tools + IndexNow (owner task 5).
3. **Quotable pages.** Answer first in 2–3 self-contained sentences, tables
   and checklists, sourced numbers, the "Kort svar" box and FAQ JSON-LD
   (already the house style; keep it).
4. **Be mentioned elsewhere.** AI answers favour sources other sites cite, so
   the link plan in 5b counts double.
5. **Measure.** The weekly PostHog report counts visits referred by
   chatgpt.com, perplexity.ai, copilot.microsoft.com, bing.com/chat,
   claude.ai and gemini.google.com.
Skipped: llms.txt (no evidence the big AI search tools use it).

## 11. Owner tasks (not doable from code)

Must do:
1. ~~Google Search Console~~ DONE 2026-10-27. It's a Domain property (verified
   since 2025-04). Until 2026-10-27 the www sitemap listed apex URLs, so Google
   discovered 0 pages from it. Re-submitted `sitemap.xml` and `sitemap-0.xml`
   (46 pages discovered the same day).
2. ~~Quote form~~ The HubSpot token was invalid, so every lead was lost. Moved to
   Netlify Forms on 2026-10-27; see item 4.
3. ~~Team page, privacy policy, terms, contact~~ DONE 2026-10-27. The owner's name,
   business and email are on the site (`OWNER` constant).
4. ~~Netlify Forms~~ DONE 2026-10-27. Detection and email notifications are on,
   and a test submission arrived by email. Note: forms were only registered after
   "Clear cache and deploy site"; repeat that if a new form or field doesn't show
   up. Delete leads older than 12 months (the privacy policy promises this).

Then:

5. ~~Bing Webmaster Tools~~ DONE 2026-12-15 (imported from GSC). Bing feeds ChatGPT
   search and Copilot. Cloudflare Crawler Hints (IndexNow) turned on by the
   owner 2026-12-15.
5b. **External links (GSC showed 0 on 2026-12-12; decided 2026-12-13).** Slow,
   so a few honest ones, never bought links or link schemes:
   - Owner's company listings: Proff, Gule Sider and 1881 build their
     listings from Brønnøysundregistrene, so the company is probably already
     there. Edit each (BankID) and add www.dindrenering.no as the website or an extra link. Gule Sider DONE 2026-12-15 (company description covers web development and DinDrenering); 1881 and Proff still to do.
   - The owner's own company site (if any) links to dindrenering.no.
   - Partners: every partner gets an optional "Vi tar oppdrag via DinDrenering"
     badge/link for their own site (Claude makes the snippet when the first
     partner signs).
   - Forums (byggebolig.no, Reddit r/norge): the owner answers real drenering
     questions helpfully and links a guide only when it answers the question.
     Few, genuine posts; no spam.
   - Press, before snowmelt (late Jan/Feb): Claude drafts a short pitch to
     bolig journalists (klikk.no/Bolig, regional papers) built on a sourced
     checklist from the site; the owner sends it from their own email.
   - Not Google Business Profile: lead-generation services aren't eligible.
6. ~~Monthly GSC export~~ DONE 2026-12-13: the API fetch runs weekly from the
   owner's Mac (OAuth login with the owner's account; the service-account route
   hit Google's "email not found" bug). If it fails with `invalid_grant`, the
   owner runs `node scripts/gsc.mjs login` once.
7. **Founding partners, now, not in two months:**
   - Recruit 3–5 drenering contractors in the top cities. Offer free leads for
     a period in return for:
     - (a) handling the leads well,
     - (b) anonymised quote prices (for the price index),
     - (c) a fact-check of one or two articles ("Faglig gjennomgått av …",
       a strong trust signal).
   - Contractors buy leads, not rankings, so this unlocks both revenue and content.
   - **How leads are handled for now (decided 2026-11-03):** manually. Each
     lead is emailed to the owner (the first real one came from Hamar). Within
     about one working day, the owner emails or calls 2–3 contractors in that
     area with the job details (no personal data), gives the first lead free,
     and passes the homeowner's contact details only to those who say yes
     (never more than three; that is the consent the form asks for). The owner logs
     leads and contractors in a sheet and checks with the homeowner after a
     week whether anyone made contact. This builds the partner list one real
     job at a time. Automatic routing to partners (by municipality, from the
     form function) comes once 3–5 contractors have agreed to pay per lead.
     Until then the site must not promise a response time or a number of
     offers, only "opptil 3" firms and no guarantee.
8. **Facebook ads**, only after items 4 and 7 so leads have somewhere to go.
   - Use a small budget, target homeowners in the partner cities, and run them
     seasonally (section 9).
   - Ads don't help Google directly, but they create leads (proof for
     contractors) and brand searches.
9. **About 1 hour a week of community answers and outreach** (section 8).

## 12. Search Console baseline (export 2026-10-27, last 3 months)

The raw files are in `content/data/gsc/2026-10/`. Compare future exports against
this baseline.

- **Totals:** 18 clicks and 3 744 impressions over 3 months, average position
  about 45. The trend is flat. Norway accounts for 3 394 of the impressions.
  Mobile ranks far better than desktop (position 17 vs 48).
- **Demand exists:** "drenering" alone had 922 impressions, with us around
  position 58. Google ranks hva-er-drenering (1 031 impressions) and
  typer-drenering (834) for it.
- **The price cluster is the biggest commercial group:** about 400 impressions
  across 20+ variants, at positions 40–50. /drenering/pris has 495 impressions
  at position 42.
- **City pages are closest to page 1:**

  | City | Position | Impressions |
  |---|---|---|
  | Sandnes | 12.6 | 91 |
  | Tromsø | 16.8 | 35 |
  | Kristiansand | 17.7 | 103 |
  | Stavanger | 18.9 | 34 |
  | Trondheim | 23.6 | 100 |
  | Tønsberg ("drenering tønsberg") | 21.7 | — |

  Oslo has the most demand (238 impressions for "drenering oslo") but sits at
  position 49. So local pages are the fastest route to clicks, and unique city
  data is the lever. (The GSC URLs are the old capitalised ones, which now 301
  to the slugs; expect a short consolidation period.)
- **Overvann is a bigger group than expected:** about 300 impressions.
  "overflatedrenering" already sits at position 12.
- **Noise:** some impressions are for unrelated Fredrikstad queries (fjellsplitting,
  brønnboring, asbest) and other off-topic terms. Ignore them, and don't write
  content for them.
- **Missing from the data:** Bærum and Asker don't appear because there are no
  pages for them.
