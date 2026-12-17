# Emails to homeowners

What the homeowner should receive after sending a quote request. Neither email
is automated yet: the form only emails the owner (`functions/api/[form].ts`).

- **Confirmation email:** automate it once Resend has the dindrenering.no
  domain verified (free; a few DNS records in Cloudflare). Until then, skip it:
  the thank-you page (`app/tilbud/takk/page.tsx`) shows the same two links.
- **Follow-up email:** the owner sends it by hand about 7 days after the
  request, from their own email.

Rules for both: plain text, short, no promises about response times, number
of firms or coverage, and never say we have few or no partner firms. Use
"opptil 3 firma som jobber i ditt område". Never include other customers' data.

## 1. Confirmation email (right after the request)

**Subject:** Vi har fått forespørselen din om drenering

> Hei {fornavn},
>
> Takk for forespørselen. Vi sender den nå videre til opptil tre firma som
> jobber i ditt område. Firmaene tar kontakt med deg direkte, ofte for å avtale
> en befaring før de gir en fast pris. Det er gratis, og du bestemmer selv om
> du vil takke ja til noen av tilbudene.
>
> **Før tilbudene kommer:** Tilbud på drenering kan sprike mye, ofte fordi de
> ikke dekker den samme jobben. Bruk sjekklisten vår, så ser du hva som mangler
> i hvert tilbud og hva du bør spørre firmaene om:
> https://www.dindrenering.no/drenering/sammenlign-tilbud
>
> **Hvis noe går galt etter jobben:** Slik reklamerer du, og dette har du krav
> på etter håndverkertjenesteloven:
> https://www.dindrenering.no/blog/nar-dreneringen-gar-galt
>
> Tips: Be om at alt avtales skriftlig, og at firmaet tar bilder av rør og
> grøft før de fyller igjen.
>
> Hilsen
> DinDrenering

Must contain: thanks + what happens next (up to 3 firms, they contact you,
befaring, free and non-binding), the comparison-tool link, the "if something
goes wrong" link, the two tips (written agreement, photos before backfill).
Fields from the form: first name only. Reply-to: the owner.

## 2. Follow-up email (owner, about 7 days later)

**Subject:** Har du fått tilbud på dreneringen?

> Hei {fornavn},
>
> For en uke siden sendte du en forespørsel om drenering via DinDrenering. Har
> du fått tilbud?
>
> Hvis du har flere tilbud å velge mellom, kan du legge dem inn her og se hva
> som skiller dem, og få spørsmålene du bør sende til hvert firma før du
> bestemmer deg: https://www.dindrenering.no/drenering/sammenlign-tilbud
>
> Har ingen tatt kontakt, eller er det noe som er uklart? Svar på denne
> e-posten, så hjelper vi deg videre.
>
> Hilsen
> {navn}, DinDrenering

If the homeowner answers that no firm called: find another firm in the area
(owner, manually) and reply that someone will be in touch. Never reply that we
have no firms there.
