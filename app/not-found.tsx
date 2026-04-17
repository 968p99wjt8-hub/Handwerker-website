"use client";

import Link from "next/link";
import { Home, Phone, ArrowLeft } from "lucide-react";


export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-16" aria-label="Seite nicht gefunden">
      <div className="text-center max-w-lg">
        <div className="text-8xl font-bold text-[#1e3a8a] mb-4">404</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Seite nicht gefunden</h1>
        <p className="text-gray-600 mb-8 text-lg leading-relaxed">
          Die gesuchte Seite konnte leider nicht gefunden werden.
          Vielleicht hilft Ihnen eine der folgenden Seiten weiter?
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#1e3a8a] hover:bg-[#1e2d6b] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <Home size={18} aria-hidden="true" />
            Zur Startseite
          </Link>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <Phone size={18} aria-hidden="true" />
            Kontakt aufnehmen
          </Link>
        </div>

        <div className="mt-8">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 transition-colors text-sm"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Zurück zur vorherigen Seite
          </button>
        </div>
      </div>
    </section>
  );
}
