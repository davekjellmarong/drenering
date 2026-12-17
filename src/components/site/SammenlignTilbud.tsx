"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/src/utils/track";

// Offer comparison for homeowners: tick what each written offer actually says,
// see the gaps side by side and get the questions to send back. No price
// judgements: the tool never says which offer is "right" or what a fair price is.
// Answers are stored only in this browser (localStorage), never sent anywhere.

type Svar = "ja" | "nei" | "uklart";
type Offer = { navn: string; pris: string; meter: string; svar: Record<string, Svar> };

const GROUPS: { title: string; items: { id: string; label: string; q: string }[] }[] = [
  {
    title: "Hva jobben omfatter",
    items: [
      { id: "meter", label: "Antall meter grunnmur og hvilke sider", q: "Hvor mange meter grunnmur er med, og hvilke sider av huset?" },
      { id: "dybde", label: "Hvor dypt det graves (ned til fundament)", q: "Hvor dypt graver dere, helt ned til fundamentet?" },
      { id: "gammelt", label: "Gammelt drensrør fjernes", q: "Fjernes det gamle drensrøret, og hva gjør dere med det?" },
      { id: "ror", label: "Nytt drensrør, og hvilket fall det får", q: "Hvilket drensrør legger dere, og hvilket fall får det?" },
      { id: "masser", label: "Drenerende masser (type og kornstørrelse)", q: "Hvilke drenerende masser bruker dere rundt røret, og hvilken kornstørrelse?" },
      { id: "duk", label: "Fiberduk rundt masser og rør", q: "Er fiberduk med rundt massene og røret?" },
      { id: "plate", label: "Grunnmursplate (knotteplast)", q: "Er grunnmursplate med, og hvor høyt opp går den?" },
      { id: "isolasjon", label: "Isolasjon av grunnmuren (type og tykkelse)", q: "Er isolasjon med? Hvilken type og tykkelse, og hva koster jobben med og uten?" },
      { id: "kum", label: "Kum med sandfang", q: "Legger dere kum med sandfang, og hvor mange?" },
      { id: "utlop", label: "Hvor vannet ledes (utløp eller kommunal ledning)", q: "Hvor ledes vannet, og er tilkobling eller utløp med i prisen?" },
      { id: "takvann", label: "Takvann og nedløp ledes i egne rør", q: "Hva gjør dere med takvannet og nedløpene?" },
      { id: "fylling", label: "Tilbakefylling og fall på terrenget bort fra huset", q: "Hvordan fyller dere igjen, og får terrenget fall bort fra huset?" },
      { id: "bortkjoring", label: "Bortkjøring av overskuddsmasser", q: "Er bortkjøring og deponi av masser med i prisen?" },
      { id: "istand", label: "Istandsetting av hage, plen, belegg og innkjørsel", q: "Hva er med av istandsetting etterpå: plen, beplantning, belegg, innkjørsel?" },
    ],
  },
  {
    title: "Når noe uventet dukker opp",
    items: [
      { id: "fjell", label: "Hva som gjelder ved fjell, store steiner eller gamle ledninger", q: "Hva skjer med prisen hvis dere treffer fjell, store steiner eller gamle ledninger?" },
      { id: "tillegg", label: "Tilleggsarbeid avtales skriftlig før det gjøres", q: "Avtaler vi tilleggsarbeid skriftlig, med pris, før det blir gjort?" },
      { id: "kommune", label: "Hvem avklarer med kommunen og ledningseiere", q: "Hvem avklarer med kommunen, varsler ledningseiere og tar seg av gravemelding?" },
    ],
  },
  {
    title: "Avtale, betaling og trygghet",
    items: [
      { id: "kontrakt", label: "Skriftlig avtale følger tilbudet", q: "Kan vi skrive en avtale med omfang, pris og fremdrift før dere starter?" },
      { id: "prisform", label: "Tydelig prisform (fastpris, overslag eller timer)", q: "Er prisen fastpris, et prisoverslag eller etter medgått tid?" },
      { id: "mva", label: "Pris oppgitt med mva.", q: "Er prisen med eller uten mva.?" },
      { id: "fremdrift", label: "Start, sluttdato eller tidsramme", q: "Når starter dere, og når er dere ferdige?" },
      { id: "betaling", label: "Betaling som følger fremdriften, ikke stort forskudd", q: "Hvordan fordeles betalingen? Kan vi betale i takt med fremdriften i stedet for på forskudd?" },
      { id: "bilder", label: "Bilder av rør og grøft før gjenfylling", q: "Tar dere bilder av rør, masser og grøft før dere fyller igjen, og får jeg dem?" },
      { id: "garanti", label: "Garanti utover lovens reklamasjonsfrist", q: "Gir dere garanti på arbeidet, og hva dekker den?" },
      { id: "forsikring", label: "Ansvarsforsikring hvis noe skades under graving", q: "Har dere ansvarsforsikring, og hva skjer hvis dere skader rør, kabler eller grunnmur?" },
      { id: "underentreprenor", label: "Hvem som faktisk gjør jobben", q: "Gjør dere jobben selv, eller bruker dere underentreprenører?" },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.items);
const LETTERS = ["A", "B", "C"];
const STORAGE = "dd-sammenlign-tilbud-v1";
const empty = (): Offer[] => LETTERS.map(() => ({ navn: "", pris: "", meter: "", svar: {} }));
const next: Record<string, Svar | undefined> = { undefined: "ja", ja: "nei", nei: "uklart", uklart: undefined };
const fmt = (n: number) => Math.round(n).toLocaleString("nb-NO").replace(/ /g, " ");
const num = (s: string) => Number(s.replace(/\s/g, "").replace(",", "."));

export function SammenlignTilbud() {
  const [offers, setOffers] = useState<Offer[]>(empty);
  const [antall, setAntall] = useState(3);
  const [kopiert, setKopiert] = useState<number | null>(null);
  const loaded = useRef(false);
  const tracked = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) ?? "null");
      if (saved?.offers?.length === 3) { setOffers(saved.offers); setAntall(saved.antall ?? 3); }
    } catch {}
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    localStorage.setItem(STORAGE, JSON.stringify({ offers, antall }));
  }, [offers, antall]);

  const update = (i: number, patch: Partial<Offer>) => {
    if (!tracked.current) { tracked.current = true; track("offer_compare_used"); }
    setOffers((prev) => prev.map((o, j) => (j === i ? { ...o, ...patch } : o)));
  };
  const cycle = (i: number, id: string) => {
    if (!tracked.current) { tracked.current = true; track("offer_compare_used"); }
    setOffers((prev) => prev.map((o, j) => {
      if (j !== i) return o;
      const svar = { ...o.svar };
      const v = next[String(svar[id])];
      if (v) svar[id] = v; else delete svar[id];
      return { ...o, svar };
    }));
  };

  const visible = offers.slice(0, antall);
  const name = (i: number) => offers[i].navn.trim() || `Tilbud ${LETTERS[i]}`;
  const questions = (i: number) => ALL.filter((it) => offers[i].svar[it.id] !== "ja").map((it) => it.q);
  const flags = (i: number) => {
    const s = offers[i].svar;
    const out: string[] = [];
    if (s.kontrakt === "nei") out.push("Ingen skriftlig avtale. Få omfang, pris og fremdrift skriftlig før arbeidet starter.");
    if (s.betaling === "nei") out.push("Mye betaling på forskudd. Betaling i takt med fremdriften er tryggere for deg.");
    if (s.tillegg === "nei") out.push("Tillegg avtales ikke skriftlig. Det er her uenighet om sluttprisen ofte starter.");
    if (s.prisform === "nei" || s.prisform === "uklart") out.push("Uklart om prisen er fast eller et overslag. Det avgjør hva du kan kreve hvis den øker.");
    return out;
  };
  const copy = async (i: number) => {
    const text = `Spørsmål til ${name(i)}:\n\n` + questions(i).map((q, n) => `${n + 1}. ${q}`).join("\n");
    try { await navigator.clipboard.writeText(text); setKopiert(i); setTimeout(() => setKopiert(null), 2000); } catch {}
  };
  const reset = () => { if (confirm("Tømme alle svarene?")) { setOffers(empty()); setAntall(3); } };

  const cell = (v?: Svar) =>
    v === "ja" ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : v === "nei" ? "bg-red-100 text-red-800 border-red-300"
        : v === "uklart" ? "bg-amber-100 text-amber-800 border-amber-300"
          : "bg-white text-text-muted border-border";
  const cellText = (v?: Svar) => (v === "ja" ? "Står i tilbudet" : v === "nei" ? "Ikke med" : v === "uklart" ? "Uklart" : "Trykk");
  const input = "mt-1 w-full rounded-lg border border-border bg-white px-2 py-1.5 text-sm text-ink-900";

  return (
    <div className="not-prose rounded-2xl border border-border bg-sand-50 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-ink-900">1. Legg inn tilbudene</h2>
        <div className="flex gap-2 text-sm print:hidden">
          {[2, 3].map((n) => (
            <button key={n} type="button" onClick={() => setAntall(n)} aria-pressed={antall === n}
              className={`rounded-full border px-3 py-1 ${antall === n ? "border-brand-600 bg-brand-600 text-white" : "border-border bg-white text-ink-900"}`}>
              {n} tilbud
            </button>
          ))}
        </div>
      </div>
      <p className="mt-1 text-sm text-text-muted">
        Navn og pris er valgfritt. Alt lagres bare i nettleseren din, så du kan komme tilbake senere.
      </p>
      <div className={`mt-4 grid gap-3 ${antall === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {visible.map((o, i) => (
          <div key={i} className="rounded-xl border border-border bg-white p-3">
            <p className="text-sm font-semibold text-brand-700">Tilbud {LETTERS[i]}</p>
            <label className="mt-2 block text-xs font-medium text-ink-900">Firma (valgfritt)
              <input className={input} value={o.navn} onChange={(e) => update(i, { navn: e.target.value })} placeholder={`Firma ${LETTERS[i]}`} />
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <label className="block text-xs font-medium text-ink-900">Pris (kr)
                <input className={input} inputMode="numeric" value={o.pris} onChange={(e) => update(i, { pris: e.target.value })} placeholder="f.eks. 350000" />
              </label>
              <label className="block text-xs font-medium text-ink-900">Meter
                <input className={input} inputMode="decimal" value={o.meter} onChange={(e) => update(i, { meter: e.target.value })} placeholder="f.eks. 40" />
              </label>
            </div>
            {num(o.pris) > 0 && num(o.meter) > 0 && (
              <p className="mt-2 text-xs text-slate-700">= {fmt(num(o.pris) / num(o.meter))} kr per meter</p>
            )}
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-semibold text-ink-900">2. Hva står i hvert tilbud?</h2>
      <p className="mt-1 text-sm text-text-muted">
        Trykk på en rute for å bytte: <span className="font-medium text-emerald-800">står i tilbudet</span> →{" "}
        <span className="font-medium text-red-800">ikke med</span> → <span className="font-medium text-amber-800">uklart</span>.
        Står det ikke svart på hvitt, er det «uklart», selv om firmaet sa det muntlig.
      </p>

      {GROUPS.map((g) => (
        <div key={g.title} className="mt-6">
          <h3 className="text-base font-semibold text-ink-900">{g.title}</h3>
          <div className="mt-2 divide-y divide-border overflow-hidden rounded-xl border border-border bg-white">
            {g.items.map((it) => (
              <div key={it.id} className={`p-3 sm:grid sm:items-center sm:gap-2 ${antall === 3 ? "sm:grid-cols-[1fr_repeat(3,8rem)]" : "sm:grid-cols-[1fr_repeat(2,8rem)]"}`}>
                <span className="text-sm text-ink-900">{it.label}</span>
                <div className={`mt-2 grid gap-2 sm:contents ${antall === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                {visible.map((o, i) => (
                  <button key={i} type="button" onClick={() => cycle(i, it.id)}
                    aria-label={`${it.label}, ${name(i)}: ${cellText(o.svar[it.id])}`}
                    className={`rounded-lg border px-1 py-1.5 text-xs font-medium ${cell(o.svar[it.id])}`}>
                    <span className="block truncate text-[10px] font-normal opacity-70">{name(i)}</span>
                    {cellText(o.svar[it.id])}
                  </button>
                ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <h2 className="mt-10 text-xl font-semibold text-ink-900">3. Resultat og spørsmål du bør sende</h2>
      <p className="mt-1 text-sm text-text-muted">
        Stor prisforskjell skyldes ofte at tilbudene ikke omfatter det samme. Få svar på spørsmålene under,
        og sammenlign først når tilbudene dekker samme jobb.
      </p>
      <div className={`mt-4 grid gap-4 ${antall === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`} aria-live="polite">
        {visible.map((o, i) => {
          const ja = ALL.filter((it) => o.svar[it.id] === "ja").length;
          const nei = ALL.filter((it) => o.svar[it.id] === "nei").length;
          const qs = questions(i);
          const fl = flags(i);
          return (
            <div key={i} className="rounded-xl border-l-4 border-brand-500 bg-white p-4">
              <p className="font-semibold text-ink-900">{name(i)}</p>
              <p className="mt-1 text-sm text-slate-700">
                {ja} av {ALL.length} punkter står i tilbudet · {nei} ikke med · {ALL.length - ja - nei} uklart eller ikke sjekket
              </p>
              {fl.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm text-red-800">
                  {fl.map((f) => <li key={f}><strong>Obs:</strong> {f}</li>)}
                </ul>
              )}
              {qs.length > 0 ? (
                <>
                  <p className="mt-3 text-sm font-medium text-ink-900">Spørsmål til {name(i)} ({qs.length}):</p>
                  <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-slate-700">
                    {qs.map((q) => <li key={q}>{q}</li>)}
                  </ol>
                  <button type="button" onClick={() => copy(i)}
                    className="mt-3 rounded-lg border border-brand-600 px-3 py-1.5 text-sm font-semibold text-brand-700 print:hidden">
                    {kopiert === i ? "Kopiert!" : "Kopier spørsmålene"}
                  </button>
                </>
              ) : (
                <p className="mt-3 text-sm text-emerald-800">Alle punktene står i tilbudet.</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <button type="button" onClick={() => window.print()}
          className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white">Skriv ut eller lagre som PDF</button>
        <button type="button" onClick={reset}
          className="rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-ink-900">Tøm alt</button>
        <Link href="/blog/nar-dreneringen-gar-galt" className="rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-ink-900">
          Hva gjør jeg hvis noe går galt?
        </Link>
      </div>
    </div>
  );
}
