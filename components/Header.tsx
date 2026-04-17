"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const navigation = [
  { name: "Startseite", href: "/" },
  {
    name: "Leistungen",
    href: "/leistungen",
    children: [
      { name: "Innenanstrich", href: "/leistungen/innenanstrich" },
      { name: "Fassadenanstrich", href: "/leistungen/fassadenanstrich" },
      { name: "Tapezieren", href: "/leistungen/tapezieren" },
      { name: "Bodenbeläge", href: "/leistungen/bodenbelaege" },
    ],
  },
  { name: "Über uns", href: "/ueber-uns" },
  { name: "Referenzen", href: "/referenzen" },
  { name: "Kontakt", href: "/kontakt" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [leistungenOpen, setLeistungenOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      } bg-white`}
      role="banner"
    >
      {/* Topbar mit Kontaktdaten */}
      <div className="bg-[#1e3a8a] text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Ihr Malermeister aus Ulm seit 1987 | Meisterbetrieb</span>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@mustermann-malermeister.de"
              className="hover:text-orange-300 transition-colors"
              aria-label="E-Mail senden"
            >
              {/* HIER: Echte E-Mail einfügen */}
              info@mustermann-malermeister.de
            </a>
            <a
              href="tel:+4973112345670"
              className="flex items-center gap-1 font-semibold hover:text-orange-300 transition-colors"
              aria-label="Jetzt anrufen"
            >
              <Phone size={14} />
              {/* HIER: Echte Telefonnummer einfügen */}
              0731 123 456 70
            </a>
          </div>
        </div>
      </div>

      {/* Hauptnavigation */}
      <nav
        className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between"
        aria-label="Hauptnavigation"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="Zur Startseite">
          {/* HIER: Echtes Logo-Bild einfügen */}
          <div className="w-10 h-10 bg-[#1e3a8a] rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <div>
            <div className="font-bold text-[#1e3a8a] text-lg leading-tight group-hover:text-[#ea580c] transition-colors">
              Mustermann
            </div>
            <div className="text-xs text-gray-500 leading-tight">Malermeister GmbH • Ulm</div>
          </div>
        </Link>

        {/* Desktop-Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-gray-700 hover:text-[#1e3a8a] font-medium transition-colors rounded-lg hover:bg-blue-50"
                  onMouseEnter={() => setLeistungenOpen(true)}
                  onMouseLeave={() => setLeistungenOpen(false)}
                >
                  {item.name}
                  <ChevronDown size={16} />
                </Link>
                <div
                  className="absolute top-full left-0 bg-white shadow-xl rounded-xl py-2 min-w-48 border border-gray-100 group-hover:block hidden"
                  onMouseEnter={() => setLeistungenOpen(true)}
                  onMouseLeave={() => setLeistungenOpen(false)}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block px-4 py-2 text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50 transition-colors"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-gray-700 hover:text-[#1e3a8a] font-medium transition-colors rounded-lg hover:bg-blue-50"
              >
                {item.name}
              </Link>
            )
          )}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Mobile: Telefon */}
          <a
            href="tel:+4973112345670"
            className="lg:hidden flex items-center gap-1 text-[#1e3a8a] font-semibold"
            aria-label="Anrufen"
          >
            <Phone size={20} />
          </a>

          <Link
            href="/kontakt"
            className="hidden sm:inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
          >
            Angebot anfordern
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#1e3a8a] rounded-lg hover:bg-gray-100 transition-colors"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile-Menü */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-gray-100 bg-white pb-4"
          role="navigation"
          aria-label="Mobile Navigation"
        >
          <div className="max-w-7xl mx-auto px-4 pt-2 space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:text-[#1e3a8a] font-medium rounded-lg hover:bg-blue-50 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
                {item.children && (
                  <div className="ml-4 space-y-1 mt-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="block px-3 py-2 text-gray-600 hover:text-[#1e3a8a] text-sm rounded-lg hover:bg-blue-50 transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 border-t border-gray-100">
              <a
                href="tel:+4973112345670"
                className="flex items-center gap-2 px-3 py-2 text-[#1e3a8a] font-semibold"
              >
                <Phone size={16} />
                0731 123 456 70
              </a>
              <Link
                href="/kontakt"
                className="block mt-2 text-center bg-[#ea580c] hover:bg-[#c2410c] text-white font-semibold px-4 py-3 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Angebot anfordern
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
