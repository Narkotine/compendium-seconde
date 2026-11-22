/**
 * Nombres rationnels exacts (numérateur / dénominateur entiers, fraction réduite).
 * On n’utilise jamais de flottant pour une réponse ou une comparaison d’égalité.
 */
export interface Q {
  readonly n: number;
  readonly d: number;
}

export const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export function q(n: number, d = 1): Q {
  if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error(`q(${n}, ${d}) : entiers attendus`);
  if (d === 0) throw new Error('q : dénominateur nul');
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) throw new Error('q : dépassement');
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
export const ZERO = q(0);
export const ONE = q(1);

export const add = (a: Q, b: Q) => q(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a: Q, b: Q) => q(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
export const divQ = (a: Q, b: Q) => {
  if (b.n === 0) throw new Error('division par zéro');
  return q(a.n * b.d, a.d * b.n);
};
export const neg = (a: Q) => q(-a.n, a.d);
export const absQ = (a: Q) => q(Math.abs(a.n), a.d);
export const eq = (a: Q, b: Q) => a.n === b.n && a.d === b.d;
export const cmp = (a: Q, b: Q) => Math.sign(a.n * b.d - b.n * a.d) as -1 | 0 | 1;
export const isZero = (a: Q) => a.n === 0;
export const isInt = (a: Q) => a.d === 1;

/** Le dénominateur réduit est de la forme 2^a·5^b. */
export function isDecimal(a: Q) {
  let d = a.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  return d === 1;
}

/** Nombre minimal de chiffres après la virgule, ou Infinity. */
export function decimals(a: Q) {
  if (!isDecimal(a)) return Infinity;
  let k = 0;
  let p = 1;
  while ((a.n * p) % a.d !== 0) {
    k++;
    p *= 10;
    if (k > 12) return Infinity;
  }
  return k;
}

/** Racine carrée exacte si c’est un carré parfait, sinon null. */
export function sqrtQ(a: Q): Q | null {
  if (a.n < 0) return null;
  const rn = Math.round(Math.sqrt(a.n)), rd = Math.round(Math.sqrt(a.d));
  return rn * rn === a.n && rd * rd === a.d ? q(rn, rd) : null;
}

/** Décimal écrit avec un point ou une virgule (« -2,75 »). Pas de zéro inutile exigé à la lecture. */
export function fromDecimalString(s: string): Q | null {
  const m = /^([+-]?)(\d*)(?:[.,](\d*))?$/.exec(s.trim());
  if (!m || (m[2] === '' && !m[3])) return null;
  const frac = m[3] ?? '';
  if (frac.length > 8 || (m[2] ?? '').length > 10) return null;
  const n = Number((m[2] || '0') + frac) * (m[1] === '-' ? -1 : 1);
  if (!Number.isSafeInteger(n)) return null;
  return q(n, 10 ** frac.length);
}

/** Lecture d’un nombre : entier, décimal (virgule ou point) ou fraction a/b. */
export function parseQ(s: string): Q | null {
  const t = s.trim().replace(/\s/g, '').replace(/−/g, '-');
  if (!t) return null;
  const frac = t.match(/^([+-]?\d+)\/([+-]?\d+)$/);
  if (frac) {
    const n = Number(frac[1]), d = Number(frac[2]);
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) return null;
    return q(n, d);
  }
  return fromDecimalString(t);
}

/** TeX d’un rationnel : entier, décimal à virgule s’il est court, sinon fraction. */
export function texQ(a: Q): string {
  const sign = a.n < 0 ? '-' : '';
  const n = Math.abs(a.n);
  if (a.d === 1) return sign + String(n);
  const k = decimals(a);
  if (k !== Infinity && k <= 3) {
    const scaled = (n * 10 ** k) / a.d;
    let s = String(scaled);
    if (k > 0) {
      s = s.padStart(k + 1, '0');
      const i = s.length - k;
      return `${sign}${s.slice(0, i)}{,}${s.slice(i)}`;
    }
    return sign + s;
  }
  return `${sign}\\dfrac{${n}}{${a.d}}`;
}

/** Écriture claire pour un champ de saisie (virgule française, pas de zéro inutile). */
export function plainQ(a: Q): string {
  const sign = a.n < 0 ? '-' : '';
  const n = Math.abs(a.n);
  if (a.d === 1) return sign + String(n);
  const k = decimals(a);
  if (k !== Infinity && k <= 3) {
    const scaled = (n * 10 ** k) / a.d;
    let s = String(scaled);
    s = s.padStart(k + 1, '0');
    return `${sign}${s.slice(0, s.length - k)},${s.slice(s.length - k)}`;
  }
  return `${sign}${n}/${a.d}`;
}
