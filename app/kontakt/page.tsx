import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt – Mustermann Malermeister GmbH Ulm",
  description:
    "Kontaktieren Sie Mustermann Malermeister GmbH in Ulm. Telefon, E-Mail, WhatsApp oder Kontaktformular. Kostenloser Kostenvoranschlag innerhalb von 48 Stunden.",
  alternates: { canonical: "/kontakt" },
};

const openingHours = [
  { days: "Montag – Freitag", hours: "07:00 – 18:00 Uhr" },
  { days: "Samstag", hours: "08:00 – 13:00 Uhr" },
  { days: "Sonntag & Feiertage", hours: "Geschlossen" },
];

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1e3a8a] text-white py-16 px-4" aria-label="Kontakt">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Kontakt</h1>
          <p className="text-blue-200 text-xl max-w-2xl mx-auto">
            Haben Sie Fragen oder möchten ein kostenloses Angebot? Wir freuen
            uns auf Ihre Nachricht – telefonisch, per E-Mail oder über das Formular.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Linke Seite: Kontaktdaten */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">So erreichen Sie uns</h2>

            <div className="space-y-6 mb-8">
              {/* Telefon */}
              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-[#1e3a8a]" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Telefon</div>
                  <a
                    href="tel:+4973112345670"
                    className="text-[#1e3a8a] hover:text-[#ea580c] font-medium transition-colors text-lg"
                    aria-label="Jetzt anrufen: 0731 123 456 70"
                  >
                    {/* HIER: Echte Telefonnummer einfügen */}
                    0731 123 456 70
                  </a>
                  <p className="text-gray-500 text-sm mt-1">Mo–Fr 07:00–18:00 • Sa 08:00–13:00</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={22} className="text-green-600" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">WhatsApp</div>
                  <a
                    href="https://wa.me/4973112345670?text=Hallo%2C+ich+interessiere+mich+f%C3%BCr+Ihre+Malerleistungen."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 font-medium transition-colors"
                    aria-label="WhatsApp-Chat öffnen"
                  >
                    {/* HIER: Echte WhatsApp-Nummer einfügen */}
                    Chat auf WhatsApp starten
                  </a>
                  <p className="text-gray-500 text-sm mt-1">Schnelle Antwort innerhalb von 2 Stunden</p>
                </div>
              </div>

              {/* E-Mail */}
              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={22} className="text-[#ea580c]" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">E-Mail</div>
                  <a
                    href="mailto:info@mustermann-malermeister.de"
                    className="text-[#ea580c] hover:text-[#c2410c] font-medium transition-colors"
                    aria-label="E-Mail schreiben"
                  >
                    {/* HIER: Echte E-Mail-Adresse einfügen */}
                    info@mustermann-malermeister.de
                  </a>
                  <p className="text-gray-500 text-sm mt-1">Antwort innerhalb von 24 Stunden</p>
                </div>
              </div>

              {/* Adresse */}
              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={22} className="text-[#1e3a8a]" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Anschrift</div>
                  <address className="text-gray-700 not-italic">
                    {/* HIER: Echte Adresse einfügen */}
                    Mustermann Malermeister GmbH<br />
                    Musterstraße 42<br />
                    89073 Ulm
                  </address>
                  <a
                    href="https://maps.google.com/?q=Musterstraße+42+89073+Ulm" // HIER: Echte Google Maps URL
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1e3a8a] hover:underline text-sm mt-1 inline-block"
                    aria-label="In Google Maps öffnen"
                  >
                    In Google Maps öffnen →
                  </a>
                </div>
              </div>
            </div>

            {/* Öffnungszeiten */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={20} className="text-[#1e3a8a]" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900">Öffnungszeiten</h3>
              </div>
              <dl className="space-y-2">
                {openingHours.map((oh) => (
                  <div key={oh.days} className="flex justify-between items-center text-sm">
                    <dt className="text-gray-600">{oh.days}</dt>
                    <dd className={`font-medium ${oh.hours === "Geschlossen" ? "text-gray-400" : "text-gray-900"}`}>
                      {oh.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Karte */}
            <div
              className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 aspect-[4/3] bg-gray-100 flex flex-col items-center justify-center"
              role="img"
              aria-label="Standortkarte Mustermann Malermeister GmbH, Musterstraße 42, 89073 Ulm"
            >
              {/* HIER: Google Maps iframe einfügen */}
              {/* Beispiel:
              <iframe
                src="https://www.google.com/maps/embed?pb=..."
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Standort Mustermann Malermeister GmbH"
              /> */}
              <MapPin size={40} className="text-[#1e3a8a] mb-2" aria-hidden="true" />
              <p className="text-gray-600 font-medium">Musterstraße 42, 89073 Ulm</p>
              <p className="text-gray-400 text-sm">(Karteneinbindung hier)</p>
            </div>

            {/* Anfahrt */}
            <div className="mt-6 bg-gray-50 rounded-2xl p-5 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Anfahrt</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><strong>Öffentlich:</strong> Straßenbahn Linie 1, Haltestelle Musterplatz (5 Min. Fußweg)</li>
                <li><strong>Auto:</strong> A8 Ausfahrt Ulm-Ost, dann Richtung Innenstadt</li>
                <li><strong>Parkplätze:</strong> Parkhaus Fischerstechen (300 m entfernt)</li>
              </ul>
              {/* HIER: Echte Anfahrtsbeschreibung einfügen */}
            </div>
          </div>

          {/* Rechte Seite: Formular */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Kostenloses Angebot anfordern
              </h2>
              <p className="text-gray-600 mb-6">
                Beschreiben Sie Ihr Projekt. Wir melden uns innerhalb von 24 Stunden
                und besuchen Sie kostenlos vor Ort.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
