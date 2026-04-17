import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PaintBucket,
  Home,
  Layers,
  Shield,
  Clock,
  Award,
  ThumbsUp,
  Star,
  MapPin,
  Phone,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Mustermann Malermeister GmbH – Maler Ulm | Ihr Malermeister seit 1987",
  description:
    "Professioneller Malermeister in Ulm. Innenanstrich, Fassadenanstrich, Tapezieren & Bodenbeläge. Meisterbetrieb mit 35+ Jahren Erfahrung & Festpreisgarantie. Kostenloser Kostenvoranschlag.",
  alternates: { canonical: "/" },
};

const services = [
  {
    icon: Home,
    title: "Innenanstrich",
    description:
      "Frische Farben für Ihr Zuhause oder Büro. Von der Beratung bis zur Fertigstellung – professionell und sauber.",
    href: "/leistungen/innenanstrich",
    features: ["Wohnräume & Büros", "Decken & Wände", "Heizkörper & Türen"],
  },
  {
    icon: PaintBucket,
    title: "Fassadenanstrich",
    description:
      "Schutz und Schönheit für Ihr Gebäude. Wir sanieren und streichen Fassaden fachgerecht und langlebig.",
    href: "/leistungen/fassadenanstrich",
    features: ["Putzfassaden", "Klinker & Beton", "Wärmedämmung"],
  },
  {
    icon: Layers,
    title: "Tapezieren",
    description:
      "Edle Wandgestaltung mit modernen Tapeten. Raufaser, Vliestapete, Mustertapete – wir beraten Sie persönlich.",
    href: "/leistungen/tapezieren",
    features: ["Raufaser & Vlies", "Mustertapeten", "Strukturtapeten"],
  },
  {
    icon: Shield,
    title: "Bodenbeläge",
    description:
      "Parkett, Laminat, Vinylboden und Teppich – wir verlegen Ihren Wunschboden fachgerecht und schnell.",
    href: "/leistungen/bodenbelaege",
    features: ["Parkett & Laminat", "Vinyl & PVC", "Teppichböden"],
  },
];

const usps = [
  {
    icon: Award,
    title: "Meisterbetrieb",
    description: "Staatlich anerkannter Malermeister mit Meisterbrief der Handwerkskammer Ulm",
  },
  {
    icon: Clock,
    title: "35+ Jahre Erfahrung",
    description: "Seit 1987 Ihr verlässlicher Partner für Malerarbeiten in Ulm und Umgebung",
  },
  {
    icon: Shield,
    title: "Festpreisgarantie",
    description: "Transparente Preise ohne versteckte Kosten – was wir anbieten, das berechnen wir",
  },
  {
    icon: ThumbsUp,
    title: "Kostenloses Angebot",
    description: "Unverbindliche Beratung und Kostenvoranschlag direkt bei Ihnen vor Ort",
  },
];

const testimonials = [
  {
    name: "Andrea Hoffmann",
    location: "Ulm-Söflingen",
    rating: 5,
    text: "Absolut professionelle Arbeit! Herr Mustermann hat unser Wohnzimmer komplett neu gestrichen. Sauber, pünktlich und zum vereinbarten Preis. Sehr empfehlenswert!",
    date: "2024-11-01",
    service: "Innenanstrich",
  },
  {
    name: "Klaus Berger",
    location: "Neu-Ulm",
    rating: 5,
    text: "Die Fassade unseres Hauses sieht nach der Sanierung wieder aus wie neu. Das Team war sehr freundlich und hat super Qualität abgeliefert. Nächstes Jahr kommt die Garage dran!",
    date: "2024-10-15",
    service: "Fassadenanstrich",
  },
  {
    name: "Sandra Müller",
    location: "Blaubeuren",
    rating: 5,
    text: "Wir haben unsere gesamte Wohnung tapezieren lassen. Tolle Beratung, faire Preise und das Ergebnis ist wunderschön. Gerne wieder!",
    date: "2024-09-20",
    service: "Tapezieren",
  },
  {
    name: "Thomas Weber",
    location: "Ehingen (Donau)",
    rating: 5,
    text: "Neuer Parkettboden im Büro – top Arbeit, schnelle Ausführung. Der Betrieb ist wirklich empfehlenswert. Fünf Sterne ohne Abstriche.",
    date: "2024-12-05",
    service: "Bodenbeläge",
  },
  {
    name: "Petra Schneider",
    location: "Ulm-Böfingen",
    rating: 4,
    text: "Sehr gute Arbeit beim Streichen der Kinderzimmer. Kleine Terminverschiebung, aber alles gut kommuniziert. Das Ergebnis ist toll und die Kinder sind begeistert!",
    date: "2025-01-10",
    service: "Innenanstrich",
  },
];

