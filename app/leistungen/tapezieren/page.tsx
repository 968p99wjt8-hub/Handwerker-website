import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Tapezieren Ulm – Professionelles Tapezieren vom Malermeister",
  description:
    "Tapezieren in Ulm: Raufaser, Vliestapete, Mustertapeten. Meisterbetrieb mit jahrzehnte­langer Erfahrung. Kostenloser Kostenvoranschlag.",
  alternates: { canonical: "/leistungen/tapezieren" },
};

const tapenTypes = [
  { name: "Raufasertapete", desc: "Klassisch und vielseitig – ideal für Wände mit kleineren Unebenheiten." },
  { name: "Vliestapete", desc: "Reiß- und schrumpffest, einfach zu entfernen. Perfekt für Renovierungen." },
  { name: "Mustertapete", desc: "Individueller Akzent für Wohn- und Schlafzimmer. Große Auswahl an Designs." },
  { name: "Strukturtapete", desc: "3D-Effekte und besondere Haptik für anspruchsvolle Raumgestaltung." },
  { name: "Glasfasertapete", desc: "Besonders robust für Treppenhäuser, Büros und gewerbliche Bereiche." },
  { name: "Naturtapete", desc: "Nachhaltige Materialien wie Sisal, Jute oder Bambus – auf Anfrage." },
];

const faqs = [
  {
    q: "Muss die alte Tapete entfernt werden?",
    a: "In den meisten Fällen ja. Alte Tapeten können die Haftung der neuen beeinträchtigen. Wir prüfen das vor Ort und entfernen alte Tapeten professionell.",
  },
  {
    q: "Wie lange dauert das Tapezieren eines Zimmers?",
    a: "Ein 20 m²-Zimmer tapezieren wir in der Regel an einem Tag – abhängig von der Tapetenart und dem Zustand der Wände.",
  },
  {
    q: "Kann ich die Tapete selbst aussuchen?",
    a: "Selbstverständlich! Wir können mit Tapeten aller gängigen Hersteller arbeiten. Gerne beraten wir Sie auch bei der Auswahl und zeigen Muster.",
  },
  {
    q: "Tapezieren Sie auch gewerbliche Räume?",
    a: "Ja, wir tapezieren Büros, Hotels, Praxen und andere Gewerbeobjekte – auch außerhalb der regulären Geschäftszeiten, um den Betrieb nicht zu stören.",
  },
];

export default function TapezierenPage() {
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
              <li className="text-white font-medium" aria-current="page">Tapezieren</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tapezieren in Ulm</h1>
          <p className="text-blue-200 text-xl max-w-2xl">
            Edle Wandgestaltung mit Tapeten aller Art – professionell verlegt
            vom erfahrenen Malermeister.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Tapezier-Angebot anfordern
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Wandgestaltung mit Persönlichkeit
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Tapeten verleihen Räumen Charakter und Wärme. Vom zeitlosen Raufaser bis
              zur exklusiven Designertapete – wir setzen Ihre Wünsche professionell um.
              Inklusive kostenloser Farbberatung und Musterauswahl.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Wir entfernen die alte Tapete, bereiten die Wände sorgfältig vor und
              tapezieren mit Präzision – damit Muster exakt aufeinanderpassen und
              keine Blasen oder Nähte sichtbar sind.
            </p>
            <ul className="space-y-3">
              {["Kostenlose Farbberatung", "Alle Tapetenarten und -hersteller", "Sorgfältige Wandvorbereitung", "Präzises Ansetzen von Muster", "Saubere Ausführung mit Schutzfolien"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            {/* HIER: Echtes Tapezier-Foto einfügen */}
            <Image
              src="https://placehold.co/600x450/374151/ffffff?text=Tapezieren+Ulm"
              alt="Professionelles Tapezieren eines Wohnzimmers in Ulm"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Tapetenarten */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="tapetenarten-heading">
        <div className="max-w-5xl mx-auto">
          <h2 id="tapetenarten-heading" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Unsere Tapetenarten
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tapenTypes.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">{t.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white" aria-labelledby="preise-tapezieren">
        <div className="max-w-3xl mx-auto">
          <h2 id="preise-tapezieren" className="text-3xl font-bold text-gray-900 mb-4 text-center">Preisbeispiele</h2>
          <p className="text-center text-gray-600 mb-8">Richtwerte inkl. Materialeinsatz.</p>
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
            {[
              { leistung: "Zimmer tapezieren mit Raufaser (20 m²)", preis: "ab 320 €" },
              { leistung: "Akzentwand mit Designtapete", preis: "ab 180 €" },
              { leistung: "Wohnung tapezieren (80 m²)", preis: "ab 1.200 €" },
              { leistung: "Alte Tapete entfernen (20 m²)", preis: "ab 80 €" },
            ].map((p, i, arr) => (
              <div key={p.leistung} className={`flex justify-between items-center px-6 py-4 ${i < arr.length - 1 ? "border-b border-gray-200" : ""}`}>
                <span className="text-gray-700">{p.leistung}</span>
                <span className="font-bold text-[#1e3a8a] text-lg">{p.preis}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-4">* Alle Preise inkl. MwSt.</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50" aria-labelledby="faq-tapezieren">
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-tapezieren" className="text-3xl font-bold text-gray-900 mb-10 text-center">Häufige Fragen</h2>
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
        title="Tapezier-Angebot anfordern"
        subtitle="Kostenlose Beratung und Musterauswahl vor Ort – jetzt unverbindlich anfragen."
      />
    </>
  );
}
