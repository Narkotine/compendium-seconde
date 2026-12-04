/** Outils communs aux générateurs des chapitres 02 à 18. */
import { type Q, q, texQ } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { Answer, CourseLink, Mistake, Rich } from '../engine/types';

export const linkTo = (slug: string) => (id: string, label: string): CourseLink => ({ href: `#/ch/${slug}/${id}`, label });

/** « + 3 », « - 3 » pour écrire un terme après un autre (TeX). */
export function sg(n: number | Q, first = false): string {
  const v = typeof n === 'number' ? q(n) : n;
  const neg = v.n < 0;
  const a = texQ(neg ? q(-v.n, v.d) : v);
  if (first) return (neg ? '-' : '') + a;
  return neg ? ` - ${a}` : ` + ${a}`;
}
/** Coefficient devant une lettre : 1 → « », -1 → « - », 3 → « 3 » ; avec signe si `lead` est faux. */
export function cf(n: number, v: string, first = false): string {
  if (n === 0) return '';
  const a = Math.abs(n);
  const body = (a === 1 ? '' : String(a)) + v;
  if (first) return (n < 0 ? '-' : '') + body;
  return n < 0 ? ` - ${body}` : ` + ${body}`;
}
/** Nombre entre parenthèses s’il est négatif. */
export const par = (n: number | Q) => {
  const v = typeof n === 'number' ? q(n) : n;
  return v.n < 0 ? `(${texQ(v)})` : texQ(v);
};
export const tq = (n: number | Q) => texQ(typeof n === 'number' ? q(n) : n);

/** QCM : mélange, dédoublonne, et associe les messages d’erreur aux bonnes positions. */
export function mcq(rng: Rng, correct: Rich, wrong: { o: Rich; msg?: Rich }[], opts: { shuffle?: boolean; attempts?: 1 | 2; order?: Rich[] } = {}): { answer: Answer; mistakes: Mistake[] } {
  const seen = new Set<string>([correct]);
  const ws = wrong.filter((w) => (seen.has(w.o) ? false : (seen.add(w.o), true)));
  const all = [{ o: correct, ok: true, msg: undefined as Rich | undefined }, ...ws.map((w) => ({ o: w.o, ok: false, msg: w.msg }))];
  const order = opts.order ? [...all].sort((a, b) => opts.order!.indexOf(a.o) - opts.order!.indexOf(b.o)) : opts.shuffle === false ? all : rng.shuffle(all);
  const mistakes: Mistake[] = [];
  order.forEach((x, i) => { if (!x.ok && x.msg) mistakes.push({ on: 'choice', index: i, msg: x.msg }); });
  return {
    answer: { kind: 'choice', options: order.map((x) => x.o), correct: order.findIndex((x) => x.ok), attempts: opts.attempts ?? (order.length <= 2 ? 1 : 2) },
    mistakes,
  };
}

/** Écriture française d’un pourcentage exact (« 12,5 % »). */
export const pct = (v: Q) => `${texQ(v)}\\,\\%`;

export function pickDistinct<T>(rng: Rng, xs: readonly T[], n: number): T[] {
  return rng.shuffle(xs).slice(0, n);
}

/** Tableau TeX simple (array) avec filets. */
export function texTable(head: string[], rows: string[][], firstColLeft = true): string {
  const cols = head.length;
  const spec = '|' + (firstColLeft ? 'l|' : 'c|') + 'c|'.repeat(cols - 1);
  const line = (r: string[]) => r.join(' & ') + ' \\\\ \\hline';
  return `\\begin{array}{${spec}}\\hline ${line(head)} ${rows.map(line).join(' ')}\\end{array}`;
}
/** Fraction toujours écrite en fraction (ou entier), jamais en décimal. */
export const tf = (v: Q) => (v.d === 1 ? String(v.n) : `${v.n < 0 ? '-' : ''}\\dfrac{${Math.abs(v.n)}}{${v.d}}`);
/** Idem entre parenthèses si négatif. */
export const tfp = (v: Q) => (v.n < 0 ? `\\left(${tf(v)}\\right)` : tf(v));
/** Terme c·v^k en TeX (« 3x^2 », « -x », « + 5 »), avec signe si non premier. */
export function term(c: number, k: number, first = false, v = 'x'): string {
  const a = Math.abs(c);
  const body = k === 0 ? String(a) : `${a === 1 ? '' : a}${v}${k > 1 ? `^${k}` : ''}`;
  if (first) return (c < 0 ? '-' : '') + body;
  return c < 0 ? ` - ${body}` : ` + ${body}`;
}
