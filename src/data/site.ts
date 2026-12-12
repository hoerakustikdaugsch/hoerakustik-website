/**
 * ZENTRALE DATEN DER WEBSITE
 * --------------------------
 * Hier stehen alle Angaben, die an mehreren Stellen der Website auftauchen
 * (Adresse, Öffnungszeiten, Telefon, Navigation, Termin-Leistungen).
 * Eine Änderung hier wirkt automatisch auf allen Seiten.
 */

export const site = {
  name: 'Hörakustik Daugsch',
  claim: 'natürlich. individuell. hören.',
  owner: 'Guido Daugsch',
  title: 'Hörakustikmeister',
  url: 'https://www.hoerakustik-daugsch.de',
  founded: 2025,
  phone: '06242 5069744',
  phoneHref: 'tel:+4962425069744',
  /** WhatsApp (Festnetznummer mit WhatsApp Business) – öffnet den Chat mit vorausgefülltem Gruß */
  whatsappHref: 'https://wa.me/4962425069744?text=' + encodeURIComponent('Hallo Herr Daugsch, '),
  email: 'hallo@hoerakustik-daugsch.de',
  address: {
    street: 'Ludwig-Schwamb-Straße 19',
    zip: '67574',
    city: 'Osthofen',
    region: 'Rheinland-Pfalz',
    country: 'DE',
  },
  /** Koordinaten (OpenStreetMap) und Einzugsgebiet – für Google (strukturierte Daten) */
  geo: { lat: 49.7055091, lon: 8.3214644 },
  areaServed: ['Osthofen', 'Worms', 'Mettenheim', 'Gimbsheim', 'Guntersblum', 'Bechtheim', 'Westhofen'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=H%C3%B6rakustik+Daugsch+Ludwig-Schwamb-Stra%C3%9Fe+19+67574+Osthofen',
  social: {
    instagram: 'https://www.instagram.com/hoerakustik.daugsch/',
    facebook: 'https://www.facebook.com/hoerakustikdaugsch/',
  },
  /** Google Tag Manager – wird erst nach Einwilligung im Cookie-Banner geladen (src/components/Consent.astro) */
  gtmId: 'GTM-M4GVQDMQ',
  award: 'Deutscher Hörakustik Award 2026 – Gewinner Kategorie Newcomer',
  awardShort: 'Hörakustik Award 2026 · Newcomer',
};

/**
 * Öffnungszeiten – day: 1 = Montag … 7 = Sonntag.
 * Wird für Anzeige, Google-Daten (Schema) und den Chat (live/KI) genutzt.
 */
export const openingHours = [
  { day: 1, label: 'Montag', open: '10:00', close: '17:00' },
  { day: 2, label: 'Dienstag', open: '10:00', close: '17:00' },
  { day: 3, label: 'Mittwoch', open: '10:00', close: '14:00' },
  { day: 4, label: 'Donnerstag', open: '10:00', close: '17:00' },
  { day: 5, label: 'Freitag', open: '10:00', close: '14:00' },
];
/**
 * HINWEIS-BOXEN (z. B. Betriebsferien, Neujahr)
 * Jede Box erscheint automatisch im Zeitraum start–end (deutsche Zeit, +01:00 = Winterzeit).
 * Überschneiden sich Zeiträume, wird die erste passende gezeigt.
 * Besucher können sie mit X schließen (wird im Browser gemerkt – neue id = erscheint wieder).
 * effect: 'snow' (Schneefall), 'fireworks' (Feuerwerk) oder 'none'.
 * Vorschau: /?hinweis=<id>, z. B. /?hinweis=neujahr-2027
 */
export type Notice = {
  id: string; start: string; end: string; label: string; title: string; text: string;
  hint?: string; button?: { label: string; href: string }; effect: 'snow' | 'fireworks' | 'none';
};
export const notices: Notice[] = [
  {
    id: 'betriebsferien-2026',
    start: '2026-12-23T17:00:00+01:00',
    end: '2026-12-31T23:59:59+01:00',
    label: 'Betriebsferien',
    title: 'Frohe Weihnachten!',
    text: 'Vom 24.12.2026 bis einschließlich 03.01.2027 mache ich Betriebsferien. Ab Montag, 04.01.2027, bin ich wieder persönlich für Sie da.',
    hint: 'Termine für das neue Jahr können Sie jederzeit online buchen.',
    button: { label: 'Termin für Januar buchen', href: '/termin/' },
    effect: 'snow',
  },
  {
    id: 'neujahr-2027',
    start: '2027-01-01T00:00:00+01:00',
    end: '2027-01-03T23:59:59+01:00',
    label: 'Betriebsferien',
    title: 'Frohes neues Jahr!',
    text: 'Ich wünsche Ihnen ein gesundes, glückliches 2027! Bis einschließlich 03.01.2027 mache ich noch Betriebsferien – ab Montag, 04.01.2027, bin ich wieder persönlich für Sie da.',
    hint: 'Ihren Termin können Sie schon jetzt online buchen.',
    button: { label: 'Termin buchen', href: '/termin/' },
    effect: 'fireworks',
  },
];

/**
 * SCHLIESSZEITEN (Betriebsferien, Feiertage)
 * In diesen Zeiträumen ist der Live-Chat aus – es antwortet nur der digitale Assistent.
 * Die KI kennt die Zeiträume (über /wissensbasis.json) und nennt sie auf Nachfrage.
 */
export const closures: { from: string; to: string; reason: string; reopen: string }[] = [
  { from: '2026-12-23T17:00:00+01:00', to: '2027-01-03T23:59:59+01:00', reason: 'Betriebsferien vom 24.12.2026 bis einschließlich 03.01.2027', reopen: 'Montag, 04.01.2027' },
];
export const isClosedAt = (t: number) => closures.some((c) => t >= Date.parse(c.from) && t <= Date.parse(c.to));

export const openingNote = 'Termine außerhalb der Öffnungszeiten nach Vereinbarung.';
export const openingShort = ['Mo · Di · Do 10–17 Uhr', 'Mi · Fr 10–14 Uhr'];

/* ---------------- Chat (Supabase Edge Function "website-chat") ----------------
 * endpoint: URL der Edge Function · anonKey: öffentlicher Supabase-Schlüssel (anon/publishable – darf öffentlich sein)
 * Leer = Chat zeigt nur Kontaktwege (Telefon, Termin).
 */
export const chat = {
  endpoint: 'https://nrvypkuhxynvdlwlsfka.supabase.co/functions/v1/website-chat',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ydnlwa3VoeHludmRsd2xzZmthIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxNTUwNjgsImV4cCI6MjExMDczMTA2OH0.JgZmRqd6ZAYXRczS8fXOqz0d6ThpbuJvvxSTw8Epuxo',
};

/* ---------------- Terminbuchung (MeinTermin.online) ---------------- */

export const booking = {
  base: 'https://app.meintermin.online/Terminnehmer/Terminanfrage',
  unternehmenId: '12d9a196-3725-4b1f-8e1b-a233c47cf1d6',
  anbieterId: '56f9b508-e831-400d-98da-3115eeae1e12',
};

export type BookingKey =
  | 'kennenlernen' | 'neuversorgung' | 'folgeversorgung' | 'hoeranalyse' | 'service'
  | 'gehoerschutz' | 'in-ear' | 'anpassung' | 'fremdversorgung';

export const bookingServices: Record<BookingKey, { title: string; minutes: number; text: string; id: string; world: 'hoeren' | 'manufaktur' }> = {
  kennenlernen: { title: 'Kennenlern-Termin', minutes: 30, world: 'hoeren', id: 'b8e430b4-eef7-4aad-941f-99f7e41be2f5', text: 'Unverbindlich kennenlernen und gemeinsam schauen, wie ich Sie unterstützen kann.' },
  hoeranalyse: { title: 'Höranalyse', minutes: 60, world: 'hoeren', id: '21b94aaa-2c1b-4657-a8f1-810c87584b68', text: 'Ein genaues Bild Ihres Hörvermögens – die Grundlage für eine transparente Beratung.' },
  neuversorgung: { title: 'Hörsystem-Neuversorgung', minutes: 90, world: 'hoeren', id: 'f73d024d-b1d0-4340-bebe-4ad5888287dd', text: 'Gemeinsam das passende Hörsystem finden – ehrlich, unabhängig, präzise angepasst.' },
  folgeversorgung: { title: 'Hörsystem-Folgeversorgung', minutes: 90, world: 'hoeren', id: 'c08f3049-565b-4572-95fc-aae1d769abd2', text: 'Auf Basis Ihrer Hörerfahrung wählen wir gemeinsam Ihr neues Hörsystem aus.' },
  anpassung: { title: 'Hörsystem-Anpassung', minutes: 60, world: 'hoeren', id: 'f7fa08a2-4bc0-4f0c-93ff-8b822cf01734', text: 'Feinjustierung Ihrer Hörsysteme während der laufenden Anpassungsphase.' },
  service: { title: 'Hörsystem-Service', minutes: 30, world: 'hoeren', id: '4583130a-9265-4a89-9e8e-23d4f1eae8a0', text: 'Wartung, Reinigung und Feinanpassung für dauerhaft gutes Hören.' },
  fremdversorgung: { title: 'Optimierung bei Fremdversorgung', minutes: 60, world: 'hoeren', id: 'e3ce7008-9462-4e3e-94a0-b4554bb21276', text: 'Unzufrieden mit Ihren Hörsystemen? Gemeinsam optimieren wir die Einstellungen.' },
  gehoerschutz: { title: 'Gehörschutz-Beratung', minutes: 45, world: 'manufaktur', id: '8f95d2a2-2b36-4741-9b1c-ad38ee6e1403', text: 'Individueller Gehörschutz für Musik, Arbeit, Schlaf und Freizeit.' },
  'in-ear': { title: 'In-Ear-Monitoring-Beratung', minutes: 45, world: 'manufaktur', id: 'ce00bfc6-1a3f-4d9e-a188-7d8454b2a8db', text: 'Für Musiker und Profis: optimaler Klang, sicherer Sitz, hoher Tragekomfort.' },
};

/** Direktlink in den Kalender einer Leistung (ohne Kopfzeile, direkt freie Termine). */
export function bookingUrl(key?: BookingKey) {
  const u = booking.unternehmenId;
  const a = booking.anbieterId;
  if (!key) return `${booking.base}/LeistungsAuswahl?unternehmenId=${u}&anbieterId=${a}&hideHeader=True`;
  const l = bookingServices[key].id;
  return `${booking.base}/Termine?unternehmenId=${u}&leistungsAuswahlAsEntryPage=False&anbieterId=${a}&leistungId=${l}&hideHeader=True&jumpToFreeAppointment=True`;
}

/* ---------------- Navigation ---------------- */

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  {
    label: 'Hören & Hörsysteme', href: '/hoeren/',
    children: [
      { label: 'Höranalyse', href: '/hoeren/hoeranalyse/' },
      { label: 'Hörsysteme', href: '/hoeren/hoersysteme/' },
      { label: 'Kostenlose Ausprobe', href: '/hoeren/kostenlose-ausprobe/' },
      { label: 'Service & Reparatur', href: '/hoeren/service-reparatur/' },
      { label: 'Hausbesuche', href: '/hoeren/hausbesuche/' },
      { label: '6 Jahre Rundum-Schutz', href: '/hoeren/rundum-schutz/' },
      { label: 'Finanzierung & Versicherung', href: '/hoeren/finanzierung-versicherung/' },
    ],
  },
  {
    label: 'Manufaktur & Gehörschutz', href: '/manufaktur/',
    children: [
      { label: 'Die Manufaktur', href: '/manufaktur/' },
      { label: 'Otoplastiken für Hörsysteme', href: '/manufaktur/otoplastiken/' },
      { label: 'In-Ear-Monitoring', href: '/manufaktur/in-ear-monitoring/' },
      { label: 'Schlafschutz', href: '/manufaktur/schlafschutz/' },
      { label: 'Gehörschutz', href: '/manufaktur/gehoerschutz/' },
    ],
  },
  { label: 'Über mich', href: '/ueber-mich/' },
  { label: 'Hörtest', href: '/hoertest/' },
  { label: 'FAQ', href: '/wissen/faq/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const legalNav = [
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutz', href: '/datenschutz/' },
  { label: 'Barrierefreiheit', href: '/barrierefreiheit/' },
];
