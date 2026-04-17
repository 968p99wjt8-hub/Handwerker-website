import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Innenanstrich Ulm – Professionelles Streichen von Wänden & Decken",
  description:
    "Innenanstrich in Ulm vom Meisterbetrieb. Wände, Decken, Türen, Heizkörper. Festpreisgarantie, kostenloser Kostenvoranschlag. Jetzt anfragen!",
  alternates: { canonical: "/leistungen/innenanstrich" },
};

const steps = [
  { title: "Beratung & Angebot", desc: "Wir besuchen Sie kostenlos vor Ort und besprechen Ihre Wünsche. Innerhalb von 48 Stunden erhalten Sie ein schriftliches Festpreisangebot." },
  { title: "Vorbereitung", desc: "Wir schützen Möbel und Böden sorgfältig. Risse und Unebenheiten werden gespachtelt und geschliffen – für ein perfektes Ergebnis." },
  { title: "Anstrich", desc: "Mit hochwertigen Farben von Caparol oder Alpina streichen wir Ihre Räume sauber und gleichmäßig – meist in 1–2 Tagen." },
  { title: "Abnahme & Übergabe", desc: "Gemeinsam nehmen wir die Arbeit ab. Erst wenn Sie zufrieden sind, gilt das Projekt als abgeschlossen." },
];

const priceExamples = [
  { leistung: "Zimmer streichen (ca. 20 m²)", preis: "ab 280 €" },
  { leistung: "Wohnung streichen (80 m² Wohnfläche)", preis: "ab 950 €" },
  { leistung: "Büro streichen (200 m²)", preis: "ab 2.200 €" },
  { leistung: "Decke neu streichen (20 m²)", preis: "ab 150 €" },
];

const faqs = [
  {
    q: "Wie lange dauert ein Innenanstrich?",
    a: "Ein durchschnittliches Zimmer (20–25 m²) streichen wir in 1 Tag. Eine 3-Zimmer-Wohnung je nach Zustand in 2–4 Tagen. Wir planen den Termin so, dass die Beeinträchtigungen für Sie minimal sind.",
  },
  {
    q: "Müssen wir die Möbel selbst ausräumen?",
    a: "Wir bitten darum, kleine Gegenstände zu entfernen. Größere Möbel rücken wir zur Raummitte und schützen alles mit Abdeckfolien. Nach der Arbeit stellen wir alles wieder an seinen Platz.",
  },
  {
    q: "Welche Farben verwenden Sie?",
    a: "Wir arbeiten mit Qualitätsfarben von Caparol, Alpina und Brillux. Auf Wunsch verwenden wir auch Öko-Farben (z.B. Kreidefarben). Die Farbberatung ist für Sie kostenlos.",
  },
  {
    q: "Gibt es eine Garantie auf die Arbeit?",
    a: "Ja, auf unsere handwerklichen Leistungen gewähren wir 5 Jahre Gewährleistung gemäß VOB. Bei Mängeln kommen wir selbstverständlich zur Nachbesserung.",
  },
  {
    q: "Können Sie auch einzelne Wände streichen?",
    a: "Natürlich! Wir übernehmen auch kleine Aufträge – von einer einzelnen Wand bis zur kompletten Wohnung.",
  },
];

export default function InnenanstrichPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1e3a8a] text-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Brotkrümel" className="mb-4">
            <ol className="flex items-center gap-2 text-blue-300 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Startseite</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/leistungen" className="hover:text-white transition-colors">Leistungen</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium" aria-current="page">Innenanstrich</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Innenanstrich Ulm</h1>
          <p className="text-blue-200 text-xl max-w-2xl">
            Professionelles Streichen von Wänden, Decken, Türen und Heizkörpern –
            sauber, termingerecht und mit Festpreisgarantie.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Kostenloses Angebot anfordern
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Beschreibung + Bild */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frische Farben für Ihr Zuhause
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Ein professioneller Innenanstrich wertet jeden Raum auf und schafft eine
              angenehme Wohnatmosphäre. Wir beraten Sie zu Farben, Materialien und
              Techniken – und setzen Ihre Wünsche präzise um.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Als Meisterbetrieb arbeiten wir ausschließlich mit eigenem Fachpersonal und
              hochwertigen Materialien. Das garantiert gleichbleibend hohe Qualität bei
              jedem Auftrag – egal ob Privathaushalt oder Gewerbeobjekt.
            </p>
            <ul className="space-y-3">
              {[
                "Wände und Decken streichen",
                "Heizkörper und Heizungsrohre",
                "Türen, Türrahmen, Fensterrahmen",
                "Sockelleisten und Stuckelemente",
                "Renovierungs- und Neubauprojekte",
                "Akzentwände & Farbgestaltung",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            {/* HIER: Echtes Foto eines Innenanstrich-Projekts einfügen */}
            <Image
              src="https://placehold.co/600x450/1e3a8a/ffffff?text=Innenanstrich+Ulm"
              alt="Professioneller Innenanstrich in einem modernen Wohnzimmer in Ulm"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="ablauf-heading">
        <div className="max-w-4xl mx-auto">
          <h2 id="ablauf-heading" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            So läuft Ihr Auftrag ab
          </h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-5 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-[#1e3a8a] text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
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

      {/* Preisbeispiele */}
      <section className="py-16 px-4 bg-white" aria-labelledby="preise-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="preise-heading" className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Preisbeispiele
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Richtwerte für Standard-Innenanstriche. Der genaue Preis hängt von
            Zustand, Farbe und Zubehör ab. Kostenloser Kostenvoranschlag auf Anfrage.
          </p>
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
            {priceExamples.map((p, i) => (
              <div
                key={p.leistung}
                className={`flex justify-between items-center px-6 py-4 ${
                  i < priceExamples.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                <span className="text-gray-700">{p.leistung}</span>
                <span className="font-bold text-[#1e3a8a] text-lg">{p.preis}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-4">
            * Alle Preise inkl. MwSt. Festpreisangebot nach Besichtigung.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-heading" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Häufige Fragen
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="bg-white rounded-2xl border border-gray-200 p-5 group"
              >
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900 list-none">
                  {faq.q}
                  <ChevronDown
                    size={20}
                    className="text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Innenanstrich-Angebot anfordern"
        subtitle="Jetzt kostenlos und unverbindlich anfragen – wir melden uns innerhalb von 24 Stunden."
      />
    </>
  );
}
