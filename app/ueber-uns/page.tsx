import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Users, CheckCircle, ArrowRight } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Über uns – Mustermann Malermeister GmbH aus Ulm seit 1987",
  description:
    "Lernen Sie das Team von Mustermann Malermeister GmbH kennen. Meisterbetrieb aus Ulm seit 1987. 4 Fachkräfte, Mitglied der Handwerkskammer Ulm.",
  alternates: { canonical: "/ueber-uns" },
};

const teamMembers = [
  {
    name: "Karl Mustermann",
    role: "Geschäftsführer & Malermeister",
    description: "Gründer des Betriebs. Meisterbrief seit 1987. Über 40 Jahre Erfahrung im Malerhandwerk.",
    // HIER: Echtes Mitarbeiterfoto einfügen
    image: "https://placehold.co/300x300/1e3a8a/ffffff?text=K.+Mustermann",
  },
  {
    name: "Lisa Mustermann",
    role: "Büroleitung & Farbberaterin",
    description: "Verantwortlich für Auftragsabwicklung und Farbberatung. Ausgebildete Gestalterin.",
    // HIER: Echtes Mitarbeiterfoto einfügen
    image: "https://placehold.co/300x300/ea580c/ffffff?text=L.+Mustermann",
  },
  {
    name: "Tobias Bergmann",
    role: "Geselle Maler & Lackierer",
    description: "Seit 2015 im Betrieb. Spezialist für Fassadenanstriche und Feinputzarbeiten.",
    // HIER: Echtes Mitarbeiterfoto einfügen
    image: "https://placehold.co/300x300/374151/ffffff?text=T.+Bergmann",
  },
  {
    name: "Maria Sánchez",
    role: "Gesellin Maler & Lackierer",
    description: "Ausgebildet im Betrieb. Spezialistin für Tapezierarbeiten und kreative Wandgestaltung.",
    // HIER: Echtes Mitarbeiterfoto einfügen
    image: "https://placehold.co/300x300/065f46/ffffff?text=M.+Sánchez",
  },
];

const milestones = [
  { year: "1987", event: "Gründung des Einzelunternehmens durch Karl Mustermann nach bestandener Meisterprüfung" },
  { year: "1995", event: "Erweiterung auf 3 Mitarbeiter. Umzug in größere Werkstatt in Ulm-Söflingen" },
  { year: "2003", event: "Umwandlung in GmbH. Erweiterung des Leistungsportfolios um Bodenbeläge" },
  { year: "2010", event: "Aufnahme in die Innung der Maler und Lackierer Ulm/Alb-Donau" },
  { year: "2018", event: "Auszeichnung als 'Vorbildlicher Ausbildungsbetrieb' der Handwerkskammer Ulm" },
  { year: "2024", event: "Über 1.200 erfolgreich abgeschlossene Projekte und 87 Google-Bewertungen mit 4,9 ★" },
];

