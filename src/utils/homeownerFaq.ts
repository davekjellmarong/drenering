import type { FaqItem } from "@/src/components/site/Faq";

// Questions homeowners ask before sending a request. Shown on /hvordan-funker-det
// and under the quote form on /tilbud, so both pages always say the same thing.
// Keep it true to how leads are handled today (STRATEGY.md section 11, item 7):
// manual, max 3 firms, no response-time promise, no vetting beyond what's stated.
export const HOMEOWNER_FAQ: FaqItem[] = [
  {
    q: "Hva koster det?",
    a: "Ingenting for deg. Firmaene kan betale for henvendelsene de får gjennom oss, og det er slik tjenesten er finansiert.",
  },
  {
    q: "Må jeg takke ja til et tilbud?",
    a: "Nei. Forespørselen er uforpliktende. Du bestemmer selv om du vil gå videre med et av firmaene, og avtalen inngår du direkte med firmaet.",
  },
  {
    q: "Blir jeg nedringt?",
    a: "Forespørselen går til opptil 3 firma, ikke til alle. Vi selger ikke kontaktinformasjonen din videre til andre formål.",
  },
  {
    q: "Hva skjer med opplysningene mine?",
    a: "Vi bruker dem bare til å finne firma som kan ta jobben, og deler dem bare med de inntil 3 firmaene som får forespørselen. Personvernerklæringen forklarer resten, også hvordan du ber oss slette dem.",
  },
  {
    q: "Sjekker dere firmaene?",
    a: "Vi sender bare forespørselen til firma som har sagt ja til å ta imot den. Vi kontrollerer ikke forsikring, sertifikater eller kvaliteten på arbeidet, så sjekk firmaet selv før du skriver kontrakt, for eksempel i Brønnøysundregistrene, og be om referanser.",
  },
  {
    q: "Hva om ingen firma tar kontakt?",
    a: "Vi kan ikke garantere at alle forespørsler får svar, særlig i travle perioder eller i områder med få firma. Send oss gjerne en e-post hvis du ikke har hørt noe.",
  },
  {
    q: "Er dere et dreneringsfirma?",
    a: "Nei. Vi utfører ikke arbeid og gir ikke pristilbud selv. Avtalen inngår du direkte med firmaet du velger.",
  },
];
