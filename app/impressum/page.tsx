import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum – Mustermann Malermeister GmbH",
  description: "Impressum der Mustermann Malermeister GmbH aus Ulm.",
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <section className="py-16 px-4 bg-gray-50 min-h-screen" aria-label="Impressum">
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Brotkrümel" className="mb-8">
          <ol className="flex items-center gap-2 text-gray-500 text-sm">
            <li><Link href="/" className="hover:text-[#1e3a8a] transition-colors">Startseite</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Impressum</li>
          </ol>
        </nav>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Impressum</h1>

          {/* Angaben gemäß § 5 TMG */}
          <section className="mb-8" aria-labelledby="angaben-tmg">
            <h2 id="angaben-tmg" className="text-xl font-bold text-gray-900 mb-4">
              Angaben gemäß § 5 TMG
            </h2>
            <address className="not-italic text-gray-700 leading-relaxed">
              {/* HIER: Echte Firmendaten einfügen */}
              <strong>Mustermann Malermeister GmbH</strong><br />
              Musterstraße 42<br />
              89073 Ulm<br />
              Deutschland
            </address>
          </section>

          {/* Vertreten durch */}
          <section className="mb-8" aria-labelledby="vertreten">
            <h2 id="vertreten" className="text-xl font-bold text-gray-900 mb-4">
              Vertreten durch
            </h2>
            <p className="text-gray-700">
              {/* HIER: Echten Geschäftsführer einfügen */}
              Geschäftsführer: Karl Mustermann
            </p>
          </section>

          {/* Kontakt */}
          <section className="mb-8" aria-labelledby="kontakt-impressum">
            <h2 id="kontakt-impressum" className="text-xl font-bold text-gray-900 mb-4">Kontakt</h2>
            <dl className="space-y-2 text-gray-700">
              <div className="flex gap-4">
                <dt className="font-medium w-24 flex-shrink-0">Telefon:</dt>
                <dd>
                  <a href="tel:+4973112345670" className="text-[#1e3a8a] hover:underline">
                    {/* HIER: Echte Telefonnummer einfügen */}
                    0731 123 456 70
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-24 flex-shrink-0">Telefax:</dt>
                <dd>
                  {/* HIER: Echte Faxnummer einfügen (oder entfernen) */}
                  0731 123 456 71
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-24 flex-shrink-0">E-Mail:</dt>
                <dd>
                  <a href="mailto:info@mustermann-malermeister.de" className="text-[#1e3a8a] hover:underline">
                    {/* HIER: Echte E-Mail einfügen */}
                    info@mustermann-malermeister.de
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          {/* Registereintrag */}
          <section className="mb-8" aria-labelledby="register">
            <h2 id="register" className="text-xl font-bold text-gray-900 mb-4">Registereintrag</h2>
            <dl className="space-y-2 text-gray-700">
              <div className="flex gap-4">
                <dt className="font-medium w-40 flex-shrink-0">Registergericht:</dt>
                <dd>Amtsgericht Ulm</dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-40 flex-shrink-0">Registernummer:</dt>
                <dd>
                  {/* HIER: Echte HRB-Nummer einfügen */}
                  HRB 12345
                </dd>
              </div>
            </dl>
          </section>

          {/* Umsatzsteuer-ID */}
          <section className="mb-8" aria-labelledby="ust-id">
            <h2 id="ust-id" className="text-xl font-bold text-gray-900 mb-4">
              Umsatzsteuer-Identifikationsnummer
            </h2>
            <p className="text-gray-700">
              Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />
              {/* HIER: Echte USt-IdNr. einfügen */}
              DE 123 456 789
            </p>
          </section>

          {/* Berufsbezeichnung */}
          <section className="mb-8" aria-labelledby="beruf">
            <h2 id="beruf" className="text-xl font-bold text-gray-900 mb-4">
              Angaben zur Berufsausübung
            </h2>
            <dl className="space-y-2 text-gray-700">
              <div className="flex gap-4">
                <dt className="font-medium w-52 flex-shrink-0">Berufsbezeichnung:</dt>
                <dd>Malermeister (verliehen in der Bundesrepublik Deutschland)</dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-52 flex-shrink-0">Zuständige Kammer:</dt>
                <dd>Handwerkskammer Ulm<br />Olgastraße 72<br />89073 Ulm</dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-52 flex-shrink-0">Berufsrechtliche Regelungen:</dt>
                <dd>
                  Handwerksordnung (HwO)<br />
                  <a
                    href="https://www.gesetze-im-internet.de/hwo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1e3a8a] hover:underline text-sm"
                    aria-label="Handwerksordnung auf gesetze-im-internet.de (öffnet in neuem Tab)"
                  >
                    Handwerksordnung im Volltext
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-52 flex-shrink-0">Innungsmitglied:</dt>
                <dd>Innung der Maler und Lackierer Ulm/Alb-Donau</dd>
              </div>
            </dl>
          </section>

          {/* Berufshaftpflichtversicherung */}
          <section className="mb-8" aria-labelledby="haftpflicht">
            <h2 id="haftpflicht" className="text-xl font-bold text-gray-900 mb-4">
              Berufshaftpflichtversicherung
            </h2>
            <dl className="space-y-2 text-gray-700">
              <div className="flex gap-4">
                <dt className="font-medium w-40 flex-shrink-0">Versicherer:</dt>
                <dd>{/* HIER: Echten Versicherernamen einfügen */} Muster Versicherung AG</dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-medium w-40 flex-shrink-0">Geltungsraum:</dt>
                <dd>Bundesrepublik Deutschland</dd>
              </div>
            </dl>
          </section>

          {/* EU-Streitschlichtung */}
          <section className="mb-8" aria-labelledby="streitschlichtung">
            <h2 id="streitschlichtung" className="text-xl font-bold text-gray-900 mb-4">
              EU-Streitschlichtung
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1e3a8a] hover:underline"
                aria-label="OS-Plattform der EU-Kommission (öffnet in neuem Tab)"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              <br />
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          {/* Verbraucherstreitbeilegung */}
          <section className="mb-8" aria-labelledby="verbraucher-streit">
            <h2 id="verbraucher-streit" className="text-xl font-bold text-gray-900 mb-4">
              Verbraucherstreitbeilegung / Universalschlichtungsstelle
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          {/* Haftungsausschluss */}
          <section className="mb-8" aria-labelledby="haftung-inhalte">
            <h2 id="haftung-inhalte" className="text-xl font-bold text-gray-900 mb-4">
              Haftung für Inhalte
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen
              Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir
              als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den
              allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch
              erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
              Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
          </section>

          <section className="mb-8" aria-labelledby="haftung-links">
            <h2 id="haftung-links" className="text-xl font-bold text-gray-900 mb-4">
              Haftung für Links
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
              Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
              Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
              Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche
              Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht
              erkennbar.
            </p>
          </section>

          <section aria-labelledby="urheberrecht">
            <h2 id="urheberrecht" className="text-xl font-bold text-gray-900 mb-4">Urheberrecht</h2>
            <p className="text-gray-700 leading-relaxed">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
              dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des
              jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
              nicht kommerziellen Gebrauch gestattet.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
              Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet.
              Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
              entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte
              umgehend entfernen.
            </p>
          </section>

          <div className="mt-10 pt-6 border-t border-gray-200">
            <p className="text-gray-400 text-sm">
              Quelle: <a href="https://www.e-recht24.de" className="text-[#1e3a8a] hover:underline" rel="nofollow">e-recht24.de</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
