import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Share2, ExternalLink } from "lucide-react";

const leistungen = [
  { name: "Innenanstrich", href: "/leistungen/innenanstrich" },
  { name: "Fassadenanstrich", href: "/leistungen/fassadenanstrich" },
  { name: "Tapezieren", href: "/leistungen/tapezieren" },
  { name: "Bodenbeläge", href: "/leistungen/bodenbelaege" },
  { name: "Alle Leistungen", href: "/leistungen" },
];

const rechtliches = [
  { name: "Impressum", href: "/impressum" },
  { name: "Datenschutz", href: "/datenschutz" },
  { name: "Kontakt", href: "/kontakt" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Spalte 1: Firmenprofil */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {/* HIER: Echtes Logo einfügen */}
              <div className="w-10 h-10 bg-[#1e3a8a] rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg leading-tight">Mustermann</div>
                <div className="text-xs text-gray-400 leading-tight">Malermeister GmbH</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Ihr zuverlässiger Malermeister aus Ulm. Meisterbetrieb mit über 35 Jahren Erfahrung
              in der Region Ulm/Neu-Ulm und Umgebung.
            </p>
            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com" // HIER: Echten Facebook-Link einfügen
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 hover:bg-[#1e3a8a] rounded-lg flex items-center justify-center transition-colors"
                aria-label="Besuchen Sie uns auf Facebook"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href="https://instagram.com" // HIER: Echten Instagram-Link einfügen
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 hover:bg-[#ea580c] rounded-lg flex items-center justify-center transition-colors"
                aria-label="Besuchen Sie uns auf Instagram"
              >
                <Share2 size={16} />
              </a>
            </div>
          </div>

          {/* Spalte 2: Leistungen */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Leistungen</h3>
            <ul className="space-y-2">
              {leistungen.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spalte 3: Rechtliches & Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Unternehmen</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/ueber-uns" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="/referenzen" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Referenzen
                </Link>
              </li>
              {rechtliches.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spalte 4: Kontakt & Öffnungszeiten */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="text-[#ea580c] mt-0.5 flex-shrink-0" />
                <span>
                  {/* HIER: Echte Adresse einfügen */}
                  Musterstraße 42<br />
                  89073 Ulm
                </span>
              </li>
              <li>
                <a
                  href="tel:+4973112345670"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone size={16} className="text-[#ea580c] flex-shrink-0" />
                  {/* HIER: Echte Telefonnummer einfügen */}
                  0731 123 456 70
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@mustermann-malermeister.de"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail size={16} className="text-[#ea580c] flex-shrink-0" />
                  {/* HIER: Echte E-Mail einfügen */}
                  info@mustermann-malermeister.de
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 pt-2">
                <Clock size={16} className="text-[#ea580c] mt-0.5 flex-shrink-0" />
                <div>
                  <div>Mo–Fr: 07:00–18:00 Uhr</div>
                  <div>Sa: 08:00–13:00 Uhr</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer-Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <span>
            © {new Date().getFullYear()} Mustermann Malermeister GmbH • Alle Rechte vorbehalten
          </span>
          <span>
            Meisterbetrieb der Handwerkskammer Ulm
          </span>
        </div>
      </div>
    </footer>
  );
}
