import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieBanner from "@/components/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mustermann Malermeister GmbH – Maler Ulm | Ihr Malermeister seit 1987",
    template: "%s | Mustermann Malermeister GmbH Ulm",
  },
  description:
    "Ihr professioneller Malermeister in Ulm und Umgebung. Innenanstrich, Fassadenanstrich, Tapezieren & Bodenbeläge. Meisterbetrieb mit 35+ Jahren Erfahrung. Kostenloser Kostenvoranschlag.",
  keywords: [
    "Maler Ulm",
    "Malermeister Ulm",
    "Malereibetrieb Ulm",
    "Innenanstrich Ulm",
    "Fassadenanstrich Ulm",
    "Tapezieren Ulm",
    "Bodenbeläge Ulm",
    "Handwerker Ulm",
    "Anstreicher Ulm",
  ],
  authors: [{ name: "Mustermann Malermeister GmbH" }],
  creator: "Mustermann Malermeister GmbH",
  publisher: "Mustermann Malermeister GmbH",
  metadataBase: new URL("https://mustermann-malermeister.de"), // HIER: Echte Domain einfügen
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://mustermann-malermeister.de", // HIER: Echte Domain einfügen
    siteName: "Mustermann Malermeister GmbH",
    title: "Mustermann Malermeister GmbH – Maler Ulm seit 1987",
    description:
      "Ihr professioneller Malermeister in Ulm. Innenanstrich, Fassade, Tapezieren. Meisterbetrieb mit Festpreisgarantie.",
    images: [
      {
        url: "/images/og-image.jpg", // HIER: Echtes OG-Bild einfügen (1200x630px)
        width: 1200,
        height: 630,
        alt: "Mustermann Malermeister GmbH Ulm",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

// Schema.org strukturierte Daten für lokales Unternehmen
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  name: "Mustermann Malermeister GmbH",
  description: "Professioneller Malermeister in Ulm mit über 35 Jahren Erfahrung. Innenanstrich, Fassadenanstrich, Tapezieren, Bodenbeläge.",
  url: "https://mustermann-malermeister.de", // HIER: Echte Domain einfügen
  telephone: "+49-731-1234567", // HIER: Echte Telefonnummer einfügen
  email: "info@mustermann-malermeister.de", // HIER: Echte E-Mail einfügen
  address: {
    "@type": "PostalAddress",
    streetAddress: "Musterstraße 42", // HIER: Echte Adresse einfügen
    addressLocality: "Ulm",
    postalCode: "89073", // HIER: Echte PLZ einfügen
    addressCountry: "DE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.3974, // HIER: Echte Koordinaten einfügen
    longitude: 9.9938,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "13:00",
    },
  ],
  priceRange: "€€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 48.3974,
      longitude: 9.9938,
    },
    geoRadius: "50000",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Meisterbrief",
    recognizedBy: {
      "@type": "Organization",
      name: "Handwerkskammer Ulm",
    },
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "87",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    "https://www.facebook.com/mustermannmaler", // HIER: Echte Social-Media-Links
    "https://www.instagram.com/mustermannmaler",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
      </body>
    </html>
  );
}
