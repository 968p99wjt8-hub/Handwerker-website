import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Bodenbeläge Ulm – Parkett, Laminat, Vinyl verlegen lassen",
  description:
    "Bodenbeläge in Ulm: Parkett, Laminat, Vinyl, Teppich. Professionelle Verlegung vom Malermeisterbetrieb. Festpreisgarantie & kostenlose Beratung.",
  alternates: { canonical: "/leistungen/bodenbelaege" },
};

const bodenTypes = [
  { name: "Parkett", desc: "Echtholzparkett für Wärme und Langlebigkeit – Klick-, Klebe- oder Schiffsboden." },
  { name: "Laminat", desc: "Günstige Alternative zum Parkett, kratzfest und pflegeleicht. Riesige Auswahl." },
  { name: "Vinyl & PVC", desc: "Wasserresistent und robust – ideal für Küche, Bad und Keller." },
  { name: "Teppichboden", desc: "Weich und wärmeisolierend – für Schlafzimmer und Kinderzimmer." },
  { name: "Korkboden", desc: "Ökologisch, wärmedämmend und angenehm weich unter den Füßen." },
  { name: "Designboden (SPC/LVT)", desc: "Wasserfest, extrem robust und in vielen Holz- und Steinoptiken." },
];

const faqs = [
  {
    q: "Verlegen Sie auch auf Fußbodenheizung?",
    a: "Ja, wir verlegen alle gängigen Bodenbeläge auf Fußbodenheizung – unter Berücksichtigung der Wärmeleitfähigkeit. Wir beraten Sie, welche Produkte geeignet sind.",
  },
  {
    q: "Müssen die alten Böden entfernt werden?",
    a: "Das hängt vom Untergrund ab. Oft kann auf dem bestehenden Boden verlegt werden. Wir prüfen das bei der Besichtigung und empfehlen die beste Lösung.",
  },
  {
    q: "Wie lange dauert die Verlegung?",
    a: "Ein 20 m²-Zimmer verlegen wir in einem Tag. Bei größeren Projekten erstellen wir einen Zeitplan, der Ihre Wohnbedingungen berücksichtigt.",
  },
  {
    q: "Können Sie auch Parkett schleifen und versiegeln?",
    a: "Ja, wir schleifen und versiegeln alten Parkettboden fachgerecht. Das ist oft günstiger als ein neuer Boden und gibt dem Parkett neuen Glanz.",
  },
];

export default function BodenbelaegePage() {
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
              <li className="text-white font-medium" aria-current="page">Bodenbeläge</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bodenbeläge in Ulm</h1>
          <p className="text-blue-200 text-xl max-w-2xl">
            Parkett, Laminat, Vinyl und Teppich – professionell verlegt vom Malermeisterbetrieb.
            Inklusive kostenloser Beratung und Festpreisangebot.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Bodenbelag-Angebot anfordern
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Der richtige Boden für jeden Raum
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Ein neuer Bodenbelag verändert den Charakter eines Raums vollständig.
              Wir beraten Sie zu Material, Optik und Budget – und verlegen Ihren
              Wunschboden präzise und schnell.
            </p>
            <ul className="space-y-3">
              {["Kostenlose Produkt- und Designberatung", "Zuverlässige Verlegung ohne Subunternehmer", "Untergrundprüfung und -vorbereitung", "Verlegung auf Fußbodenheizung möglich", "Parkett schleifen und versiegeln", "Entsorgung des alten Bodenbelags"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            {/* HIER: Echtes Bodenbelag-Foto einfügen */}
            <Image
              src="https://placehold.co/600x450/92400e/ffffff?text=Bodenbeläge+Ulm"
              alt="Professionell verlegter Parkettboden in einem modernen Büro in Ulm"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50" aria-labelledby="boden-arten">
        <div className="max-w-5xl mx-auto">
          <h2 id="boden-arten" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Unsere Bodenbeläge
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bodenTypes.map((b) => (
              <div key={b.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">{b.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white" aria-labelledby="preise-boden">
        <div className="max-w-3xl mx-auto">
          <h2 id="preise-boden" className="text-3xl font-bold text-gray-900 mb-4 text-center">Preisbeispiele</h2>
          <p className="text-center text-gray-600 mb-8">Richtwerte inkl. Verlegeservice, ohne Material.</p>
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
            {[
              { leistung: "Laminat verlegen (20 m²)", preis: "ab 240 €" },
              { leistung: "Parkett verlegen (20 m²)", preis: "ab 380 €" },
              { leistung: "Vinyl verlegen (20 m²)", preis: "ab 200 €" },
              { leistung: "Teppich verlegen (20 m²)", preis: "ab 180 €" },
              { leistung: "Parkett schleifen & versiegeln (20 m²)", preis: "ab 350 €" },
            ].map((p, i, arr) => (
              <div key={p.leistung} className={`flex justify-between items-center px-6 py-4 ${i < arr.length - 1 ? "border-b border-gray-200" : ""}`}>
                <span className="text-gray-700">{p.leistung}</span>
                <span className="font-bold text-[#1e3a8a] text-lg">{p.preis}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-4">* Alle Preise inkl. MwSt. Material gesondert.</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50" aria-labelledby="faq-boden">
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-boden" className="text-3xl font-bold text-gray-900 mb-10 text-center">Häufige Fragen</h2>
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
        title="Bodenbelag-Angebot anfordern"
        subtitle="Kostenlose Beratung und Musterauswahl – jetzt unverbindlich anfragen."
      />
    </>
  );
}
