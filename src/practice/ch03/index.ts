/** Générateurs du chapitre 03 — Puissances et racines carrées. */
import { type Q, q, add, sub, mul, divQ, eq, texQ, decimals } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, par, tf, tfp } from '../gen/util';

const CH = '03-puissances-racines';
const link = linkTo(CH);

/** Écriture décimale exacte avec espaces fines par groupes de 3 (TeX). */
export function texDec(v: Q): string {
  const k = decimals(v);
  if (k === Infinity) return texQ(v);
  const neg = v.n < 0;
  const scaled = BigInt(Math.abs(v.n)) * 10n ** BigInt(k) / BigInt(v.d);
  let s = scaled.toString().padStart(k + 1, '0');
  let ip = s.slice(0, s.length - k), fp = s.slice(s.length - k);
  ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  fp = fp.replace(/(\d{3})(?=\d)/g, '$1\\,');
  return (neg ? '-' : '') + ip + (k ? `{,}${fp}` : '');
}
const pow10 = (e: number): Q => (e >= 0 ? q(10 ** e) : q(1, 10 ** -e));
const sci = (m: Q, e: number) => `${texQ(m)} \\times 10^{${e}}`;
function normalize(v: Q): { m: Q; e: number } {
  let e = 0, m = v;
  const ten = q(10);
  while (Math.abs(m.n) >= 10 * m.d) { m = divQ(m, ten); e++; }
  while (Math.abs(m.n) < m.d) { m = mul(m, ten); e--; }
  return { m, e };
}
const sqFree = (n: number) => { let a = 1, b = n; for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; } return { a, b }; };

// ------------------------------------------------------------------ règles des puissances
const puissances: Generator = {
  id: 'c03-puissances',
  title: 'Règles sur les puissances',
  desc: 'Écrire sous la forme aⁿ un produit, un quotient ou une puissance de puissance.',
  course: link('s1-2', '§ 1.2 Règles de calcul'),
  example: '\\dfrac{10^4}{10^{-2}} = 10^{6}',
  generate(rng: Rng): ExerciseBody {
    const base = rng.pick(['a', '2', '3', '5', '10', 'x']);
    const m = rng.signed(1, 8), n = rng.signed(1, 7), p = rng.signed(1, 6);
    const form = rng.pick(['prod', 'quot', 'pow', 'mixed'] as const);
    const B = base;
    const P = (e: number) => `${B}^{${e}}`;
    let tex = '', k = 0, steps: string[] = [];
    const mistakes: Mistake[] = [];
    if (form === 'prod') {
      tex = `${P(m)} \\times ${P(n)}`; k = m + n;
      steps = [`On multiplie deux puissances de même base : on **ajoute** les exposants.`, `$${tex} = ${B}^{${m} + ${par(n)}} = ${P(k)}$.`];
      mistakes.push({ on: 'num', value: q(m * n), msg: 'Dans un produit de puissances de même base, on ajoute les exposants ; on ne les multiplie pas.' });
    } else if (form === 'quot') {
      tex = `\\dfrac{${P(m)}}{${P(n)}}`; k = m - n;
      steps = [`On divise deux puissances de même base : on **soustrait** l’exposant du bas à celui du haut.`, `$${tex} = ${B}^{${m} - ${par(n)}} = ${P(k)}$.`];
      mistakes.push({ on: 'num', value: q(n - m), msg: 'On soustrait l’exposant du dénominateur à celui du numérateur : $m - n$, pas $n - m$.' });
      mistakes.push({ on: 'num', value: q(m + n), msg: 'Pour un quotient, on soustrait les exposants : $\\dfrac{a^m}{a^n} = a^{m-n}$.' });
    } else if (form === 'pow') {
      tex = `\\left(${P(m)}\\right)^{${n}}`; k = m * n;
      steps = [`Une puissance de puissance : on **multiplie** les exposants.`, `$${tex} = ${B}^{${par(m)} \\times ${par(n)}} = ${P(k)}$.`];
      mistakes.push({ on: 'num', value: q(m + n), msg: 'Pour une puissance de puissance, on multiplie les exposants : $(a^m)^n = a^{m \\times n}$.' });
    } else {
      tex = `\\dfrac{${P(m)} \\times ${P(n)}}{${P(p)}}`; k = m + n - p;
      steps = [`Au numérateur : $${P(m)} \\times ${P(n)} = ${P(m + n)}$ (on ajoute).`, `Puis le quotient : $\\dfrac{${P(m + n)}}{${P(p)}} = ${B}^{${m + n} - ${par(p)}} = ${P(k)}$.`];
      mistakes.push({ on: 'num', value: q(m + n + p), msg: 'Le facteur du dénominateur se soustrait : $\\dfrac{a^{m}}{a^{p}} = a^{m-p}$.' });
    }
    const uniq = mistakes.filter((x, i) => x.on === 'num' && !eq(x.value, q(k)) && mistakes.findIndex((y) => y.on === 'num' && eq(y.value, x.value)) === i);
    return {
      title: 'Puissances',
      statement: `Écrire sous la forme $${B}^{k}$, où $k$ est un entier relatif${/[ax]/.test(B) ? ` ($${B}$ est un réel non nul)` : ''}.`,
      display: `${tex} = ${B}^{k}`,
      answer: { kind: 'num', label: '$k =$', expect: q(k), attempts: 2 },
      mistakes: uniq,
      hint: '$a^m \\times a^n = a^{m+n}$ ; $\\dfrac{a^m}{a^n} = a^{m-n}$ ; $(a^m)^n = a^{m\\times n}$. Attention aux exposants négatifs : mets-les entre parenthèses.',
      solution: steps,
      expected: `$${tex} = ${P(k)}$`,
      key: `pw:${form}:${B}:${m}:${n}:${form === 'mixed' ? p : ''}`,
      data: { kind: 'gen', form, m, n, p },
    };
  },
};

