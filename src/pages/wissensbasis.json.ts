/**
 * WISSENSBASIS FÜR DEN KI-CHAT
 * ----------------------------
 * Wird beim Bauen automatisch aus den Inhalten der Website erzeugt
 * (Unternehmensdaten, Öffnungszeiten, Leistungen, Termin-Arten, FAQ, Ratgeber).
 * Der Chat lädt diese Datei – neue Inhalte auf der Website = neues Wissen im Chat.
 * Öffentlich abrufbar unter /wissensbasis.json (enthält nur öffentliche Informationen).
 */
import { getPosts } from '../lib/blog';
import { site, openingHours, openingNote, bookingServices, closures } from '../data/site';
import { services } from '../data/services';
import { faqs } from '../data/faq';

export async function GET() {
  const base = site.url;
  const articles = await getPosts();

  const lines: string[] = [];
  lines.push(`# ${site.name} – Wissensbasis`);
  lines.push('');
  lines.push('## Unternehmen');
  lines.push(`- Name: ${site.name}, Inhaber ${site.owner}, ${site.title} (Meisterbetrieb), eröffnet ${site.founded}`);
  lines.push(`- Claim: ${site.claim}`);
  lines.push(`- Adresse: ${site.address.street}, ${site.address.zip} ${site.address.city}`);
  lines.push(`- Telefon: ${site.phone} · E-Mail: ${site.email}`);
  lines.push(`- Auszeichnung: ${site.award}`);
  lines.push(`- Eigene Otoplastik-Manufaktur (Hartmaterial, Silikon, In-Ear-Monitore, Schlafschutz). Gehörschutz wird im Partnerlabor gefertigt.`);
  lines.push(`- Instagram: ${site.social.instagram} · Facebook: ${site.social.facebook}`);
  lines.push('');
  lines.push('## Öffnungszeiten');
  openingHours.forEach((h) => lines.push(`- ${h.label}: ${h.open}–${h.close} Uhr`));
  lines.push('- Samstag und Sonntag: geschlossen');
  lines.push(`- ${openingNote}`);
  closures.filter((c) => Date.parse(c.to) > Date.now()).forEach((c) => lines.push(`- GESCHLOSSEN: ${c.reason}. Wieder geöffnet ab ${c.reopen}. In dieser Zeit ist kein persönlicher Kontakt möglich; Termine können online gebucht werden.`));
  lines.push('');
  lines.push('## Online-Terminbuchung');
  lines.push(`Termine sind online buchbar unter ${base}/termin/ – mit direktem Link pro Terminart:`);
  Object.entries(bookingServices).forEach(([key, b]) =>
    lines.push(`- ${b.title} (${b.minutes} Min): ${b.text} → ${base}/termin/?leistung=${key}`)
  );
  lines.push('');
  lines.push('## Leistungen');
  services.forEach((s) => {
    const url = `${base}/${s.world === 'hoeren' ? 'hoeren' : 'manufaktur'}/${s.slug}/`;
    lines.push(`### ${s.title} (${url})`);
    lines.push(s.lead);
    s.points.forEach((p) => lines.push(`- ${p}`));
    (s.body ?? []).forEach((b) => lines.push(`**${b.h}:** ${b.p}`));
    if (s.handmade) lines.push('- Eigene Fertigung in der Manufaktur in Osthofen.');
    lines.push('');
  });
  lines.push('## Häufige Fragen');
  faqs.filter((f) => !f.a.startsWith('[')).forEach((f) => {
    lines.push(`**${f.q}** ${f.a}`);
  });
  lines.push('');
  lines.push('## Ratgeber-Artikel');
  articles.forEach((a) => {
    lines.push(`### ${a.data.title} (${base}/wissen/${a.id}/)`);
    lines.push((a.body ?? '').trim());
    lines.push('');
  });
  lines.push('## Weitere Seiten');
  lines.push(`- Online-Hörtest (kostenlos, ca. 5 Minuten, mit Kopfhörern, erste Orientierung – ersetzt keine Höranalyse): ${base}/hoertest/`);
  lines.push(`- Über Guido Daugsch: ${base}/ueber-mich/`);
  lines.push(`- Kontakt & Anfahrt: ${base}/kontakt/`);

  const body = {
    version: new Date().toISOString(),
    text: lines.join('\n'),
    // Schließzeiten maschinenlesbar – die Chat-Function schaltet in diesen Zeiträumen den Live-Chat ab
    closures: closures.map(({ from, to }) => ({ from, to })),
  };
  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
