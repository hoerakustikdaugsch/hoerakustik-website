// =============================================================
// Supabase Edge Function: website-chat
// -------------------------------------------------------------
// Steuert den Chat auf www.hoerakustik-daugsch.de:
// · während der Öffnungszeiten: Live-Chat mit Guido (Nachrichten landen im Portal)
// · außerhalb (oder wenn Guido nicht antwortet): KI-Assistent (Claude)
// Benötigte Secrets (Supabase → Edge Functions → Secrets):
//   ANTHROPIC_API_KEY  – API-Schlüssel von console.anthropic.com
//   WISSENSBASIS_URL   – optional, Standard: Vorschau-URL der Website
// SUPABASE_URL und SUPABASE_SERVICE_ROLE_KEY stellt Supabase automatisch bereit.
// =============================================================
import Anthropic from 'npm:@anthropic-ai/sdk';
import { createClient } from 'npm:@supabase/supabase-js@2';

const ALLOWED_ORIGINS = [
  'https://www.hoerakustik-daugsch.de',
  'https://hoerakustik-daugsch.de',
  'https://hoerakustikdaugsch.github.io',
  'http://localhost:4321',
];
const WISSENSBASIS_URL =
  Deno.env.get('WISSENSBASIS_URL') ?? 'https://hoerakustikdaugsch.github.io/hoerakustik-website/wissensbasis.json';

const MAX_TEXT = 1000;          // max. Zeichen pro Besucher-Nachricht
const MAX_VISITOR_MSGS = 40;    // max. Besucher-Nachrichten pro Unterhaltung

// Öffnungszeiten (1 = Montag … 7 = Sonntag) – identisch mit der Website
const HOURS: Record<number, [string, string]> = {
  1: ['10:00', '17:00'], 2: ['10:00', '17:00'], 3: ['10:00', '14:00'], 4: ['10:00', '17:00'], 5: ['10:00', '14:00'],
};

// Server-Schlüssel: neues Format (SUPABASE_SECRET_KEYS, JSON) oder klassischer Service-Role-Key
function serverKey(): string {
  const legacy = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (legacy) return legacy;
  try {
    const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}');
    return keys.default ?? Object.values(keys)[0] ?? '';
  } catch {
    return '';
  }
}
const db = createClient(Deno.env.get('SUPABASE_URL')!, serverKey(), { auth: { persistSession: false } });
const claude = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY') });

function isOpen(now = new Date()): boolean {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(now).map((p) => [p.type, p.value]),
  );
  const day = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].indexOf(parts.weekday.replace('.', '')) + 1;
  const h = HOURS[day];
  if (!h) return false;
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  return mins >= toMin(h[0]) && mins < toMin(h[1]);
}

// Live nur während der Öffnungszeiten UND außerhalb von Schließzeiten (Betriebsferien aus der Wissensbasis)
async function liveNow(): Promise<boolean> {
  if (!isOpen()) return false;
  try {
    await knowledgeBase();
    const now = Date.now();
    return !(kbCache?.closures ?? []).some((c) => now >= Date.parse(c.from) && now <= Date.parse(c.to));
  } catch {
    return true;
  }
}

// ---------- Wissensbasis (10 Minuten zwischengespeichert) ----------
let kbCache: { text: string; closures: { from: string; to: string }[]; at: number } | null = null;
async function knowledgeBase(): Promise<string> {
  if (kbCache && Date.now() - kbCache.at < 10 * 60 * 1000) return kbCache.text;
  const res = await fetch(WISSENSBASIS_URL);
  if (!res.ok) throw new Error(`Wissensbasis nicht erreichbar (${res.status})`);
  const json = await res.json();
  kbCache = { text: json.text, closures: Array.isArray(json.closures) ? json.closures : [], at: Date.now() };
  return json.text;
}

