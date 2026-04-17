import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  showPhone?: boolean;
}

export default function CTASection({
  title = "Kostenloser Kostenvoranschlag",
  subtitle = "Wir besuchen Sie vor Ort und erstellen Ihnen ein unverbindliches Angebot. Innerhalb von 48 Stunden.",
  showPhone = true,
}: CTASectionProps) {
  return (
    <section className="bg-[#1e3a8a] py-16 px-4" aria-label="Angebot anfordern">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
        <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">{subtitle}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg shadow-lg"
          >
            Jetzt Angebot anfordern
            <ArrowRight size={20} aria-hidden="true" />
          </Link>

          {showPhone && (
            <a
              href="tel:+4973112345670"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg border border-white/30"
              aria-label="Jetzt anrufen: 0731 123 456 70"
            >
              <Phone size={20} aria-hidden="true" />
              {/* HIER: Echte Telefonnummer einfügen */}
              0731 123 456 70
            </a>
          )}
        </div>

        <p className="mt-6 text-blue-300 text-sm">
          Kostenlos & unverbindlich • Wir melden uns innerhalb von 24 Stunden
        </p>
      </div>
    </section>
  );
}
