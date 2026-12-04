/**
 * Polynômes d’une variable à coefficients rationnels exacts (indice = degré),
 * lecture d’une expression saisie et contrôle de sa forme (développée, factorisée).
 */
import { type Q, q, add, sub, mul, divQ, neg, eq, isZero, texQ, plainQ, ZERO, ONE } from './q';

export type Poly = Q[];

export function trim(p: Poly): Poly {
  const r = [...p];
  while (r.length > 1 && isZero(r[r.length - 1])) r.pop();
  return r.length ? r : [ZERO];
}
export const P = (...c: (number | Q)[]): Poly => trim(c.map((x) => (typeof x === 'number' ? q(x) : x)));
export const deg = (p: Poly) => { const t = trim(p); return t.length === 1 && isZero(t[0]) ? -Infinity : t.length - 1; };
export function padd(a: Poly, b: Poly): Poly {
  const n = Math.max(a.length, b.length);
  return trim(Array.from({ length: n }, (_, i) => add(a[i] ?? ZERO, b[i] ?? ZERO)));
}
export const pneg = (a: Poly) => a.map(neg);
export const psub = (a: Poly, b: Poly) => padd(a, pneg(b));
export function pmul(a: Poly, b: Poly): Poly {
  const r: Q[] = Array.from({ length: a.length + b.length - 1 }, () => ZERO);
  a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = add(r[i + j], mul(x, y)); }));
  return trim(r);
}
export const pscale = (a: Poly, k: Q) => trim(a.map((x) => mul(x, k)));
export function ppow(a: Poly, n: number): Poly {
  let r: Poly = [ONE];
  for (let i = 0; i < n; i++) r = pmul(r, a);
  return r;
}
export function peq(a: Poly, b: Poly) {
  const x = trim(a), y = trim(b);
  return x.length === y.length && x.every((c, i) => eq(c, y[i]));
}
export function pevalQ(a: Poly, x: Q): Q {
  let r = ZERO;
  for (let i = a.length - 1; i >= 0; i--) r = add(mul(r, x), a[i]);
  return r;
}
export const pkey = (a: Poly) => trim(a).map((c) => `${c.n}/${c.d}`).join(',');

/** TeX d’un polynôme, du plus haut degré au plus bas (« 2x^2 - 3x + 1 »). */
export function texPoly(p: Poly, v = 'x', plain = false): string {
  const t = trim(p);
  const out: string[] = [];
  for (let i = t.length - 1; i >= 0; i--) {
    const c = t[i];
    if (isZero(c) && t.length > 1) continue;
    const negc = c.n < 0;
    const a = negc ? neg(c) : c;
    const one = eq(a, ONE);
    const num = plain ? plainQ(a) : texQ(a);
    const pw = i === 0 ? '' : i === 1 ? v : plain ? `${v}^${i}` : `${v}^{${i}}`;
    const body = i === 0 ? num : one ? pw : plain && a.d !== 1 && !num.includes(',') ? `(${num})${pw}` : `${num}${pw}`;
    if (!out.length) out.push((negc ? '-' : '') + body);
    else out.push(negc ? ` - ${body}` : ` + ${body}`);
  }
  return out.join('') || '0';
}
export const plainPoly = (p: Poly, v = 'x') => texPoly(p, v, true);

/** TeX d’un facteur affine ax + b, entre parenthèses si demandé. */
export function texLin(a: number | Q, b: number | Q, v = 'x', paren = false) {
  const s = texPoly(P(b, a), v);
  return paren ? `(${s})` : s;
}

// ------------------------------------------------------------------ lecture
type Tok = { t: 'num'; v: Q } | { t: 'var'; v: string } | { t: 'op'; v: string };
export type Node =
  | { t: 'num'; v: Q }
  | { t: 'var'; v: string }
  | { t: 'neg'; a: Node }
  | { t: 'add' | 'sub' | 'mul' | 'div'; a: Node; b: Node }
  | { t: 'pow'; a: Node; n: number }
  | { t: 'par'; a: Node };

export class ParseError extends Error {}

function tokenize(src: string): Tok[] {
  const s = src.replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3');
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    const m = /^\d+(?:[.,]\d+)?/.exec(s.slice(i));
    if (m) {
      const [ip, fp = ''] = m[0].replace(',', '.').split('.');
      out.push({ t: 'num', v: q(Number(ip + fp), 10 ** fp.length) });
      i += m[0].length;
    } else if (/[a-zA-Z]/.test(c)) { out.push({ t: 'var', v: c }); i++; }
    else if ('+-*/^()'.includes(c)) { out.push({ t: 'op', v: c }); i++; }
    else throw new ParseError(`Caractère inattendu : « ${c} ».`);
  }
  return out;
}

