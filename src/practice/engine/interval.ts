/**
 * Intervalles de réels, réunions finies et ensemble vide.
 * Comparaisons et opérations en arithmétique exacte (jamais de flottant).
 */
import { type Q, cmp, parseQ, texQ, plainQ } from './q';

export type Ext = { kind: 'neginf' } | { kind: 'posinf' } | { kind: 'q'; v: Q };

export interface Ival {
  lo: Ext;
  hi: Ext;
  loClosed: boolean;
  hiClosed: boolean;
}

export type RealSet = { kind: 'empty' } | { kind: 'ivals'; parts: Ival[] };

export const EMPTY: RealSet = { kind: 'empty' };

export function qBound(v: Q): Ext {
  return { kind: 'q', v };
}
export const NEG_INF: Ext = { kind: 'neginf' };
export const POS_INF: Ext = { kind: 'posinf' };

export function ival(lo: Ext, hi: Ext, loClosed: boolean, hiClosed: boolean): Ival {
  return { lo, hi, loClosed, hiClosed };
}

/** Notation interdite par le cours : un crochet fermé du côté d’un infini. */
export function hasClosedInf(s: RealSet): boolean {
  if (s.kind === 'empty') return false;
  return s.parts.some((I) => (I.lo.kind !== 'q' && I.loClosed) || (I.hi.kind !== 'q' && I.hiClosed));
}

/** Pour le calcul ensembliste, un crochet fermé en ±∞ ne change pas l’ensemble de réels. */
export function openInfinities(s: RealSet): RealSet {
  if (s.kind === 'empty') return s;
  return {
    kind: 'ivals',
    parts: s.parts.map((I) => ({
      ...I,
      loClosed: I.lo.kind === 'q' ? I.loClosed : false,
      hiClosed: I.hi.kind === 'q' ? I.hiClosed : false,
    })),
  };
}

function extCmp(a: Ext, b: Ext): -1 | 0 | 1 {
  if (a.kind === 'neginf') return b.kind === 'neginf' ? 0 : -1;
  if (b.kind === 'neginf') return 1;
  if (a.kind === 'posinf') return b.kind === 'posinf' ? 0 : 1;
  if (b.kind === 'posinf') return -1;
  return cmp(a.v, b.v);
}

function isEmptyIval(I: Ival): boolean {
  const c = extCmp(I.lo, I.hi);
  if (c > 0) return true;
  if (c < 0) return false;
  return !(I.loClosed && I.hiClosed && I.lo.kind === 'q');
}

export function singleton(v: Q): RealSet {
  return normalize({ kind: 'ivals', parts: [ival(qBound(v), qBound(v), true, true)] });
}

export function fromIval(I: Ival): RealSet {
  return normalize({ kind: 'ivals', parts: [I] });
}

export function bounded(lo: Q, hi: Q, loClosed: boolean, hiClosed: boolean): RealSet {
  return fromIval(ival(qBound(lo), qBound(hi), loClosed, hiClosed));
}

export function rayLo(lo: Q, loClosed: boolean): RealSet {
  return fromIval(ival(qBound(lo), POS_INF, loClosed, false));
}

export function rayHi(hi: Q, hiClosed: boolean): RealSet {
  return fromIval(ival(NEG_INF, qBound(hi), false, hiClosed));
}

export function reals(): RealSet {
  return fromIval(ival(NEG_INF, POS_INF, false, false));
}

function containsExtLeft(I: Ival, x: Ext): boolean {
  const c = extCmp(x, I.lo);
  if (c > 0) return true;
  if (c < 0) return false;
  return I.loClosed;
}
function containsExtRight(I: Ival, x: Ext): boolean {
  const c = extCmp(x, I.hi);
  if (c < 0) return true;
  if (c > 0) return false;
  return I.hiClosed;
}
export function containsQ(I: Ival, x: Q): boolean {
  const e = qBound(x);
  return containsExtLeft(I, e) && containsExtRight(I, e);
}

export function setContains(s: RealSet, x: Q): boolean {
  if (s.kind === 'empty') return false;
  return s.parts.some((I) => containsQ(I, x));
}

