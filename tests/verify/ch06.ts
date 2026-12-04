import type { Exercise } from '../../src/practice/engine/types';
import { q, eq } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const good = (ex: Exercise) => { const a = A(ex); return (a.options[a.correct] as string).replace(/\$/g, ''); };
/** Vecteur nommé « XY » → déplacement, à partir d’une table de points. */
export const ch06: Record<string, Verifier> = {
  'c06-translation': (ex) => {
    const { A: a, B: b, C: c, pts } = D(ex);
    const img = [c[0] + b[0] - a[0], c[1] + b[1] - a[1]];
    const name = Object.keys(pts).find((k) => pts[k][0] === img[0] && pts[k][1] === img[1]);
    return name && good(ex) === name ? null : `${name} ≠ ${good(ex)}`;
  },
  'c06-egalite': (ex) => {
    const { P, u } = D(ex);
    const m = /\\overrightarrow\{(\w)(\w)\}/.exec(good(ex));
    if (!m) return 'lecture';
    const d1 = [P[u[1]][0] - P[u[0]][0], P[u[1]][1] - P[u[0]][1]], d2 = [P[m[2]][0] - P[m[1]][0], P[m[2]][1] - P[m[1]][1]];
    const others = A(ex).options.filter((_: string, i: number) => i !== A(ex).correct).map((o: string) => /\\overrightarrow\{(\w)(\w)\}/.exec(o)!).map((mm: RegExpExecArray) => [P[mm[2]][0] - P[mm[1]][0], P[mm[2]][1] - P[mm[1]][1]]);
    if (others.some((o: number[]) => o[0] === d1[0] && o[1] === d1[1])) return 'un distracteur est aussi égal';
    return d1[0] === d2[0] && d1[1] === d2[1] ? null : 'pas égal';
  },
  'c06-chasles': (ex) => {
    // somme symbolique : chaque vecteur XY = Y - X ; on compte les points avec signes
    const { tex, res } = D(ex);
    const cnt: Record<string, number> = {};
    const re = /([+-]?)\s*\\overrightarrow\{(\w)(\w)\}/g; let m;
    while ((m = re.exec(tex))) { const s = m[1] === '-' ? -1 : 1; cnt[m[3]] = (cnt[m[3]] ?? 0) + s; cnt[m[2]] = (cnt[m[2]] ?? 0) - s; }
    const nz = Object.entries(cnt).filter(([, v]) => v !== 0);
    if (res === '0') return nz.length === 0 && good(ex) === '\\overrightarrow{0}' ? null : 'nul';
    const start = nz.find(([, v]) => v === -1)?.[0], end = nz.find(([, v]) => v === 1)?.[0];
    return nz.length === 2 && good(ex) === `\\overrightarrow{${start}${end}}` ? null : `${start}${end} ≠ ${good(ex)}`;
  },
  'c06-colineaire': (ex) => { const { a, b, c, d } = D(ex); const k = A(ex).expect; return eq(q(a * k.n, k.d), c) && eq(q(b * k.n, k.d), d) ? null : 'k'; },
  'c06-decomposer': (ex) => {
    const { u, v, w } = D(ex); const [x, y] = A(ex).fields.map((f: any) => f.expect.n / f.expect.d);
    return x * u[0] + y * v[0] === w[0] && x * u[1] + y * v[1] === w[1] ? null : 'combinaison';
  },
  'c06-milieu': (ex) => {
    const m = /^\$(\w)\$ est le milieu du segment \$\[(\w)(\w)\]\$ et \$(\w)\$/.exec(ex.statement);
    if (!m) return 'énoncé illisible';
    const P: Record<string, number[]> = { [m[2]]: [0, 0], [m[3]]: [2, 0], [m[1]]: [1, 0], [m[4]]: [5, 3] };
    const side = (s: string) => {
      let x = 0, y = 0; const re = /([+-]?)\s*(\\dfrac\{1\}\{2\}|2)?\\overrightarrow\{(\w)(\w)?\}/g; let t;
      while ((t = re.exec(s))) { if (!t[4]) continue; const k = (t[1] === '-' ? -1 : 1) * (t[2] === '2' ? 2 : t[2] ? 0.5 : 1); x += k * (P[t[4]][0] - P[t[3]][0]); y += k * (P[t[4]][1] - P[t[3]][1]); }
      return [x, y];
    };
    const a = A(ex);
    for (let i = 0; i < a.rows.length; i++) {
      const [l, r] = (a.rows[i] as string).replace(/\$/g, '').split('=');
      const L = side(l), R = side(r);
      const truth = Math.abs(L[0] - R[0]) < 1e-9 && Math.abs(L[1] - R[1]) < 1e-9;
      if (truth !== (a.expect[i][0] === 0)) return `ligne ${a.rows[i]}`;
    }
    return null;
  },
};