export function parseExpr(src: string): Node {
  const toks = tokenize(src);
  if (!toks.length) throw new ParseError('Expression vide.');
  let k = 0;
  const peek = () => toks[k];
  const isOp = (v: string) => peek()?.t === 'op' && peek()!.v === v;
  function expr(): Node {
    let a = term();
    while (isOp('+') || isOp('-')) {
      const op = (toks[k++] as { v: string }).v;
      const b = term();
      a = { t: op === '+' ? 'add' : 'sub', a, b };
    }
    return a;
  }
  function term(): Node {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = (toks[k++] as { v: string }).v;
        a = { t: op === '*' ? 'mul' : 'div', a, b: unary() };
      } else if (peek() && (peek()!.t === 'var' || isOp('('))) {
        a = { t: 'mul', a, b: power() };
      } else if (peek()?.t === 'num' && (a.t === 'par' || a.t === 'var' || a.t === 'pow')) {
        throw new ParseError('Écris le nombre avant la lettre ou la parenthèse (par exemple 3x et non x3).');
      } else return a;
    }
  }
  function unary(): Node {
    if (isOp('-')) { k++; return { t: 'neg', a: unary() }; }
    if (isOp('+')) { k++; return unary(); }
    return power();
  }
  function power(): Node {
    const a = atom();
    if (isOp('^')) {
      k++;
      const t = peek();
      if (!t || t.t !== 'num' || t.v.d !== 1 || t.v.n > 9) throw new ParseError('Après ^, un exposant entier (par exemple x^2).');
      k++;
      return { t: 'pow', a, n: t.v.n };
    }
    return a;
  }
  function atom(): Node {
    const t = peek();
    if (!t) throw new ParseError('Expression incomplète.');
    if (t.t === 'num') { k++; return { t: 'num', v: t.v }; }
    if (t.t === 'var') { k++; return { t: 'var', v: t.v }; }
    if (t.v === '(') {
      k++;
      const a = expr();
      if (!isOp(')')) throw new ParseError('Une parenthèse n’est pas refermée.');
      k++;
      return { t: 'par', a };
    }
    throw new ParseError(`Symbole mal placé : « ${t.v} ».`);
  }
  const r = expr();
  if (k < toks.length) throw new ParseError(isOp(')') ? 'Une parenthèse fermante est en trop.' : 'Expression mal formée.');
  return r;
}

export function toPoly(n: Node, v: string): Poly {
  switch (n.t) {
    case 'num': return [n.v];
    case 'var':
      if (n.v !== v) throw new ParseError(`Utilise la lettre ${v} (pas ${n.v}).`);
      return [ZERO, ONE];
    case 'neg': return pneg(toPoly(n.a, v));
    case 'par': return toPoly(n.a, v);
    case 'add': return padd(toPoly(n.a, v), toPoly(n.b, v));
    case 'sub': return psub(toPoly(n.a, v), toPoly(n.b, v));
    case 'mul': return pmul(toPoly(n.a, v), toPoly(n.b, v));
    case 'pow': return ppow(toPoly(n.a, v), n.n);
    case 'div': {
      const d = trim(toPoly(n.b, v));
      if (d.length !== 1) throw new ParseError('On ne divise que par un nombre ici.');
      if (isZero(d[0])) throw new ParseError('Division par zéro.');
      return pscale(toPoly(n.a, v), divQ(ONE, d[0]));
    }
  }
}

const strip = (n: Node): Node => (n.t === 'par' ? strip(n.a) : n);
const hasSum = (n: Node): boolean => {
  if (n.t === 'add' || n.t === 'sub') return true;
  if (n.t === 'num' || n.t === 'var') return false;
  if (n.t === 'pow') return hasSum(n.a);
  if (n.t === 'neg' || n.t === 'par') return hasSum(n.a);
  return hasSum(n.a) || hasSum(n.b);
};

/** Termes d’une somme (signes absorbés). */
function terms(n: Node): Node[] {
  const s = strip(n);
  if (s.t === 'add' || s.t === 'sub') return [...terms(s.a), ...terms(s.b)];
  if (s.t === 'neg' && (strip(s.a).t === 'add' || strip(s.a).t === 'sub')) return [s];
  return [s];
}

/** Forme développée réduite : une somme de monômes, au plus un par degré. */
export function isDeveloped(n: Node, v: string): boolean {
  const ts = terms(n);
  const degs = new Set<number>();
  for (const t of ts) {
    if (hasSum(t)) return false;
    const p = toPoly(t, v);
    const nz = p.map((c, i) => (isZero(c) ? -1 : i)).filter((i) => i >= 0);
    if (nz.length > 1) return false;
    const d = nz[0] ?? 0;
    if (degs.has(d)) return false;
    degs.add(d);
  }
  return true;
}

/** Facteurs d’un produit (puissances entières déroulées). */
function factors(n: Node): Node[] {
  const s = strip(n);
  if (s.t === 'neg') return factors(s.a);
  if (s.t === 'mul') return [...factors(s.a), ...factors(s.b)];
  if (s.t === 'pow') return Array.from({ length: s.n }, () => s.a);
  return [s];
}

/** Forme factorisée : produit dont les facteurs non constants ont les degrés attendus. */
export function factorDegrees(n: Node, v: string): number[] | null {
  const fs = factors(n);
  const ds: number[] = [];
  for (const f of fs) {
    const p = toPoly(f, v);
    const d = deg(p);
    if (d >= 1) {
      if (!isDeveloped(f, v)) return null;
      ds.push(d);
    } else if (hasSum(f)) {
      // facteur constant écrit comme une somme : accepté (rare)
    }
  }
  return ds.sort((a, b) => a - b);
}