const referenceProjects = [
  {
    title: "Villenvilla Böfingen – Komplettsanierung",
    category: "Innenanstrich",
    description: "Komplette Innensanierung eines Einfamilienhauses: 8 Zimmer, neue Tapeten, frische Farben.",
    image: "https://placehold.co/600x400/1e3a8a/ffffff?text=Wohnzimmer+Innenanstrich",
  },
  {
    title: "Mehrfamilienhaus Neu-Ulm – Fassade",
    category: "Fassadenanstrich",
    description: "Fassadensanierung eines 6-Parteien-Hauses inkl. Dämmung und neuer Farbgestaltung.",
    image: "https://placehold.co/600x400/ea580c/ffffff?text=Fassadenanstrich+Mehrfamilienhaus",
  },
  {
    title: "Bürogebäude Ulm-Innenstadt",
    category: "Innenanstrich & Bodenbeläge",
    description: "Komplette Neugestaltung von 450 m² Bürofläche mit Vinyl-Boden und neuem Anstrich.",
    image: "https://placehold.co/600x400/374151/ffffff?text=Büro+Komplettsanierung",
  },
];

export default function Startseite() {
  return (
    <>
      {/* Hero-Section */}
      <section
        className="relative bg-[#1e3a8a] text-white overflow-hidden"
        aria-label="Willkommen bei Mustermann Malermeister"
      >
        <div className="absolute inset-0 opacity-20">
          {/* HIER: Echtes Hero-Bild einfügen (min. 1920x800px) */}
          <Image
            src="https://placehold.co/1920x800/1e3a8a/ffffff?text=Malerarbeiten+Ulm"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 text-sm">
              <Award size={16} className="text-yellow-400" aria-hidden="true" />
              <span>Meisterbetrieb • Handwerkskammer Ulm</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              Ihr Malermeister
              <br />
              <span className="text-[#ea580c]">aus Ulm</span>
              <br />
              seit 1987
            </h1>

            <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
              Professionelle Malerarbeiten für Privat und Gewerbe – Innenanstrich,
              Fassadenanstrich, Tapezieren und Bodenbeläge. Über 35 Jahre Erfahrung
              in der Region Ulm/Neu-Ulm.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-7 py-4 rounded-xl transition-colors text-lg shadow-lg"
              >
                Kostenloses Angebot
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <a
                href="tel:+4973112345670"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-7 py-4 rounded-xl transition-colors text-lg"
                aria-label="Jetzt anrufen: 0731 123 456 70"
              >
                <Phone size={20} aria-hidden="true" />
                {/* HIER: Echte Telefonnummer einfügen */}
                0731 123 456 70
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { value: "35+", label: "Jahre Erfahrung" },
                { value: "1.200+", label: "Projekte" },
                { value: "4,9 ★", label: "Ø Bewertung" },
                { value: "50 km", label: "Einzugsgebiet" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-blue-300 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* USP-Streifen */}
      <section className="py-16 bg-white" aria-labelledby="usp-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="usp-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Warum Mustermann Malermeister?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Als Meisterbetrieb mit über 35 Jahren Erfahrung bieten wir Ihnen höchste
              Qualität, faire Preise und zuverlässigen Service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {usps.map((usp) => (
              <div
                key={usp.title}
                className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group"
              >
                <div className="w-14 h-14 bg-[#1e3a8a] group-hover:bg-[#ea580c] rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors">
                  <usp.icon size={26} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{usp.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{usp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leistungen */}
      <section className="py-16 bg-gray-50" aria-labelledby="leistungen-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="leistungen-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Unsere Leistungen
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Vom Innenanstrich bis zur Fassadensanierung – wir bieten alle Malerleistungen
              aus einer Hand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/leistungen"
              className="inline-flex items-center gap-2 text-[#1e3a8a] font-semibold hover:text-[#ea580c] transition-colors"
            >
              Alle Leistungen ansehen
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Referenzprojekte Teaser */}
      <section className="py-16 bg-white" aria-labelledby="referenzen-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="referenzen-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ausgewählte Referenzen
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Überzeugen Sie sich selbst von unserer Arbeit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {referenceProjects.map((project) => (
              <article
                key={project.title}
                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-white border border-gray-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* HIER: Echte Referenzfotos einfügen */}
                  <Image
                    src={project.image}
                    alt={`Referenzprojekt: ${project.title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1e3a8a] text-white text-xs font-medium px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#1e3a8a] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/referenzen"
              className="inline-flex items-center gap-2 bg-[#1e3a8a] hover:bg-[#1e2d6b] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Alle Referenzen ansehen
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Kundenbewertungen */}
      <section className="py-16 bg-gray-50" aria-labelledby="bewertungen-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-1 mb-3" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={24} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <div className="text-5xl font-bold text-gray-900 mb-1" aria-label="Durchschnittsbewertung 4,9 von 5 Sternen">4,9</div>
            <p className="text-gray-600 mb-2">Basierend auf 87 Bewertungen</p>
            <h2 id="bewertungen-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mt-6 mb-4">
              Das sagen unsere Kunden
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Über 1.200 zufriedene Kunden in der Region Ulm vertrauen uns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
            {testimonials.slice(3).map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Einzugsgebiet */}
      <section className="py-16 bg-white" aria-labelledby="einzugsgebiet-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="einzugsgebiet-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Unser Einzugsgebiet
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Wir sind in Ulm und einem Radius von ca. 50 km tätig. Ob Ulm, Neu-Ulm,
                Blaubeuren, Ehingen, Biberach oder Heidenheim – wir kommen zu Ihnen.
              </p>

              <ul className="space-y-3 mb-8" aria-label="Tätigkeitsgebiete">
                {[
                  "Ulm und Neu-Ulm (Kerngebiet)",
                  "Blaubeuren, Langenau, Herbrechtingen",
                  "Ehingen (Donau), Laupheim",
                  "Biberach an der Riß",
                  "Heidenheim an der Brenz",
                  "Geislingen an der Steige",
                ].map((ort) => (
                  <li key={ort} className="flex items-center gap-3">
                    <MapPin size={18} className="text-[#ea580c] flex-shrink-0" aria-hidden="true" />
                    <span className="text-gray-700">{ort}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3">
                <CheckCircle size={20} className="text-green-500 flex-shrink-0" aria-hidden="true" />
                <span className="text-gray-600 text-sm">
                  Fahrtkosten innerhalb von 30 km kostenlos
                </span>
              </div>
            </div>

            {/* Kartenplatzhalter */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-gray-100 flex flex-col items-center justify-center"
              role="img"
              aria-label="Karte des Einzugsgebiets Ulm und 50km Umkreis"
            >
              {/* HIER: Google Maps Einbettung einfügen */}
              <MapPin size={48} className="text-[#1e3a8a] mb-3" aria-hidden="true" />
              <p className="text-gray-600 font-medium">Ulm und 50 km Umkreis</p>
              <p className="text-gray-400 text-sm mt-1">Kartenansicht (Google Maps)</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA-Section */}
      <CTASection />
    </>
  );
}
