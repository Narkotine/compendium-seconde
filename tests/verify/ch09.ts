import type { Exercise } from '../../src/practice/engine/types';
import { setContains, type RealSet } from '../../src/practice/engine/interval';
import { q } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
/** Interpolation linéaire par morceaux : même signe que la courbe lisse (monotone entre nœuds). */
const lin = (xs: number[], ys: number[], x: number) => { const i = Math.min(xs.length - 2, Math.floor(x - xs[0])); const t = x - xs[i]; return ys[i] + t * (ys[i + 1] - ys[i]); };
/** Test du résultat par échantillonnage fin (pas de 1/8) : appartenance ⇔ inégalité. */
function sampleCheck(S: RealSet, xs: number[], ys: number[], test: (y: number) => boolean): string | null {
  for (let n = xs[0] * 8; n <= xs[xs.length - 1] * 8; n++) {
    const x = n / 8, y = lin(xs, ys, x);
    if (setContains(S, q(n, 8)) !== test(y)) return `x = ${x}`;
  }
  if (setContains(S, q(xs[0] * 8 - 1, 8)) || setContains(S, q(xs[xs.length - 1] * 8 + 1, 8))) return 'hors domaine';
  return null;
}

export const ch09: Record<string, Verifier> = {
  'c09-image': (ex) => {
    const d = D(ex); const v = f(A(ex).expect);
    return near(v, d.form === 'quot' ? (d.a * d.x + d.b) / (d.x + d.d) : d.a * d.x ** 2 + d.b * d.x + d.c) ? null : 'image';
  },
  'c09-antecedent': (ex) => {
    const d = D(ex); const e: number[] = A(ex).expect.map(f);
    if (d.form === 'aff') return e.length === 1 && near(d.m * e[0] + d.p, d.k) ? null : 'affine';
    const t = d.k - d.c; const n = t > 0 ? 2 : t === 0 ? 1 : 0;
    return e.length === n && e.every((x) => near(x * x + d.c, d.k)) ? null : 'carré';
  },
  'c09-domaine': (ex) => {
    const d = D(ex); const S = A(ex).expect as RealSet;
    for (let n = -400; n <= 400; n++) {
      const x = n / 8, r = d.a * x + d.b;
      const def = d.form === 'quot' ? r !== 0 : r >= 0;
      if (setContains(S, q(n, 8)) !== def) return `x = ${x}`;
    }
    return null;
  },
  'c09-point-courbe': (ex) => {
    const d = D(ex); const on = d.a * d.x ** 2 + d.b * d.x + d.c === d.y;
    return (A(ex).options[A(ex).correct] as string).startsWith('Oui') === on ? null : 'appartenance';
  },
  'c09-lecture-image': (ex) => { const d = D(ex); return f(A(ex).expect) === d.ys[d.xs.indexOf(d.a)] ? null : 'image lue'; },
  'c09-lecture-antecedents': (ex) => {
    const d = D(ex); const e: number[] = A(ex).expect.map(f);
    // racines de la ligne brisée : nœuds égaux à k et croisements internes
    const roots: number[] = [];
    for (let i = 0; i < d.xs.length; i++) if (d.ys[i] === d.k) roots.push(d.xs[i]);
    for (let i = 0; i + 1 < d.xs.length; i++) if ((d.ys[i] - d.k) * (d.ys[i + 1] - d.k) < 0) roots.push(NaN);
    return roots.length === e.length && roots.every((r) => e.includes(r)) ? null : 'antécédents';
  },
  'c09-resolution': (ex) => {
    const d = D(ex);
    const t = (y: number) => (d.rel === '<' ? y < d.k - 1e-12 : d.rel === '>' ? y > d.k + 1e-12 : d.rel === '<=' ? y <= d.k + 1e-12 : y >= d.k - 1e-12);
    return sampleCheck(A(ex).expect, d.xs, d.ys, t);
  },
};
