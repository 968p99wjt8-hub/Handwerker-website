"use client";

import { useState } from "react";
import Image from "next/image";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const categories = ["Alle", "Innenanstrich", "Fassadenanstrich", "Tapezieren", "Bodenbeläge"];

const projects = [
  {
    id: 1,
    title: "Wohnzimmer-Renovation Ulm-Böfingen",
    category: "Innenanstrich",
    description: "Komplette Neulackierung eines 35 m² Wohnzimmers inklusive Decke. Farbe: Caparol Weiß mit Akzentwand in Taubenblau.",
    image: "https://placehold.co/600x450/1e3a8a/ffffff?text=Wohnzimmer+Ulm",
    year: "2024",
  },
  {
    id: 2,
    title: "Fassadensanierung Einfamilienhaus Neu-Ulm",
    category: "Fassadenanstrich",
    description: "Vollständige Fassadensanierung inkl. Rissausbesserung, Grundierung und 2-fachem Deckauftrag. 220 m² Fassadenfläche.",
    image: "https://placehold.co/600x450/ea580c/ffffff?text=Fassade+Neu-Ulm",
    year: "2024",
  },
  {
    id: 3,
    title: "Bürogestaltung Ulm Innenstadt",
    category: "Tapezieren",
    description: "Tapezieren von 180 m² Bürofläche mit hochwertiger Glasfasertapete. Inkl. anschließendem Anstrich.",
    image: "https://placehold.co/600x450/374151/ffffff?text=Büro+Tapezieren",
    year: "2024",
  },
  {
    id: 4,
    title: "Parkett Einfamilienhaus Blaubeuren",
    category: "Bodenbeläge",
    description: "Verlegung von 85 m² Eichenparkett im Fischgrätenmuster. Inkl. Schleif- und Versiegelungsarbeiten.",
    image: "https://placehold.co/600x450/92400e/ffffff?text=Parkett+Blaubeuren",
    year: "2023",
  },
  {
    id: 5,
    title: "Kinderzimmer Neugestaltung Ehingen",
    category: "Innenanstrich",
    description: "Farbenfrohes Kinderzimmer mit Motivwand. Verwendung von schadstofffreien Kinderfarben.",
    image: "https://placehold.co/600x450/7c3aed/ffffff?text=Kinderzimmer+Ehingen",
    year: "2023",
  },
  {
    id: 6,
    title: "Mehrfamilienhaus Treppenhaus Laupheim",
    category: "Innenanstrich",
    description: "Renovierung von Treppenhaus und Gemeinschaftsflächen eines 8-Parteien-Hauses. Ohne Mieterbeteiligung.",
    image: "https://placehold.co/600x450/166534/ffffff?text=Treppenhaus+Laupheim",
    year: "2023",
  },
  {
    id: 7,
    title: "Gastronomie Einrichtung Ulm",
    category: "Tapezieren",
    description: "Restaurant-Neugestaltung mit hochwertiger Vliestapete und dekorativen Wandelementen. 260 m².",
    image: "https://placehold.co/600x450/991b1b/ffffff?text=Restaurant+Ulm",
    year: "2024",
  },
  {
    id: 8,
    title: "Vinyl-Boden Arztpraxis Ulm",
    category: "Bodenbeläge",
    description: "Verlegung von medizinisch geeignetem Vinylboden in einer Arztpraxis. Fugenlos und leicht zu reinigen.",
    image: "https://placehold.co/600x450/0e7490/ffffff?text=Praxis+Vinylboden",
    year: "2024",
  },
];

// Vorher-Nachher Slider Beispiele
const beforeAfterExamples = [
  {
    title: "Fassade – Vorher & Nachher",
    before: "https://placehold.co/800x600/9ca3af/ffffff?text=Fassade+VORHER",
    after: "https://placehold.co/800x600/ea580c/ffffff?text=Fassade+NACHHER",
    beforeAlt: "Verwitterte Fassade vor der Sanierung",
    afterAlt: "Sanierte Fassade nach dem Anstrich",
  },
  {
    title: "Wohnzimmer – Vorher & Nachher",
    before: "https://placehold.co/800x600/9ca3af/ffffff?text=Wohnzimmer+VORHER",
    after: "https://placehold.co/800x600/1e3a8a/ffffff?text=Wohnzimmer+NACHHER",
    beforeAlt: "Altes Wohnzimmer vor der Renovation",
    afterAlt: "Renoviertes Wohnzimmer nach dem Anstrich",
  },
];

export default function ReferenzenPage() {
  const [activeCategory, setActiveCategory] = useState("Alle");

  const filtered = projects.filter(
    (p) => activeCategory === "Alle" || p.category === activeCategory
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1e3a8a] text-white py-16 px-4" aria-label="Referenzen">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Referenzen</h1>
          <p className="text-blue-200 text-xl max-w-2xl mx-auto">
            Eine Auswahl unserer erfolgreich abgeschlossenen Projekte in Ulm und Umgebung.
            Überzeugen Sie sich von unserer Qualität.
          </p>
        </div>
      </section>

      {/* Vorher/Nachher Slider */}
      <section className="py-16 px-4 bg-white" aria-labelledby="vorher-nachher-heading">
        <div className="max-w-5xl mx-auto">
          <h2 id="vorher-nachher-heading" className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Vorher & Nachher
          </h2>
          <p className="text-center text-gray-600 mb-10">
            Schieben Sie den Regler, um den Unterschied zu sehen.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {beforeAfterExamples.map((ex) => (
              <BeforeAfterSlider
                key={ex.title}
                beforeSrc={ex.before}
                afterSrc={ex.after}
                beforeAlt={ex.beforeAlt}
                afterAlt={ex.afterAlt}
                title={ex.title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Galerie mit Filter */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="galerie-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="galerie-heading" className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Projektgalerie
          </h2>

          {/* Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10" role="group" aria-label="Kategorie-Filter">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-[#1e3a8a] text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Galerie-Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* HIER: Echte Referenzfotos einfügen */}
                  <Image
                    src={project.image}
                    alt={`Referenzprojekt: ${project.title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1e3a8a]/90 text-white text-xs font-medium px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-black/50 text-white text-xs px-2 py-1 rounded">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 text-sm group-hover:text-[#1e3a8a] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              Keine Projekte in dieser Kategorie gefunden.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-white text-center" aria-label="Angebot anfordern">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ihr Projekt als nächstes?
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            Fordern Sie noch heute Ihr kostenloses Angebot an.
            Wir freuen uns auf Ihr Projekt!
          </p>
          <a
            href="/kontakt"
            className="inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg"
          >
            Jetzt Angebot anfordern
          </a>
        </div>
      </section>
    </>
  );
}
