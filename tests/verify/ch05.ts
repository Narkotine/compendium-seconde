import type { Exercise } from '../../src/practice/engine/types';
import { parseExpr, toPoly, psub, pevalQ } from '../../src/practice/engine/poly';
import { setContains } from '../../src/practice/engine/interval';
import { q } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const poly = (t: string) => toPoly(parseExpr(t.replace(/\^\{(\d+)\}/g, '^$1')), 'x');

export const ch05: Record<string, Verifier> = {
  'c05-equation': (ex) => { const { a, b, c, d } = D(ex); const x = f(A(ex).expect); return a !== c && near(a * x + b, c * x + f(d)) ? null : 'solution'; },
  'c05-produit-nul': (ex) => {
    const d = D(ex), e: number[] = A(ex).expect.map(f);
    if (d.mode === 'carre') { const k = f(d.k); const n = k > 0 ? 2 : k === 0 ? 1 : 0; return e.length === n && e.every((x) => near(x * x, k)) ? null : 'carré'; }
    const roots = [-d.f1.b / d.f1.a, -d.f2.b / d.f2.a];
    return e.length === 2 && roots.every((r) => e.some((x) => near(x, r))) ? null : 'racines';
  },
  'c05-quotient': (ex) => {
    const d = D(ex), e: number[] = A(ex).expect.map(f);
    if (e.length !== 1 || near(e[0], d.forb)) return 'solution interdite ou absente';
    const x = e[0];
    if (d.mode === 'zero') return near((x - d.p) * (x - d.forb) / (x - d.forb), 0) ? null : 'zéro';
    return near((d.a * x + f(d.b)) / (x - d.forb), d.k) ? null : 'k';
  },
  'c05-inequation': (ex) => {
    const { a, b, c, d, rel } = D(ex); const S = A(ex).expect;
    const test = (x: number) => { const l = a * x + b, r = c * x + f(d); return rel === '<' ? l < r - 1e-12 : rel === '>' ? l > r + 1e-12 : rel === '\\leqslant' ? l <= r + 1e-12 : l >= r - 1e-12; };
    for (let k = -40; k <= 40; k++) { const x = q(k, 4); if (setContains(S, x) !== test(f(x))) return `x = ${f(x)}`; }
    return null;
  },
  'c05-encadrer': (ex) => {
    const { m, n, a, b } = D(ex); const vals = [a * m + b, a * n + b]; const I = A(ex).expect.parts[0];
    return near(f(I.lo.v), Math.min(...vals)) && near(f(I.hi.v), Math.max(...vals)) && I.loClosed && I.hiClosed ? null : 'bornes';
  },
  'c05-comparer': (ex) => {
    const p = psub(poly(D(ex).A), poly(D(ex).B));
    const vals = [-5, -2, 0, 1, 3, 7, 11].map((x) => f(pevalQ(p, q(x))));
    const sign = p.length === 1 ? (vals[0] > 0 ? 'pos' : vals[0] < 0 ? 'neg' : 'zero') : vals.every((v) => v >= 0) ? 'dep' : '?';
    return sign === D(ex).sign ? null : `${sign} ≠ ${D(ex).sign}`;
  },
  'c05-modeliser': (ex) => { const { pa, pb, fee } = D(ex); let n = 0; while (!(fee + pb * n < pa * n)) n++; return f(A(ex).expect) === n ? null : `${n}`; },
};
