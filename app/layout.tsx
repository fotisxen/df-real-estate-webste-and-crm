import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext", "greek"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DF Real Estate | Ακίνητα προς πώληση & ενοικίαση",
    template: "%s | DF Real Estate",
  },
  description:
    "Κατοικίες, γραφεία και επαγγελματικοί χώροι προς πώληση και ενοικίαση.",
  openGraph: {
    type: "website",
    locale: "el_GR",
  },
  manifest: "/manifest.json",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

// Organisation-level structured data. Individual listings and articles carry
// their own JSON-LD in app/properties/[slug] and app/blog/[slug]; this ties
// them all to one agency entity so Google treats the site as a single brand.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "DF Real Estate",
      inLanguage: ["el", "en"],
      publisher: { "@id": `${SITE_URL}/#agency` },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/properties?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}/#agency`,
      name: "DF Real Estate",
      url: SITE_URL,
      email: "info@df-real-estate.com",
      description:
        "Κατοικίες, γραφεία και επαγγελματικοί χώροι προς πώληση και ενοικίαση.",
      address: { "@type": "PostalAddress", addressCountry: "GR" },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#1C1A17",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="el" className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <LanguageProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
