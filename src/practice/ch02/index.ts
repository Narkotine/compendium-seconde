/** Générateurs du chapitre 02 — Arithmétique. On fixe la réponse, puis l’énoncé. */
import { q, gcd } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, mcq } from '../gen/util';

const CH = '02-arithmetique';
const link = linkTo(CH);

export const divisors = (n: number) => { const d: number[] = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; };
export const isPrime = (n: number) => { if (n < 2) return false; for (let p = 2; p * p <= n; p++) if (n % p === 0) return false; return true; };
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
function factorize(n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); }
  if (n > 1) out.push([n, 1]);
  return out;
}
const texFact = (n: number) => factorize(n).map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\times ') || '1';

// ------------------------------------------------------------------ multiples et diviseurs
const multiples: Generator = {
  id: 'c02-multiples',
  title: 'Multiple ou diviseur ?',
  desc: 'Dire si chaque affirmation « est un multiple de », « divise » est vraie ou fausse.',
  course: link('s1', '§ 1 Multiples et diviseurs'),
  example: '91 = 13 \\times 7 \\text{ : } 7 \\text{ divise } 91',
  generate(rng: Rng): ExerciseBody {
    const rows: string[] = [], expect: number[][] = [], why: string[] = [], sig: string[] = [];
    const truths = rng.shuffle([true, false, rng.chance(0.5), rng.chance(0.5)]);
    const usedB = new Set<number>();
    for (const truth of truths) {
      const b = rng.intNot(3, 15, ...usedB, 10);
      usedB.add(b);
      const k = rng.int(4, 19) * (rng.chance(0.2) ? -1 : 1);
      const r = truth ? 0 : rng.int(1, b - 1);
      const a = k * b + (k < 0 ? -r : r);
      const form = rng.pick(['mult', 'div', 'divr', 'diviseur'] as const);
      // diviseur inversé : « a est un diviseur de b » est faux (|a| > |b|)
      let text: string, isTrue: boolean, w: string;
      const A = a < 0 ? `(${a})` : `${a}`;
      const proof = r === 0
        ? `$${a} = ${k < 0 ? `(${k})` : k} \\times ${b}$ avec $${k}$ entier.`
        : `$${b} \\times ${Math.abs(k)} = ${b * Math.abs(k)}$ et $${b} \\times ${Math.abs(k) + 1} = ${b * (Math.abs(k) + 1)}$ : $${Math.abs(a)}$ est strictement entre deux multiples consécutifs de $${b}$.`;
      if (form === 'mult') { text = `$${a}$ est un multiple de $${b}$`; isTrue = r === 0; w = proof; }
      else if (form === 'div') { text = `$${b}$ divise $${a}$`; isTrue = r === 0; w = proof; }
      else if (form === 'divr') { text = `$${b}$ est un diviseur de $${a}$`; isTrue = r === 0; w = proof; }
      else { text = `$${a}$ est un diviseur de $${b}$`; isTrue = false; w = `$\\lvert ${a}\\rvert > ${b}$ : un diviseur non nul de $${b}$ est au plus égal à $${b}$ en valeur absolue. ${r === 0 ? `C’est l’inverse qui est vrai : $${a} = ${k < 0 ? `(${k})` : k} \\times ${b}$.` : `L’inverse est faux aussi : $${a}$ n’est pas un multiple de $${b}$.`}`; }
      void A;
      rows.push(text); expect.push([isTrue ? 0 : 1]); why.push(w); sig.push(`${a}|${b}|${form}`);
    }
    return {
      title: 'Multiples et diviseurs',
      statement: 'Pour chaque affirmation, indiquer si elle est vraie ou fausse.',
      form: 'Pour « oui », on cherche un entier k tel que a = k × b. Pour « non », on encadre entre deux multiples consécutifs.',
      answer: { kind: 'grid', cols: ['Vrai ou faux ?'], rows, choices: ['Vrai', 'Faux'], expect, rowWhy: why, attempts: 2 },
      hint: '« $a$ est un multiple de $b$ », « $b$ divise $a$ » et « $b$ est un diviseur de $a$ » disent la même chose : $a = k \\times b$ avec $k$ entier. Attention au sens : le multiple est le « grand » nombre.',
      solution: rows.map((r, i) => `${r} : **${expect[i][0] === 0 ? 'vrai' : 'faux'}**. ${why[i]}`),
      expected: rows.map((r, i) => `${r} : ${expect[i][0] === 0 ? 'vrai' : 'faux'}`).join(' ; '),
      key: `mult:${sig.join(',')}`,
      data: { kind: 'gen', rows: sig, expect: expect.map((e) => e[0]) },
    };
  },
};