// ------------------------------------------------------------------ notation scientifique
const MANT = [q(12, 10), q(15, 10), q(2), q(25, 10), q(3), q(35, 10), q(4), q(45, 10), q(5), q(6), q(7), q(8), q(9), q(16, 10), q(24, 10), q(32, 10), q(64, 10), q(75, 10), q(125, 100)];
const sciNot: Generator = {
  id: 'c03-scientifique',
  title: 'Notation scientifique',
  desc: 'Écrire un nombre, un produit ou un quotient sous la forme a × 10ⁿ avec 1 ≤ a < 10.',
  course: link('s5', '§ 5 Notation scientifique et ordres de grandeur'),
  example: '0{,}000\\,345 = 3{,}45 \\times 10^{-4}',
  generate(rng: Rng): ExerciseBody {
    const mode = rng.pick(['ecrire', 'produit', 'quotient'] as const);
    let value: Q, tex: string, steps: string[];
    if (mode === 'ecrire') {
      const digits = rng.pick([q(345, 100), q(72, 10), q(105, 100), q(6), q(48, 10), q(2025, 1000), q(31, 10), q(907, 100), q(56, 10), q(1, 1)]);
      const e = rng.signed(2, 7);
      value = mul(digits, pow10(e));
      tex = texDec(value);
      steps = [
        `On déplace la virgule pour n’avoir qu’un chiffre non nul avant elle : $${texQ(digits)}$.`,
        e > 0 ? `On l’a déplacée de $${e}$ rangs vers la gauche (nombre « grand ») : l’exposant est $${e}$.` : `On l’a déplacée de $${-e}$ rangs vers la droite (nombre « petit ») : l’exposant est $${e}$.`,
        `$${tex} = ${sci(digits, e)}$.`,
      ];
    } else {
      const a = rng.pick(MANT), b = rng.pick(MANT);
      const m = rng.signed(1, 6), n = rng.signed(1, 6);
      if (mode === 'produit') {
        value = mul(mul(a, b), pow10(m + n));
        tex = `(${sci(a, m)}) \\times (${sci(b, n)})`;
        const ab = mul(a, b);
        const nn = normalize(value);
        steps = [
          `On regroupe les décimaux et les puissances de $10$ : $${texQ(a)} \\times ${texQ(b)} \\times 10^{${m}} \\times 10^{${n}} = ${texQ(ab)} \\times 10^{${m + n}}$.`,
          Math.abs(ab.n) >= 10 * ab.d ? `$${texQ(ab)} = ${sci(divQ(ab, q(10)), 1)}$, donc le résultat vaut $${texQ(divQ(ab, q(10)))} \\times 10^{${m + n + 1}}$.` : `$1 \\leqslant ${texQ(ab)} < 10$ : c’est déjà la notation scientifique.`,
          `Résultat : $${sci(nn.m, nn.e)}$.`,
        ];
      } else {
        // quotient (a·b × 10^m) / (a × 10^n) = b × 10^(m-n)
        const top = mul(a, b);
        tex = `\\dfrac{${texQ(top)} \\times 10^{${m}}}{${sci(a, n)}}`;
        value = mul(b, pow10(m - n));
        steps = [
          `On sépare : $\\dfrac{${texQ(top)}}{${texQ(a)}} \\times \\dfrac{10^{${m}}}{10^{${n}}} = ${texQ(b)} \\times 10^{${m} - ${par(n)}} = ${texQ(b)} \\times 10^{${m - n}}$.`,
          `$1 \\leqslant ${texQ(b)} < 10$ : c’est la notation scientifique.`,
        ];
      }
    }
    const { m: mant, e: ex } = normalize(value);
    const mistakes: Mistake[] = [{ on: 'nums', values: [mant, q(-ex)], msg: 'Le signe de l’exposant est inversé : un nombre plus petit que $1$ a un exposant négatif, un nombre plus grand que $10$ un exposant positif.' }];
    if (ex === 0) mistakes.pop();
    return {
      title: 'Notation scientifique',
      statement: `Donner la notation scientifique $a \\times 10^{n}$ (avec $1 \\leqslant a < 10$) du nombre suivant.`,
      display: tex,
      answer: {
        kind: 'nums', fields: [{ label: '$a =$', expect: mant }, { label: '$n =$', expect: q(ex) }], layout: 'row', attempts: 2,
        explain: (v) => {
          if (v[1].d !== 1) return 'L’exposant $n$ est un entier relatif.';
          if (eq(mul(v[0], pow10(v[1].n)), value)) return `La valeur est juste, mais ce n’est pas la notation scientifique : il faut $1 \\leqslant a < 10$ (un seul chiffre non nul avant la virgule).`;
          return null;
        },
      },
      mistakes,
      hint: 'Commence par le décimal $a$ (un seul chiffre non nul avant la virgule), puis compte de combien de rangs la virgule a bougé. Pour un produit ou un quotient, traite à part les décimaux et les puissances de $10$.',
      solution: steps,
      expected: `$${sci(mant, ex)}$`,
      key: `sci:${mode}:${tex}`,
      data: { kind: 'gen', value, m: mant, e: ex },
    };
  },
};

