/**
 * Logique des séries d’exercices (longueur, allongement après erreur, proposition
 * après 3 réussites, étoiles). Module pur, testé unitairement, sans interface.
 *
 * Règles retenues (documentées aussi dans PLAN-APPLI.md) :
 *
 * 1. Longueur
 *    - « adaptative » (défaut) : la série commence à 5 questions (plancher).
 *    - fixe : 3, 5, 10, ou un entier libre entre 2 et 20 inclus.
 * 2. Allongement (mode adaptatif seulement)
 *    - une réponse fausse (essai consommé, pas une saisie illisible) allonge
 *      la série de 1 question si c’est la première erreur, de 2 questions
 *      à partir de la deuxième. Une question ne déclenche cet ajout qu’une fois,
 *      même si plusieurs essais sont ratés ou si le corrigé est ensuite révélé.
 *    - les questions ajoutées sont du même type que la série en cours.
 *    - plafond : 15 questions.
 *    - demander un indice ne compte pas comme une erreur et n’allonge pas la série,
 *      mais casse la série de réussites « propres ».
 * 3. Proposition « passer à la suite » (mode adaptatif seulement)
 *    - une réussite « propre » = question validée au premier essai, sans indice.
 *    - après 3 réussites propres consécutives, si des questions restent, on propose
 *      de passer à la suite. L’élève peut accepter (série terminée, étoiles) ou
 *      continuer (le compteur de la proposition revient à 0 ; il faudra 3 nouvelles
 *      réussites propres). Si la question en cours était la dernière, on termine
 *      normalement, sans proposition.
 * 4. Étoiles d’une série terminée (toutes les questions traitées, ou proposition acceptée)
 *    - ★★★ : toutes les questions réussies au premier essai sans indice
 *    - ★★ : toutes finalement réussies par l’élève, et au moins les deux tiers
 *           au premier essai sans indice
 *    - ★ : série terminée (même si certaines questions ont été révélées)
 *    - 0 : série quittée en cours, ou série non terminée
 *    On conserve le meilleur score déjà obtenu pour ce type (un abandon ne l’efface pas).
 */
import { hashSeed } from './rng';

export const MIN_LENGTH = 2;
export const MAX_LENGTH = 20;
export const ADAPTIVE_BASE = 5;
export const ADAPTIVE_MAX = 15;
export const CLEAN_STREAK_TO_OFFER = 3;

export type LengthSetting = { kind: 'adaptive' } | { kind: 'fixed'; n: number };

export type ItemOutcome = 'clean' | 'solved' | 'missed';
export type SeriesStatus = 'running' | 'answered' | 'offer' | 'completed' | 'abandoned';

export interface SeriesItem {
  type: string;
  seed: number;
}

export interface SeriesState {
  slug: string;
  type: string;
  types: string[];
  seed: number;
  length: LengthSetting;
  target: number;
  items: SeriesItem[];
  outcomes: ItemOutcome[];
  index: number;
  cleanStreak: number;
  errorCount: number;
  status: SeriesStatus;
  usedHintOnCurrent: boolean;
  attemptsOnCurrent: number;
  erroredOnCurrent: boolean;
}

export function parseLengthSetting(raw: unknown): LengthSetting {
  if (raw === 'adaptive' || raw == null || raw === '' || raw === 'adaptative') return { kind: 'adaptive' };
  const n = typeof raw === 'number' ? raw : typeof raw === 'string' && raw.trim() !== '' ? Number(raw.trim().replace(',', '.')) : NaN;
  if (!Number.isInteger(n) || n < MIN_LENGTH || n > MAX_LENGTH) return { kind: 'adaptive' };
  return { kind: 'fixed', n };
}

/** Valide une saisie libre : entier de 2 à 20, sinon un message d’erreur. */
export function validateCustomLength(raw: string): { ok: true; n: number } | { ok: false; msg: string } {
  const t = raw.trim().replace(',', '.');
  if (!t) return { ok: false, msg: 'Indique un nombre d’exercices entre 2 et 20.' };
  const n = Number(t);
  if (!Number.isInteger(n)) return { ok: false, msg: 'Indique un nombre entier, par exemple 6.' };
  if (n < MIN_LENGTH || n > MAX_LENGTH) return { ok: false, msg: `Choisis un nombre entre ${MIN_LENGTH} et ${MAX_LENGTH}.` };
  return { ok: true, n };
}

export function serializeLengthSetting(s: LengthSetting): 'adaptive' | number {
  return s.kind === 'adaptive' ? 'adaptive' : s.n;
}

export function initialTarget(length: LengthSetting): number {
  return length.kind === 'adaptive' ? ADAPTIVE_BASE : length.n;
}

/** Nombre de questions ajoutées pour la n-ième erreur de la série (n ≥ 1). */
export function extrasAfterError(errorsSoFarIncludingThis: number): number {
  if (errorsSoFarIncludingThis <= 0) return 0;
  return errorsSoFarIncludingThis === 1 ? 1 : 2;
}

export function plannedItems(type: string, seriesSeed: number, count: number): SeriesItem[] {
  const items: SeriesItem[] = [];
  for (let i = 0; i < count; i++) items.push({ type, seed: hashSeed(seriesSeed, i) });
  return items;
}

export function startSeries(opts: {
  slug: string;
  type: string;
  types: string[];
  seed: number;
  length: LengthSetting;
}): SeriesState {
  const target = initialTarget(opts.length);
  return {
    slug: opts.slug,
    type: opts.type,
    types: opts.types,
    seed: opts.seed,
    length: opts.length,
    target,
    items: plannedItems(opts.type, opts.seed, target),
    outcomes: [],
    index: 0,
    cleanStreak: 0,
    errorCount: 0,
    status: 'running',
    usedHintOnCurrent: false,
    attemptsOnCurrent: 0,
    erroredOnCurrent: false,
  };
}

