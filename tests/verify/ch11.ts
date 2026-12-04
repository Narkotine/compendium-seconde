import type { Exercise } from '../../src/practice/engine/types';
import { setContains } from '../../src/practice/engine/interval';
import { q } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
/** TeX simple → fonction JS (fractions, multiplications implicites). */
function texFn(tex: string): (x: number) => number {
  let s = tex.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
  s = s.replace(/(\d)\s*([x(])/g, '$1*$2').replace(/\)\s*\(/g, ')*(').replace(/-\s*\(/g, '-1*(');
  return new Function('x', `return ${s};`) as (x: number) => number;
}
const ORDER = ['croissante', 'décroissante', 'constante'];
const expr = (F: number[][], quot: boolean) => (x: number) => (quot ? (F[0][0] * x + F[0][1]) / (F[1][0] * x + F[1][1]) : (F[0][0] * x + F[0][1]) * (F[1][0] * x + F[1][1]));

export const ch11: Record<string, Verifier> = {
  'c11-taux': (ex) => { const { a, b, fa, fb } = D(ex); const [m, p] = A(ex).fields.map((x: any) => f(x.expect)); return near(m * a + p, f(fa)) && near(m * b + p, f(fb)) ? null : 'affine'; },
  'c11-sens': (ex) => {
    const g = texFn(D(ex).tex); const d = g(1) - g(0);
    const truth = d > 1e-12 ? 0 : d < -1e-12 ? 1 : 2;
    return ORDER[truth] === A(ex).options[A(ex).correct] ? null : `${ORDER[truth]} attendu`;
  },
  'c11-signe-affine': (ex) => {
    const { a, b } = D(ex); const r = -b / a; const e = A(ex).expect[0];
    const s = (x: number) => (a * x + b > 0 ? 0 : 1);
    return s(r - 0.25) === e[0] && s(r + 0.25) === e[1] ? null : 'signes';
  },
  'c11-tableau-signes': (ex) => {
    const { F, quot } = D(ex); const e = A(ex).expect;
    const rs = F.map((g: number[]) => -g[1] / g[0]).sort((u: number, v: number) => u - v);
    const pts = [rs[0] - 0.5, (rs[0] + rs[1]) / 2, rs[1] + 0.5];
    const s = (v: number) => (v > 0 ? 0 : 1);
    for (let c = 0; c < 3; c++) {
      const x = pts[c];
      if (s(F[0][0] * x + F[0][1]) !== e[0][c] || s(F[1][0] * x + F[1][1]) !== e[1][c] || s(expr(F, quot)(x)) !== e[2][c]) return `colonne ${c}`;
    }
    return null;
  },
  'c11-inequation': (ex) => {
    const { F, quot, rel } = D(ex); const S = A(ex).expect; const g = expr(F, quot);
    for (let n = -80 * 8; n <= 80 * 8; n++) {
      const x = n / 8; const y = g(x);
      const defined = Number.isFinite(y);
      const ok = defined && (rel === '<' ? y < -1e-12 : rel === '>' ? y > 1e-12 : rel === '<=' ? y <= 1e-12 : y >= -1e-12);
      if (setContains(S, q(n, 8)) !== ok) return `x = ${x}`;
    }
    return null;
  },
};
