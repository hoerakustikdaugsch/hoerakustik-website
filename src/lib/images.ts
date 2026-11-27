import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/*.jpg', { eager: true });

/** Bild aus src/assets/img per Namen (ohne .jpg) holen. */
export function img(name: string): ImageMetadata {
  const file = files[`/src/assets/img/${name}.jpg`];
  if (!file) throw new Error(`Bild nicht gefunden: src/assets/img/${name}.jpg`);
  return file.default;
}
