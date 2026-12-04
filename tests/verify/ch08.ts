import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const nums = (ex: Exercise) => A(ex).fields.map((x: any) => f(x.expect)) as number[];
const opt = (ex: Exercise) => (A(ex).options[A(ex).correct] as string).replace(/\$|\\,/g, '');

export const ch08: Record<string, Verifier> = {
  'c08-vecteur-directeur': (ex) => {
    const { a, b, c } = D(ex); const [ux, uy] = nums(ex);
    // deux points de la droite, leur différence doit être colinéaire à u
    const p1 = b ? [0, -c / b] : [-c / a, 0], p2 = b ? [1, -(a + c) / b] : [-c / a, 1];
    const d = [p2[0] - p1[0], p2[1] - p1[1]];
    if (!near(d[0] * uy - d[1] * ux, 0) || (ux === 0 && uy === 0)) return 'non directeur';
    return A(ex).accept([{ n: 3 * ux, d: 1 }, { n: 3 * uy, d: 1 }]) && !A(ex).accept([{ n: uy, d: 1 }, { n: ux + 1, d: 1 }]) ? null : 'accept';
  },
  'c08-equation-reduite': (ex) => {
    const { A: a, B: b } = D(ex); const [m, p] = nums(ex);
    return near(m * a[0] + p, a[1]) && near(m * b[0] + p, b[1]) ? null : 'droite';
  },
  'c08-cartesienne': (ex) => {
    const { A: pa, u, a, b } = D(ex); const c = f(A(ex).expect);
    const pb = [pa[0] + u[0], pa[1] + u[1]];
    return near(a * pa[0] + b * pa[1] + c, 0) && near(a * pb[0] + b * pb[1] + c, 0) ? null : 'équation';
  },
  'c08-appartenance': (ex) => {
    const { a, b, c } = D(ex);
    const pts = (A(ex).options as string[]).map((o) => o.replace(/\$|\\,|[()]/g, '').split(';').map(Number));
    const on = pts.map((p) => a * p[0] + b * p[1] + c === 0);
    return on.filter(Boolean).length === 1 && on[A(ex).correct] ? null : 'appartenance';
  },
  'c08-lire-droite': (ex) => {
    const { P1, P2 } = D(ex); const [m, p] = nums(ex);
    return near(m * P1[0] + p, P1[1]) && near(m * P2[0] + p, P2[1]) ? null : 'lecture';
  },
  'c08-position': (ex) => {
    const { m, p, a, b, c } = D(ex);
    // d : m x − y + p = 0, coefficients (m, −1, p) ; d' : (a, b, c)
    const det = m * b - a * -1;
    const k = -b; // (a, b, c) = k (m, −1, p) ⇔ confondues
    const truth = det !== 0 ? 'Sécantes' : a === k * m && c === k * p ? 'Confondues' : 'Parallèles et distinctes';
    return truth === opt(ex) ? null : `${truth} ≠ ${opt(ex)}`;
  },
  'c08-systeme': (ex) => {
    const { l1, l2 } = D(ex); const [x, y] = nums(ex);
    return near(l1[0] * x + l1[1] * y, l1[2]) && near(l2[0] * x + l2[1] * y, l2[2]) ? null : 'système';
  },
};
