"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

type ConsentState = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consent, setConsent] = useState<ConsentState>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem("cookie-consent");
    if (!stored) {
      // Kurze Verzögerung damit das Banner nach dem initialen Render erscheint
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const saveConsent = (fullConsent: ConsentState) => {
    localStorage.setItem("cookie-consent", JSON.stringify(fullConsent));
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setVisible(false);

    // HIER: Tracking-Scripts initialisieren basierend auf Consent
    // Beispiel: if (fullConsent.analytics) { initGoogleAnalytics(); }
  };

  const acceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
  };

  const acceptNecessary = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
  };

  const acceptSelected = () => {
    saveConsent(consent);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cookie-Einstellungen"
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Cookie size={20} className="text-[#ea580c]" />
              </div>
              <h2 className="font-bold text-gray-900 text-lg">Cookie-Einstellungen</h2>
            </div>
            <button
              onClick={acceptNecessary}
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
              aria-label="Nur notwendige Cookies akzeptieren und schließen"
            >
              <X size={20} />
            </button>
          </div>

          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            Diese Website verwendet Cookies, um Ihnen das bestmögliche Erlebnis zu bieten.
            Notwendige Cookies sind für die Grundfunktionen erforderlich. Weitere Informationen
            finden Sie in unserer{" "}
            <Link href="/datenschutz" className="text-[#1e3a8a] underline hover:no-underline">
              Datenschutzerklärung
            </Link>
            .
          </p>

          {showDetails && (
            <div className="space-y-3 mb-4 bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900 text-sm">Notwendige Cookies</div>
                  <div className="text-gray-500 text-xs">Für grundlegende Websitefeatures erforderlich</div>
                </div>
                <div className="bg-gray-300 rounded-full px-3 py-1 text-xs text-gray-600 flex-shrink-0">
                  Immer aktiv
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900 text-sm">Analyse-Cookies</div>
                  <div className="text-gray-500 text-xs">
                    Helfen uns, die Website zu verbessern (z.B. Google Analytics)
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={consent.analytics}
                    onChange={(e) => setConsent({ ...consent, analytics: e.target.checked })}
                    className="sr-only peer"
                    aria-label="Analyse-Cookies aktivieren"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#ea580c] rounded-full peer peer-checked:bg-[#ea580c] after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900 text-sm">Marketing-Cookies</div>
                  <div className="text-gray-500 text-xs">
                    Für personalisierte Werbung (z.B. Google Ads)
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={consent.marketing}
                    onChange={(e) => setConsent({ ...consent, marketing: e.target.checked })}
                    className="sr-only peer"
                    aria-label="Marketing-Cookies aktivieren"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#ea580c] rounded-full peer peer-checked:bg-[#ea580c] after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 items-center">
            <button
              onClick={acceptAll}
              className="bg-[#ea580c] hover:bg-[#c2410c] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm flex-shrink-0"
            >
              Alle akzeptieren
            </button>

            {showDetails ? (
              <button
                onClick={acceptSelected}
                className="bg-[#1e3a8a] hover:bg-[#1e2d6b] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm flex-shrink-0"
              >
                Auswahl speichern
              </button>
            ) : null}

            <button
              onClick={acceptNecessary}
              className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium px-5 py-2.5 rounded-lg transition-colors text-sm flex-shrink-0"
            >
              Nur notwendige
            </button>

            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-[#1e3a8a] hover:underline text-sm ml-auto"
            >
              {showDetails ? "Weniger anzeigen" : "Einstellungen"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
