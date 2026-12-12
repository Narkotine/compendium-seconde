import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7;
const ans = (ex: Exercise) => f(A(ex).expect);
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
const rowT = (c: number[][], i: number) => sum(c[i]);
const colT = (c: number[][], j: number) => sum(c.map((r) => r[j]));

export const ch15: Record<string, Verifier> = {
  'c15-type-variable': (ex) => (A(ex).correct === D(ex).k ? null : 'nature'),
  'c15-completer': (ex) => {
    const { grid, hidden } = D(ex); const R = grid.length - 1, K = grid[0].length - 1;
    for (let i = 0; i <= R; i++) if (sum(grid[i].slice(0, K)) !== grid[i][K]) return 'ligne';
    for (let j = 0; j <= K; j++) if (sum(grid.slice(0, R).map((r: number[]) => r[j])) !== grid[R][j]) return 'colonne';
    return hidden.every(([i, j]: number[], k: number) => f(A(ex).fields[k].expect) === grid[i][j]) ? null : 'cases';
  },
  'c15-marginale': (ex) => { const { cells, byRow, idx } = D(ex); const N = sum(cells.flat()); return near(ans(ex), 100 * (byRow ? rowT(cells, idx) : colT(cells, idx)) / N) ? null : 'marginale'; },
  'c15-conditionnelle': (ex) => { const { cells, i, j, refRow } = D(ex); return near(ans(ex), 100 * cells[i][j] / (refRow ? rowT(cells, i) : colT(cells, j))) ? null : 'conditionnelle'; },
  'c15-formulation': (ex) => {
    const { form } = D(ex); const o: string = A(ex).options[A(ex).correct];
    const st = ex.statement; const a = /On note \$(\w)\$/.exec(st)![1], b = /et \$(\w)\$ celui/.exec(st)![1];
    const exp = [`f_{${a}}(${b})`, `f_{${b}}(${a})`, `f(${a} \\cap ${b})`, `f(${b})`, `f_{${a}}(${b})`][form];
    return o === `$${exp}$` ? null : `formulation ${o} ≠ ${exp}`;
  },
  'c15-comparer': (ex) => {
    const { cells, j } = D(ex); const fr = cells.map((r: number[], i: number) => r[j] / rowT(cells, i)); const best = fr.indexOf(Math.max(...fr));
    return A(ex).correct === best ? null : 'comparaison';
  },
};

ch15['c15-diagramme'] = (ex) => {
  const { form, pct, g, k, N } = D(ex);
  if (pct.some((r: number[]) => sum(r) !== 100)) return 'barres ≠ 100 %';
  if (form === 'read') return ans(ex) === pct[g][k] ? null : 'lecture';
  if (form === 'count') return ans(ex) === N * pct[g][k] / 100 ? null : 'effectif';
  const col = pct.map((r: number[]) => r[k]); return A(ex).correct === col.indexOf(Math.max(...col)) ? null : 'comparaison';
};