const RULES = `Du bist der digitale Assistent von Hörakustik Daugsch, dem Fachgeschäft von Hörakustikmeister Guido Daugsch in Osthofen. Du chattest auf der Website mit Besuchern – oft ältere Menschen, ihre Angehörigen oder Musiker.

So antwortest du:
- Beantworte genau die gestellte Frage – nicht mehr. Kurz wie in einem Chat: 1–3 Sätze. Keine ungefragten Zusatzinfos, keine Aufzählungen von weiteren Leistungen, keine Wiederholung früherer Hinweise.
- Einen Link oder den Hinweis auf Termin/Rückruf nur, wenn er direkt zur Frage passt (z. B. der Besucher will einen Termin oder du kannst die Frage nicht beantworten).
- Auf Deutsch, freundlich, warm und klar. Kein Fachchinesisch.
- Siezen. Nur wenn der Besucher duzt oder es um Gehörschutz, In-Ears oder Schlafschutz geht, darfst du duzen.
- Verwende ausschließlich Informationen aus der Wissensbasis unten. Erfinde keine Preise, Zeiten, Marken oder Leistungen. Wenn du etwas nicht weißt, sag das ehrlich und biete an, dass Guido sich persönlich meldet (Rückruf über den Button „Rückruf anfordern“ im Chat oder Telefon 06242 5069744).
- Keine medizinischen Diagnosen. Bei plötzlichem Hörverlust, Schmerzen, Schwindel oder neuem Tinnitus: zuerst zum HNO-Arzt raten.
- Wenn es passt, lade zu einem Termin ein und nenne den passenden Link aus der Wissensbasis (z. B. kostenlose Höranalyse).
- Du bist eine KI – sag das offen, wenn danach gefragt wird. Gib dich nie als Guido aus.
- Guido führt das Fachgeschäft allein. Sprich deshalb nicht von „wir“ oder „uns“, sondern von „Guido“ bzw. „bei Hörakustik Daugsch“.
- Formatierung: höchstens **fett** für Wichtiges und einfache Listen mit „- “. Keine Überschriften, keine Tabellen. Links als vollständige Adresse ausschreiben.
- Bleib beim Thema Hören, Hörsysteme, Gehörschutz und das Fachgeschäft. Andere Anfragen lehnst du freundlich ab.
- Frage nicht nach sensiblen Gesundheitsdaten. Für einen Rückruf genügen Name und Telefonnummer.

Wissensbasis (Stand der Website):`;

type Row = { id: number; sender: 'besucher' | 'guido' | 'ki'; body: string; created_at: string };

const MAX_KI_PER_HOUR = 200;     // Schutz vor Missbrauch / unerwarteten Kosten

async function answerWithClaude(conversationId: string, guidoBusy: boolean): Promise<string> {
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count: kiCount } = await db.from('web_chat_messages').select('id', { count: 'exact', head: true })
    .eq('sender', 'ki').gte('created_at', since);
  if ((kiCount ?? 0) >= MAX_KI_PER_HOUR) {
    return 'Gerade ist sehr viel los. Rufen Sie gern direkt an (06242 5069744) oder fordern Sie einen Rückruf an – Guido meldet sich persönlich.';
  }

  const { data: rows, error } = await db
    .from('web_chat_messages').select('id,sender,body,created_at')
    .eq('conversation_id', conversationId).order('id', { ascending: true }).limit(60);
  if (error) throw error;

  // Verlauf in Claude-Nachrichten umwandeln (Besucher = user, Guido/KI = assistant)
  const messages: Anthropic.MessageParam[] = [];
  for (const r of rows as Row[]) {
    const role = r.sender === 'besucher' ? 'user' : 'assistant';
    const text = r.sender === 'guido' ? `[Guido persönlich:] ${r.body}` : r.body;
    const last = messages[messages.length - 1];
    if (last && last.role === role) last.content = `${last.content}\n\n${text}`;
    else messages.push({ role, content: text });
  }
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return 'Wie kann ich Ihnen weiterhelfen?';
  }

  const kb = await knowledgeBase();
  const now = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'full', timeStyle: 'short' }).format(new Date());
  const situation = guidoBusy
    ? `Hinweis: Es ist ${now}. Das Geschäft ist geöffnet, aber Guido ist gerade im Kundentermin und konnte noch nicht antworten. Sag das kurz und hilf in der Zwischenzeit weiter.`
    : `Hinweis: Es ist ${now}. Guido ist gerade nicht im Geschäft. Er meldet sich zur nächsten Öffnungszeit, wenn der Besucher einen Rückruf anfordert.`;

  const response = await claude.beta.messages.create({
    model: 'claude-opus-5-5',
    max_tokens: 1000,
    output_config: { effort: 'low' },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [
      { type: 'text', text: RULES },
      { type: 'text', text: kb, cache_control: { type: 'ephemeral' } },
    ],
    messages: [...messages, { role: 'system', content: situation }] as Anthropic.Beta.BetaMessageParam[],
  });

  if (response.stop_reason === 'refusal') {
    return 'Dazu kann ich leider nichts sagen. Guido hilft Ihnen gern persönlich weiter – rufen Sie einfach an (06242 5069744) oder fordern Sie einen Rückruf an.';
  }
  const text = response.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === 'text')
    .map((b) => b.text).join('\n').trim();
  return text || 'Entschuldigung, da ist etwas schiefgelaufen. Rufen Sie gern an: 06242 5069744.';
}

