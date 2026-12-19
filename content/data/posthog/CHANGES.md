# Conversion change log (PostHog)

Changes to the quote flow and CTAs made because of PostHog data, with the
numbers before the change and when to judge them. Search Console fixes live in
`content/data/gsc/CHANGES.md`. Traffic is tiny, so judge on direction and on
individual replays, not rates.

## Open

| Changed | Page / flow | What we changed | Baseline | Check 1 | Check 2 | Result |
|---|---|---|---|---|---|---|
| 2026-12-19 | `/drenering/kalkulator` → `/tilbud` | The calculator's "Få pris på din bolig" link now carries meters and every answer. The form opens on step 2 ("Boligen") when the job is already chosen (also from the homepage/city quick start), sets the basement field from the calculator, puts the other answers in the description, and shows a "Du har valgt … Endre" summary. `quote_form_viewed` gets `from_calculator` and `start_step` | Since 2026-12-05: 2 calculator → `/tilbud` visits, 0 steps completed. Replay 2026-12-15: visitor answered every calculator question, landed on step 1 with the job preselected, touched nothing, scrolled to the FAQ and left the tab | 2027-01-02 | 2027-01-16 | Look at `quote_step_completed` for sessions with `from_calculator = true` and watch their replays |

## Closed