/** Les deux intervalles se touchent ou se chevauchent (réunion connexe). */
function adjacentOrOverlap(A: Ival, B: Ival): boolean {
  // A entièrement à gauche de B, sans contact ?
  const left = extCmp(A.hi, B.lo);
  if (left < 0) return false;
  if (left > 0) {
    const right = extCmp(B.hi, A.lo);
    if (right < 0) return false;
    return true;
  }
  // A.hi == B.lo : contact si au moins un crochet fermé (singleton ou inclusion de la borne)
  return A.hiClosed || B.loClosed;
}

function mergeTwo(A: Ival, B: Ival): Ival {
  const loCmp = extCmp(A.lo, B.lo);
  const hiCmp = extCmp(A.hi, B.hi);
  const lo = loCmp < 0 ? A.lo : B.lo;
  const hi = hiCmp > 0 ? A.hi : B.hi;
  const loClosed = loCmp < 0 ? A.loClosed : loCmp > 0 ? B.loClosed : A.loClosed || B.loClosed;
  const hiClosed = hiCmp > 0 ? A.hiClosed : hiCmp < 0 ? B.hiClosed : A.hiClosed || B.hiClosed;
  return ival(lo, hi, loClosed, hiClosed);
}

export function normalize(s: RealSet): RealSet {
  if (s.kind === 'empty') return EMPTY;
  const parts = s.parts.filter((I) => !isEmptyIval(I)).sort((a, b) => extCmp(a.lo, b.lo) || extCmp(a.hi, b.hi));
  if (!parts.length) return EMPTY;
  const out: Ival[] = [];
  for (const I of parts) {
    const last = out[out.length - 1];
    if (last && adjacentOrOverlap(last, I)) out[out.length - 1] = mergeTwo(last, I);
    else out.push(I);
  }
  return { kind: 'ivals', parts: out };
}

function intersectIval(A: Ival, B: Ival): Ival | null {
  const loCmp = extCmp(A.lo, B.lo);
  const hiCmp = extCmp(A.hi, B.hi);
  const lo = loCmp >= 0 ? A.lo : B.lo;
  const hi = hiCmp <= 0 ? A.hi : B.hi;
  const loClosed = loCmp > 0 ? A.loClosed : loCmp < 0 ? B.loClosed : A.loClosed && B.loClosed;
  const hiClosed = hiCmp < 0 ? A.hiClosed : hiCmp > 0 ? B.hiClosed : A.hiClosed && B.hiClosed;
  const I = ival(lo, hi, loClosed, hiClosed);
  return isEmptyIval(I) ? null : I;
}

export function inter(a: RealSet, b: RealSet): RealSet {
  if (a.kind === 'empty' || b.kind === 'empty') return EMPTY;
  const parts: Ival[] = [];
  for (const A of a.parts) for (const B of b.parts) {
    const I = intersectIval(A, B);
    if (I) parts.push(I);
  }
  return normalize({ kind: 'ivals', parts });
}

export function union(a: RealSet, b: RealSet): RealSet {
  if (a.kind === 'empty') return b;
  if (b.kind === 'empty') return a;
  return normalize({ kind: 'ivals', parts: [...a.parts, ...b.parts] });
}

export function setEq(a: RealSet, b: RealSet): boolean {
  const A = openInfinities(normalize(a)), B = openInfinities(normalize(b));
  if (A.kind === 'empty' && B.kind === 'empty') return true;
  if (A.kind === 'empty' || B.kind === 'empty') return false;
  if (A.parts.length !== B.parts.length) return false;
  return A.parts.every((I, i) => {
    const J = B.parts[i];
    return extCmp(I.lo, J.lo) === 0 && extCmp(I.hi, J.hi) === 0 && I.loClosed === J.loClosed && I.hiClosed === J.hiClosed;
  });
}

function texExt(e: Ext, posSign = false): string {
  if (e.kind === 'neginf') return '-\\infty';
  if (e.kind === 'posinf') return '+\\infty';
  const t = texQ(e.v);
  if (posSign && !t.startsWith('-')) return t;
  return t;
}