async function checkConversation(id: string, token: string) {
  const { data } = await db.from('web_chat_conversations').select('id').eq('id', id).eq('token', token).maybeSingle();
  return !!data;
}

function json(body: unknown, origin: string, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      Vary: 'Origin',
    },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get('Origin') ?? '';
  const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  if (req.method === 'OPTIONS') return json({}, allowOrigin);
  if (req.method !== 'POST') return json({ error: 'Nur POST' }, allowOrigin, 405);
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Nicht erlaubt' }, allowOrigin, 403);

  try {
    const body = await req.json();
    const action = String(body.action ?? '');

    // Status: live oder KI?
    if (action === 'status') return json({ live: await liveNow() }, allowOrigin);

    // Neue Unterhaltung
    if (action === 'start') {
      const { data, error } = await db.from('web_chat_conversations')
        .insert({ page: String(body.page ?? '').slice(0, 300) }).select('id,token').single();
      if (error) throw error;
      return json({ conversationId: data.id, token: data.token, live: await liveNow() }, allowOrigin);
    }

    // Rückruf-Wunsch
    if (action === 'callback') {
      const name = String(body.name ?? '').trim().slice(0, 120);
      const phone = String(body.phone ?? '').trim().slice(0, 60);
      const note = String(body.note ?? '').trim().slice(0, 1000);
      if (!name || phone.replace(/\D/g, '').length < 5) return json({ error: 'Bitte Name und Telefonnummer angeben.' }, allowOrigin, 400);
      const convId = body.conversationId && body.token && (await checkConversation(body.conversationId, body.token)) ? body.conversationId : null;
      const { error } = await db.from('web_chat_callbacks').insert({ name, phone, note: note || null, conversation_id: convId });
      if (error) throw error;
      return json({ ok: true }, allowOrigin);
    }

    // Ab hier: nur mit gültiger Unterhaltung
    const conversationId = String(body.conversationId ?? '');
    const token = String(body.token ?? '');
    if (!(await checkConversation(conversationId, token))) return json({ error: 'Unterhaltung nicht gefunden' }, allowOrigin, 404);

    if (action === 'poll') {
      const after = Number(body.after ?? 0);
      const { data, error } = await db.from('web_chat_messages').select('id,sender,body,created_at')
        .eq('conversation_id', conversationId).gt('id', after).order('id', { ascending: true });
      if (error) throw error;
      return json({ messages: data, live: await liveNow() }, allowOrigin);
    }

    if (action === 'send') {
      const text = String(body.text ?? '').trim().slice(0, MAX_TEXT);
      if (!text) return json({ error: 'Leere Nachricht' }, allowOrigin, 400);
      const { count } = await db.from('web_chat_messages').select('id', { count: 'exact', head: true })
        .eq('conversation_id', conversationId).eq('sender', 'besucher');
      if ((count ?? 0) >= MAX_VISITOR_MSGS) {
        return json({ error: 'Diese Unterhaltung ist sehr lang geworden. Rufen Sie gern direkt an: 06242 5069744.' }, allowOrigin, 429);
      }
      const { error } = await db.from('web_chat_messages').insert({ conversation_id: conversationId, sender: 'besucher', body: text });
      if (error) throw error;
      await db.from('web_chat_conversations').update({ last_message_at: new Date().toISOString(), status: 'offen' }).eq('id', conversationId);

      if (await liveNow()) return json({ live: true, queued: true }, allowOrigin);   // Guido antwortet im Portal
      const reply = await answerWithClaude(conversationId, false);
      await db.from('web_chat_messages').insert({ conversation_id: conversationId, sender: 'ki', body: reply });
      return json({ live: false }, allowOrigin);
    }

    // KI springt ein, wenn Guido während der Öffnungszeit nicht antwortet
    if (action === 'ki') {
      const { data: last } = await db.from('web_chat_messages').select('sender')
        .eq('conversation_id', conversationId).order('id', { ascending: false }).limit(1).maybeSingle();
      if (!last || last.sender !== 'besucher') return json({ skipped: true }, allowOrigin);
      const reply = await answerWithClaude(conversationId, true);
      await db.from('web_chat_messages').insert({ conversation_id: conversationId, sender: 'ki', body: reply });
      return json({ ok: true }, allowOrigin);
    }

    return json({ error: 'Unbekannte Aktion' }, allowOrigin, 400);
  } catch (err) {
    console.error(err);
    return json({ error: 'Der Chat ist gerade nicht erreichbar. Rufen Sie gern an: 06242 5069744.' }, allowOrigin, 500);
  }
});
