import type { Exercise } from '../../src/practice/engine/types';
import { parseExpr, toPoly, peq, pevalQ } from '../../src/practice/engine/poly';
import { q, eq } from '../../src/practice/engine/q';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const fromTex = (t: string) => toPoly(parseExpr(t.replace(/\\left|\\right/g, '').replace(/\^\{(\d+)\}/g, '^$1')), 'x');
const polyCheck: Verifier = (ex) => (peq(fromTex(D(ex).tex), A(ex).expect) ? null : `${D(ex).tex}`);
const GOOD: Record<string, RegExp> = {
  URI: /^\$I = \\dfrac\{U\}\{R\}\$$/, dvt: /^\$t = \\dfrac\{d\}\{v\}\$$/, per: /^\$\\ell = \\dfrac\{P\}\{2\} - L\$$/,
  cyl: /^\$h = \\dfrac\{V\}\{\\pi r\^2\}\$$/, Ec: /^\$m = \\dfrac\{2E\}\{v\^2\}\$$/,
};
export const ch04: Record<string, Verifier> = {
  'c04-developper': polyCheck,
  'c04-identites': polyCheck,
  'c04-factoriser-commun': (ex) => (D(ex).mode === 'mono' ? (peq(parseAndPoly(A(ex).plain), D(ex).expect) ? null : 'mono') : polyCheck(ex)),
  'c04-factoriser-identite': polyCheck,
  'c04-valeur-interdite': (ex) => { const { c, d, x0 } = D(ex); return eq(pevalQ([q(d), q(c)], x0), q(0)) && eq(A(ex).expect, x0) ? null : 'racine'; },
  'c04-isoler': (ex) => {
    const k: string = D(ex).key; const a = A(ex); const good: string = a.options[a.correct];
    if (GOOD[k]) return GOOD[k].test(good) ? null : good;
    const m = /^lin(\d)(\d)(\d+)$/.exec(k);
    if (m) return good === `$y = \\dfrac{${m[3]} - ${m[1]}x}{${m[2]}}$` ? null : good;
    const n = /^aff(\d)(\d)$/.exec(k);
    if (n) return good === `$x = \\dfrac{y + ${n[2]}}{${n[1]}}$` ? null : good;
    return 'clé inconnue';
  },
};
function parseAndPoly(s: string) { return toPoly(parseExpr(s), 'x'); }
