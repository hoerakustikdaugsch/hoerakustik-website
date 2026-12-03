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
    topic: z.string(),
    image: z.string(),
    order: z.number().default(99),
    /** veraltet – der Stand wird automatisch aus Git ermittelt */
    updated: z.string().optional(),
  }),
});

export const collections = { wissen };
