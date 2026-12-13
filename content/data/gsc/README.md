# Search Console data

`YYYY-MM/` holds the last 90 days of Search Console data, fetched with
`node scripts/gsc.mjs fetch` every Monday by the owner's local weekly job
(the current month's folder is overwritten each week). Files: Queries, Pages,
PageQueries (page × query), Countries, Devices, Chart (per day), Filters
(date range and property). `2026-10/` and `2026-12/homepage/` are older manual
exports from the Search Console UI.

Credentials live outside the repo in `~/.config/dindrenering/` and must never
be committed. See STRATEGY.md section 10 for how runs use this data.
