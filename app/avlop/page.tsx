import type { Metadata } from "next";
import Link from "next/link";
import { ContentMethods } from "@/src/queryFactory/Article";
import { Breadcrumbs } from "@/src/components/site/Breadcrumbs";
import { CtaBox } from "@/src/components/site/CtaBox";

// Separate avløp section (decided 2026-12-12). It is deliberately kept out of
// the header menu and the homepage so the site stays a drenering site; it is
// reached from the footer, from related drenering pages and from search.
// Pages are Markdown in content/avlop/, ordered by `order`.

export async function generateMetadata(): Promise<Metadata> {
  const pages = await ContentMethods.getAll("avlop");
  return {
    alternates: { canonical: "/avlop" },
    title: "Avløp for boliger og hytter: guider og tilbud | DinDrenering",
    description:
      "Guider om private avløpsanlegg, minirenseanlegg, stikkledninger og pålegg om separering, og hjelp til å finne graveentreprenør der du bor.",
    // An empty hub is a thin page; keep it out of the index until it has content.
    robots: pages.length === 0 ? { index: false } : undefined,
  };
}

export default async function AvlopHub() {
  const pages = await ContentMethods.getAll("avlop");

  return (
    <>
      <section className="border-b border-border bg-sand-50">
        <div className="container mx-auto max-w-6xl px-4 py-10">
          <Breadcrumbs items={[{ name: "Avløp", href: "/avlop" }]} />
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink-900 md:text-5xl">
            Avløp for bolig og hytte
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Har du fått brev fra kommunen om avløpet, eller skal du bytte
            stikkledning eller renseanlegg? Her forklarer vi hva jobbene går ut
            på og hva du bør avklare før du henter inn tilbud. Mange av de samme
            gravefirmaene som drenerer, gjør også avløpsarbeid.
          </p>
        </div>
      </section>
      <section className="container mx-auto max-w-6xl px-4 py-12">
        {pages.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {pages.map((page) => (
              <Link
                key={page.slug}
                href={`/avlop/${page.slug}`}
                className="rounded-2xl border border-border p-6 transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                <span className="text-lg font-semibold text-ink-900">{page.navTitle || page.title}</span>
                <span className="mt-2 block text-sm text-text-subtle">{page.description}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-slate-700">Guidene om avløp kommer snart.</p>
        )}
        <div className="mt-12">
          <CtaBox />
        </div>
      </section>
    </>
  );
}
