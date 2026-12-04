import type { Exercise } from '../../src/practice/engine/types';
import { setContains, type RealSet } from '../../src/practice/engine/interval';
import { q } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const test = (rel: string, a: number, b: number) => (rel === '<' ? a < b - 1e-12 : rel === '<=' ? a <= b + 1e-12 : rel === '>' ? a > b + 1e-12 : a >= b - 1e-12);
/** Échantillonnage sur une grille fine (pas 1/40) entre -30 et 30. */
function sample(S: RealSet, ok: (x: number) => boolean): string | null {
  for (let n = -1200; n <= 1200; n++) { const x = n / 40; if (setContains(S, q(n, 40)) !== ok(x)) return `x = ${x}`; }
  return null;
}
/** Image d’un intervalle [a ; b] par g, par échantillonnage : [min ; max]. */
function imageOf(g: (x: number) => number, a: number, b: number) { let lo = Infinity, hi = -Infinity; if (a <= 0 && b >= 0) { lo = hi = g(0); } for (let i = 0; i <= 4000; i++) { const y = g(a + (b - a) * i / 4000); lo = Math.min(lo, y); hi = Math.max(hi, y); } return [lo, hi]; }
const ends = (S: RealSet) => (S.kind === 'ivals' && S.parts.length === 1 && S.parts[0].lo.kind === 'q' && S.parts[0].hi.kind === 'q' && S.parts[0].loClosed && S.parts[0].hiClosed ? [f(S.parts[0].lo.v), f(S.parts[0].hi.v)] : null);

export const ch12: Record<string, Verifier> = {
  'c12-carre-equation': (ex) => {
    const d = D(ex); const e: number[] = A(ex).expect.map(f);
    const g = d.form === 'shift' ? (x: number) => (x - d.a) ** 2 - d.r * d.r : (x: number) => x * x - f(d.k);
    const k = d.form === 'shift' ? d.r * d.r : f(d.k); const n = k > 0 ? 2 : k === 0 ? 1 : 0;
    return e.length === n && e.every((x) => near(g(x), 0)) ? null : 'solutions';
  },
  'c12-carre-inequation': (ex) => { const d = D(ex); return sample(A(ex).expect, (x) => test(d.rel, x * x, f(d.k))); },
  'c12-encadrer-carre': (ex) => { const { a, b } = D(ex); const e = ends(A(ex).expect); const [lo, hi] = imageOf((x) => x * x, a, b); return e && near(e[0], lo) && near(e[1], hi) ? null : 'encadrement'; },
  'c12-inverse': (ex) => { const { a, b } = D(ex); const e = ends(A(ex).expect); const [lo, hi] = imageOf((x) => 1 / x, a, b); return e && near(e[0], lo) && near(e[1], hi) ? null : 'encadrement'; },
  'c12-valeur-absolue': (ex) => { const d = D(ex); return sample(A(ex).expect, (x) => test(d.rel, Math.abs(x - d.a), d.r)); },
  'c12-comparer': (ex) => {
    const d = D(ex); const g: Record<string, (x: number) => number> = { carre: (x) => x * x, inverse: (x) => 1 / x, racine: Math.sqrt, cube: (x) => x ** 3 };
    const fx = g[d.f](f(d.x)), fy = g[d.f](f(d.y));
    const said = (A(ex).options[A(ex).correct] as string).includes('<');
    return (fx < fy) === said && !near(fx, fy) ? null : 'comparaison';
  },
  'c12-racine-cube': (ex) => {
    const d = D(ex); const e: number[] = A(ex).expect.map(f);
    if (d.f === 'cube') return e.length === 1 && near(e[0] ** 3, d.k) ? null : 'cube';
    return d.k < 0 ? (e.length === 0 ? null : 'aucune solution attendue') : e.length === 1 && near(Math.sqrt(e[0]), d.k) ? null : 'racine';
  },
};
