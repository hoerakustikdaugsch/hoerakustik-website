# Website Hörakustik Daugsch

Astro-Website (statisch, SEO-optimiert) für www.hoerakustik-daugsch.de.
Inhaber: Guido Daugsch – ändert Inhalte per Claude, ohne Webdesigner.

@AGENTS.md

## Wo steht was?
| Ich will ändern … | Datei |
|---|---|
| Adresse, Telefon, Öffnungszeiten, Navigation, Award | `src/data/site.ts` |
| Termin-Leistungen (MeinTermin.online IDs) | `src/data/site.ts` → `bookingServices` |
| Leistungsseiten (Texte, Bild, Siegel) | `src/data/services.ts` (jede Leistung = eigene Seite) |
| Häufige Fragen (Menüpunkt „FAQ“) | `src/data/faq.ts` – Themen in `faqTopics` (auch Wissensbasis für KI-Chat) |
| Startseite | `src/pages/index.astro` |
| Farben, Schrift, Abstände | `src/styles/global.css` |
| Design der Terminbuchung (iFrame) | `public/meintermin.css` |
| Bilder | `src/assets/img/*.jpg` (Name ohne .jpg in den Daten angeben) |
| Startseiten-Video | `public/media/hero-1080.mp4`, `hero-540.mp4`, `hero-poster.jpg` |

## Regeln
- **Nur Schrift Asap** (lokal über @fontsource, keine Google-Server). Headlines in Versalien (`.display`), Labels = Asap-Versalien (`.label`). Keine Zweitschrift.
- Farben nur aus der Brand Guideline (Tokens in `global.css`).
- „Handgefertigt in Osthofen“ (`handmade: true`) nur bei echter Eigenfertigung: Otoplastiken, In-Ears, Schlafschutz. Gehörschutz kommt aktuell aus dem Partnerlabor.
- Zielgruppe Hören: ältere Menschen + Angehörige → „Sie“, große Schrift. Gehörschutz/In-Ear: jünger → „du“ erlaubt.
- Keine erfundenen Bewertungen, Zahlen oder Preise. Platzhalter in `[eckigen Klammern]`.
- Neue Bilder vorher auf max. 2400 px verkleinern.

## Ablauf einer Änderung
1. Änderung machen → `npm run check` (Typprüfung) und `npm run build` müssen fehlerfrei laufen.
2. Commit mit verständlicher deutscher Nachricht → push auf `main`.
3. GitHub Actions baut und veröffentlicht automatisch auf GitHub Pages.

## Später
- Blog starten: `BLOG_ENABLED = true` in `src/lib/blog.ts` + Sitemap-Filter in `astro.config.mjs` entfernen; Themen in `docs/BLOG-THEMENPLAN.md`
- Preis-Konfigurator für Eigenanteile (bis dahin keine Eigenanteil-Preise nennen)
- Foto für die Gehörschutz-Seite (liefert Guido)

## Chat, Hörtest, Terminbuchung
- Chat: `src/components/ChatWidget.astro` + `supabase/functions/website-chat/` + `supabase/migrations/` – Einrichtung: `docs/CHAT-EINRICHTUNG.md`
- KI-Wissen: `/wissensbasis.json` wird automatisch aus site.ts, services.ts, faq.ts und den Ratgeber-Artikeln erzeugt
- Ratgeber/Blog (vorerst ausgeblendet: `BLOG_ENABLED` in `src/lib/blog.ts`): `src/content/wissen/*.md` (Anleitung `docs/BLOG.md`, Themen + Quellen `docs/BLOG-THEMENPLAN.md`). Das „Stand“-Datum ergibt sich automatisch aus der letzten Git-Änderung der Datei (`src/lib/stand.ts`) – nicht von Hand pflegen.
- Hörtest: `src/components/HearingTest.astro` (läuft nur im Browser, speichert nichts)
- MeinTermin-Design: `public/meintermin.css`, im MeinTermin-Dashboard als „Url für ein eigenes CSS“ verlinkt (aktuell Vorschau-URL → beim Domain-Umzug auf www.hoerakustik-daugsch.de/meintermin.css ändern!). Altes CSS: `docs/meintermin-backup-2026-11-29.css`

## Offen vor Livegang
- Datenschutzerklärung (Platzhalter – inkl. Chat/Supabase, Anthropic, MeinTermin, Hosting), Impressum rechtlich prüfen
- Domain-Umzug: DNS bei IONOS, `BASE_PATH` in `.github/workflows/deploy.yml` auf "/", MeinTermin-CSS-URL auf echte Domain, Webflow kündigen
- Supabase-Function `WISSENSBASIS_URL` auf echte Domain umstellen
