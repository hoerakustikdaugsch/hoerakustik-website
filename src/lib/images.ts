import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/*.jpg', { eager: true });

/** Bild aus src/assets/img per Namen (ohne .jpg) holen. */
export function img(name: string): ImageMetadata {
  const file = files[`/src/assets/img/${name}.jpg`];
  if (!file) throw new Error(`Bild nicht gefunden: src/assets/img/${name}.jpg`);
  return file.default;
}

/**
 * Für zugeschnittene Bilder (object-fit: cover): Ist das Foto breiter als der Rahmen,
 * wird nur ein Ausschnitt gezeigt – der Browser braucht dann eine entsprechend breitere Datei,
 * sonst wirkt das Bild unscharf. Diese Funktion rechnet die `sizes`-Angabe entsprechend hoch.
 * boxAspect = Breite / Höhe des Rahmens (z. B. 4/5 für Hochformat-Rahmen).
 */
export function coverSizes(image: ImageMetadata, boxAspect: number, sizes: string): string {
  const factor = Math.max(1, image.width / image.height / boxAspect);
  if (factor === 1) return sizes;
  return sizes
    .split(',')
    .map((part) => part.replace(/(\d+(?:\.\d+)?)(vw|px)\s*$/, (_, n, u) => `${Math.round(Number(n) * factor)}${u}`))
    .join(',');
}

/** Sinnvolle Bildbreiten bis zur Originalgröße (max. 2400 px). */
export function widthsFor(image: ImageMetadata): number[] {
  const list = [480, 800, 1200, 1600, 2000, 2400].filter((w) => w < image.width);
  return [...list, Math.min(image.width, 2400)];
}