// ------------------------------------------------------------------ nombre de diviseurs
const nbDiviseurs: Generator = {
  id: 'c02-nb-diviseurs',
  title: 'Lister les diviseurs',
  desc: 'Compter les diviseurs positifs d’un entier en les cherchant par paires.',
  course: link('s1-2', '§ 1.2 Lister les diviseurs d’un entier'),
  example: '36 = 1\\times 36 = 2\\times 18 = 3\\times 12 = 4\\times 9 = 6\\times 6',
  generate(rng: Rng): ExerciseBody {
    const n = rng.pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 64, 66, 70, 72, 75, 78, 80, 81, 84, 88, 90, 96, 98, 99, 100, 105, 108, 110, 112, 117, 120, 121, 125, 126, 132, 135, 140, 144, 147, 150, 169, 196, 225]);
    const ds = divisors(n);
    const pairs: string[] = [];
    for (const d of ds) if (d * d <= n) pairs.push(`${d} \\times ${n / d}`);
    const sq = Number.isInteger(Math.sqrt(n));
    const mistakes: Mistake[] = [
      { on: 'num', value: q(ds.length - 2), msg: 'N’oublie pas $1$ et le nombre lui-même : ce sont toujours des diviseurs.' },
      { on: 'num', value: q(pairs.length), msg: 'Tu as compté les paires, mais chaque paire $d \\times \\dfrac{n}{d}$ donne deux diviseurs (sauf $d = \\dfrac{n}{d}$).' },
    ];
    if (sq) mistakes.push({ on: 'num', value: q(ds.length + 1), msg: `$${n}$ est un carré : dans la paire $${Math.sqrt(n)} \\times ${Math.sqrt(n)}$, le diviseur $${Math.sqrt(n)}$ ne compte qu’une fois.` });
    return {
      title: 'Nombre de diviseurs',
      statement: `Combien l’entier $${n}$ a-t-il de diviseurs **positifs** ?`,
      form: 'On cherche les paires d × (n / d) en testant d = 1, 2, 3… et on s’arrête dès que d × d dépasse n.',
      answer: { kind: 'num', label: 'Nombre de diviseurs positifs :', expect: q(ds.length), attempts: 2 },
      hint: `Teste $1, 2, 3, \\ldots$ dans l’ordre : chaque fois que $d$ divise $${n}$, note la paire $${n} = d \\times \\dfrac{${n}}{d}$. Arrête-toi quand $d \\times d > ${n}$.`,
      mistakes,
      solution: [
        `On cherche les paires : $${n} = ${pairs.join(' = ')}$.`,
        `On s’arrête car $${Math.floor(Math.sqrt(n)) + 1} \\times ${Math.floor(Math.sqrt(n)) + 1} = ${(Math.floor(Math.sqrt(n)) + 1) ** 2} > ${n}$.`,
        `Diviseurs positifs de $${n}$ : $${ds.join(',\\ ')}$, soit $${ds.length}$ diviseurs${sq ? ` ($${n}$ est un carré : $${Math.sqrt(n)}$ est seul dans sa paire, d’où un nombre impair)` : ''}.`,
      ],
      expected: `$${ds.length}$ diviseurs : $${ds.join(',\\ ')}$`,
      key: `nbd:${n}`,
      data: { kind: 'gen', n, count: ds.length },
    };
  },
};

