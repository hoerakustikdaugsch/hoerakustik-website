import { execFileSync } from 'node:child_process';

/**
 * „Stand“-Datum automatisch ermitteln: letzte Änderung der Datei laut Git.
 * Noch nicht gespeicherte (uncommittete) Änderungen zählen als „heute“.
 * Wichtig: Im GitHub-Workflow muss die komplette Historie geladen werden (fetch-depth: 0).
 */
export function lastChanged(file: string): Date {
  try {
    const dirty = execFileSync('git', ['status', '--porcelain', '--', file], { encoding: 'utf8' }).trim();
    if (dirty) return new Date();
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
    return iso ? new Date(iso) : new Date();
  } catch {
    return new Date();
  }
}

/** z. B. „Dezember 2026“ */
export const standText = (d: Date) => d.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
