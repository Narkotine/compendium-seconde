import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;

/** Mini-interpréteur des affectations « v = expr » (a, b, entiers, + - *). */
function runAssign(code: string): Record<string, number> {
  const env: Record<string, number> = {};
  for (const line of code.split('\n')) {
    const m = /^(\w+) = (.+)$/.exec(line.trim()); if (!m) throw new Error(line);
    const expr = m[2].replace(/\b([ab])\b/g, (_, v) => `(${env[v]})`);
    if (!/^[-\d\s+*()]+$/.test(expr)) throw new Error(expr);
    env[m[1]] = Function(`return ${expr}`)() as number;
  }
  return env;
}

export const ch18: Record<string, Verifier> = {
  'c18-affectations': (ex) => { const e = runAssign(ex.code!); const [a, b] = A(ex).fields.map((x: any) => f(x.expect)); return e.a === a && e.b === b ? null : 'affectations'; },
  'c18-conditionnelle': (ex) => {
    const d = D(ex);
    if (d.multi) { const g = (a: number, b: number) => ((d.strict ? a > b : a >= b) ? a - b : d.k * a + b); return f(A(ex).expect) === g(d.p, d.r) ? null : 'g(a, b)'; } const x = d.x; const lt = (op: string, s: number) => (op === '<' ? x < s : x <= s);
    const v = d.trap ? (x >= d.s1 ? d.k1 * x : x >= d.s2 ? x + d.c2 : x * x - d.k3) : lt(d.op1, d.s1) ? d.k1 * x : lt(d.op2, d.s2) ? x + d.c2 : x * x - d.k3;
    return f(A(ex).expect) === v ? null : 'branche';
  },
  'c18-for': (ex) => {
    const { s0, from, to, body: kind, k } = D(ex); let s = s0;
    for (let i = from; i < to; i++) s = kind === 0 ? s + i : kind === 1 ? s + k * i : kind === 2 ? s + i * i : s * k;
    return f(A(ex).expect) === s ? null : 'for';
  },
  'c18-while': (ex) => {
    const { u0, r, mult, M, op } = D(ex); let u = u0, n = 0;
    while (op === '<' ? u < M : u <= M) { u = mult ? r * u : u + r; n++; }
    const [gn, gu] = A(ex).fields.map((x: any) => f(x.expect));
    return gn === n && gu === u ? null : 'while';
  },
  'c18-completer': (ex) => (A(ex).options[A(ex).correct] === D(ex).good ? null : 'compléter'),
  'c18-ordonner': (ex) => {
    const lines: string[] = D(ex).lines; const a = A(ex);
    const got = a.order.map((i: number) => a.items[i].slice(1, -1));
    if (got.join('\n') !== lines.join('\n')) return 'ordre';
    // structure : def en tête, return en dernier, indentation croissante d’au plus un niveau
    const lvl = (l: string) => (l.match(/^\u00a0*/)![0].length) / 4;
    if (!lines[0].startsWith('def ') || !lines[lines.length - 1].trim().startsWith('return')) return 'structure';
    for (let i = 1; i < lines.length; i++) if (lvl(lines[i]) > lvl(lines[i - 1]) + 1) return 'indentation';
    return null;
  },
  'c18-hasard': (ex) => {
    const d = D(ex); const a = A(ex);
    if (d.form === 0) return f(a.expect) === d.b - d.a + 1 ? null : 'randint';
    if (d.form === 1) return f(a.fields[0].expect) === d.c && f(a.fields[1].expect) === d.c + d.k - 1 ? null : 'random';
    return a.options[a.correct].startsWith('la fréquence') ? null : 'fréquence';
  },
  'c18-machine': (ex) => {
    const d = D(ex); const a = A(ex);
    if (d.form === 0) return d.a / 10 + d.b / 10 !== (d.a + d.b) / 10 && a.options[a.correct] === '`False`' ? null : 'flottants';
    if (d.form === 1) return a.options[a.correct].includes('abs(') ? null : 'tolérance';
    const v = d.op === '/' ? d.a / d.b : d.op === '//' ? Math.floor(d.a / d.b) : d.op === '%' ? d.a % d.b : d.a ** d.b;
    return Math.abs(f(a.expect) - v) < 1e-12 ? null : 'opérateur';
  },
};
