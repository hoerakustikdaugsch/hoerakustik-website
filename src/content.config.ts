import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * RATGEBER-ARTIKEL („Wissen“)
 * Jeder Artikel ist eine Markdown-Datei in src/content/wissen/.
 * Neue Datei = neuer Artikel (Seite unter /wissen/<dateiname>/).
 * Die Artikel fließen automatisch in die Wissensbasis des KI-Chats ein.
 */
const wissen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wissen' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Thema – eines aus TOPICS in src/lib/blog.ts */
    topic: z.enum(['Hörwissen', 'Hörsysteme', 'Kosten', 'Pflege & Alltag', 'Gehörschutz', 'In-Ear-Monitoring', 'Aus der Manufaktur']),
    image: z.string(),
    /** Veröffentlichungsdatum, z. B. 2026-12-03 – bestimmt die Reihenfolge (neueste zuerst) */
    published: z.coerce.date(),
    /** true = Entwurf, wird nicht veröffentlicht */
    draft: z.boolean().default(false),
    /** veraltet */
    order: z.number().optional(),
    updated: z.string().optional(),
  }),
});

export const collections = { wissen };
