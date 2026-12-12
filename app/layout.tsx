import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { POSTHOG_SNIPPET } from "@/src/utils/posthogSnippet";
import { Header } from "@/src/components/site/Header";
import { Footer } from "@/src/components/site/Footer";
import { MobileCta } from "@/src/components/site/MobileCta";
import { Analytics } from "@/src/components/site/Analytics";
import { ContentMethods } from "@/src/queryFactory/Article";
import { CityMethods } from "@/src/queryFactory/City";
import ReactQueryProvider from "@/src/providers/ReactQueryProvider";
import { Toaster } from "sonner";

const geistSans = localFont({
  src: "../src/fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../src/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dindrenering.no"),
  // Pages without their own canonical (home) fall back to the root
  alternates: { canonical: "/" },
  title: "Drenering | Sammenlign tilbud fra dreneringsfirma i Norge",
  description:
    "Beskriv dreneringsjobben én gang og få forespørselen sendt til dreneringsfirma i ditt område. Guider om pris, drenering rundt hus og fuktsikring.",
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: "DinDrenering",
    images: ["/logo.png"],
  },
};

// A comparison service without a public address, so Organization rather
// than LocalBusiness.
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DinDrenering",
    url: "https://www.dindrenering.no",
    logo: "https://www.dindrenering.no/logo.png",
    description:
      "Gratis tjeneste som setter huseiere i kontakt med dreneringsfirma i Norge.",
    areaServed: "NO",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DinDrenering",
    url: "https://www.dindrenering.no",
    inLanguage: "nb-NO",
  },
];

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const toNav = (base: string) => (entry: { slug: string; navTitle?: string; title: string }) => ({
    href: `${base}/${entry.slug}`,
    title: entry.navTitle || entry.title,
  });
  const guides = (await ContentMethods.getAll("guides")).map(toNav("/drenering"));
  const services = (await ContentMethods.getAll("tjenester")).map(toNav("/tjenester"));
  // The avløp section stays out of the header and homepage; one footer link
  // once it has pages.
  if ((await ContentMethods.getAll("avlop")).length > 0) {
    services.push({ href: "/avlop", title: "Avløp" });
  }
  const cities = (await CityMethods.getAll()).map((city) => ({
    href: `/drenering/${city.slug}`,
    title: city.name,
  }));

  return (
    <html lang="no">
      <head>
        {/* PostHog (statistics and session replay) */}
        <script dangerouslySetInnerHTML={{ __html: POSTHOG_SNIPPET }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Header guides={guides} />
        <ReactQueryProvider>
          <main>{children}</main>
          <Toaster richColors />

        </ReactQueryProvider>
        <Footer guides={guides} services={services} cities={cities} />
        <MobileCta />
        <Analytics />
      </body>
    </html>
  );
}
