// Stockage local. L’origine narkotine.github.io est partagée avec d’autres sites (jeux, collège, primaire) :
// TOUTES les clés commencent par « compendium-seconde. ».
import {
  parseLengthSetting,
  serializeLengthSetting,
  type LengthSetting,
} from './practice/engine/series';

export const PREFIX = 'compendium-seconde.';

export type Theme = 'auto' | 'light' | 'dark';
export interface Settings {
  theme: Theme;
  /** « adaptive » (défaut) ou un entier de 2 à 20. */
  seriesLength?: 'adaptive' | number;
}
export interface LastRead { slug: string; title: string; at: number }
export interface TypeProgress {
  bestStars: number;
  lastStars: number;
  completed: number;
  abandoned: number;
  at: number;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* stockage plein ou interdit */ }
}

export const settings = {
  get: (): Settings => read<Settings>('settings', { theme: 'auto' }),
  set: (s: Settings) => write('settings', s),
};

export function getSeriesLength(): LengthSetting {
  return parseLengthSetting(settings.get().seriesLength);
}

export function setSeriesLength(len: LengthSetting) {
  const s = settings.get();
  s.seriesLength = serializeLengthSetting(len);
  settings.set(s);
}

export const lastRead = {
  get: (): LastRead | null => {
    const v = read<LastRead | { slug: '' }>('last', { slug: '' });
    return v.slug ? (v as LastRead) : null;
  },
  set: (v: LastRead) => write('last', v),
};

export function getProgress(typeId: string): TypeProgress {
  const all = read<Record<string, TypeProgress>>('progress', {});
  return all[typeId] || { bestStars: 0, lastStars: 0, completed: 0, abandoned: 0, at: 0 };
}

export function recordSeriesResult(typeId: string, stars: number, abandoned: boolean) {
  const all = read<Record<string, TypeProgress>>('progress', {});
  const cur = all[typeId] || { bestStars: 0, lastStars: 0, completed: 0, abandoned: 0, at: 0 };
  if (abandoned) {
    cur.abandoned += 1;
    cur.lastStars = 0;
  } else {
    cur.completed += 1;
    cur.lastStars = stars;
    if (stars > cur.bestStars) cur.bestStars = stars;
  }
  cur.at = Date.now();
  all[typeId] = cur;
  write('progress', all);
}

const SKEY = PREFIX + 'scroll';
export function saveScroll(route: string, y: number) {
  try {
    const m = JSON.parse(sessionStorage.getItem(SKEY) || '{}');
    m[route] = Math.round(y);
    sessionStorage.setItem(SKEY, JSON.stringify(m));
  } catch { /* ignore */ }
}
export function getScroll(route: string): number | null {
  try {
    const m = JSON.parse(sessionStorage.getItem(SKEY) || '{}');
    return typeof m[route] === 'number' ? m[route] : null;
  } catch { return null; }
}

/** État d’une série en cours (reprise après rechargement). */
export function saveSerie(id: string, state: unknown) {
  try { sessionStorage.setItem(PREFIX + 'serie:' + id, JSON.stringify(state)); } catch { /* ignore */ }
}
export function loadSerie<T>(id: string): T | null {
  try {
    const raw = sessionStorage.getItem(PREFIX + 'serie:' + id);
    return raw ? JSON.parse(raw) as T : null;
  } catch { return null; }
}
export function clearSerie(id: string) {
  try { sessionStorage.removeItem(PREFIX + 'serie:' + id); } catch { /* ignore */ }
}
