import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * RATGEBER & BLOG
 * Neue Artikel: Datei in src/content/wissen/ anlegen (Vorlage siehe docs/BLOG.md).
 * draft: true → Entwurf, wird nicht veröffentlicht.
 */
export type Post = CollectionEntry<'wissen'>;

/** Ratgeber/Blog sichtbar? false = vorerst ausgeblendet (Artikel bleiben erhalten, /wissen/ leitet zur FAQ). */
export const BLOG_ENABLED = false;

/** Feste Themen – Reihenfolge = Reihenfolge der Filter auf der Übersicht. */
export const TOPICS = ['Hörwissen', 'Hörsysteme', 'Kosten', 'Pflege & Alltag', 'Gehörschutz', 'In-Ear-Monitoring', 'Aus der Manufaktur'] as const;

/** Alle veröffentlichten Artikel, neueste zuerst. */
export async function getPosts(): Promise<Post[]> {
  if (!BLOG_ENABLED) return [];
  const all = await getCollection('wissen', (e) => !e.data.draft);
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** „Neu“-Hinweis für Artikel der letzten 45 Tage. */
export const isNew = (p: Post) => Date.now() - p.data.published.getTime() < 45 * 24 * 3600 * 1000;

export const dateText = (d: Date) => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

/** Passende Artikel: gleiches Thema zuerst, dann die neuesten. */
export function related(post: Post, all: Post[], n = 3): Post[] {
  const others = all.filter((p) => p.id !== post.id);
  return [...others.filter((p) => p.data.topic === post.data.topic), ...others.filter((p) => p.data.topic !== post.data.topic)].slice(0, n);
}
