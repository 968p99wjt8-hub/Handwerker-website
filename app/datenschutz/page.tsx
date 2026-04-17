import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – Mustermann Malermeister GmbH",
  description: "Datenschutzerklärung der Mustermann Malermeister GmbH aus Ulm.",
  robots: { index: false },
};

export default function DatenschutzPage() {
  return (
    <section className="py-16 px-4 bg-gray-50 min-h-screen" aria-label="Datenschutzerklärung">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Brotkrümel" className="mb-8">
          <ol className="flex items-center gap-2 text-gray-500 text-sm">
            <li><Link href="/" className="hover:text-[#1e3a8a] transition-colors">Startseite</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Datenschutz</li>
          </ol>
        </nav>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 prose prose-gray max-w-none">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Datenschutzerklärung</h1>
          <p className="text-gray-500 text-sm mb-8">Stand: April 2026</p>

          {/* 1. Verantwortlicher */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">1. Verantwortlicher</h2>
            <p className="text-gray-700 leading-relaxed">
              Verantwortlicher für die Datenverarbeitung auf dieser Website ist:
            </p>
            <address className="not-italic text-gray-700 leading-relaxed mt-3 bg-gray-50 rounded-xl p-4">
              {/* HIER: Echte Firmendaten einfügen */}
              <strong>Mustermann Malermeister GmbH</strong><br />
              Musterstraße 42<br />
              89073 Ulm<br />
              Deutschland<br /><br />
              Telefon: <a href="tel:+4973112345670" className="text-[#1e3a8a]">0731 123 456 70</a><br />
              E-Mail: <a href="mailto:info@mustermann-malermeister.de" className="text-[#1e3a8a]">
                info@mustermann-malermeister.de
              </a>
            </address>
          </section>

          {/* 2. Allgemeines */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">2. Allgemeines zur Datenverarbeitung</h2>
            <p className="text-gray-700 leading-relaxed">
              Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre
              personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften
              sowie dieser Datenschutzerklärung.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Die Nutzung unserer Website ist in der Regel ohne Angabe personenbezogener Daten möglich.
              Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder
              E-Mail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets auf freiwilliger Basis.
              Diese Daten werden ohne Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Rechtsgrundlagen für die Verarbeitung personenbezogener Daten sind:
            </p>
            <ul className="text-gray-700 space-y-1 mt-2 list-disc list-inside">
              <li>Art. 6 Abs. 1 lit. a DSGVO – Einwilligung</li>
              <li>Art. 6 Abs. 1 lit. b DSGVO – Vertragserfüllung</li>
              <li>Art. 6 Abs. 1 lit. c DSGVO – Rechtliche Verpflichtung</li>
              <li>Art. 6 Abs. 1 lit. f DSGVO – Berechtigtes Interesse</li>
            </ul>
          </section>

          {/* 3. Hosting */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">3. Hosting</h2>
            <p className="text-gray-700 leading-relaxed">
              Diese Website wird bei Vercel Inc. (340 Pine Street, 5th Floor, San Francisco, CA 94104, USA)
              gehostet. Die Verarbeitung der Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO
              (berechtigtes Interesse am sicheren und effizienten Betrieb der Website).
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              {/* HIER: Ggf. Datenschutzhinweis zum Hosting-Anbieter anpassen */}
              Vercel hat Standardvertragsklauseln (SCC) gemäß Art. 46 DSGVO für Datenübertragungen
              in Drittstaaten implementiert. Weitere Informationen finden Sie in der{" "}
              <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#1e3a8a] hover:underline">
                Datenschutzerklärung von Vercel
              </a>.
            </p>
          </section>

          {/* 4. Server-Log-Dateien */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">4. Server-Log-Dateien</h2>
            <p className="text-gray-700 leading-relaxed">
              Der Provider dieser Website erhebt und speichert automatisch Informationen in sogenannten
              Server-Log-Dateien, die Ihr Browser automatisch übermittelt:
            </p>
            <ul className="text-gray-700 space-y-1 mt-2 list-disc list-inside">
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse (anonymisiert)</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-3">
              Diese Daten werden nicht mit anderen Datenquellen zusammengeführt.
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </section>

          {/* 5. Kontaktformular */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">5. Kontaktformular</h2>
            <p className="text-gray-700 leading-relaxed">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
              Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der
              Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht
              ohne Ihre Einwilligung weiter.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt somit ausschließlich
              auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können diese Einwilligung
              jederzeit widerrufen.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns zur
              Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die
              Datenspeicherung entfällt (z.B. nach abgeschlossener Bearbeitung Ihrer Anfrage).
              Zwingende gesetzliche Bestimmungen – insbesondere Aufbewahrungsfristen – bleiben unberührt.
            </p>
          </section>

          {/* 6. Cookies */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">6. Cookies</h2>
            <p className="text-gray-700 leading-relaxed">
              Unsere Website verwendet Cookies. Das sind kleine Textdateien, die Ihr Webbrowser auf Ihrem
              Endgerät speichert. Wir unterscheiden zwischen technisch notwendigen Cookies und optionalen Cookies.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Notwendige Cookies</h3>
            <p className="text-gray-700 leading-relaxed">
              Technisch notwendige Cookies werden gesetzt, um grundlegende Funktionen der Website zu
              gewährleisten (z.B. Speichern Ihrer Cookie-Einstellungen). Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Optionale Cookies (mit Einwilligung)</h3>
            <p className="text-gray-700 leading-relaxed">
              Mit Ihrer Einwilligung können weitere Cookies gesetzt werden:
            </p>
            <ul className="text-gray-700 space-y-1 mt-2 list-disc list-inside">
              <li>
                <strong>Analyse-Cookies</strong> (z.B. Google Analytics) – zur Verbesserung unserer Website.
                {/* HIER: Ggf. spezifische Analyse-Tools nennen */}
              </li>
              <li>
                <strong>Marketing-Cookies</strong> (z.B. Google Ads) – zur Schaltung relevanter Werbung.
                {/* HIER: Ggf. spezifische Marketing-Tools nennen */}
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-3">
              Sie können Ihre Cookie-Einwilligung jederzeit über unser Cookie-Banner ändern.
              Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.
            </p>
          </section>

          {/* 7. Analyse-Tools */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">7. Analyse-Tools</h2>
            <p className="text-gray-700 leading-relaxed">
              {/* HIER: Ggf. Google Analytics oder andere Analyse-Tools beschreiben */}
              Wir setzen derzeit keine Analyse-Tools ein, die ohne Ihre Einwilligung Daten erheben.
              Sollten in Zukunft Tools eingesetzt werden, werden diese erst nach Ihrer ausdrücklichen
              Einwilligung aktiviert.
            </p>
          </section>

          {/* 8. Ihre Rechte */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">8. Ihre Rechte als betroffene Person</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Sie haben jederzeit das Recht:
            </p>
            <ul className="text-gray-700 space-y-2 list-disc list-inside">
              <li><strong>Auskunft</strong> über Ihre gespeicherten Daten zu erhalten (Art. 15 DSGVO)</li>
              <li><strong>Berichtigung</strong> unrichtiger Daten zu verlangen (Art. 16 DSGVO)</li>
              <li><strong>Löschung</strong> Ihrer Daten zu verlangen (Art. 17 DSGVO)</li>
              <li><strong>Einschränkung</strong> der Verarbeitung zu verlangen (Art. 18 DSGVO)</li>
              <li><strong>Datenübertragbarkeit</strong> zu verlangen (Art. 20 DSGVO)</li>
              <li><strong>Widerspruch</strong> gegen die Verarbeitung einzulegen (Art. 21 DSGVO)</li>
              <li>Erteilte <strong>Einwilligungen zu widerrufen</strong> (Art. 7 Abs. 3 DSGVO)</li>
              <li>Bei der zuständigen <strong>Aufsichtsbehörde zu beschweren</strong> (Art. 77 DSGVO)</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              Zuständige Aufsichtsbehörde: Der Landesbeauftragte für den Datenschutz und die
              Informationsfreiheit Baden-Württemberg, Königstraße 10a, 70173 Stuttgart.
            </p>
          </section>

          {/* 9. Datensicherheit */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">9. Datensicherheit</h2>
            <p className="text-gray-700 leading-relaxed">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
              Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran,
              dass die Adresszeile des Browsers von „http://" auf „https://" wechselt und an dem
              Schloss-Symbol in Ihrer Browserzeile.
            </p>
          </section>

          {/* 10. Änderungen */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">10. Änderungen dieser Datenschutzerklärung</h2>
            <p className="text-gray-700 leading-relaxed">
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen
              rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der
              Datenschutzerklärung umzusetzen, z.B. bei der Einführung neuer Services. Für Ihren erneuten
              Besuch gilt dann die neue Datenschutzerklärung.
            </p>
          </section>

          <div className="mt-10 pt-6 border-t border-gray-200">
            <p className="text-gray-400 text-sm">
              Bei Fragen zum Datenschutz wenden Sie sich bitte an:{" "}
              <a href="mailto:info@mustermann-malermeister.de" className="text-[#1e3a8a] hover:underline">
                info@mustermann-malermeister.de
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
