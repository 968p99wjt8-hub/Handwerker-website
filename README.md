# Mustermann Malermeister GmbH – Website

Professionelle Handwerker-Website als Next.js 14 Demo-Vorlage.

## Tech-Stack

- **Next.js 14** mit App Router & TypeScript
- **Tailwind CSS v4** für Styling
- **Lucide React** für Icons

## Seiten

| Route | Seite |
|-------|-------|
| `/` | Startseite (Hero, USPs, Leistungen, Referenzen, Bewertungen) |
| `/leistungen` | Leistungsübersicht |
| `/leistungen/innenanstrich` | Innenanstrich |
| `/leistungen/fassadenanstrich` | Fassadenanstrich |
| `/leistungen/tapezieren` | Tapezieren |
| `/leistungen/bodenbelaege` | Bodenbeläge |
| `/ueber-uns` | Firmenprofil, Team, Zertifikate |
| `/referenzen` | Projektgalerie mit Vorher/Nachher-Slider |
| `/kontakt` | Kontaktformular, Öffnungszeiten, Karte |
| `/impressum` | Vollständiges Impressum |
| `/datenschutz` | DSGVO-Datenschutzerklärung |

## Installation

```bash
npm install
npm run dev
```

Öffnen Sie [http://localhost:3000](http://localhost:3000).

## Umgebungsvariablen

```bash
cp .env.example .env.local
```

## Anpassungen vor dem Live-Gang

Suchen Sie nach `// HIER:` im Code – diese Stellen müssen angepasst werden:

- [ ] Firmenname, Adresse, Telefon, E-Mail (Header, Footer, Kontakt, Layout)
- [ ] Domain-URL in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
- [ ] Impressum: HRB-Nummer, USt-IdNr., Versicherung
- [ ] Bilder: Hero (1920×800), Referenzen (600×450), Team (300×300), OG-Image (1200×630)
- [ ] Google Maps Einbettung auf der Kontaktseite
- [ ] WhatsApp-Nummer in `components/WhatsAppButton.tsx`
- [ ] Kontaktformular API-Route (`app/api/contact/route.ts`)

## Deployment auf Vercel

```bash
npm install -g vercel
vercel
```

Oder: Vercel Dashboard → "Add New Project" → GitHub-Repository verbinden.

## Kontaktformular einrichten

Erstellen Sie `app/api/contact/route.ts` und verbinden Sie einen E-Mail-Service (z.B. Resend, SendGrid). Aktuell ist eine Simulation aktiv.

## Lokale Befehle

```bash
npm run dev      # Entwicklungsserver
npm run build    # Produktions-Build
npm run lint     # Lint-Prüfung
```
