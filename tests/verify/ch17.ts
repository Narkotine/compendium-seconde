import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const same = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

export const ch17: Record<string, Verifier> = {
  'c17-operations': (ex) => {
    const { n, A: a, B: b, op } = D(ex); const E = Array.from({ length: n }, (_, i) => i + 1);
    const inA = (x: number) => a.includes(x), inB = (x: number) => b.includes(x);
    const exp = E.filter((x) => (op === 'cap' ? inA(x) && inB(x) : op === 'cup' ? inA(x) || inB(x) : op === 'bar' ? !inA(x) : inA(x) && !inB(x)));
    return same(A(ex).expect.map(f), exp) ? null : 'opération';
  },
  'c17-cardinal': (ex) => {
    const d = D(ex); const v = f(A(ex).expect);
    if (d.form === 'prod') return v === d.e * d.p * (d.d || 1) ? null : 'produit';
    // vérification par construction explicite d’une population
    const pop = Array.from({ length: d.N }, (_, i) => ({ a: i < d.a, b: i >= d.a - d.i && i < d.a - d.i + d.b }));
    const both = pop.filter((p) => p.a && p.b).length, any = pop.filter((p) => p.a || p.b).length;
    if (both !== d.i) return 'construction';
    const exp = d.form === 'union' ? any : d.form === 'none' ? d.N - any : both;
    return v === exp ? null : 'cardinal';
  },
  'c17-appartenance': (ex) => {
    const { A: a, rows } = D(ex);
    for (let r = 0; r < rows.length; r++) {
      const s: string = rows[r][0]; let truth: boolean;
      let m: RegExpExecArray | null;
      if ((m = /^\$(-?\d+) \\in A\$$/.exec(s))) truth = a.includes(Number(m[1]));
      else if ((m = /^\$\\\{([-\d, ]+)\\\} \\subset A\$$/.exec(s))) truth = m[1].split(',').every((x) => a.includes(Number(x)));
      else if (/varnothing/.test(s)) truth = true;
      else if (/mathbb\{N\}/.test(s)) truth = a.every((x: number) => x >= 0);
      else truth = false; // écritures incorrectes (élément ⊂ ensemble, ensemble ∈ A)
      if ((A(ex).expect[r][0] === 0) !== truth) return `ligne ${s}`;
    }
    return null;
  },
  'c17-negation': (ex) => (A(ex).options[A(ex).correct] === D(ex).good ? null : 'négation'),
  'c17-implication': (ex) => {
    const { ask, P, Q, nP, nQ } = D(ex); const o: string = A(ex).options[A(ex).correct];
    return o === (ask === 'reciproque' ? `« si ${Q}, alors ${P} »` : `« si ${nQ}, alors ${nP} »`) ? null : 'implication';
  },
  'c17-contre-exemple': (ex) => {
    const { form, k, pa, pb } = D(ex); const x = f(A(ex).fields[0].expect);
    const ok = [x * x > k * k && x <= k, x < k && x * x >= k * k, x * x < k * x, Number.isInteger(x) && x % pa === 0 && x % pb === 0 && x % (pa * pb) !== 0, (x + k) ** 2 !== x * x + k * k, x * x === k * k && x !== k][form];
    return ok && A(ex).accept([A(ex).fields[0].expect]) ? null : 'contre-exemple';
  },
};

/** Ordre reconstitué = ordre canonique ; la conclusion commence par « Donc » ou « Dans tous les cas ». */
const proofCheck = (ex: any) => {
  const a = A(ex); const steps: string[] = D(ex).steps;
  if (a.order.map((i: number) => a.items[i]).join('\n') !== steps.join('\n')) return 'ordre';
  if (!/^(Donc|Dans tous les cas)/.test(steps[steps.length - 1])) return 'conclusion';
  return null;
};
ch17['c17-disjonction'] = (ex) => {
  const r = proofCheck(ex); if (r) return r;
  const st: string[] = D(ex).steps;
  return st.filter((x) => x.startsWith('Cas ')).length === 2 ? null : 'deux cas';
};
ch17['c17-absurde'] = (ex) => {
  const r = proofCheck(ex); if (r) return r;
  const d = D(ex);
  if (!d.steps[0].startsWith('Supposons')) return 'supposition';
  if (d.t <= 1 && !(d.m * d.m < d.k && d.k < (d.m + 1) ** 2)) return 'encadrement';
  return null;
};
