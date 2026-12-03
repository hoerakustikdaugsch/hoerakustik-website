/** RSS-Feed des Ratgebers: /wissen/rss.xml – neue Artikel automatisch abonnierbar. */
import { getPosts } from '../../lib/blog';
import { site } from '../../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => `
    <item>
      <title>${esc(p.data.title)}</title>
      <link>${site.url}/wissen/${p.id}/</link>
      <guid>${site.url}/wissen/${p.id}/</guid>
      <pubDate>${p.data.published.toUTCString()}</pubDate>
      <category>${esc(p.data.topic)}</category>
      <description>${esc(p.data.description)}</description>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Ratgeber – ${esc(site.name)}</title>
    <link>${site.url}/wissen/</link>
    <description>Hörwissen, Hörgeräte, Gehörschutz und In-Ear-Monitoring – verständlich erklärt vom Hörakustikmeister.</description>
    <language>de-de</language>${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