// ------------------------------------------------------------------ simplifier une racine
const simplifier: Generator = {
  id: 'c03-racine-simplifier',
  title: 'Simplifier une racine carrée',
  desc: 'Écrire √n sous la forme a√b avec b entier le plus petit possible.',
  course: link('s3-1', '§ 3.1 Extraire un carré'),
  example: '\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(2, 10), b = rng.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
    const n = a * a * b;
    const alt = (() => { for (let k = 2; k < a; k++) if (a % k === 0) return k; return 0; })();
    const mistakes: Mistake[] = [{ on: 'nums', values: [q(a * a), q(b)], msg: `On sort la **racine** du carré : $\\sqrt{${a * a}} = ${a}$, pas $${a * a}$.` }];
    if (alt) mistakes.push({ on: 'nums', values: [q(alt), q((a / alt) ** 2 * b)], msg: `C’est juste mais pas fini : $${(a / alt) ** 2 * b}$ contient encore le carré $${(a / alt) ** 2}$. Cherche le plus grand carré qui divise $${n}$.` });
    return {
      title: 'Extraire un carré',
      statement: `Écrire $\\sqrt{${n}}$ sous la forme $a\\sqrt{b}$, où $a$ et $b$ sont des entiers et $b$ est le plus petit possible.`,
      display: `\\sqrt{${n}} = a\\sqrt{b}`,
      answer: {
        kind: 'nums', fields: [{ label: '$a =$', expect: q(a) }, { label: '$b =$', expect: q(b) }], layout: 'row', attempts: 2,
        explain: (v) => {
          if (v.some((x) => x.d !== 1 || x.n <= 0)) return '$a$ et $b$ sont des entiers strictement positifs.';
          const [A, Bb] = [v[0].n, v[1].n];
          if (A * A * Bb !== n) return `Contrôle : $(${A}\\sqrt{${Bb}})^2 = ${A}^2 \\times ${Bb} = ${A * A * Bb}$, pas $${n}$.`;
          const s = sqFree(Bb);
          return s.a > 1 ? `C’est égal, mais pas fini : $${Bb}$ contient encore le carré $${s.a * s.a}$.` : null;
        },
      },
      mistakes,
      hint: `Cherche le plus grand carré parfait qui divise $${n}$ (parmi $4, 9, 16, 25, 36, 49, 64, 81, 100$), puis utilise $\\sqrt{p \\times q} = \\sqrt{p} \\times \\sqrt{q}$.`,
      solution: [
        `Le plus grand carré qui divise $${n}$ est $${a * a}$ : $${n} = ${a * a} \\times ${b}$.`,
        `$\\sqrt{${n}} = \\sqrt{${a * a}} \\times \\sqrt{${b}} = ${a}\\sqrt{${b}}$.`,
        `$${b}$ ne contient plus de carré autre que $1$ : on ne peut pas aller plus loin.`,
      ],
      expected: `$\\sqrt{${n}} = ${a}\\sqrt{${b}}$`,
      key: `sqs:${n}`,
      data: { kind: 'gen', n },
    };
  },
};

