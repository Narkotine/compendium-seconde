import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const close = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
/** Évaluation flottante d’un TeX simple (racines, fractions, puissances, produits). */
export function evalTex(t: string): number {
  let s = t.replace(/\\left|\\right/g, '').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\{,\}/g, '.');
  for (let i = 0; i < 6; i++) s = s.replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]+)\}/g, 'Math.sqrt($1)');
  s = s.replace(/\^\{?(\d+)\}?/g, '**$1').replace(/(\d)\s*Math/g, '$1*Math').replace(/\)\s*\(/g, ')*(').replace(/(\d)\s*\(/g, '$1*(');
  return Function(`return (${s});`)();
}

export const ch03: Record<string, Verifier> = {
  'c03-puissances': (ex) => {
    const { form, m, n, p } = D(ex);
    const k = form === 'prod' ? m + n : form === 'quot' ? m - n : form === 'pow' ? m * n : m + n - p;
    return f(A(ex).expect) === k ? null : `${form} ${k}`;
  },
  'c03-scientifique': (ex) => {
    const [a, e] = A(ex).fields.map((x: any) => x.expect);
    const av = Math.abs(f(a));
    if (!(av >= 1 && av < 10)) return `mantisse ${av}`;
    return close(f(a) * 10 ** f(e), f(D(ex).value)) ? null : 'valeur';
  },
  'c03-racine-simplifier': (ex) => {
    const [a, b] = A(ex).fields.map((x: any) => f(x.expect));
    if (a * a * b !== D(ex).n) return 'produit';
    for (let k = 2; k * k <= b; k++) if (b % (k * k) === 0) return `${b} pas sans carré`;
    return null;
  },
  'c03-racine-calcul': (ex) => (close(evalTex(D(ex).tex), f(A(ex).expect)) ? null : `${D(ex).tex} ≈ ${evalTex(D(ex).tex)}`),
  'c03-fractions': (ex) => {
    const { op, a, b, c } = D(ex);
    const v = op === 'somme' ? f(a) + f(b) : op === 'prio' ? f(a) - f(b) * f(c) : (f(a) + f(b)) / f(c);
    return close(v, f(A(ex).expect)) ? null : `${op}`;
  },
  'c03-developper-racines': (ex) => {
    const { a, b, s, conj } = D(ex);
    const r = Math.sqrt(b);
    const v = conj ? (a + r) * (a - r) : (a + s * r) ** 2;
    const [p, qq] = A(ex).fields.map((x: any) => f(x.expect));
    return close(v, p + qq * r) ? null : 'valeur';
  },
};
