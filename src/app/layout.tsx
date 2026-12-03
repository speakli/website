import type { Metadata } from "next";
import { Geist, Manrope, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Providers from "@/components/Providers";

// Texte : Geist (grotesque sobre). Grands titres : Source Serif 4 (sérif éditoriale)
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});
// Bandeau d'annonce défilant (Navbar) : Manrope
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-manrope",
});
const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-serif",
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://www.speakli.fr");

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Speakli – Assistant vocal IA pour soignants en EHPAD | Traçabilité en temps réel",
    template: "%s — Speakli",
  },
  description:
    "Speakli est l'assistant vocal IA des soignants en EHPAD : transmissions ciblées, signature du plan de soins et constantes dictées au chevet, intégrées à NETSoins et NETVie. Hébergement HDS, conforme RGPD. Plus de 50 établissements équipés.",
  keywords: [
    "assistant vocal EHPAD",
    "logiciel de transmission EHPAD",
    "traçabilité soins EHPAD",
    "logiciel médico-social",
    "logiciel soignants",
    "IA santé",
    "documentation vocale",
    "DUI EHPAD",
    "transmissions soignantes",
    "GMPS PATHOS",
    "HDS certifié",
    "RGPD santé",
  ],
  authors: [{ name: "Speakli", url: BASE_URL }],
  creator: "Speakli",
  publisher: "Speakli",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Speakli – L'assistant vocal IA pour soignants en EHPAD",
    description:
      "Le logiciel vocal qui simplifie les transmissions et la traçabilité des soins en EHPAD. Conformité RGPD, hébergement HDS certifié. Plus de 50 établissements équipés.",
    url: BASE_URL,
    siteName: "Speakli",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 800,
        alt: "Soignante utilisant Speakli dans un couloir d'EHPAD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Speakli – Assistant vocal IA pour soignants en EHPAD",
    description:
      "Documentez vos soins par la voix. Traçabilité en temps réel, conformité RGPD, hébergement HDS certifié.",
    images: [`${BASE_URL}/og-image.png`],
  },
  alternates: {
    canonical: BASE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Speakli",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo-speakli.png`,
        width: 200,
        height: 60,
      },
      description:
        "Speakli est un assistant vocal IA pour soignants en EHPAD qui automatise la documentation des soins et améliore la traçabilité en temps réel.",
      foundingDate: "2023",
      numberOfEmployees: { "@type": "QuantitativeValue", value: 10 },
      address: {
        "@type": "PostalAddress",
        addressCountry: "FR",
        addressLocality: "Paris",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "contact@speakli.fr",
        url: "https://meetings-eu1.hubspot.com/ruben-weinstein",
      },
      sameAs: [
        "https://www.linkedin.com/company/speakli",
        "https://www.youtube.com/@Speakli-app",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${BASE_URL}/#software`,
      name: "Speakli",
      applicationCategory: "HealthcareApplication",
      operatingSystem: "iOS, Android, Web",
      url: BASE_URL,
      description:
        "Assistant vocal IA pour la documentation des soins en EHPAD. Traçabilité en temps réel, conformité RGPD, hébergement HDS certifié en France.",
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceType: "https://schema.org/InvoicePrice",
          unitText: "sur devis",
        },
      },
      audience: {
        "@type": "Audience",
        audienceType: "EHPAD, établissements médico-sociaux, directions, IDEC, médecins coordonnateurs, soignants",
      },
      provider: { "@id": `${BASE_URL}/#organization` },
      featureList: [
        "Documentation vocale des soins",
        "Traçabilité en temps réel",
        "Conformité RGPD",
        "Hébergement HDS certifié (France)",
        "Transmissions ciblées au format DAR dictées à la voix",
        "Signature du plan de soins à la voix",
        "Relevés de constantes et suivis (tension, hydratation, glycémie, selles)",
        "Fonctionnement hors ligne",
        "Intégration à NETSoins et NETVie (partenaire officiel Orisha)",
        "Tableau de pilotage : activité des équipes, enquêtes internes, indicateurs d'impact",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Speakli",
      description: "Site officiel de Speakli — assistant vocal IA pour soignants en EHPAD",
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "fr-FR",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} ${manrope.variable} ${serif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-geist), sans-serif", overflowX: "clip" }}>
        <Providers>{children}</Providers>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window,document,"clarity","script","wme457cmcw");`}
        </Script>
      </body>
    </html>
  );
}
