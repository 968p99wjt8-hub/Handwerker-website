import type { Metadata } from "next";
import Link from "next/link";
import { Home, PaintBucket, Layers, Shield, ArrowRight, CheckCircle } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Leistungen – Malerarbeiten in Ulm und Umgebung",
  description:
    "Alle Malerleistungen von Mustermann Malermeister GmbH: Innenanstrich, Fassadenanstrich, Tapezieren und Bodenbeläge. Meisterbetrieb aus Ulm.",
  alternates: { canonical: "/leistungen" },
};

const services = [
  {
    icon: Home,
    title: "Innenanstrich",
    description:
      "Frische Farben für Wohn- und Geschäftsräume. Professionell, sauber und termingerecht.",
    href: "/leistungen/innenanstrich",
    features: ["Wohnräume & Büros", "Decken & Wände", "Heizkörper & Türen"],
  },
  {
    icon: PaintBucket,
    title: "Fassadenanstrich",
    description:
      "Langlebiger Schutz für Ihr Gebäude. Fassadensanierung und Neugestaltung nach Maß.",
    href: "/leistungen/fassadenanstrich",
    features: ["Putz- & Betonfassaden", "Klinker", "Wärmedämmung (WDVS)"],
  },
  {
    icon: Layers,
    title: "Tapezieren",
    description:
      "Edle Wandgestaltung mit Tapeten aller Art. Von Raufaser bis Designer-Tapete.",
    href: "/leistungen/tapezieren",
    features: ["Raufaser & Vlies", "Mustertapeten", "Strukturtapeten"],
  },
  {
    icon: Shield,
    title: "Bodenbeläge",
    description:
      "Verlege-Service für Parkett, Laminat, Vinyl und Teppich – fachgerecht und schnell.",
    href: "/leistungen/bodenbelaege",
    features: ["Parkett & Laminat", "Vinyl & PVC", "Teppichböden"],
  },
];

const highlights = [
  "Meisterbetrieb mit über 35 Jahren Erfahrung",
  "Kostenloser Kostenvoranschlag vor Ort",
  "Festpreisgarantie – keine versteckten Kosten",
  "Eigenes Fachpersonal, keine Subunternehmer",
  "Qualitätsmaterialien von Caparol, Alpina & Co.",
  "Aufräum- und Schutzservice inklusive",
];

export default function LeistungenPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1e3a8a] text-white py-16 px-4" aria-label="Leistungsübersicht">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Unsere Leistungen</h1>
          <p className="text-blue-200 text-xl max-w-2xl mx-auto">
            Professionelle Malerarbeiten aus einer Hand – für Privat- und Gewerbekunden
            in Ulm und einem 50 km Umkreis.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="leistungen-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="leistungen-heading" className="sr-only">Leistungsübersicht</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 px-4 bg-white" aria-labelledby="highlights-heading">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="highlights-heading" className="text-3xl font-bold text-gray-900 mb-6">
                Das zeichnet uns aus
              </h2>
              <ul className="space-y-4">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-700">{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/kontakt"
                className="mt-8 inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-6 py-3 rounded-xl transition-colors"
              >
                Jetzt Angebot anfordern
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="bg-[#1e3a8a] rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Unser Versprechen</h3>
              <p className="text-blue-200 leading-relaxed mb-4">
                Als Meisterbetrieb stehen wir für handwerkliche Exzellenz. Jedes Projekt wird
                von ausgebildeten Fachkräften ausgeführt – keine Subunternehmer, keine Kompromisse.
              </p>
              <p className="text-blue-200 leading-relaxed">
                Wir verwenden ausschließlich Qualitätsmaterialien namhafter Hersteller und
                geben auf unsere Arbeit eine Gewährleistung gemäß VOB/BGB.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