const memberships = [
  {
    name: "Handwerkskammer Ulm",
    desc: "Ordentliches Mitglied. Meisterbetrieb eingetragen seit 1987.",
    icon: "🏛️",
  },
  {
    name: "Innung der Maler und Lackierer Ulm",
    desc: "Mitglied seit 2010. Aktiv in der Ausbildungsförderung.",
    icon: "🎨",
  },
  {
    name: "Caparol-Fachbetrieb",
    desc: "Zertifizierter Verarbeitungsbetrieb für Caparol-Produkte.",
    icon: "✅",
  },
  {
    name: "Innungsmitglied Bodenbeläge",
    desc: "Qualifiziert für die fachgerechte Verlegung aller Bodenbeläge.",
    icon: "🏠",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1e3a8a] text-white py-16 px-4" aria-label="Über uns">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Über uns</h1>
          <p className="text-blue-200 text-xl max-w-2xl mx-auto">
            Familiengeführter Meisterbetrieb aus Ulm mit über 35 Jahren Erfahrung.
            Wir stehen für Qualität, Verlässlichkeit und persönlichen Service.
          </p>
        </div>
      </section>

      {/* Geschichte */}
      <section className="py-16 px-4 bg-white" aria-labelledby="geschichte-heading">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 id="geschichte-heading" className="text-3xl font-bold text-gray-900 mb-4">
              Unsere Geschichte
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Karl Mustermann gründete den Betrieb 1987 direkt nach seiner Meisterprüfung
              in einem kleinen Büro in Ulm. Mit Handschlagqualität, fairen Preisen und
              echter Handwerkskunst baute er sich in über 35 Jahren einen festen Kundenstamm auf.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Heute führt er den Betrieb gemeinsam mit seiner Frau Lisa und zwei erfahrenen
              Gesellen. Alle Arbeiten werden von eigenem Fachpersonal ausgeführt –
              keine Subunternehmer, keine Kompromisse bei der Qualität.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Über 1.200 zufriedene Kunden in der Region Ulm vertrauen uns. Wir freuen
              uns darauf, auch Sie von unserer Arbeit zu überzeugen.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            {/* HIER: Foto des Gründers oder des Teams einfügen */}
            <Image
              src="https://placehold.co/600x450/1e3a8a/ffffff?text=Karl+Mustermann+1987"
              alt="Karl Mustermann, Gründer von Mustermann Malermeister GmbH, bei der Arbeit"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Meilensteine */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="meilensteine-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="meilensteine-heading" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Unsere Geschichte in Meilensteinen
          </h2>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" aria-hidden="true" />
            <div className="space-y-8">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 relative">
                  <div className="w-10 h-10 bg-[#1e3a8a] text-white rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 z-10">
                    {m.year.slice(2)}
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex-1">
                    <div className="font-bold text-[#ea580c] mb-1">{m.year}</div>
                    <p className="text-gray-700 text-sm leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-white" aria-labelledby="team-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Users size={24} className="text-[#1e3a8a]" aria-hidden="true" />
            </div>
            <h2 id="team-heading" className="text-3xl font-bold text-gray-900 mb-4">
              Unser Team
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Lernen Sie die Menschen kennen, die täglich für Ihre Zufriedenheit arbeiten.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-gray-50 rounded-2xl overflow-hidden text-center hover:shadow-lg transition-shadow"
              >
                <div className="relative w-full aspect-square">
                  {/* HIER: Echte Mitarbeiterfotos einfügen */}
                  <Image
                    src={member.image}
                    alt={`Portrait von ${member.name}, ${member.role}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-[#ea580c] text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zertifikate & Mitgliedschaften */}
      <section className="py-16 px-4 bg-gray-50" aria-labelledby="zertifikate-heading">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Award size={24} className="text-[#1e3a8a]" aria-hidden="true" />
          </div>
          <h2 id="zertifikate-heading" className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Zertifikate & Mitgliedschaften
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {memberships.map((m) => (
              <div
                key={m.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="text-4xl mb-3" aria-hidden="true">{m.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{m.name}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#1e3a8a] rounded-2xl p-8 text-white text-center">
            <h3 className="text-xl font-bold mb-3">Meisterbetrieb der Handwerkskammer Ulm</h3>
            <p className="text-blue-200 max-w-2xl mx-auto leading-relaxed">
              Als eingetragener Meisterbetrieb erfüllen wir alle gesetzlichen Anforderungen
              für die selbstständige Ausübung des Malerhandwerks. Die Meisterprüfung garantiert
              Ihnen höchste Fachkompetenz und handwerkliche Qualität.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <CheckCircle size={20} className="text-green-400" aria-hidden="true" />
              <span className="font-medium">Betriebsnummer: {/* HIER: Echte Betriebsnummer */} HRB 12345 Ulm (AG Ulm)</span>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Lernen Sie uns persönlich kennen"
        subtitle="Rufen Sie uns an oder schreiben Sie uns – wir freuen uns auf Ihr Projekt."
      />
    </>
  );
}