// ------------------------------------------------------------------ calculs avec racines
const racineCalc: Generator = {
  id: 'c03-racine-calcul',
  title: 'Calculer avec des racines carrées',
  desc: 'Produits, quotients et carrés de racines ; √(a²) = |a|.',
  course: link('s2', '§ 2 Racines carrées'),
  example: '\\sqrt{12} \\times \\sqrt{3} = \\sqrt{36} = 6',
  generate(rng: Rng): ExerciseBody {
    const kind = rng.pick(['prod', 'quot', 'absq', 'carre', 'sqsq'] as const);
    let tex = '', v: Q, steps: string[] = [];
    const mistakes: Mistake[] = [];
    if (kind === 'prod') {
      const r = rng.int(2, 12), b = rng.pick([2, 3, 5, 6, 7]);
      let a = (r * r) / b;
      if (!Number.isInteger(a)) { a = r * r * b; }
      const res = Math.round(Math.sqrt(a * b));
      tex = `\\sqrt{${a}} \\times \\sqrt{${b}}`; v = q(res);
      steps = [`$\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$ pour $a, b \\geqslant 0$.`, `$${tex} = \\sqrt{${a * b}} = ${res}$, car $${res}^2 = ${a * b}$.`];
      mistakes.push({ on: 'num', value: q(a * b), msg: `$\\sqrt{${a}} \\times \\sqrt{${b}} = \\sqrt{${a * b}}$ : il reste à prendre la racine carrée.` });
    } else if (kind === 'quot') {
      const r = rng.int(2, 9), b = rng.pick([2, 3, 5, 6, 7]);
      const a = r * r * b;
      tex = `\\dfrac{\\sqrt{${a}}}{\\sqrt{${b}}}`; v = q(r);
      steps = [`$\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}}$ pour $a \\geqslant 0$ et $b > 0$.`, `$${tex} = \\sqrt{\\dfrac{${a}}{${b}}} = \\sqrt{${r * r}} = ${r}$.`];
      mistakes.push({ on: 'num', value: q(r * r), msg: `$\\dfrac{${a}}{${b}} = ${r * r}$ : il reste à prendre la racine carrée.` });
    } else if (kind === 'absq') {
      const a = -rng.int(2, 15);
      tex = `\\sqrt{(${a})^2}`; v = q(-a);
      steps = [`Pour tout réel $a$, $\\sqrt{a^2} = \\lvert a\\rvert$ : une racine carrée est toujours positive.`, `$${tex} = \\sqrt{${a * a}} = \\lvert ${a} \\rvert = ${-a}$.`];
      mistakes.push({ on: 'num', value: q(a), msg: `Une racine carrée est toujours positive : $\\sqrt{a^2} = \\lvert a\\rvert$, et ici $\\lvert ${a}\\rvert = ${-a}$.` });
    } else if (kind === 'carre') {
      const k = rng.int(2, 7), b = rng.pick([2, 3, 5, 6, 7, 10]);
      tex = `\\left(${k}\\sqrt{${b}}\\right)^2`; v = q(k * k * b);
      steps = [`$(ab)^2 = a^2 b^2$ : on élève **chaque** facteur au carré.`, `$${tex} = ${k}^2 \\times \\left(\\sqrt{${b}}\\right)^2 = ${k * k} \\times ${b} = ${k * k * b}$.`];
      mistakes.push({ on: 'num', value: q(k * b), msg: `Le facteur $${k}$ aussi doit être élevé au carré : $(${k}\\sqrt{${b}})^2 = ${k}^2 \\times ${b}$.` });
      mistakes.push({ on: 'num', value: q(2 * k * b), msg: `Élever au carré, ce n’est pas multiplier par $2$ : $${k}^2 = ${k * k}$.` });
    } else {
      const a = rng.int(2, 30);
      const c = rng.int(2, 6);
      tex = `${c}\\left(\\sqrt{${a}}\\right)^2 - \\sqrt{${a * a}}`; v = q(c * a - a);
      steps = [`$\\left(\\sqrt{${a}}\\right)^2 = ${a}$ (définition de la racine carrée) et $\\sqrt{${a * a}} = \\sqrt{${a}^2} = ${a}$.`, `$${tex} = ${c} \\times ${a} - ${a} = ${c * a - a}$.`];
      mistakes.push({ on: 'num', value: q(c * a * a - a), msg: `$\\left(\\sqrt{${a}}\\right)^2 = ${a}$ : le carré « annule » la racine.` });
    }
    return {
      title: 'Racines carrées',
      statement: 'Calculer sans calculatrice et donner la valeur exacte.',
      display: tex,
      answer: { kind: 'num', label: `$${tex} =$`, expect: v, attempts: 2 },
      mistakes: mistakes.filter((m) => m.on === 'num' && !eq(m.value, v)),
      hint: '$\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$, $\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}}$, $(\\sqrt{a})^2 = a$ pour $a \\geqslant 0$, et $\\sqrt{a^2} = \\lvert a\\rvert$ pour tout réel $a$.',
      solution: steps,
      expected: `$${tex} = ${texQ(v)}$`,
      key: `sqc:${tex}`,
      data: { kind: 'gen', tex, v },
    };
  },
};