export function texIval(I: Ival): string {
  const l = I.loClosed ? '[' : ']';
  const r = I.hiClosed ? ']' : '[';
  return `\\left${l}${texExt(I.lo)}\\,;${texExt(I.hi)}\\right${r}`;
}

export function texSet(s: RealSet): string {
  const n = normalize(s);
  if (n.kind === 'empty') return '\\varnothing';
  return n.parts.map(texIval).join(' \\cup ');
}

/** Forme saisie / lisible : [a ; b], ∅, réunion. */
export function plainSet(s: RealSet): string {
  const n = normalize(s);
  if (n.kind === 'empty') return '∅';
  return n.parts
    .map((I) => {
      const l = I.loClosed ? '[' : ']';
      const r = I.hiClosed ? ']' : '[';
      return `${l}${plainExt(I.lo)} ; ${plainExt(I.hi)}${r}`;
    })
    .join(' ∪ ');
}

function plainExt(e: Ext): string {
  if (e.kind === 'neginf') return '-∞';
  if (e.kind === 'posinf') return '+∞';
  return plainQ(e.v);
}

function parseExt(s: string): Ext | null {
  const t = s.trim().replace(/−/g, '-').replace(/\s/g, '');
  if (!t) return null;
  if (/^(-?(?:inf(?:ini|ty)?|oo|∞)|-\\infty)$/i.test(t) || t === '-∞') return NEG_INF;
  if (/^(\+?(?:inf(?:ini|ty)?|oo|∞)|(?:\+)?\\infty)$/i.test(t) || t === '+∞' || t === '∞') return POS_INF;
  const v = parseQ(t);
  return v ? qBound(v) : null;
}

function parseOneIval(s: string): Ival | 'empty' | 'reals' | null {
  const t = s.trim();
  if (!t) return null;
  const compact = t.replace(/\s/g, '').replace(/−/g, '-');
  if (/^(∅|emptyset|vide|\{\}|\\varnothing)$/i.test(compact)) return 'empty';
  if (/^(R|ℝ|\\mathbb\{R\})$/i.test(compact)) return 'reals';
  const m2 = /^([\[\]])(.+);(.+)([\[\]])$/.exec(compact);
  if (!m2) return null;
  const loClosed = m2[1] === '[';
  const hiClosed = m2[4] === ']';
  const lo = parseExt(m2[2]);
  const hi = parseExt(m2[3]);
  if (!lo || !hi) return null;
  return ival(lo, hi, loClosed, hiClosed);
}

/**
 * Lecture d’un ensemble : ∅, R, un intervalle [a ; b], ou une réunion A ∪ B.
 * Accepte virgule décimale, fractions, ∞, U, union, crochets inversés.
 */
export function parseSet(s: string): RealSet | null {
  const t = s.trim().replace(/−/g, '-');
  if (!t) return null;
  const parts = t.split(/\s*(?:∪|\\cup|U|\bunion\b)\s*/i);
  if (!parts.length) return null;
  const ivals: Ival[] = [];
  for (const p of parts) {
    const one = parseOneIval(p);
    if (one === null) return null;
    if (one === 'empty') {
      if (parts.length === 1) return EMPTY;
      continue;
    }
    if (one === 'reals') ivals.push(ival(NEG_INF, POS_INF, false, false));
    else ivals.push(one);
  }
  return normalize(ivals.length ? { kind: 'ivals', parts: ivals } : EMPTY);
}

export type IntervalIssue =
  | { kind: 'unreadable' }
  | { kind: 'reversed' }
  | { kind: 'closed-inf' }
  | { kind: 'bracket'; end: 'lo' | 'hi'; expectedClosed: boolean }
  | { kind: 'bounds' }
  | { kind: 'empty-vs' }
  | { kind: 'union-vs-interval' }
  | { kind: 'other' };

