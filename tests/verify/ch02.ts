import type { Exercise } from '../../src/practice/engine/types';
import { parseExpr, toPoly, pevalQ } from '../../src/practice/engine/poly';
import { q, eq } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const ans = (ex: Exercise) => ex.answer as any;
const bruteGcd = (a: number, b: number) => { let g = 1; for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) g = d; return g; };

export const ch02: Record<string, Verifier> = {
  'c02-multiples': (ex) => {
    const rows: string[] = D(ex).rows;
    const exp = ans(ex).expect.map((r: number[]) => r[0]);
    for (let i = 0; i < rows.length; i++) {
      const [a, b, f] = rows[i].split('|');
      const A = Number(a), B = Number(b);
      const truth = f === 'diviseur' ? B % A === 0 : A % B === 0;
      if ((truth ? 0 : 1) !== exp[i]) return `ligne ${rows[i]}`;
    }
    return null;
  },
  'c02-nb-diviseurs': (ex) => { const n = D(ex).n; let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0) c++; return eq(ans(ex).expect, q(c)) ? null : `${n} : ${c}`; },
  'c02-parite': (ex) => {
    const p = toPoly(parseExpr(D(ex).tex), 'n');
    const par = Array.from({ length: 8 }, (_, i) => Math.abs(pevalQ(p, q(i)).n) % 2);
    const want = par.every((x) => x === 0) ? 'pair' : par.every((x) => x === 1) ? 'impair' : 'depend';
    const a = ans(ex);
    const lab = a.options[a.correct] as string;
    const got = /pair$/.test(lab) && !/impair/.test(lab) ? 'pair' : /impair/.test(lab) ? 'impair' : 'depend';
    return got === want ? null : `${D(ex).tex} : ${want} ≠ ${got}`;
  },
  'c02-premier': (ex) => {
    const n = D(ex).n; let pr = n > 1; for (let d = 2; d < n; d++) if (n % d === 0) pr = false;
    const a = ans(ex); return /^Oui/.test(a.options[a.correct]) === pr ? null : `${n}`;
  },
  'c02-decomposer': (ex) => { const f = ans(ex).fields; const prod = [2, 3, 5, 7].reduce((s, p, i) => s * p ** f[i].expect.n, 1); return prod === D(ex).n ? null : `${prod} ≠ ${D(ex).n}`; },
  'c02-irreductible': (ex) => (eq(ans(ex).expect, q(D(ex).a, D(ex).b)) ? null : 'valeur'),
  'c02-probleme': (ex) => {
    const { a, b, mode } = D(ex);
    const g = bruteGcd(a, b);
    const want = mode === 'gcd' ? g : (a * b) / g;
    return eq(ans(ex).expect, q(want)) ? null : `${mode} ${a} ${b}`;
  },
};
