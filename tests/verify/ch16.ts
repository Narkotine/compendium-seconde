import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const ans = (ex: Exercise) => f(A(ex).expect);
const isPrime = (n: number) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

export const ch16: Record<string, Verifier> = {
  'c16-equiprobabilite': (ex) => {
    const d = D(ex);
    if (d.form === 'urn') { const N = d.r + d.v + d.b; return near(ans(ex), (d.ask === 'r' ? d.r : d.r + d.v) / N) ? null : 'urne'; }
    const st = ex.statement; const nums = [...st.matchAll(/\$(\d+)\$/g)].map((m) => Number(m[1])); const k = nums[nums.length - 1];
    const tests: [RegExp, (x: number) => boolean][] = [[/pair/, (x) => x % 2 === 0], [/multiple de/, (x) => x % k === 0], [/supérieur ou égal/, (x) => x >= k], [/strictement supérieur/, (x) => x > k], [/premier/, isPrime]];
    const t = tests.find(([r]) => r.test(st))!;
    const c = Array.from({ length: d.n }, (_, i) => i + 1).filter(t[1]).length;
    return near(ans(ex), c / d.n) ? null : 'dé';
  },
  'c16-reunion': (ex) => {
    const d = D(ex); const a = f(d.a), b = f(d.b), i = f(d.i);
    const exp = d.form === 'inter' ? i : d.form === 'union' ? a + b - i : 1 - (a + b - i);
    return near(ans(ex), exp) && a + b - i <= 1 + 1e-12 ? null : 'réunion';
  },
  'c16-cond-tableau': (ex) => {
    const { x, form } = D(ex); const N = x.flat().reduce((s: number, v: number) => s + v, 0);
    const exp = form === 'AB' ? x[0][0] / (x[0][0] + x[0][1]) : form === 'BA' ? x[0][0] / (x[0][0] + x[1][0]) : x[0][0] / N;
    return near(ans(ex), exp) ? null : 'conditionnelle';
  },
  'c16-arbre': (ex) => {
    const d = D(ex); const pA = f(d.pA), a = f(d.pBA), b = f(d.pBAb);
    const exp = d.form === 'AB' ? pA * a : d.form === 'AbB' ? (1 - pA) * b : pA * a + (1 - pA) * b;
    return near(ans(ex), exp) ? null : 'arbre';
  },
  'c16-branches': (ex) => {
    const d = D(ex); const v = A(ex).fields.map((x: any) => f(x.expect));
    return near(v[0] + f(d.pA), 1) && near(v[1] + f(d.pBA), 1) && near(v[2] + f(d.pBAb), 1) ? null : 'branches';
  },
  'c16-depistage': (ex) => {
    const { prev, se, sp } = D(ex); const pM = prev / 100; const pT = pM * se / 100 + (1 - pM) * (1 - sp / 100);
    return near(ans(ex), pM * se / 100 / pT) ? null : 'Bayes';
  },
};

/** Probabilité exacte d’une fonction essai() par énumération des tirages (randint) ou longueur (random). */
function exactProba(code: string): number {
  const ri = [...code.matchAll(/(\w) = randint\((\d+), (\d+)\)/g)].map((m) => ({ v: m[1], lo: +m[2], hi: +m[3] }));
  const ret = /return (.+)$/m.exec(code)![1];
  const rnd = /random\(\) < ([\d.]+)/.exec(ret);
  if (rnd) return Number(rnd[1]);
  const js = ret.replace(/==/g, '===');
  let fav = 0, tot = 0;
  const rec = (i: number, env: Record<string, number>) => {
    if (i === ri.length) { tot++; if (Function(...Object.keys(env), `return ${js}`)(...Object.values(env))) fav++; return; }
    for (let x = ri[i].lo; x <= ri[i].hi; x++) rec(i + 1, { ...env, [ri[i].v]: x });
  };
  rec(0, {});
  return fav / tot;
}
ch16['c16-grands-nombres'] = (ex) => {
  const d = D(ex);
  if (d.form === 'memoire') return near(ans(ex), d.coin ? 0.5 : 1 / 6) ? null : 'mémoire';
  return A(ex).options[A(ex).correct] === `$${String(Math.round(d.f10000 * 100) / 100).replace('.', '{,}')}$` ? null : 'estimation';
};
ch16['c16-simulation'] = (ex) => (near(ans(ex), exactProba(D(ex).code)) ? null : `simulation ${exactProba(D(ex).code)}`);
