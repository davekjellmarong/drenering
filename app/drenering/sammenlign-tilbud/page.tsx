import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/src/components/site/Breadcrumbs";
import { Faq } from "@/src/components/site/Faq";
import { SammenlignTilbud } from "@/src/components/site/SammenlignTilbud";

export const metadata = {
  alternates: { canonical: "/drenering/sammenlign-tilbud" },
  title: "Sammenlign tilbud på drenering: sjekkliste og spørsmål",
  description:
    "Har du fått tilbud på drenering som spriker? Legg inn tilbudene, se hva som mangler i hvert av dem, og få spørsmålene du bør sende til firmaene.",
  openGraph: {
    type: "website",
    title: "Sammenlign tilbud på drenering: sjekkliste og spørsmål",
    url: "/drenering/sammenlign-tilbud",
  },
};

const FAQ = [
  {
    q: "Hvorfor spriker tilbudene på drenering så mye?",
    a: "Som regel fordi de ikke omfatter det samme. Ett tilbud kan ha med isolasjon, kum, bortkjøring av masser og istandsetting av hagen, mens et annet bare har graving og rør. Grunnforhold, dybde, adkomst og hvordan firmaet priser risiko for fjell spiller også inn. Sammenlign derfor punkt for punkt før du ser på totalprisen.",
  },
  {
    q: "Er det billigste tilbudet et dårlig tegn?",
    a: "Ikke nødvendigvis. Et lavt tilbud kan være helt greit hvis det omfatter det samme som de andre. Det er når prisen er mye lavere uten at du kan se hva som er tatt bort, at du bør spørre. Et kort tilbud med bare en totalpris er vanskelig å holde firmaet til hvis noe blir uenig senere.",
  },
  {
    q: "Hva gjør jeg hvis firmaet svarer muntlig på spørsmålene?",
    a: "Be om å få svarene skriftlig, for eksempel i en e-post eller som et oppdatert tilbud. Det som står skriftlig, er det du kan vise til hvis det blir uenighet om hva som var avtalt.",
  },
  {
    q: "Sender dere svarene mine til firmaene?",
    a: "Nei. Det du fyller inn her, lagres bare i nettleseren din og sendes ikke til oss eller til noen firma. Bruk knappen «Kopier spørsmålene» og send dem selv.",
  },
  {
    q: "Kan dere si hvilket tilbud jeg bør velge?",
    a: "Nei. Vi kjenner ikke huset ditt og har ikke sett grunnmuren, så vi anbefaler ikke ett firma framfor et annet. Verktøyet hjelper deg å se forskjellene og stille de riktige spørsmålene, så du kan ta valget selv.",
  },
];

export default function SammenlignTilbudPage() {
  return (
    <>
      <section className="border-b border-border bg-sand-50">
        <div className="container mx-auto max-w-4xl px-4 pb-8 pt-8">
          <Breadcrumbs
            items={[
              { name: "Guider", href: "/drenering" },
              { name: "Sammenlign tilbud", href: "/drenering/sammenlign-tilbud" },
            ]}
          />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink-900 md:text-5xl">
            Sammenlign tilbud på drenering
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            Når to tilbud på drenering skiller seg med flere hundre tusen kroner, er det sjelden fordi
            det ene firmaet er dyrt og det andre billig. Oftest er det fordi tilbudene ikke dekker den
            samme jobben. Legg inn tilbudene under, kryss av hva som faktisk står i hvert av dem, og få
            en liste med spørsmål du kan sende til hvert firma.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-5xl px-4 py-10">
        <Image
          src="/illustrations/sammenlign-tilbud.svg"
          alt="Tre tilbudsark side om side med avkrysningsruter, og et forstørrelsesglass som viser at ett punkt mangler på det ene arket."
          width={1200}
          height={600}
          className="mb-8 w-full rounded-2xl border border-border print:hidden"
          priority
        />
        <SammenlignTilbud />

        <div className="mt-10 max-w-3xl space-y-4 text-slate-800 print:hidden">
          <h2 className="text-2xl font-semibold text-ink-900">Slik bruker du resultatet</h2>
          <p>
            Send spørsmålene til hvert firma og be om svarene skriftlig. Når tilbudene dekker det samme,
            kan du sammenligne prisen. Er ett tilbud fortsatt mye lavere, spør hva som gjør det mulig:
            et seriøst firma forklarer gjerne hvordan de har regnet.
          </p>
          <p>
            Hva hvert punkt betyr i praksis, og hva en riktig utført drenering skal inneholde, står i{" "}
            <Link href="/drenering/drenering-rundt-hus" className="text-brand-700 underline">drenering rundt hus: steg for steg</Link>.
            Hvilke poster som ofte kommer som tillegg, står i{" "}
            <Link href="/drenering/pris" className="text-brand-700 underline">drenering pris</Link>, og hvordan du
            sjekker firmaet, hva du spør om på befaringen og hva kontrakten bør si, står i{" "}
            <Link href="/blog/hvordan-velge-riktig-dreneringsfirma" className="text-brand-700 underline">
              hvordan velge riktig dreneringsfirma
            </Link>.
          </p>
          <p>
            Går noe galt etter at jobben er gjort, har du rettigheter etter håndverkertjenesteloven, men
            du må si fra i tide og skriftlig. Les{" "}
            <Link href="/blog/nar-dreneringen-gar-galt" className="text-brand-700 underline">
              hva du gjør hvis dreneringen går galt
            </Link>{" "}
            før du signerer, så vet du hva du bør dokumentere underveis.
          </p>
          <p>
            Har du ikke fått tilbud ennå?{" "}
            <Link href="/tilbud" className="text-brand-700 underline" data-cta="compare-tool">
              Send en forespørsel
            </Link>
            , så ber vi opptil tre firma som jobber i ditt område om å ta kontakt.
          </p>
        </div>

        <div className="print:hidden">
          <Faq items={FAQ} />
        </div>
      </div>
    </>
  );
}
