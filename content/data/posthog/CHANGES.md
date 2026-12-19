# Conversion change log (PostHog)

Changes to the quote flow and CTAs made because of PostHog data, with the
numbers before the change and when to judge them. Search Console fixes live in
`content/data/gsc/CHANGES.md`. Traffic is tiny, so judge on direction and on
individual replays, not rates.

## Open

| Changed | Page / flow | What we changed | Baseline | Check 1 | Check 2 | Result |
|---|---|---|---|---|---|---|
| 2026-12-19 | `/drenering/kalkulator` → `/tilbud` | The calculator's "Få pris på din bolig" link now carries meters and every answer. The form opens on step 2 ("Boligen") when the job is already chosen (also from the homepage/city quick start), sets the basement field from the calculator, puts the other answers in the description, and shows a "Du har valgt … Endre" summary. `quote_form_viewed` gets `from_calculator` and `start_step` | Since 2026-12-05: 2 calculator → `/tilbud` visits, 0 steps completed. Replay 2026-12-15: visitor answered every calculator question, landed on step 1 with the job preselected, touched nothing, scrolled to the FAQ and left the tab | 2027-01-02 | 2027-01-16 | Look at `quote_step_completed` for sessions with `from_calculator = true` and watch their replays |
| 2026-12-19 | `/blog/drenerende-masser` | Price and "drenering rundt hus" pointer added right after "Hvilken kornstørrelse?" (about a third down), reusing the closing paragraph's text. W49 and W50 suggestion 1. Open GSC row from 2026-12-15 on this page; this adds no new facts or headings | Top Google landing page 3 reports running; readers stop at 40 % (W49) / 69 % (W50); 1 onward click in 2 weeks | 2027-01-02 | 2027-01-16 | Onward clicks to `/drenering/pris` or `/drenering/drenering-rundt-hus` from this page |
| 2026-12-19 | `/blog/tg2-tg3-drenering-tilstandsrapport` | Buyer and seller sections each end with a pointer to an expert assessment (anchor to "Når bør du få en fagperson…" and `/tilbud`). W50 suggestion 2. No new claims | W50: 1 reader, 8 min, 82 % scroll, 4 FAQs opened, 0 quote clicks; only `/tilbud` link was in the last section | 2027-01-02 | 2027-01-16 | `quote_cta_clicked` with page = this article |

## Closed
