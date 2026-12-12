import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7;
const ans = (ex: Exercise) => f(A(ex).expect);
const fields = (ex: Exercise) => A(ex).fields.map((x: any) => f(x.expect));
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);

export const ch14: Record<string, Verifier> = {
  'c14-moyenne-ponderee': (ex) => { const { xs, ns } = D(ex); return near(ans(ex), sum(xs.map((x: number, i: number) => x * ns[i])) / sum(ns)) ? null : 'moyenne'; },
  'c14-mediane-quartiles': (ex) => {
    const s = [...D(ex).values].sort((a: number, b: number) => a - b); const N = s.length;
    // définition par proportions : plus petite valeur avec au moins p % des valeurs ≤ elle
    const qp = (p: number) => s.find((v) => s.filter((w) => w <= v).length >= p * N)!;
    const lower = s.filter((v, i) => i < N / 2), upper = s.filter((v, i) => i >= N / 2);
    const me = N % 2 ? s[(N - 1) / 2] : (lower[lower.length - 1] + upper[0]) / 2;
    const [a, b, c] = fields(ex);
    return near(a, me) && near(b, qp(0.25)) && near(c, qp(0.75)) ? null : `Me/Q1/Q3 ${a} ${b} ${c}`;
  },
  'c14-ecart-type': (ex) => { const xs: number[] = D(ex).xs; const m = sum(xs) / xs.length; return near(ans(ex), Math.sqrt(sum(xs.map((x) => (x - m) ** 2)) / xs.length)) ? null : 'écart type'; },
  'c14-transformation': (ex) => {
    const { a, b, m, s } = D(ex); const vals = [3, 7, 8, 12, 20]; // vérif. sur une série : propriété de x ↦ ax + b
    const t = vals.map((x) => f(a) * x + b); const mean = (v: number[]) => sum(v) / v.length; const sd = (v: number[]) => Math.sqrt(sum(v.map((x) => (x - mean(v)) ** 2)) / v.length);
    const ratio = sd(t) / sd(vals), shift = mean(t) - ratio * mean(vals);
    const [M, S] = fields(ex);
    return near(M, ratio * f(m) + shift) && near(S, ratio * f(s)) ? null : 'transformation';
  },
  'c14-ajout-valeur': (ex) => {
    const d = D(ex); const S = d.N * f(d.m);
    if (d.form === 'target') return near((S + ans(ex)) / (d.N + 1), f(d.M)) ? null : 'note visée';
    return near(ans(ex), d.form === 'add' ? (S + d.v) / (d.N + 1) : (S - d.v) / (d.N - 1)) ? null : 'nouvelle moyenne';
  },
  'c14-classes': (ex) => {
    const { bounds, ns, form } = D(ex); const N = sum(ns);
    if (form === 'mean') return near(ans(ex), sum(ns.map((n: number, i: number) => n * (bounds[i] + bounds[i + 1]) / 2)) / N) ? null : 'moyenne classes';
    let c = 0, i = 0; for (; i < ns.length; i++) { c += ns[i]; if (c >= N / 2) break; }
    const o: string = A(ex).options[A(ex).correct];
    return o.includes(`[${bounds[i]}\\,;${bounds[i + 1]}[`) ? null : 'classe médiane';
  },
};

const boxChecks: Record<string, Verifier> = {
  'c14-boite': (ex) => {
    const v: number[] = D(ex).v; const [a, b, c] = fields(ex);
    return v.every((x, i) => i === 0 || x > v[i - 1]) && a === v[2] && b === v[3] - v[1] && c === v[4] - v[0] ? null : 'boîte';
  },
  'c14-comparer': (ex) => {
    const d = D(ex); const a = A(ex);
    if (d.form === 'ms') { const homo = f(d.sA) < f(d.sB) ? 'A' : 'B'; return a.options[a.correct].startsWith(`La classe ${homo} a des résultats plus homogènes.`) ? null : 'homogénéité'; }
    const [A_, B_] = [d.A, d.B]; const iA = A_[3] - A_[1], iB = B_[3] - B_[1];
    // vérité de chaque affirmation, recalculée à partir des définitions
    const truth: Record<string, boolean> = { t1: true, t2: true, t3: true, t4: true, f1: false, f2: false, f3: false, f4: false, f5: false };
    if (iA === iB) return 'écarts égaux';
    const correctText: string = a.options[a.correct];
    const isTrue = truth[d.t] && !d.fs.some((x: string) => truth[x]);
    const expectT3 = `La série ${iA > iB ? 'A' : 'B'} a le plus grand écart interquartile.`;
    if (d.t === 't3' && correctText !== expectT3) return 't3';
    return isTrue ? null : 'affirmations';
  },
};
Object.assign(ch14, boxChecks);
