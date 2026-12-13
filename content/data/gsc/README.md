# Search Console data

`YYYY-MM/` holds the last 90 days of Search Console data, fetched with
`node scripts/gsc.mjs fetch` every weekday by the owner's Mac (local task "dindrenering-gsc-daily")
(the current month's folder is overwritten each day). Files: Queries, Pages,
PageQueries (page × query), Countries, Devices, Chart (per day), Filters
(date range and property), Indexing (index status per sitemap URL) and Sitemaps. `CHANGES.md` logs every data-driven change with dates to re-check it. `2026-10/` and `2026-12/homepage/` are older manual
exports from the Search Console UI.

Credentials live outside the repo in `~/.config/dindrenering/` and must never
be committed. See STRATEGY.md section 10 for how runs use this data.
