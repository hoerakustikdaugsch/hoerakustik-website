/**
 * Nur für die Vorschau unter einem Unterordner (z. B. /hoerakustik-website/):
 * Setzt den Unterordner vor alle internen Links in dist/ (HTML + CSS).
 * Ohne BASE_PATH passiert nichts.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
if (base === '/') process.exit(0);

const prefix = base.replace(/\/$/, ''); // z. B. "/hoerakustik-website"
const esc = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const attr = new RegExp(`((?:href|src|poster|action)=["'])/(?!/|${esc.slice(1)}/)`, 'g');
const refresh = new RegExp(`(content=["']\\d+;\\s*url=)/(?!/|${esc.slice(1)}/)`, 'gi');
const cssUrl = new RegExp(`(url\\(["']?)/(?!/|${esc.slice(1)}/)`, 'g');

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|css)$/.test(name)) {
      const src = readFileSync(p, 'utf8');
      const out = src.replace(attr, `$1${prefix}/`).replace(cssUrl, `$1${prefix}/`).replace(refresh, `$1${prefix}/`);
      if (out !== src) writeFileSync(p, out);
    }
  }
}
walk('dist');
console.log(`Vorschau-Links auf ${prefix}/ angepasst.`);
