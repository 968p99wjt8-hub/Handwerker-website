import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Fassadenanstrich Ulm – Fassadensanierung vom Meisterbetrieb",
  description:
    "Fassadenanstrich in Ulm: Fassadensanierung, Putz, WDVS, Klinker. Meisterbetrieb mit Festpreisgarantie. Kostenloser Kostenvoranschlag.",
  alternates: { canonical: "/leistungen/fassadenanstrich" },
};

const steps = [
  { title: "Befundaufnahme & Angebot", desc: "Wir analysieren den Zustand Ihrer Fassade kostenlos vor Ort und erstellen ein detailliertes Festpreisangebot." },
  { title: "Gerüstbau & Schutz", desc: "Professioneller Gerüstbau (durch Partnerunternehmen) und Schutz von Fenstern, Türen und Umgebung." },
  { title: "Sanierung & Vorarbeiten", desc: "Reinigung, Ausbesserung von Rissen und Schäden, ggf. neuer Putzauftrag – für eine langlebige Grundlage." },
  { title: "Beschichtung", desc: "Auftrag von Grund- und Decklack mit wetterfesten Qualitätsfarben. Auf Wunsch mit Fassadenwärmedämmung." },
  { title: "Abnahme", desc: "Gemeinsame Abnahme und Abbau des Gerüsts. 5 Jahre Gewährleistung auf die handwerkliche Leistung." },
];

const priceExamples = [
  { leistung: "Einfamilienhaus-Fassade (ca. 200 m²)", preis: "ab 3.500 €" },
  { leistung: "Mehrfamilienhaus (6 Wohneinheiten)", preis: "ab 12.000 €" },
  { leistung: "Garage / Nebengebäude", preis: "ab 800 €" },
  { leistung: "Fassadenreinigung (200 m²)", preis: "ab 600 €" },
];

const faqs = [
  {
    q: "Wann sollte eine Fassade neu gestrichen werden?",
    a: "Risse, Abblätterungen oder Verfärbungen sind deutliche Zeichen. Als Faustregel gilt: alle 8–15 Jahre je nach Material und Exposition. Ein kostenloser Befund bei uns gibt Sicherheit.",
  },
  {
    q: "Welche Farben eignen sich für Fassaden?",
    a: "Wir empfehlen Silikonharzfarben oder Silikatfarben – besonders diffusionsoffen und langlebig. Für spezielle Oberflächen (Klinker, Holz) setzen wir auf die jeweiligen Spezialbeschichtungen.",
  },
  {
    q: "Können Sie auch Fassadendämmung durchführen?",
    a: "Ja! Wir arbeiten mit WDVS-Systemen (Wärmedämmverbundsysteme) und sanieren Fassaden energetisch. Auf Wunsch beraten wir zu Fördermöglichkeiten (BAFA, KfW).",
  },
  {
    q: "Wie lange ist die Gewährleistung?",
    a: "Auf unsere handwerklichen Leistungen gewähren wir 5 Jahre Gewährleistung. Die Haltbarkeit der Farbe hängt vom Produkt ab – ca. 10–15 Jahre bei Qualitätsprodukten.",
  },
];

export default function FassadenanstrichPage() {
  return (
    <>
      <section className="bg-[#1e3a8a] text-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Brotkrümel" className="mb-4">
            <ol className="flex items-center gap-2 text-blue-300 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Startseite</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/leistungen" className="hover:text-white transition-colors">Leistungen</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium" aria-current="page">Fassadenanstrich</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Fassadenanstrich Ulm</h1>
          <p className="text-blue-200 text-xl max-w-2xl">
            Langlebiger Schutz und professionelle Gestaltung Ihrer Gebäudefassade –
            vom Meisterbetrieb mit Festpreisgarantie.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Kostenloser Fassadencheck
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ihr Haus – gepflegt und geschützt
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Die Fassade ist das Gesicht Ihres Hauses und gleichzeitig die erste
              Schutzschicht gegen Witterungseinflüsse. Eine professionelle Sanierung
              steigert den Wert Ihrer Immobilie und spart langfristig Energiekosten.
            </p>
            <ul className="space-y-3">
              {[
                "Putzfassaden (Außenputz neu oder saniert)",
                "Klinker- und Betonfassaden",
                "WDVS-Systeme (Wärmedämmung)",
                "Holzfassaden und Holzverkleidungen",
                "Fassadenreinigung mit Hochdruck",
                "Algen- und Schimmelschutz",
                "Farb- und Designberatung inklusive",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            {/* HIER: Echtes Fassadenfoto einfügen */}
            <Image
              src="https://placehold.co/600x450/ea580c/ffffff?text=Fassadenanstrich+Ulm"
              alt="Professioneller Fassadenanstrich an einem Einfamilienhaus in Ulm"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50" aria-labelledby="ablauf-fassade">
        <div className="max-w-4xl mx-auto">
          <h2 id="ablauf-fassade" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Ablauf der Fassadensanierung
          </h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-5 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-[#ea580c] text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white" aria-labelledby="preise-fassade">
        <div className="max-w-3xl mx-auto">
          <h2 id="preise-fassade" className="text-3xl font-bold text-gray-900 mb-4 text-center">Preisbeispiele</h2>
          <p className="text-center text-gray-600 mb-8">
            Richtwerte. Der genaue Preis hängt von Größe, Zustand und Material ab.
          </p>
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
            {priceExamples.map((p, i) => (
              <div
                key={p.leistung}
                className={`flex justify-between items-center px-6 py-4 ${i < priceExamples.length - 1 ? "border-b border-gray-200" : ""}`}
              >
                <span className="text-gray-700">{p.leistung}</span>
                <span className="font-bold text-[#1e3a8a] text-lg">{p.preis}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-4">* Alle Preise inkl. MwSt. Gerüst ggf. separat.</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50" aria-labelledby="faq-fassade">
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-fassade" className="text-3xl font-bold text-gray-900 mb-10 text-center">Häufige Fragen</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-white rounded-2xl border border-gray-200 p-5 group">
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900 list-none">
                  {faq.q}
                  <ChevronDown size={20} className="text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Fassadenanstrich-Angebot anfordern"
        subtitle="Kostenloser Fassadencheck vor Ort – wir beraten Sie unverbindlich und erstellen ein Festpreisangebot."
      />
    </>
  );
}