/** Diagnostic ciblé d’une saisie d’intervalle (sans donner d’emblée la réponse). */
export function diagnoseSet(got: RealSet | null, expect: RealSet): { ok: boolean; issue?: IntervalIssue; msg?: string } {
  if (!got) return { ok: false, issue: { kind: 'unreadable' }, msg: 'Je n’arrive pas à lire cet intervalle. Écris par exemple [-2 ; 5[, ou ∅ pour l’ensemble vide.' };
  if (hasClosedInf(got)) return { ok: false, issue: { kind: 'closed-inf' }, msg: 'Du côté de +∞ ou de −∞, le crochet est toujours ouvert : l’infini n’est pas un nombre.' };
  if (setEq(got, expect)) return { ok: true };
  const G = normalize(got), E = normalize(expect);

  // ensemble vide vs non vide
  if (G.kind === 'empty' && E.kind !== 'empty') return { ok: false, issue: { kind: 'empty-vs' }, msg: 'L’ensemble n’est pas vide : les deux intervalles ont des réels en commun, ou la réunion n’est pas vide.' };
  if (E.kind === 'empty' && G.kind !== 'empty') return { ok: false, issue: { kind: 'empty-vs' }, msg: 'Aucun réel n’est dans les deux intervalles à la fois : l’intersection est l’ensemble vide, noté ∅.' };

  if (G.kind === 'ivals' && E.kind === 'ivals') {
    if (G.parts.length !== E.parts.length) {
      if (E.parts.length > 1) return { ok: false, issue: { kind: 'union-vs-interval' }, msg: 'Le résultat n’est pas un seul intervalle : il y a un « trou », on laisse la réunion de deux intervalles.' };
      if (G.parts.length > 1) return { ok: false, issue: { kind: 'union-vs-interval' }, msg: 'Les deux morceaux se recollent : la réunion est un seul intervalle.' };
    }
    if (G.parts.length === 1 && E.parts.length === 1) {
      const g = G.parts[0], e = E.parts[0];
      const sameBounds = extCmp(g.lo, e.lo) === 0 && extCmp(g.hi, e.hi) === 0;
      // bornes inversées
      if (extCmp(g.lo, e.hi) === 0 && extCmp(g.hi, e.lo) === 0 && extCmp(e.lo, e.hi) !== 0) {
        return { ok: false, issue: { kind: 'reversed' }, msg: 'La plus petite borne s’écrit à gauche.' };
      }
      if ((g.lo.kind !== 'q' && g.loClosed) || (g.hi.kind !== 'q' && g.hiClosed)) {
        return { ok: false, issue: { kind: 'closed-inf' }, msg: 'Du côté de +∞ ou de −∞, le crochet est toujours ouvert : l’infini n’est pas un nombre.' };
      }
      if (sameBounds) {
        if (g.loClosed !== e.loClosed) return { ok: false, issue: { kind: 'bracket', end: 'lo', expectedClosed: e.loClosed }, msg: e.loClosed ? 'Le crochet de gauche doit être fermé : la borne est comprise.' : 'Le crochet de gauche doit être ouvert : la borne est exclue.' };
        if (g.hiClosed !== e.hiClosed) return { ok: false, issue: { kind: 'bracket', end: 'hi', expectedClosed: e.hiClosed }, msg: e.hiClosed ? 'Le crochet de droite doit être fermé : la borne est comprise.' : 'Le crochet de droite doit être ouvert : la borne est exclue.' };
      }
      if (!sameBounds) return { ok: false, issue: { kind: 'bounds' }, msg: 'Les bornes ne sont pas les bonnes. Vérifie le centre et le rayon, ou le plus petit et le plus grand nombre.' };
    }
  }
  return { ok: false, issue: { kind: 'other' } };
}

/** Clé stable pour tests et dédoublonnage. */
export function setKey(s: RealSet): string {
  const n = normalize(s);
  if (n.kind === 'empty') return '∅';
  return n.parts
    .map((I) => {
      const lo = I.lo.kind === 'q' ? `${I.lo.v.n}/${I.lo.v.d}` : I.lo.kind;
      const hi = I.hi.kind === 'q' ? `${I.hi.v.n}/${I.hi.v.d}` : I.hi.kind;
      return `${I.loClosed ? '[' : ']'}${lo};${hi}${I.hiClosed ? ']' : '['}`;
    })
    .join('U');
}

export { extCmp, isEmptyIval, texExt };
