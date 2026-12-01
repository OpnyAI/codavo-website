# KI-Automatisierung als Startseite – 1. Dezember 2026

## Ergebnis

- `/` ist die zentrale Angebotsseite für KI-Automatisierung im industriellen Mittelstand; sie enthält konkrete Einsatzfelder, die vier Leistungen, Arbeitsweise, Ansprechpartner, eigene Anwendungen, Modellrechner und FAQ.
- `/webdesign` übernimmt den bisherigen Webdesign-Auftritt mit Referenzen, Video, Kundenstimmen und Projektablauf. H1, Beschreibung und Direktantwort sind auf individuelle Unternehmenswebsites ausgerichtet.
- `/automatisierung` und `/digitale-systeme` leiten mit HTTP 308 direkt auf `/` weiter. URL-Parameter bleiben erhalten. Die Redirect-Adressen stehen nicht in der Sitemap.
- Interne KI-Links zeigen direkt auf `/`; Navigation beginnt mit KI-Automatisierung, danach Webdesign. Ein kurzer Webdesign-Verweis auf der Startseite verbindet beide Angebote.
- Für beide Hauptseiten bestehen eigene Titel, Beschreibungen, Canonicals und Social-Metadaten. WebPage-/Service-Daten verknüpfen die Angebote mit der zentralen Organization; FAQ-Markup bildet die sichtbaren Antworten ab. Webdesign und KI-Unterseiten haben passende Breadcrumbs.
- Sitemap-Änderungsdaten für die beiden Hauptseiten: 2026-12-01.

## SEO, GEO und AEO

Die Suchintentionen sind getrennt: KI-Automatisierung und industrieller Mittelstand auf `/`, Unternehmenswebsites auf `/webdesign`, konkrete KI-Leistungen auf den vier Unterseiten und Landingpage/Funnel auf ihren bestehenden Routen. Direktantworten, nachvollziehbare Beispiele und Fakten über Anbieter und Leistungen sind im ausgelieferten HTML vorhanden. Es wurden keine Kennzahlen oder Referenzen erfunden.

Grundlage für die Migration und die Einordnung von KI-Suche:

- https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- https://developers.google.com/search/docs/appearance/ai-features

Die Umsetzung belegt technische Voraussetzungen und klare Inhalte. Indexierung, Rankings, tatsächliche KI-Zitate und organischer Nachfragezuwachs sind nicht nachgewiesen. Keine spezielle KI-Datei oder Schema-Auszeichnung garantiert Sichtbarkeit.

## Prüfungen vor Veröffentlichung

- `npm run build`: erfolgreich, inklusive Next.js Typ- und Lintprüfung.
- `npm run lint`: erfolgreich.
- `tsc --noEmit --incremental false`: erfolgreich.
- `git diff --check`: erfolgreich.
- `node scripts/check-seo.mjs http://127.0.0.1:3100`: erfolgreich. Prüft Seitenrollen, jeweils eine H1, eindeutige Titel, Canonical und OG-URL, strukturierte Daten ohne doppelte IDs, FAQ-Textgleichheit, direkte interne Links, 308-Weiterleitungen einschließlich URL-Parametern, Sitemap, robots und Kontaktfunnel.
- Vollständiger lokaler HTML-/Link-/Asset-Check: 92 Seiten und 47 Assets, keine Fehler. Separater temporärer Bericht unter `/tmp/codavo-release-2026-12-01/release/site-audit.json`.
- Browser: Startseite und Webdesign bei 390, 768 und 1440 Pixeln ohne horizontalen Seitenüberlauf; mobile Navigation funktioniert. Sichtprüfung auf Mobilgeräten, Tablet und Desktop. Keine erfassten Browserfehler.
- Rechner: Änderung von 40 auf 41 Mitarbeitende aktualisiert Monatsstunden von 1.280 auf 1.312 und Arbeitskosten von 64.000 auf 65.600 Euro.
- FAQ öffnet; CTA erreicht `/kontakt` mit Schritt 1 von 7.
- `node scripts/check-contact.mjs`: erfolgreich, ausschließlich isolierte Provider-Mocks; keine E-Mails versendet.

## Grenzen und nicht umgesetzte Punkte

Kein Umbau des siebenstufigen Kontaktformulars, keine Tracking- oder Consent-Änderung, keine neuen Bibliotheken, keine erfundenen Geschäftsadressen, keine Kampagnenänderung. Keine erneute Keyword-/Wettbewerbsstudie und keine Search-Console-Indexierungsbestätigung in diesem Auftrag. Echte Such- und KI-Sichtbarkeit muss nach erneuter Verarbeitung der Seiten anhand von Suchdaten beobachtet werden.

## Geänderte Dateien

- `docs/seo-strategy.md`
- `next.config.ts`
- `scripts/check-seo.mjs`
- `src/app/automatisierung/page.tsx`
- `src/app/funnel-erstellen-lassen/page.tsx`
- `src/app/landingpage-erstellen-lassen/page.tsx`
- `src/app/leistungen/page.tsx`
- `src/app/page.tsx`
- `src/app/sitemap.ts`
- `src/app/standorte/page.tsx`
- `src/app/web-app-entwicklung/page.tsx`
- `src/app/webdesign/page.tsx`
- `src/app/wissen/page.tsx`
- `src/components/AutomationServicePage.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`
- `src/components/Hero.tsx`
- `src/components/Services.tsx`
- `src/components/case-studies-data.ts`
- `src/components/hero/HeroChips.tsx`
- `src/components/locations/LocationLandingPage.tsx`
- `src/lib/knowledge.ts`
- `src/lib/seo.ts`
- `release/HOMEPAGE-KI-AUTOMATISIERUNG-2026-12-01.md`
