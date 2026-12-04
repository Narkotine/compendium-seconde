import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const two = (ex: Exercise, x: number, y: number) => { const fl = A(ex).fields; return near(f(fl[0].expect), x) && near(f(fl[1].expect), y) ? null : `attendu (${x} ; ${y})`; };

export const ch07: Record<string, Verifier> = {
  'c07-coord-vecteur': (ex) => { const { A: a, B: b } = D(ex); return two(ex, b[0] - a[0], b[1] - a[1]); },
  'c07-combinaison': (ex) => { const { u, v, k, l } = D(ex); return two(ex, k * u[0] + l * v[0], k * u[1] + l * v[1]); },
  'c07-parallelogramme': (ex) => {
    const { A: a, B: b, C: c } = D(ex); const fl = A(ex).fields; const d = [f(fl[0].expect), f(fl[1].expect)];
    // ABCD parallélogramme : diagonales [AC] et [BD] de même milieu
    return near(a[0] + c[0], b[0] + d[0]) && near(a[1] + c[1], b[1] + d[1]) ? null : 'milieux des diagonales';
  },
  'c07-distance': (ex) => {
    const { A: a, B: b, exact } = D(ex); const d2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
    return near(exact ? f(A(ex).expect) ** 2 : f(A(ex).expect), d2) ? null : 'distance';
  },
  'c07-milieu': (ex) => {
    const { A: a, B: b, sym } = D(ex); const fl = A(ex).fields; const p = [f(fl[0].expect), f(fl[1].expect)];
    return sym ? (near((a[0] + p[0]) / 2, b[0]) && near((a[1] + p[1]) / 2, b[1]) ? null : 'symétrique') : two(ex, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  },
  'c07-determinant': (ex) => { const { u, v } = D(ex); return near(f(A(ex).expect), u[0] * v[1] - u[1] * v[0]) ? null : 'det'; },
  'c07-colineaire-m': (ex) => { const { a, c, d } = D(ex); const m = f(A(ex).expect); return near(m * d - c * a, 0) ? null : 'm'; },
  'c07-alignes': (ex) => {
    const { A: a, B: b, C: c } = D(ex);
    // aire du triangle nulle ⇔ alignés (formule du lacet)
    const area = a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]);
    const said = (A(ex).options[A(ex).correct] as string).startsWith('Oui');
    return (area === 0) === said ? null : 'alignement';
  },
};