// ------------------------------------------------------------------ parité
type ParTpl = { tex: string; parity: 'pair' | 'impair' | 'depend'; proof: string[]; key: string };
function parityTemplate(rng: Rng): ParTpl {
  const k = rng.int(1, 5), c = rng.int(1, 9);
  const t = rng.int(0, 8);
  if (t === 0) {
    const odd = c % 2 === 1;
    return { tex: `${2 * k}n + ${c}`, parity: odd ? 'impair' : 'pair', key: `a${k}:${c}`,
      proof: [`$${2 * k}n + ${c} = 2 \\times ${k}n + ${c}${odd ? ` = 2(${k}n + ${(c - 1) / 2}) + 1` : ` = 2(${k}n + ${c / 2})`}$${odd && c === 1 ? '' : ''}.`, odd ? `C’est de la forme $2m + 1$ avec $m$ entier : le nombre est toujours impair.` : `C’est de la forme $2m$ avec $m$ entier : le nombre est toujours pair.`] };
  }
  if (t === 1) return { tex: 'n(n + 1)', parity: 'pair', key: 'nn1', proof: ['$n$ et $n + 1$ sont deux entiers consécutifs : l’un des deux est pair.', 'Un produit dont un facteur est pair est pair : $n(n + 1)$ est toujours pair.'] };
  if (t === 2) return { tex: `n^2 + n + ${2 * k - 1}`, parity: 'impair', key: `nnc${k}`, proof: [`$n^2 + n = n(n + 1)$ est le produit de deux entiers consécutifs, donc il est pair : $n(n+1) = 2m$ avec $m$ entier.`, `Alors $n^2 + n + ${2 * k - 1} = 2m + ${2 * k - 1}${k > 1 ? ` = 2(m + ${k - 1}) + 1` : ''}$ : toujours impair.`] };
  if (t === 3) return { tex: `(2n + ${2 * c - 1})^2`, parity: 'impair', key: `sq${c}`, proof: [`$2n + ${2 * c - 1} = 2(n + ${c - 1}) + 1$ est impair.`, 'Le carré d’un nombre impair est impair : $(2p + 1)^2 = 4p^2 + 4p + 1 = 2(2p^2 + 2p) + 1$.'] };
  if (t === 4) return { tex: `${2 * k + 1}n + ${c}`, parity: 'depend', key: `d${k}:${c}`, proof: [`Pour $n = 0$ : $${c}$, qui est ${c % 2 ? 'impair' : 'pair'}. Pour $n = 1$ : $${2 * k + 1 + c}$, qui est ${(2 * k + 1 + c) % 2 ? 'impair' : 'pair'}.`, 'Deux valeurs de $n$ donnent des parités différentes : la parité dépend de $n$ (un contre-exemple suffit pour chaque « toujours »).'] };
  if (t === 5) return { tex: `n^2 + ${c}`, parity: 'depend', key: `n2${c}`, proof: [`Pour $n = 0$ : $${c}$ ; pour $n = 1$ : $${1 + c}$.`, 'L’un est pair, l’autre impair : la parité dépend de $n$ (elle dépend de celle de $n^2$, donc de $n$).'] };
  if (t === 6) return { tex: `n^2 + ${2 * k + 1}n`, parity: 'pair', key: `nf${k}`, proof: [`On factorise : $n^2 + ${2 * k + 1}n = n(n + ${2 * k + 1})$.`, `Si $n$ est pair, le produit est pair. Si $n$ est impair, $n + ${2 * k + 1}$ est pair (impair + impair). Dans les deux cas, le produit est pair.`] };
  if (t === 7) return { tex: `(2n + ${2 * c - 1})(2n + ${2 * k})`, parity: 'pair', key: `pr${c}:${k}`, proof: [`$2n + ${2 * k} = 2(n + ${k})$ est pair.`, 'Un produit dont un facteur est pair est pair.'] };
  return { tex: `4n^2 + ${2 * k}n + ${2 * c - 1}`, parity: 'impair', key: `q${k}:${c}`, proof: [`$4n^2 + ${2 * k}n + ${2 * c - 1} = 2(2n^2 + ${k}n${c > 1 ? ` + ${c - 1}` : ''}) + 1$.`, 'C’est de la forme $2m + 1$ avec $m$ entier : toujours impair.'] };
}
const parite: Generator = {
  id: 'c02-parite',
  title: 'Parité d’une expression',
  desc: 'Dire si une expression en n est toujours paire, toujours impaire, ou si cela dépend de n.',
  course: link('s2', '§ 2 Nombres pairs et impairs'),
  example: 'n(n+1) \\text{ est toujours pair}',
  generate(rng: Rng): ExerciseBody {
    const tp = parityTemplate(rng);
    const lab = { pair: 'Toujours pair', impair: 'Toujours impair', depend: 'Cela dépend de $n$' } as const;
    const others = (['pair', 'impair', 'depend'] as const).filter((p) => p !== tp.parity);
    const { answer, mistakes } = mcq(rng, lab[tp.parity], others.map((o) => ({
      o: lab[o],
      msg: o === 'depend' ? 'Tester quelques valeurs donne une idée, mais ici le calcul littéral montre que la parité ne change jamais.'
        : tp.parity === 'depend' ? 'Teste $n = 0$ puis $n = 1$ : les deux résultats n’ont pas la même parité.' : 'Écris l’expression sous la forme $2m$ ou $2m + 1$ avec $m$ entier.',
    })), { order: [lab.pair, lab.impair, lab.depend] });
    return {
      title: 'Parité',
      statement: `Soit $n$ un entier. Le nombre $${tp.tex}$ est-il toujours pair, toujours impair, ou cela dépend-il de $n$ ?`,
      display: tp.tex,
      answer,
      mistakes,
      hint: 'Un entier pair s’écrit $2m$, un impair $2m + 1$. Pense aussi aux produits : si un facteur est pair, le produit est pair ; deux entiers consécutifs comptent toujours un pair.',
      solution: tp.proof,
      expected: lab[tp.parity],
      key: `par:${tp.key}`,
      data: { kind: 'gen', tex: tp.tex, parity: tp.parity },
    };
  },
};

