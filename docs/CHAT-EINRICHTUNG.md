# Chat einrichten (Supabase + Claude)

Der Code ist fertig. Stand 29.11.2026: Schritte 1, 2 und 4 erledigt (Projekt `nrvypkuhxynvdlwlsfka`,
Funktion `website-chat` mit aktiver JWT-Prüfung, Website nutzt den öffentlichen anon-Schlüssel).
Schritt 3 erledigt (Key ohne Ablauf, Monatslimit in der Anthropic Console empfohlen). KI-Assistent getestet.
Offen: Schritt 5 (Antworten im Portal). Achtung: Funktions-Code wird im Supabase-Dashboard
(Edge Functions → website-chat → Code) aktualisiert – nach Änderungen an index.ts dort einfügen und „Deploy updates“.

Damit der Chat live geht, sind diese Schritte nötig:

## 1. Datenbank-Tabellen anlegen *(macht Claude im Supabase-Dashboard)*
Supabase → Projekt **hoerakustik-aufgaben** → SQL Editor → Inhalt von
`supabase/migrations/20261129_website_chat.sql` ausführen.
Legt nur neue Tabellen mit Präfix `web_chat_` an – das Portal bleibt unberührt.

## 2. Edge Function anlegen *(macht Claude im Supabase-Dashboard)*
Edge Functions → „Deploy a new function“ → „Via Editor“ → Name: `website-chat`
→ Inhalt von `supabase/functions/website-chat/index.ts` einfügen → Deploy.

## 3. Claude-API-Schlüssel hinterlegen *(macht Guido selbst – Schlüssel nie in den Chat kopieren)*
1. Auf https://console.anthropic.com anmelden/registrieren, Zahlungsmethode hinterlegen.
2. „API Keys“ → „Create Key“ (Name z. B. `website-chat`).
3. Supabase → Edge Functions → **Secrets** → neues Secret:
   - Name: `ANTHROPIC_API_KEY`
   - Wert: der kopierte Schlüssel
4. Tipp: In der Anthropic Console unter „Limits“ ein Monatslimit setzen (z. B. 20 €).

## 4. Website verbinden *(macht Claude)*
In `src/data/site.ts` → `chat`:
- `endpoint`: `https://<projekt-ref>.supabase.co/functions/v1/website-chat`
- `anonKey`: öffentlicher „anon“/„publishable“ Schlüssel (Supabase → Project Settings → API) – darf öffentlich sein.

## 5. Antworten im Portal *(nächster Ausbauschritt im Portal-Projekt)*
Neue Besucher-Nachrichten stehen in `web_chat_messages` (Echtzeit aktiviert), Rückrufwünsche in `web_chat_callbacks`.
Im Portal eine Ansicht „Website-Chat“ bauen: Unterhaltungen anzeigen, mit `sender = 'guido'` antworten.

## So funktioniert der Chat
- **Öffnungszeiten:** Nachricht geht an Guido (Portal). Antwortet er nicht innerhalb von 2 Minuten, übernimmt der KI-Assistent.
- **Außerhalb:** KI-Assistent antwortet sofort – Wissen aus `/wissensbasis.json` (automatisch aus allen Website-Texten erzeugt).
- **Rückruf:** Formular im Chat → Tabelle `web_chat_callbacks`.
- **Modell:** Claude Opus 5.5, Rechenstufe „low“, mit automatischem Ausweichmodell bei Ablehnungen (`fallbacks: "default"`).
- **Kosten:** grob 1–2 Cent pro Antwort (Wissensbasis wird zwischengespeichert).

## Datenschutz (für die Datenschutzerklärung)
- Chat-Nachrichten werden in Supabase (Frankfurt, EU) gespeichert.
- KI-Antworten werden über die Claude API (Anthropic) erzeugt – Nachrichteninhalt wird dafür übermittelt.
- Empfehlung: Unterhaltungen nach 90 Tagen löschen (automatisch per Supabase Cron einrichtbar).
