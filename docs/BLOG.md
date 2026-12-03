# Neuen Ratgeber-/Blog-Artikel anlegen

1. Neue Datei `src/content/wissen/<kurzer-name>.md` (Dateiname = Adresse `/wissen/<kurzer-name>/`).
2. Kopf der Datei:

```md
---
title: Titel als Frage oder klare Aussage
description: 1–2 Sätze für Google und die Vorschaukarte.
topic: Hörwissen        # Hörwissen | Hörsysteme | Kosten | Pflege & Alltag | Gehörschutz | In-Ear-Monitoring | Aus der Manufaktur
image: lounge           # Bildname aus src/assets/img (ohne .jpg)
published: 2026-12-03   # Veröffentlichungsdatum – neueste stehen oben
draft: true             # Entwurf; zum Veröffentlichen löschen oder auf false
---
```

3. Text in Markdown (## Zwischenüberschriften, Listen, **fett**, Tabellen, Links).
4. Am Ende: `*Alle Angaben ohne Gewähr …*` bei medizinischen/rechtlichen Themen.

Automatisch: Übersicht, Themen-Filter, „Neu“-Hinweis (45 Tage), Startseite „Neu im Ratgeber“, RSS-Feed,
passende Artikel, KI-Chat-Wissen, „Aktualisiert“-Datum aus Git.
Themen und Recherche: `docs/BLOG-THEMENPLAN.md`.