// ------------------------------------------------------------------ nombre premier
const premier: Generator = {
  id: 'c02-premier',
  title: 'Nombre premier ?',
  desc: 'Décider si un entier est premier en testant les nombres premiers p tels que p² ≤ n.',
  course: link('s3-1', '§ 3.1 Les nombres premiers'),
  example: '91 = 7 \\times 13 \\text{ n’est pas premier}',
  generate(rng: Rng): ExerciseBody {
    const wantPrime = rng.chance(0.5);
    let n = 0;
    for (let i = 0; i < 400; i++) {
      n = rng.int(49, 330);
      if (n % 2 === 0 || n % 3 === 0 || n % 5 === 0) continue;
      if (isPrime(n) === wantPrime) break;
    }
    const prime = isPrime(n);
    const lim = Math.floor(Math.sqrt(n));
    const tests = [2, 3, 5, 7, 11, 13, 17].filter((p) => p <= lim);
    const div = tests.find((p) => n % p === 0);
    const { answer, mistakes } = mcq(rng, prime ? 'Oui, il est premier' : 'Non, il n’est pas premier', [{
      o: prime ? 'Non, il n’est pas premier' : 'Oui, il est premier',
      msg: prime ? `Aucun nombre premier $p$ tel que $p^2 \\leqslant ${n}$ ne divise $${n}$ : il est premier.` : `$${n}$ est divisible par $${div}$ : $${n} = ${div} \\times ${n / div!}$.`,
    }], { order: ['Oui, il est premier', 'Non, il n’est pas premier'] });
    return {
      title: 'Nombre premier',
      statement: `L’entier $${n}$ est-il un nombre premier ?`,
      answer: { ...answer, attempts: 1 },
      mistakes,
      hint: `Il suffit de tester les nombres premiers $p$ tels que $p \\times p \\leqslant ${n}$, c’est-à-dire ${tests.map((p) => `$${p}$`).join(', ')}.`,
      solution: [
        `$${lim} \\times ${lim} = ${lim * lim} \\leqslant ${n} < ${(lim + 1) ** 2} = ${lim + 1} \\times ${lim + 1}$ : on teste les nombres premiers jusqu’à $${lim}$, soit ${tests.map((p) => `$${p}$`).join(', ')}.`,
        prime
          ? `Aucun ne divise $${n}$ : il est impair, la somme de ses chiffres n’est pas un multiple de $3$, il ne finit ni par $0$ ni par $5$${tests.some((p) => p > 5) ? `, et les divisions par ${tests.filter((p) => p > 5).map((p) => `$${p}$`).join(', ')} ont un reste non nul` : ''}.`
          : `$${n} = ${div} \\times ${n / div!}$.`,
        prime ? `Donc $${n}$ est premier.` : `$${n}$ a un diviseur autre que $1$ et lui-même : il n’est pas premier.`,
      ],
      expected: prime ? `$${n}$ est premier` : `$${n} = ${div} \\times ${n / div!}$ n’est pas premier`,
      key: `prem:${n}`,
      data: { kind: 'gen', n, prime },
    };
  },
};