// ------------------------------------------------------------------ fractions
const fractions: Generator = {
  id: 'c03-fractions',
  title: 'Calculs fractionnaires',
  desc: 'Sommes, produits, quotients de fractions avec les priorités ; résultat irréductible.',
  course: link('s4', '§ 4 Écritures fractionnaires et calculs mixtes'),
  example: '\\dfrac{2}{3} - \\dfrac{1}{4} \\times \\dfrac{8}{9} = \\dfrac{4}{9}',
  generate(rng: Rng): ExerciseBody {
    const fr = () => { for (;;) { const n = rng.signed(1, 9), d = rng.int(2, 9); const v = q(n, d); if (v.d > 1) return v; } };
    const T = (v: Q) => (v.n < 0 ? `-\\dfrac{${-v.n}}{${v.d}}` : `\\dfrac{${v.n}}{${v.d}}`);
    const P = (v: Q) => (v.n < 0 ? `\\left(${T(v)}\\right)` : T(v));
    const a = fr(), b = fr(), c = fr();
    const kind = rng.pick(['somme', 'prio', 'quot'] as const);
    let tex = '', v: Q, steps: string[] = [];
    const mistakes: Mistake[] = [];
    if (kind === 'somme') {
      v = add(a, b);
      tex = `${T(a)} + ${P(b)}`;
      const L = (a.d * b.d) / gcdN(a.d, b.d);
      steps = [`On met au même dénominateur $${L}$ : $${T(a)} = \\dfrac{${a.n * (L / a.d)}}{${L}}$ et $${T(b)} = \\dfrac{${b.n * (L / b.d)}}{${L}}$.`, `On ajoute les numérateurs : $\\dfrac{${a.n * (L / a.d)} + ${par(b.n * (L / b.d))}}{${L}} = ${tf(v)}$ (forme irréductible).`];
      if (a.d + b.d !== 0) mistakes.push({ on: 'num', value: q(a.n + b.n, a.d + b.d), msg: 'On n’ajoute pas les dénominateurs : on met d’abord les deux fractions au même dénominateur.' });
    } else if (kind === 'prio') {
      v = sub(a, mul(b, c));
      tex = `${T(a)} - ${P(b)} \\times ${P(c)}`;
      steps = [`La multiplication est prioritaire : $${P(b)} \\times ${P(c)} = \\dfrac{${b.n} \\times ${par(c.n)}}{${b.d} \\times ${c.d}} = ${tf(mul(b, c))}$.`, `Puis $${T(a)} - ${tfp(mul(b, c))} = ${tf(v)}$.`];
      mistakes.push({ on: 'num', value: mul(sub(a, b), c), msg: 'La multiplication est prioritaire sur la soustraction : on calcule d’abord le produit.' });
    } else {
      v = divQ(add(a, b), c);
      tex = `\\left(${T(a)} + ${P(b)}\\right) \\div ${P(c)}`;
      steps = [`Dans la parenthèse : $${T(a)} + ${P(b)} = ${tf(add(a, b))}$.`, `Diviser par $${tf(c)}$, c’est multiplier par son inverse $${tf(divQ(q(1), c))}$ : $${tfp(add(a, b))} \\times ${tfp(divQ(q(1), c))} = ${tf(v)}$.`];
      mistakes.push({ on: 'num', value: mul(add(a, b), c), msg: 'Diviser par une fraction, c’est multiplier par son **inverse** (on retourne la fraction).' });
    }
    return {
      title: 'Fractions',
      statement: 'Calculer et donner le résultat sous forme d’une fraction irréductible (ou d’un entier).',
      display: tex,
      answer: { kind: 'num', label: 'Résultat :', expect: v, form: 'irreducible', attempts: 2 },
      mistakes: mistakes.filter((m) => m.on === 'num' && !eq(m.value, v)),
      hint: 'Priorités : parenthèses, puis multiplications et divisions, puis additions et soustractions. Pour additionner, même dénominateur ; pour diviser, multiplier par l’inverse.',
      solution: steps,
      expected: `$${tf(v)}$`,
      key: `fr:${tex}`,
      data: { kind: 'gen', op: kind, a, b, c },
    };
  },
};
function gcdN(a: number, b: number) { while (b) [a, b] = [b, a % b]; return Math.abs(a); }

