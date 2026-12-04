import type { Exercise } from '../../src/practice/engine/types';
import { setContains } from '../../src/practice/engine/interval';
import { q } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
/** Fonction affine par morceaux passant par les points du tableau : un représentant concret. */
const pw = (xs: number[], ys: number[], x: number) => { let i = 0; while (i < xs.length - 2 && x > xs[i + 1]) i++; return ys[i] + (x - xs[i]) * (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]); };

export const ch10: Record<string, Verifier> = {
  'c10-sens-courbe': (ex) => {
    const { xs, ys } = D(ex); const a = A(ex);
    for (let r = 0; r < a.rows.length; r++) {
      const m = /\[(-?\d+)\\,;(-?\d+)\]/.exec(a.rows[r])!; const lo = +m[1], hi = +m[2];
      const seg = xs.map((x: number, i: number) => [x, ys[i]]).filter((p: number[]) => p[0] >= lo && p[0] <= hi);
      const inc = seg.every((p: number[], i: number) => i === 0 || p[1] > seg[i - 1][1]);
      const dec = seg.every((p: number[], i: number) => i === 0 || p[1] < seg[i - 1][1]);
      if (!(inc ? a.expect[r][0] === 0 : dec ? a.expect[r][0] === 1 : false)) return `ligne ${r}`;
    }
    const covered = a.rows.length;
    return covered >= 3 ? null : 'trop peu d’intervalles';
  },
  'c10-extremum': (ex) => {
    const { xs, ys, isMax } = D(ex); const [v, x] = A(ex).fields.map((fl: any) => f(fl.expect));
    let best = isMax ? -Infinity : Infinity, at = NaN;
    for (let k = xs[0] * 4; k <= xs[xs.length - 1] * 4; k++) { const y = pw(xs, ys, k / 4); if (isMax ? y > best : y < best) { best = y; at = k / 4; } }
    return Math.abs(best - v) < 1e-9 && at === x ? null : `attendu ${best} en ${at}`;
  },
  'c10-comparer': (ex) => {
    const { xs, ys, a, b, res } = D(ex);
    const sameSeg = xs.some((x: number, i: number) => i + 1 < xs.length && a >= x && b <= xs[i + 1]);
    if (!sameSeg) return res === '?' ? null : 'devrait être indécidable';
    const ya = pw(xs, ys, a), yb = pw(xs, ys, b);
    return (ya < yb ? '<' : '>') === res ? null : 'comparaison';
  },
  'c10-nb-solutions': (ex) => {
    const { xs, ys, k } = D(ex); let n = 0;
    for (let t = xs[0] * 16; t < xs[xs.length - 1] * 16; t++) { const y1 = pw(xs, ys, t / 16) - k, y2 = pw(xs, ys, (t + 1) / 16) - k; if (y1 === 0 || y1 * y2 < 0) n++; }
    return n === f(A(ex).expect) ? null : `compté ${n}`;
  },
  'c10-ordonner': (ex) => {
    const { vals, up } = D(ex); const g = (x: number) => (up ? 2 * x + 1 : -3 * x); // représentants strictement monotones
    const got = A(ex).order.map((i: number) => g(vals[i]));
    return got.every((y: number, i: number) => i === 0 || y > got[i - 1]) ? null : 'ordre';
  },
  'c10-encadrer': (ex) => {
    const { xs, ys, i } = D(ex); const S = A(ex).expect;
    for (let t = xs[i] * 8; t <= xs[i + 1] * 8; t++) { const y = pw(xs, ys, t / 8); if (!setContains(S, q(Math.round(y * 8), 8)) && Number.isInteger(y * 8)) return `f(${t / 8}) = ${y} hors`; }
    const lo = Math.min(ys[i], ys[i + 1]), hi = Math.max(ys[i], ys[i + 1]);
    return setContains(S, q(lo)) && setContains(S, q(hi)) && !setContains(S, q(lo * 8 - 1, 8)) && !setContains(S, q(hi * 8 + 1, 8)) ? null : 'bornes';
  },
};