// ------------------------------------------------------------------ décomposition
const decomposer: Generator = {
  id: 'c02-decomposer',
  title: 'Décomposer en facteurs premiers',
  desc: 'Écrire un entier sous la forme 2^a × 3^b × 5^c × 7^d.',
  course: link('s3-2', '§ 3.2 Décomposer en facteurs premiers'),
  example: '360 = 2^3 \\times 3^2 \\times 5',
  generate(rng: Rng): ExerciseBody {
    let e: number[] = [0, 0, 0, 0], n = 1;
    do {
      e = [rng.int(0, 5), rng.int(0, 3), rng.int(0, 2), rng.int(0, 2)];
      n = 2 ** e[0] * 3 ** e[1] * 5 ** e[2] * 7 ** e[3];
    } while (n < 60 || n > 5000 || e.filter((x) => x > 0).length < 2);
    const P = [2, 3, 5, 7];
    const steps: string[] = [];
    let m = n;
    for (const p of P) while (m % p === 0) { steps.push(`${m} = ${p} \\times ${m / p}`); m /= p; }
    return {
      title: 'Décomposition',
      statement: `Décomposer $${n}$ en produit de facteurs premiers, sous la forme $2^a \\times 3^b \\times 5^c \\times 7^d$. Un exposant vaut $0$ si le facteur n’apparaît pas.`,
      display: `${n} = 2^{a} \\times 3^{b} \\times 5^{c} \\times 7^{d}`,
      answer: { kind: 'nums', fields: [{ label: '$a =$', expect: q(e[0]) }, { label: '$b =$', expect: q(e[1]) }, { label: '$c =$', expect: q(e[2]) }, { label: '$d =$', expect: q(e[3]) }], layout: 'row', attempts: 2,
        explain: (v) => {
          if (v.some((x) => x.d !== 1 || x.n < 0 || x.n > 20)) return 'Les exposants sont des entiers positifs ou nuls.';
          const prod = v.reduce((s, x, i) => s * P[i] ** x.n, 1);
          return prod !== n ? `Avec ces exposants, le produit vaut $${prod}$ et non $${n}$.` : null;
        } },
      hint: `Divise $${n}$ par $2$ tant que c’est possible, puis par $3$, puis par $5$, puis par $7$. Compte combien de fois tu as divisé par chacun.`,
      solution: [
        `On divise successivement : $${steps.join('$, $')}$.`,
        `On compte les facteurs : $${n} = ${texFact(n)}$.`,
        `Donc $a = ${e[0]}$, $b = ${e[1]}$, $c = ${e[2]}$ et $d = ${e[3]}$.`,
      ],
      expected: `$${n} = ${texFact(n)}$`,
      key: `dec:${n}`,
      data: { kind: 'gen', n, e },
    };
  },
};

