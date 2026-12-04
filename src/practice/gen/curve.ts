/**
 * Courbes « lisibles » : nœuds à coordonnées entières, interpolation monotone entre deux nœuds
 * (pas de dépassement). Les extremums sont donc exactement aux nœuds, et une droite y = k ne
 * coupe la courbe qu’aux nœuds si aucun segment ne l’enjambe strictement.
 */
import { q } from '../engine/q';
import type { Rng } from '../engine/rng';
import { Fig } from '../engine/svg';
import { bounded, singleton, union, EMPTY, type RealSet } from '../engine/interval';

export interface Curve { xs: number[]; ys: number[] }

/** Marche aléatoire à pas entiers non nuls, bornée, avec au moins `turns` changements de sens. */
export function genCurve(rng: Rng, x0: number, x1: number, ylo = -4, yhi = 4, turns = 1): Curve {
  for (;;) {
    const xs: number[] = [], ys: number[] = [];
    let y = rng.int(ylo + 1, yhi - 1), dir = rng.chance(0.5) ? 1 : -1;
    for (let x = x0; x <= x1; x++) {
      xs.push(x); ys.push(y);
      if (rng.chance(0.3)) dir = -dir;
      const step = dir * rng.pick([1, 1, 2, 2, 3]);
      if (y + step > yhi || y + step < ylo) { dir = -dir; y = Math.max(ylo, Math.min(yhi, y + dir * rng.pick([1, 2]))); }
      else y += step;
    }
    let t = 0;
    for (let i = 1; i < ys.length - 1; i++) if ((ys[i] - ys[i - 1]) * (ys[i + 1] - ys[i]) < 0) t++;
    if (ys.some((v, i) => i > 0 && v === ys[i - 1])) continue;
    if (t >= turns && t <= turns + 2) return { xs, ys };
  }
}
/** Abscisses des extremums locaux (changements de sens), bornes comprises. */
export function turningIdx(c: Curve): number[] {
  const out = [0];
  for (let i = 1; i < c.ys.length - 1; i++) if ((c.ys[i] - c.ys[i - 1]) * (c.ys[i + 1] - c.ys[i]) < 0) out.push(i);
  out.push(c.ys.length - 1);
  return out;
}
/** La droite y = k ne coupe la courbe qu’en des nœuds, et la traverse franchement (pas de contact). */
export function cleanLevel(c: Curve, k: number): boolean {
  const { ys } = c;
  for (let i = 0; i + 1 < ys.length; i++) if ((ys[i] - k) * (ys[i + 1] - k) < 0) return false;
  for (let i = 1; i + 1 < ys.length; i++) if (ys[i] === k && (ys[i - 1] - k) * (ys[i + 1] - k) >= 0) return false;
  return true;
}
export const antecedents = (c: Curve, k: number) => c.xs.filter((_, i) => c.ys[i] === k);
/** { x : f(x) rel k } sur [x0 ; xn], pour un niveau « propre ». */
export function solveLevel(c: Curve, rel: '<' | '>' | '<=' | '>=', k: number): RealSet {
  const ok = (y: number) => (rel === '<' ? y < k : rel === '>' ? y > k : rel === '<=' ? y <= k : y >= k);
  const strictSide = (y: number) => (rel === '<' || rel === '<=' ? y < k : y > k);
  let S: RealSet = EMPTY;
  const { xs, ys } = c;
  for (let i = 0; i + 1 < xs.length; i++) {
    const inside = ys[i] !== k ? strictSide(ys[i]) : strictSide(ys[i + 1]);
    if (inside) S = union(S, bounded(q(xs[i]), q(xs[i + 1]), ok(ys[i]), ok(ys[i + 1])));
  }
  for (let i = 0; i < xs.length; i++) if (ok(ys[i])) S = union(S, singleton(q(xs[i])));
  return S;
}
export function curveFig(c: Curve, title: string, o: { label?: string; level?: number; mark?: boolean; ymin?: number; ymax?: number } = {}) {
  const xmin = Math.min(-1, c.xs[0] - 1), xmax = Math.max(1, c.xs[c.xs.length - 1] + 1);
  const f = new Fig({ xmin, xmax, ymin: o.ymin ?? -5, ymax: o.ymax ?? 5, unit: 26, title });
  if (o.level !== undefined) f.line(0, o.level, 'fg-level');
  f.curve(c.xs.map((x, i) => [x, c.ys[i]] as [number, number]), 'fg-curve', o.label ?? 'Cf');
  f.point(c.xs[0], c.ys[0], undefined, 'ne', 'fg-pt');
  f.point(c.xs[c.xs.length - 1], c.ys[c.ys.length - 1], undefined, 'ne', 'fg-pt');
  return f;
}

/**
 * Tableau de variations en TeX (array) : ligne des x, puis trois sous-lignes pour f
 * (valeurs hautes, flèches, valeurs basses). `xs`/`ys` : bornes et points de changement de sens.
 */
export function varTable(xs: (number | string)[], ys: (number | string)[], name = 'f'): string {
  const n = xs.length;
  const up = (i: number) => Number(ys[i + 1]) > Number(ys[i]);
  const high = (i: number) => (i === 0 ? !up(0) : i === n - 1 ? up(n - 2) : up(i - 1));
  const cols = 2 * n - 1;
  const rowX: string[] = [], top: string[] = [], mid: string[] = [], bot: string[] = [];
  for (let j = 0; j < cols; j++) {
    if (j % 2 === 0) {
      const i = j / 2;
      rowX.push(String(xs[i]));
      top.push(high(i) ? String(ys[i]) : '');
      bot.push(high(i) ? '' : String(ys[i]));
      mid.push('');
    } else {
      const i = (j - 1) / 2;
      rowX.push(''); top.push(''); bot.push('');
      mid.push(up(i) ? '\\nearrow' : '\\searrow');
    }
  }
  return `\\begin{array}{|c|${'c'.repeat(cols)}|}\\hline x & ${rowX.join(' & ')} \\\\ \\hline & ${top.join(' & ')} \\\\ ${name} & ${mid.join(' & ')} \\\\ & ${bot.join(' & ')} \\\\ \\hline\\end{array}`;
}
