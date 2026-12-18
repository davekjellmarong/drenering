# SEO change log (what we changed, and when to check if it worked)

Every fix made because of Search Console data gets a row here, with the numbers
before the change. The daily job checks this file first: when a check date has
passed, it looks up the same page/query (`node scripts/gsc.mjs query ...` if it
has access, otherwise the newest `content/data/gsc/YYYY-MM/` files), writes the
result in the row, and decides: keep, adjust, or revert. Google needs time to
recrawl, so judge at about 14 days and decide at about 28 days; don't change
the same page again before its 14-day check unless something is broken.

Baselines are the last 28 days before the change unless noted. Position =
average position (lower is better).

## Open

| Changed | Page / query | What we changed | Baseline | Check 1 | Check 2 | Result |
|---|---|---|---|---|---|---|
| 2026-12-07 | `/` for "drenering" | Homepage text rewritten | "drenering" homepage: 294 impr, pos 42.5 (6 months) | 2026-12-21 | 2027-01-04 | |
| 2026-12-12 | 6 old root URLs | 301s in `public/_redirects` (typer-drenering, om-drenering, fa-tilbud, kontakt-ekspert, baerekraftig-drenering, drenering-og-klimaendringer) | 7 URLs "Not found (404)" in GSC | 2026-12-26 | 2027-01-09 | |
| 2026-12-13 | "overflatedrenering" | typer-drenering now links to drenerings-renne with the anchor "overflatedrenering og dreneringsrenne", so one page is the target | drenerings-renne 28 impr pos 13.0; typer-drenering 13 impr pos 27.9 | 2026-12-27 | 2027-01-10 | |
| 2026-12-13 | "drenering rundt hus" | hva-er-drenering H2 "Hvordan fungerer drenering rundt hus?" renamed to "Hva består en drenering av?"; its link to drenering-rundt-hus now says what's there | hva-er-drenering 72 impr pos 54.5; drenering-rundt-hus 38 impr pos 60.8 (1 click) | 2026-12-27 | 2027-01-10 | Goal: drenering-rundt-hus ranks above hva-er-drenering |
| 2026-12-15 | `/drenering/vanninntrenging` for "vanninntrengning" | Description now names the spelling "vanninntrengning" (page body already used it) | "vanninntrengning": 75 impr pos 7.1, 0 clicks (90 days) | 2026-12-29 | 2027-01-12 | |
| 2026-12-15 | `/blog/drenerende-masser` for "drenerende fyllmasse/materiale", "dreneringsmatter" | New sections on drenerende fyllmasse/materiale i grunnen and dreneringsmatte vs drensplate (sourced Huseierne, ROCKWOOL); description names fyllmasse; FAQ added | "drenerende fyllmasse" 45 impr pos 13.5; "drenerende materiale grunn" 56 impr pos 11.7; "dreneringsmatter" 40 impr pos 34.1; page 457 impr pos 12.5, 7 clicks | 2026-12-29 | 2027-01-12 | |
| 2026-12-16 | `/drenering/drenering-rundt-hus` for "drenering gjøre selv", "drenere rundt huset selv", "drenering av gammel grunnmur" | New sections "Kan du drenere rundt huset selv?" and "Drenering av gammel grunnmur" (Huseierne, Oppussingsguiden), two FAQs, description names both; 2 inbound links with the new anchors. Also feeds the 2026-12-13 hva-er-drenering row (same page goal) | "drenering gjøre selv" 20 impr pos 53.9; "drenering av gammel grunnmur" 25 impr pos 56.2; "drenere rundt huset selv" 19 impr pos 49.3; "legge drenering selv" 19 pos 50.4; page 512 impr pos 60.9 (90 days) | 2026-12-30 | 2027-01-13 | |
| 2026-12-13 | `/om-oss/kontakt` for city searches | No change. Its city impressions come from the old site and are fading (last seen 2026-11-11) | tønsberg, larvik, sarpsborg, kristiansand at pos 22–35, 1 impr a day or less | 2027-01-10 | | If still there: link to the city pages from it |
| 2026-12-14 | City pages `/drenering/<by>` vs homepage for "drenering <by>" | City page first paragraph now starts with "Drenering i <by>:" (title and H1 already had it). Homepage city links not touched (homepage row open until 2026-12-21) | "drenering oslo": homepage 100 impr pos 69.8, `/drenering/oslo` 111 impr pos 57; larvik page 33 impr pos 21.5; trondheim page 20 impr pos 27.9 | 2026-12-28 | 2027-01-11 | Goal: city page ahead of homepage for city queries |
| 2026-12-17 | `/drenering/pris` for "pris på drenering av grunnmur", "drenere pris", "drenering pris" | New section "Tillegg og ekstrakostnader du bør spørre om" (no numbers), FAQ added, H2 and description now name "drenering av grunnmur"; 3 inbound links to the section | "drenere pris" 86 impr pos 39.0; "pris på drenering av grunnmur" 80 impr pos 42.6; "drenering pris" 54 impr pos 35.2; "hva koster drenering" 15 impr pos 36.6 (90 days to 2026-12-10) | 2026-12-31 | 2027-01-14 | |
| 2026-12-18 | `/tjenester/drensror-installasjon` for "spyling av drensrør", "legging av drensrør" | Page expanded (spyling/kamera table, camera limits, questions, legging spec, FAQ), new title/description naming spyling av drensrør; 2 inbound links | "spyling av drensrør" 64 impr pos 9.7; "legging av drensrør" 8 impr pos 8.9; page 157 impr pos 12.2, 1 click (90 days to 2026-12-15) | 2027-01-01 | 2027-01-15 | |

## Closed

| Changed | Page / query | What we changed | Baseline | Result | Decision |
|---|---|---|---|---|---|
| 2026-12-12 | `/blog/tegn-pa-at-boligen-trenger-ny-drenering` | Nothing (was "Crawled – currently not indexed") | not indexed | Indexed (URL Inspection 2026-12-13) | No rewrite needed |
| 2026-12-13 | `/blog/grunnmursplate-knotteplast` | Owner requested indexing; own title/H1/canonical verified | "Duplicate without user-selected canonical", Google canonical `/drenering/moss` | 2026-12-15 export: "Submitted and indexed", Google canonical = own URL | Keep, closed early |