// ------------------------------------------------------------------ fraction irréductible
const irreductible: Generator = {
  id: 'c02-irreductible',
  title: 'Fraction irréductible',
  desc: 'Simplifier une fraction jusqu’à la forme irréductible, à l’aide des décompositions.',
  course: link('s4', '§ 4 Fractions irréductibles'),
  example: '\\dfrac{84}{126} = \\dfrac{2\\times 42}{3\\times 42} = \\dfrac{2}{3}',
  generate(rng: Rng): ExerciseBody {
    let p = 1, r = 1;
    do { p = rng.int(1, 13); r = rng.int(2, 17); } while (gcd(p, r) !== 1 || p === r);
    const g = rng.pick([6, 12, 14, 15, 18, 21, 24, 28, 30, 35, 36, 42, 45]);
    const a = p * g, b = r * g;
    const ga = gcd(a, b);
    const mistakes: Mistake[] = [{ on: 'num', value: q(r, p), msg: 'Tu as inversé la fraction : le numérateur reste en haut.' }];
    return {
      title: 'Rendre irréductible',
      statement: `Écrire la fraction $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
      display: `\\dfrac{${a}}{${b}}`,
      answer: { kind: 'num', label: `$\\dfrac{${a}}{${b}} =$`, expect: q(a, b), form: 'irreducible', attempts: 2 },
      mistakes,
      hint: `Décompose $${a}$ et $${b}$ en facteurs premiers, puis supprime tous les facteurs communs (pas seulement un).`,
      solution: [
        `$${a} = ${texFact(a)}$ et $${b} = ${texFact(b)}$.`,
        `Leurs facteurs communs donnent $${texFact(ga)} = ${ga}$, le plus grand diviseur commun.`,
        `$\\dfrac{${a}}{${b}} = \\dfrac{${p} \\times ${ga}}{${r} \\times ${ga}} = \\dfrac{${p}}{${r}}$, et $${p}$ et $${r}$ n’ont plus de diviseur commun autre que $1$.`,
      ],
      expected: r === 1 ? `$${p}$` : `$\\dfrac{${p}}{${r}}$`,
      key: `irr:${a}/${b}`,
      data: { kind: 'gen', a, b },
    };
  },
};

// ------------------------------------------------------------------ problèmes
const probleme: Generator = {
  id: 'c02-probleme',
  title: 'Problèmes : partages et rendez-vous',
  desc: 'Partager en paquets identiques (plus grand diviseur commun) ou retrouver un rendez-vous (plus petit multiple commun).',
  course: link('s5', '§ 5 Problèmes'),
  example: '\\text{bus toutes les } 12 \\text{ et } 18 \\text{ min : ensemble toutes les } 36 \\text{ min}',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.5)) {
      const g = rng.pick([4, 6, 8, 9, 12, 14, 15, 18, 21, 24]);
      let x = 1, y = 1;
      do { x = rng.int(2, 9); y = rng.int(2, 11); } while (gcd(x, y) !== 1 || x === y);
      const a = g * x, b = g * y;
      const [thing1, thing2, box, one] = rng.pick([['dragées', 'chocolats', 'sachets', 'sachet'], ['roses', 'tulipes', 'bouquets', 'bouquet'], ['crayons', 'gommes', 'trousses', 'trousse'], ['filles', 'garçons', 'équipes', 'équipe']]);
      const deBox = /^[aeiouéè]/.test(box) ? `d’${box}` : `de ${box}`;
      const mistakes: Mistake[] = divisors(g).filter((d) => d < g && d > 1).map((d) => ({ on: 'num' as const, value: q(d), msg: `Avec $${d}$ ${box}, le partage fonctionne, mais ce n’est pas le plus grand nombre possible.` }));
      if (lcm(a, b) !== g) mistakes.push({ on: 'num', value: q(lcm(a, b)), msg: 'Le nombre ' + deBox + ' doit diviser les deux quantités : on cherche un diviseur commun, pas un multiple commun.' });
      return {
        title: 'Partage équitable',
        statement: `On répartit $${a}$ ${thing1} et $${b}$ ${thing2} dans des ${box} identiques : chaque ${one} contient le même nombre de ${thing1} et le même nombre de ${thing2}, sans reste. Quel est le plus grand nombre ${deBox} possible ?`,
        answer: { kind: 'num', label: `Nombre ${deBox} :`, expect: q(g), attempts: 2 },
        mistakes,
        hint: `Le nombre ${deBox} doit diviser $${a}$ et $${b}$. Décompose les deux nombres en facteurs premiers et garde les facteurs communs.`,
        solution: [
          `Le nombre ${deBox} est un diviseur commun de $${a}$ et de $${b}$ ; on cherche le plus grand.`,
          `$${a} = ${texFact(a)}$ et $${b} = ${texFact(b)}$ : les facteurs communs donnent $${texFact(g)} = ${g}$.`,
          `On peut faire $${g}$ ${box}, chaque ${one} avec $${x}$ ${thing1} et $${y}$ ${thing2}.`,
        ],
        expected: `$${g}$ ${box}`,
        key: `pgcd:${a}:${b}`,
        data: { kind: 'gen', mode: 'gcd', a, b, answer: g },
      };
    }
    let a = 1, b = 1;
    do { a = rng.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30]); b = rng.pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30, 36]); } while (a === b || gcd(a, b) === 1 || a % b === 0 || b % a === 0);
    const L = lcm(a, b);
    const mistakes: Mistake[] = [{ on: 'num', value: q(a * b), msg: `$${a} \\times ${b} = ${a * b}$ est bien un multiple commun, mais pas le plus petit : ils se retrouvent avant.` }];
    if (gcd(a, b) > 1) mistakes.push({ on: 'num', value: q(gcd(a, b)), msg: 'On cherche quand les deux se retrouvent : un multiple commun des deux durées, pas un diviseur commun.' });
    const [who, unit] = rng.pick([['Deux bus partent ensemble du terminus ; l’un repasse toutes les', 'minutes'], ['Deux phares s’allument en même temps ; l’un clignote toutes les', 'secondes'], ['Deux roues dentées sont alignées ; l’une revient à sa position toutes les', 'dents']]);
    return {
      title: 'Rendez-vous',
      statement: `${who} $${a}$ ${unit}, l’autre toutes les $${b}$ ${unit}. Au bout de combien de ${unit} seront-ils de nouveau ensemble pour la première fois ?`,
      answer: { kind: 'num', label: 'Réponse :', unit, expect: q(L), attempts: 2 },
      mistakes,
      hint: `Le moment cherché est un multiple de $${a}$ et de $${b}$ : le plus petit possible. Liste les multiples de $${Math.max(a, b)}$ et cherche le premier qui est aussi multiple de $${Math.min(a, b)}$.`,
      solution: [
        `Le premier rendez-vous a lieu au plus petit multiple commun non nul de $${a}$ et de $${b}$.`,
        `$${a} = ${texFact(a)}$ et $${b} = ${texFact(b)}$ : on prend chaque facteur premier avec son plus grand exposant, $${texFact(L)} = ${L}$.`,
        `Contrôle par la liste : $${Array.from({ length: L / Math.max(a, b) }, (_, i) => (i + 1) * Math.max(a, b)).join(',\\ ')}$, et $${L}$ est le premier multiple de $${Math.min(a, b)}$.`,
      ],
      expected: `$${L}$ ${unit}`,
      key: `ppcm:${a}:${b}:${unit}`,
      data: { kind: 'gen', mode: 'lcm', a, b, answer: L },
    };
  },
};

export const ch02: ChapterPractice = {
  slug: CH,
  title: 'Arithmétique',
  generators: [multiples, nbDiviseurs, parite, premier, decomposer, irreductible, probleme],
};