function assertRunning(s: SeriesState) {
  if (s.status !== 'running' && s.status !== 'offer') throw new Error(`série ${s.status} : action impossible`);
}

export function useHint(s: SeriesState): SeriesState {
  assertRunning(s);
  if (s.status === 'offer') return s;
  return { ...s, usedHintOnCurrent: true, cleanStreak: 0 };
}

/**
 * Enregistre une réponse fausse (essai consommé). En mode adaptatif, allonge
 * la série selon extrasAfterError, une seule fois par question, plafonnée à ADAPTIVE_MAX.
 */
export function recordWrong(s: SeriesState): SeriesState {
  assertRunning(s);
  if (s.status === 'offer') return s;
  let next: SeriesState = { ...s, items: s.items.slice(), attemptsOnCurrent: s.attemptsOnCurrent + 1, cleanStreak: 0 };
  if (!next.erroredOnCurrent) {
    next.erroredOnCurrent = true;
    if (next.length.kind === 'adaptive') {
      const errorCount = next.errorCount + 1;
      next.errorCount = errorCount;
      const want = extrasAfterError(errorCount);
      const room = ADAPTIVE_MAX - next.items.length;
      const add = Math.max(0, Math.min(want, room));
      if (add > 0) {
        const start = next.items.length;
        for (let i = 0; i < add; i++) next.items.push({ type: next.type, seed: hashSeed(next.seed, 'extra', start + i) });
        next.target = next.items.length;
      }
    } else {
      next.errorCount += 1;
    }
  }
  return next;
}

function finishQuestion(s: SeriesState, outcome: ItemOutcome): SeriesState {
  const outcomes = s.outcomes.concat(outcome);
  const cleanStreak = outcome === 'clean' ? s.cleanStreak + 1 : 0;
  const atEnd = s.index + 1 >= s.items.length;
  const canOffer =
    s.length.kind === 'adaptive' &&
    !atEnd &&
    outcome === 'clean' &&
    cleanStreak >= CLEAN_STREAK_TO_OFFER;
  const base: SeriesState = {
    ...s,
    outcomes,
    cleanStreak,
    usedHintOnCurrent: false,
    attemptsOnCurrent: 0,
    erroredOnCurrent: false,
    status: canOffer ? 'offer' : 'answered',
  };
  return base;
}

/** Passe à la question suivante, ou termine la série si c’était la dernière. */
export function advance(s: SeriesState): SeriesState {
  if (s.status === 'completed' || s.status === 'abandoned') return s;
  if (s.status === 'offer') throw new Error('tranche la proposition avant d’avancer');
  if (s.status !== 'answered') throw new Error('avance impossible : question non résolue');
  const atEnd = s.index + 1 >= s.items.length;
  if (atEnd) return { ...s, status: 'completed', index: s.index + 1 };
  return { ...s, status: 'running', index: s.index + 1, usedHintOnCurrent: false, attemptsOnCurrent: 0, erroredOnCurrent: false };
}

export function recordCorrect(s: SeriesState): SeriesState {
  assertRunning(s);
  if (s.status === 'offer') return s;
  const clean = s.attemptsOnCurrent === 0 && !s.usedHintOnCurrent && !s.erroredOnCurrent;
  return finishQuestion(s, clean ? 'clean' : 'solved');
}

export function recordMissed(s: SeriesState): SeriesState {
  assertRunning(s);
  if (s.status === 'offer') return s;
  // Si aucun essai faux n’avait encore été compté, on compte cette révélation
  // comme une erreur (allongement en mode adaptatif).
  const withError = s.erroredOnCurrent ? s : recordWrong(s);
  return finishQuestion({ ...withError, attemptsOnCurrent: withError.attemptsOnCurrent }, 'missed');
}

export function acceptOffer(s: SeriesState): SeriesState {
  if (s.status !== 'offer') throw new Error('pas de proposition à accepter');
  return { ...s, status: 'completed' };
}

export function declineOffer(s: SeriesState): SeriesState {
  if (s.status !== 'offer') throw new Error('pas de proposition à refuser');
  return { ...s, status: 'running', cleanStreak: 0, index: s.index + 1, usedHintOnCurrent: false, attemptsOnCurrent: 0, erroredOnCurrent: false };
}

export function abandon(s: SeriesState): SeriesState {
  if (s.status === 'completed') return s;
  return { ...s, status: 'abandoned' };
}

/** Étoiles d’une série : 0 si non terminée ou abandonnée. */
export function starsFor(s: SeriesState): number {
  if (s.status !== 'completed') return 0;
  return starsForOutcomes(s.outcomes);
}

export function starsForOutcomes(outcomes: ItemOutcome[]): number {
  const n = outcomes.length;
  if (n === 0) return 0;
  const clean = outcomes.filter((o) => o === 'clean').length;
  const allSolved = outcomes.every((o) => o === 'clean' || o === 'solved');
  if (clean === n) return 3;
  if (allSolved && clean * 3 >= 2 * n) return 2;
  return 1;
}

/** Type d’exercice suivant dans le chapitre, ou null s’il n’y en a plus. */
export function nextType(types: string[], current: string): string | null {
  const i = types.indexOf(current);
  if (i < 0 || i + 1 >= types.length) return null;
  return types[i + 1];
}

export function seriesHash(slug: string, type: string, seed: number): string {
  const { seedToStr } = { seedToStr: (s: number) => (s >>> 0).toString(36) };
  return `#/entrainement/${slug}/serie?t=${encodeURIComponent(type)}&g=${seedToStr(seed)}`;
}