// ------------------------------------------------------------------ développer avec des racines
const identitesRacines: Generator = {
  id: 'c03-developper-racines',
  title: 'Développer avec des racines',
  desc: '(★★) Développer (a + √b)² ou (a + √b)(a − √b) et écrire le résultat p + q√b.',
  course: link('s3-2', '§ 3.2 Développer avec des racines'),
  example: '(3 + \\sqrt{2})^2 = 11 + 6\\sqrt{2}',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(1, 7), b = rng.pick([2, 3, 5, 6, 7, 10, 11]), s = rng.chance(0.5) ? 1 : -1;
    const conj = rng.chance(0.4);
    const sq = `\\sqrt{${b}}`;
    let tex: string, p: number, qq: number, steps: string[];
    const mistakes: Mistake[] = [];
    if (conj) {
      tex = `(${a} + ${sq})(${a} - ${sq})`;
      p = a * a - b; qq = 0;
      steps = [`On reconnaît $(x + y)(x - y) = x^2 - y^2$ avec $x = ${a}$ et $y = ${sq}$.`, `$${tex} = ${a}^2 - \\left(${sq}\\right)^2 = ${a * a} - ${b} = ${p}$ : la racine disparaît.`];
      mistakes.push({ on: 'nums', values: [q(a * a + b), q(0)], msg: '$(x+y)(x-y) = x^2 - y^2$ : c’est une **différence** de carrés.' });
    } else {
      tex = `(${a} ${s > 0 ? '+' : '-'} ${sq})^2`;
      p = a * a + b; qq = 2 * a * s;
      steps = [`On utilise $(x ${s > 0 ? '+' : '-'} y)^2 = x^2 ${s > 0 ? '+' : '-'} 2xy + y^2$ avec $x = ${a}$ et $y = ${sq}$.`, `$${tex} = ${a * a} ${s > 0 ? '+' : '-'} 2 \\times ${a} \\times ${sq} + ${b} = ${p} ${s > 0 ? '+' : '-'} ${2 * a}${sq}$.`];
      mistakes.push({ on: 'nums', values: [q(p), q(0)], msg: 'Tu as oublié le double produit $2xy$ : $(x + y)^2 \\neq x^2 + y^2$.' });
      mistakes.push({ on: 'nums', values: [q(a * a + b * b), q(qq)], msg: `$\\left(\\sqrt{${b}}\\right)^2 = ${b}$, pas $${b * b}$.` });
    }
    return {
      title: 'Développer avec des racines',
      statement: `Développer et réduire, puis écrire le résultat sous la forme $p + q\\sqrt{${b}}$ avec $p$ et $q$ entiers ($q$ peut être nul ou négatif).`,
      display: tex,
      answer: { kind: 'nums', fields: [{ label: '$p =$', expect: q(p) }, { label: '$q =$', expect: q(qq) }], layout: 'row', attempts: 2 },
      mistakes,
      hint: `Identités remarquables : $(x+y)^2 = x^2 + 2xy + y^2$, $(x-y)^2 = x^2 - 2xy + y^2$, $(x+y)(x-y) = x^2 - y^2$, avec $\\left(\\sqrt{${b}}\\right)^2 = ${b}$.`,
      solution: steps,
      expected: `$${qq === 0 ? p : `${p} ${qq > 0 ? '+' : '-'} ${Math.abs(qq)}\\sqrt{${b}}`}$`,
      key: `dr:${tex}`,
      data: { kind: 'gen', a, b, s, conj },
    };
  },
};

export const ch03: ChapterPractice = {
  slug: CH,
  title: 'Puissances et racines carrées',
  generators: [puissances, sciNot, simplifier, racineCalc, fractions, identitesRacines],
};
