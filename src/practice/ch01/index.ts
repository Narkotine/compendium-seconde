/**
 * Générateurs du chapitre 01 — Nombres réels et intervalles.
 * Chaque type fixe d’abord la réponse, puis construit l’énoncé.
 */
import { type Q, q, add, sub, mul, absQ, neg, eq, isInt, isDecimal, texQ, gcd } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, NumSet } from '../engine/types';
import {
  type RealSet, type Ival, EMPTY, bounded, rayLo, rayHi, reals, fromIval, ival, qBound, NEG_INF, POS_INF,
  inter, union, setContains, setEq, texSet, setKey, singleton,
} from '../engine/interval';

const SETS: NumSet[] = ['N', 'Z', 'D', 'Q', 'R'];
const SET_TEX: Record<NumSet, string> = {
  N: '\\mathbb{N}',
  Z: '\\mathbb{Z}',
  D: '\\mathbb{D}',
  Q: '\\mathbb{Q}',
  R: '\\mathbb{R}',
};
const SET_NAME: Record<NumSet, string> = {
  N: 'les entiers naturels',
  Z: 'les entiers relatifs',
  D: 'les nombres décimaux',
  Q: 'les nombres rationnels',
  R: 'les nombres réels',
};

const CH = '01-nombres-reels-intervalles';
const link = (id: string, label: string) => ({ href: `#/ch/${CH}/${id}`, label });

function optionsSets(): string[] {
  return SETS.map((s) => `$${SET_TEX[s]}$`);
}

/** Comparaison de deux rationnels déjà connus, pour rédiger sans calculatrice. */
function cmpWords(a: Q, b: Q): '<' | '=' | '>' {
  const d = a.n * b.d - b.n * a.d;
  return d < 0 ? '<' : d > 0 ? '>' : '=';
}

// ------------------------------------------------------------------ classer
type ClassItem = { tex: string; set: NumSet; simplify?: string; why: string[]; key: string };

function classerPool(): ClassItem[] {
  const items: ClassItem[] = [];
  // N : entiers naturels, parfois « déguisés »
  for (const n of [0, 1, 3, 4, 7, 9, 12, 16, 25, 36, 49]) {
    items.push({
      tex: String(n),
      set: 'N',
      why: [`$${n}$ est un entier naturel, donc il appartient à $${SET_TEX.N}$.`],
      key: `N:${n}`,
    });
  }
  for (const [n, r] of [[4, 2], [9, 3], [16, 4], [25, 5], [36, 6], [49, 7], [81, 9]] as [number, number][]) {
    items.push({
      tex: `\\sqrt{${n}}`,
      set: 'N',
      simplify: String(r),
      why: [
        `On commence par simplifier : $\\sqrt{${n}} = ${r}$, car $${r}^2 = ${n}$.`,
        `$${r}$ est un entier naturel, donc $\\sqrt{${n}} \\in ${SET_TEX.N}$.`,
      ],
      key: `N:sqrt${n}`,
    });
  }
  for (const [a, b, r] of [[8, 2, 4], [15, 5, 3], [18, 3, 6], [0, 5, 0], [12, 4, 3]] as [number, number, number][]) {
    items.push({
      tex: `\\dfrac{${a}}{${b}}`,
      set: 'N',
      simplify: String(r),
      why: [
        `On simplifie d’abord : $\\dfrac{${a}}{${b}} = ${r}$.`,
        `$${r}$ est un entier naturel, donc $\\dfrac{${a}}{${b}} \\in ${SET_TEX.N}$.`,
      ],
      key: `N:${a}/${b}`,
    });
  }
  // Z pas N
  for (const n of [-1, -2, -3, -4, -5, -7, -8, -11, -12]) {
    items.push({
      tex: String(n),
      set: 'Z',
      why: [
        `$${n}$ est un entier relatif strictement négatif.`,
        `Il appartient à $${SET_TEX.Z}$, mais pas à $${SET_TEX.N}$ (les entiers naturels commencent à $0$).`,
      ],
      key: `Z:${n}`,
    });
  }
  for (const [a, b, r] of [[-12, 3, -4], [-18, 2, -9], [-15, 5, -3], [-8, 4, -2], [12, -3, -4]] as [number, number, number][]) {
    items.push({
      tex: `\\dfrac{${a}}{${b}}`,
      set: 'Z',
      simplify: String(r),
      why: [
        `On simplifie d’abord : $\\dfrac{${a}}{${b}} = ${r}$.`,
        `$${r}$ est un entier négatif, donc il est dans $${SET_TEX.Z}$ mais pas dans $${SET_TEX.N}$.`,
      ],
      key: `Z:${a}/${b}`,
    });
  }
  for (const [n, r] of [[16, 4], [25, 5], [36, 6], [9, 3]] as [number, number][]) {
    items.push({
      tex: `-\\sqrt{${n}}`,
      set: 'Z',
      simplify: String(-r),
      why: [
        `$-\\sqrt{${n}} = -${r}$, car $${r}^2 = ${n}$.`,
        `$-${r}$ est un entier négatif : il est dans $${SET_TEX.Z}$, pas dans $${SET_TEX.N}$.`,
      ],
      key: `Z:-sqrt${n}`,
    });
  }
  // D pas Z
  const decs: [string, string, string][] = [
    ['\\dfrac{7}{4}', '1{,}75', '7/4'],
    ['\\dfrac{7}{2}', '3{,}5', '7/2'],
    ['\\dfrac{3}{8}', '0{,}375', '3/8'],
    ['\\dfrac{7}{20}', '0{,}35', '7/20'],
    ['\\dfrac{1}{4}', '0{,}25', '1/4'],
    ['\\dfrac{1}{5}', '0{,}2', '1/5'],
    ['\\dfrac{9}{2}', '4{,}5', '9/2'],
    ['\\dfrac{13}{5}', '2{,}6', '13/5'],
    ['\\dfrac{11}{4}', '2{,}75', '11/4'],
    ['-\\dfrac{7}{4}', '-1{,}75', '-7/4'],
    ['-\\dfrac{3}{2}', '-1{,}5', '-3/2'],
    ['-\\dfrac{9}{4}', '-2{,}25', '-9/4'],
    ['3{,}14', '3{,}14', '3.14'],
    ['-1{,}6', '-1{,}6', '-1.6'],
    ['0{,}08', '0{,}08', '0.08'],
  ];
  for (const [tex, dec, key] of decs) {
    items.push({
      tex,
      set: 'D',
      simplify: dec,
      why: [
        `$${tex} = ${dec} = \\dfrac{\\ldots}{10^n}$ : c’est un nombre décimal (un nombre fini de chiffres après la virgule).`,
        `Ce n’est pas un entier, donc le plus petit ensemble est $${SET_TEX.D}$.`,
      ],
      key: `D:${key}`,
    });
  }
  // Q pas D (fractions irréductibles dont le dénominateur a un facteur autre que 2 et 5)
  const qs: [number, number][] = [[1, 3], [2, 3], [1, 6], [5, 6], [1, 7], [2, 7], [3, 7], [5, 7], [1, 9], [2, 9], [4, 9], [5, 12], [7, 12], [1, 11], [-2, 3], [-5, 6], [-1, 3], [4, 15], [5, 14], [-4, 9]];
  for (const [a, b] of qs) {
    const tex = a < 0 ? `-\\dfrac{${-a}}{${b}}` : `\\dfrac{${a}}{${b}}`;
    items.push({
      tex,
      set: 'Q',
      why: [
        `La fraction $${tex}$ est irréductible (le numérateur et le dénominateur sont premiers entre eux).`,
        `Le dénominateur $${Math.abs(b)}$ n’est pas de la forme $2^a5^b$, donc cette fraction n’est pas un nombre décimal.`,
        `C’est un rationnel non décimal : le plus petit ensemble est $${SET_TEX.Q}$.`,
      ],
      key: `Q:${a}/${b}`,
    });
  }
  // R pas Q
  for (const n of [2, 3, 5, 6, 7, 10, 11, 13]) {
    items.push({
      tex: `\\sqrt{${n}}`,
      set: 'R',
      why: [
        `$${n}$ n’est pas un carré parfait, donc $\\sqrt{${n}}$ est irrationnel (il n’est le quotient d’aucun entier).`,
        `Le plus petit ensemble qui le contient est $${SET_TEX.R}$.`,
      ],
      key: `R:sqrt${n}`,
    });
    items.push({
      tex: `-\\sqrt{${n}}`,
      set: 'R',
      why: [
        `$-\\sqrt{${n}}$ est l’opposé d’un irrationnel, donc irrationnel aussi.`,
        `Le plus petit ensemble qui le contient est $${SET_TEX.R}$.`,
      ],
      key: `R:-sqrt${n}`,
    });
  }
  items.push({
    tex: '\\pi',
    set: 'R',
    why: [
      `$\\pi$ est irrationnel : ce n’est pas une fraction, et $3{,}14$ n’en est qu’une valeur approchée.`,
      `Le plus petit ensemble qui le contient est $${SET_TEX.R}$.`,
    ],
    key: 'R:pi',
  });
  items.push({
    tex: '-\\pi',
    set: 'R',
    why: [
      `$-\\pi$ est irrationnel (opposé de $\\pi$). Attention : $3{,}14$ n’est qu’une valeur approchée de $\\pi$.`,
      `Le plus petit ensemble qui le contient est $${SET_TEX.R}$.`,
    ],
    key: 'R:-pi',
  });
  return items;
}

const CLASSER = classerPool();

const classer: Generator = {
  id: 'classer',
  title: 'Plus petit ensemble',
  desc: 'Classer un nombre dans le plus petit ensemble parmi N, Z, D, Q, R.',
  course: link('s1-1', '§ 1.1 Les ensembles de nombres'),
  example: '\\sqrt{49}\\in\\mathbb{N}',
  generate(rng: Rng): ExerciseBody {
    const set = rng.pick(SETS);
    const pool = CLASSER.filter((x) => x.set === set);
    const item = rng.pick(pool);
    const correct = SETS.indexOf(item.set);
    const mistakes = SETS.map((s, i) => {
      if (i === correct) return null;
      if (item.simplify && s === 'R' && item.tex.includes('sqrt')) {
        return { on: 'choice' as const, index: i, msg: `On ne classe pas d’après l’écriture. Simplifie d’abord : $${item.tex} = ${item.simplify}$.` };
      }
      if (item.simplify && s === 'Q' && item.set !== 'Q' && item.tex.includes('dfrac')) {
        return { on: 'choice' as const, index: i, msg: `Cette écriture est une fraction, mais elle se simplifie : $${item.tex} = ${item.simplify}$. On classe après avoir simplifié.` };
      }
      if (item.tex === '3{,}14' && s === 'R') {
        return { on: 'choice' as const, index: i, msg: `$3{,}14$ est un décimal exact. Ce n’est pas $\\pi$ (on écrit $\\pi \\approx 3{,}14$).` };
      }
      return null;
    }).filter((x): x is { on: 'choice'; index: number; msg: string } => !!x);
    return {
      title: 'Plus petit ensemble',
      statement: `Quel est le **plus petit** ensemble parmi $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{D}$, $\\mathbb{Q}$, $\\mathbb{R}$ qui contient le nombre $${item.tex}$ ?`,
      form: 'On simplifie d’abord, puis on choisit le plus petit ensemble.',
      answer: { kind: 'choice', options: optionsSets(), correct, attempts: 2 },
      hint: item.simplify
        ? `Simplifie d’abord l’écriture : que vaut $${item.tex}$ ? Ensuite, place le résultat dans le schéma $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{D}\\subset\\mathbb{Q}\\subset\\mathbb{R}$.`
        : `Place ce nombre dans le schéma emboîté $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{D}\\subset\\mathbb{Q}\\subset\\mathbb{R}$, en cherchant le plus petit ensemble possible.`,
      mistakes,
      solution: [
        ...item.why,
        `Rappel : ce nombre appartient aussi à tous les ensembles plus grands. La question demande le **plus petit**.`,
      ],
      expected: `$${item.tex} \\in ${SET_TEX[item.set]}$ (plus petit ensemble : ${SET_NAME[item.set]}).`,
      key: item.key,
      data: { kind: 'classer', tex: item.tex, set: item.set, simplified: item.simplify },
    };
  },
};

// ------------------------------------------------------------------ intervalles : construction
function randomBound(rng: Rng, avoid: Q[] = []): Q {
  for (let k = 0; k < 20; k++) {
    const v = rng.chance(0.7) ? q(rng.int(-8, 8)) : q(rng.signed(1, 7), 2);
    if (!avoid.some((a) => eq(a, v))) return v;
  }
  return q(rng.int(9, 12));
}

function twoOrdered(rng: Rng): [Q, Q] {
  let a = randomBound(rng);
  let b = randomBound(rng, [a]);
  if (a.n * b.d > b.n * a.d) [a, b] = [b, a];
  if (eq(a, b)) b = add(a, q(rng.int(1, 4)));
  return [a, b];
}

type IShape = 'bounded' | 'ray+' | 'ray-' | 'reals';

function randomIval(rng: Rng, opts?: { allowReals?: boolean; allowOpenInf?: boolean }): { set: RealSet; I: Ival; shape: IShape } {
  const shape = rng.weighted<IShape>([
    ['bounded', 6],
    ['ray+', 2],
    ['ray-', 2],
    ...(opts?.allowReals ? [['reals', 1] as const] : []),
  ]);
  if (shape === 'reals') {
    const I = ival(NEG_INF, POS_INF, false, false);
    return { set: reals(), I, shape };
  }
  if (shape === 'ray+') {
    const a = randomBound(rng);
    const c = rng.chance(0.5);
    const I = ival(qBound(a), POS_INF, c, false);
    return { set: rayLo(a, c), I, shape };
  }
  if (shape === 'ray-') {
    const b = randomBound(rng);
    const c = rng.chance(0.5);
    const I = ival(NEG_INF, qBound(b), false, c);
    return { set: rayHi(b, c), I, shape };
  }
  const [a, b] = twoOrdered(rng);
  const loC = rng.chance(0.5);
  const hiC = rng.chance(0.5);
  const I = ival(qBound(a), qBound(b), loC, hiC);
  return { set: bounded(a, b, loC, hiC), I, shape };
}

function ineqTex(I: Ival, v = 'x'): string {
  const lo = I.lo.kind === 'q' ? texQ(I.lo.v) : null;
  const hi = I.hi.kind === 'q' ? texQ(I.hi.v) : null;
  if (lo && hi) {
    const lrel = I.loClosed ? '\\leqslant' : '<';
    const rrel = I.hiClosed ? '\\leqslant' : '<';
    return `${lo} ${lrel} ${v} ${rrel} ${hi}`;
  }
  if (lo && !hi) {
    const rel = I.loClosed ? '\\geqslant' : '>';
    return `${v} ${rel} ${lo}`;
  }
  if (!lo && hi) {
    const rel = I.hiClosed ? '\\leqslant' : '<';
    return `${v} ${rel} ${hi}`;
  }
  return `${v}\\in\\mathbb{R}`;
}

const ecrireIntervalle: Generator = {
  id: 'ecrire-intervalle',
  title: 'Inégalité → intervalle',
  desc: 'Traduire une inégalité en intervalle, avec les bons crochets.',
  course: link('s5-1', '§ 5.1 Écrire et représenter un intervalle'),
  example: '-2<x\\leqslant 5\\iff x\\in\\left]-2\\,;5\\right]',
  generate(rng: Rng): ExerciseBody {
    const { set, I } = randomIval(rng);
    const ineq = ineqTex(I);
    const mistakes: ExerciseBody['mistakes'] = [];
    if (I.lo.kind === 'q' && I.hi.kind === 'q' && !eq(I.lo.v, I.hi.v)) {
      mistakes.push({
        on: 'interval',
        set: bounded(I.hi.v, I.lo.v, I.hiClosed, I.loClosed),
        msg: 'La plus petite borne s’écrit à gauche.',
      });
    }
    if (I.hi.kind === 'posinf') {
      mistakes.push({
        on: 'interval',
        set: fromIval(ival(I.lo, POS_INF, I.loClosed, true)),
        msg: 'Du côté de $+\\infty$, le crochet est toujours ouvert : l’infini n’est pas un nombre.',
      });
    }
    if (I.lo.kind === 'neginf') {
      mistakes.push({
        on: 'interval',
        set: fromIval(ival(NEG_INF, I.hi, true, I.hiClosed)),
        msg: 'Du côté de $-\\infty$, le crochet est toujours ouvert : l’infini n’est pas un nombre.',
      });
    }
    if (I.lo.kind === 'q' && I.hi.kind === 'q') {
      const flipped = bounded(I.lo.v, I.hi.v, !I.loClosed, !I.hiClosed);
      if (!setEq(flipped, set)) {
        mistakes.push({
          on: 'interval',
          set: flipped,
          msg: 'Inégalité large ($\\leqslant$, $\\geqslant$) : crochet fermé. Inégalité stricte ($<$, $>$) : crochet ouvert.',
        });
      }
    }
    return {
      title: 'Écrire un intervalle',
      statement: `Écrire sous forme d’intervalle l’ensemble des réels $x$ tels que $${ineq}$.`,
      display: ineq,
      form: 'On écrit la plus petite borne à gauche. Du côté d’un infini, le crochet est ouvert.',
      answer: { kind: 'interval', expect: set, attempts: 2 },
      hint: 'Repère les bornes. Pour chacune : inégalité large, crochet fermé ; inégalité stricte, crochet ouvert. S’il n’y a pas de borne d’un côté, écris $-\\infty$ ou $+\\infty$ avec un crochet ouvert.',
      mistakes,
      solution: [
        `On identifie les bornes, la plus petite à gauche.`,
        I.lo.kind === 'q' && I.hi.kind === 'q'
          ? `$${ineq}$ se traduit par $x \\in ${texSet(set)}$ : ${I.loClosed ? 'inégalité large à gauche, crochet fermé' : 'inégalité stricte à gauche, crochet ouvert'} ; ${I.hiClosed ? 'inégalité large à droite, crochet fermé' : 'inégalité stricte à droite, crochet ouvert'}.`
          : `Il n’y a qu’une borne finie : on complète par $-\\infty$ ou $+\\infty$ avec un crochet ouvert. Ainsi $${ineq}$ s’écrit $x \\in ${texSet(set)}$.`,
      ],
      expected: `$x \\in ${texSet(set)}$`,
      key: `ecr:${setKey(set)}`,
      data: { kind: 'intervalle', ineq, interval: setKey(set) },
    };
  },
};

// ------------------------------------------------------------------ appartient

/** √n appartient-il à l’ensemble ? Comparaison exacte par les carrés (n entier non carré). */
function sqrtInSet(s: RealSet, n: number): boolean {
  if (s.kind === 'empty') return false;
  const cmp = (bound: Q): -1 | 0 | 1 => {
    // signe de √n - bound. Si bound <= 0 : √n > bound.
    if (bound.n <= 0) return 1;
    const left = n * bound.d * bound.d;
    const right = bound.n * bound.n;
    return left < right ? -1 : left > right ? 1 : 0;
  };
  return s.parts.some((I) => {
    let leftOk = true;
    if (I.lo.kind === 'q') {
      const c = cmp(I.lo.v);
      leftOk = c > 0 || (c === 0 && I.loClosed);
    }
    let rightOk = true;
    if (I.hi.kind === 'q') {
      const c = cmp(I.hi.v);
      rightOk = c < 0 || (c === 0 && I.hiClosed);
    }
    return leftOk && rightOk;
  });
}

const appartient: Generator = {
  id: 'appartient',
  title: 'Appartenance à un intervalle',
  desc: 'Décider si un nombre appartient à un intervalle, surtout aux bornes.',
  course: link('s5-1', '§ 5.1 Écrire et représenter un intervalle'),
  example: '5\\in\\left]-2\\,;5\\right]',
  generate(rng: Rng): ExerciseBody {
    // On fixe d’abord la réponse (oui / non), puis un point qui la réalise.
    const wantInside = rng.chance(0.5);
    const { set, I } = randomIval(rng, { allowReals: false });
    let tex = '';
    let inside = false;
    let why: string[] = [];
    let key = '';

    const mode = rng.pick(['bound', 'inside', 'outside', 'sqrt'] as const);
    if (mode === 'bound' && I.lo.kind === 'q') {
      const atLo = rng.chance(0.5) || I.hi.kind !== 'q';
      const end = atLo ? 'lo' : 'hi';
      const v = end === 'lo' ? I.lo.v : (I.hi as { kind: 'q'; v: Q }).v;
      const closed = end === 'lo' ? I.loClosed : I.hiClosed;
      inside = closed;
      tex = texQ(v);
      why = [
        `$${tex}$ est une **borne** de l’intervalle $${texSet(set)}$.`,
        closed
          ? `Le crochet est fermé de ce côté, donc la borne est comprise : $${tex} \\in ${texSet(set)}$.`
          : `Le crochet est ouvert de ce côté, donc la borne est exclue : $${tex} \\notin ${texSet(set)}$.`,
      ];
      key = `app:bound:${setKey(set)}:${tex}:${inside ? 1 : 0}`;
    } else if (mode === 'sqrt' && I.hi.kind === 'q' && isInt(I.hi.v) && I.hi.v.n > 1) {
      // On choisit un entier n non carré pour comparer √n aux bornes par des carrés, sans calculatrice.
      const b = I.hi.v.n;
      const greater = rng.chance(0.5);
      const raw = greater ? b * b + rng.int(1, Math.max(1, 2 * b - 1)) : Math.max(2, (b - 1) * (b - 1) + rng.int(1, Math.max(1, 2 * (b - 1) - 1)));
      const loSq = Math.floor(Math.sqrt(raw));
      const nn = loSq * loSq === raw ? raw + 1 : raw;
      const a2 = Math.floor(Math.sqrt(nn));
      const sqLo = a2 * a2;
      const sqHi = (a2 + 1) * (a2 + 1);
      if (sqLo < nn && nn < sqHi) {
        tex = `\\sqrt{${nn}}`;
        inside = sqrtInSet(set, nn);
        why = [
          `On encadre $\\sqrt{${nn}}$ par des entiers, sans calculatrice : $${sqLo} < ${nn} < ${sqHi}$, donc $${a2} < \\sqrt{${nn}} < ${a2 + 1}$.`,
          `On compare ensuite avec les bornes de $${texSet(set)}$.`,
          inside ? `Ainsi $\\sqrt{${nn}} \\in ${texSet(set)}$.` : `Ainsi $\\sqrt{${nn}} \\notin ${texSet(set)}$.`,
        ];
        key = `app:sqrt:${setKey(set)}:${nn}:${inside ? 1 : 0}`;
      }
    }

        if (!key) {
      // point intérieur ou clairement extérieur, rationnel
      if (I.lo.kind === 'q' && I.hi.kind === 'q') {
        const mid = q(I.lo.v.n * I.hi.v.d + I.hi.v.n * I.lo.v.d, 2 * I.lo.v.d * I.hi.v.d);
        const outsideLeft = sub(I.lo.v, q(1));
        const outsideRight = add(I.hi.v, q(1));
        const pickInside = wantInside || mode === 'inside';
        const v = pickInside ? mid : rng.pick([outsideLeft, outsideRight]);
        inside = setContains(set, v);
        tex = texQ(v);
        why = [
          inside
            ? `$${tex}$ est strictement entre les bornes de $${texSet(set)}$ (et les bornes ouvertes ne le concernent pas). Donc $${tex} \\in ${texSet(set)}$.`
            : `$${tex}$ est à l’extérieur de $${texSet(set)}$ : il n’est pas entre les bornes. Donc $${tex} \\notin ${texSet(set)}$.`,
        ];
        key = `app:pt:${setKey(set)}:${tex}:${inside ? 1 : 0}`;
      } else if (I.lo.kind === 'q') {
        const v = wantInside ? add(I.lo.v, q(1)) : sub(I.lo.v, q(1));
        inside = setContains(set, v);
        tex = texQ(v);
        why = [
          `L’intervalle $${texSet(set)}$ ${I.loClosed ? 'commence à' : 'commence juste après'} $${texQ(I.lo.v)}$ et n’a pas de borne à droite.`,
          inside ? `$${tex} \\in ${texSet(set)}$.` : `$${tex} \\notin ${texSet(set)}$.`,
        ];
        key = `app:ray:${setKey(set)}:${tex}:${inside ? 1 : 0}`;
      } else if (I.hi.kind === 'q') {
        const v = wantInside ? sub(I.hi.v, q(1)) : add(I.hi.v, q(1));
        inside = setContains(set, v);
        tex = texQ(v);
        why = [
          `L’intervalle $${texSet(set)}$ ${I.hiClosed ? 'va jusqu’à' : 's’arrête juste avant'} $${texQ(I.hi.v)}$ et n’a pas de borne à gauche.`,
          inside ? `$${tex} \\in ${texSet(set)}$.` : `$${tex} \\notin ${texSet(set)}$.`,
        ];
        key = `app:ray:${setKey(set)}:${tex}:${inside ? 1 : 0}`;
      }
    }

    if (!key) {
      // repli sûr
      const v = q(0);
      inside = setContains(set, v);
      tex = '0';
      why = [inside ? `$0 \\in ${texSet(set)}$.` : `$0 \\notin ${texSet(set)}$.`];
      key = `app:0:${setKey(set)}:${inside ? 1 : 0}`;
    }

    const correct = inside ? 0 : 1;
    return {
      title: 'Appartenance',
      statement: `Le nombre $${tex}$ appartient-il à l’intervalle $${texSet(set)}$ ?`,
      display: `${tex}\\;\\text{et}\\;${texSet(set)}`,
      answer: { kind: 'choice', options: ['Oui', 'Non'], correct, attempts: 1 },
      hint: 'Si le nombre est une borne, regarde le crochet : tourné vers le trait, la borne est comprise ; tourné vers l’extérieur, elle est exclue.',
      mistakes: [
        {
          on: 'choice',
          index: 1 - correct,
          msg: inside
            ? 'Ce nombre est dans l’intervalle. Si c’est une borne, vérifie que le crochet est fermé de ce côté.'
            : 'Ce nombre n’est pas dans l’intervalle. Si c’est une borne, un crochet ouvert l’exclut.',
        },
      ],
      solution: why,
      expected: inside ? `$${tex} \\in ${texSet(set)}$` : `$${tex} \\notin ${texSet(set)}$`,
      key,
      data: { kind: 'appartient', tex, interval: setKey(set), inside },
    };
  },
};

// ------------------------------------------------------------------ inter-union
const interUnion: Generator = {
  id: 'inter-union',
  title: 'Intersection et réunion',
  desc: 'Calculer I ∩ J ou I ∪ J, y compris l’ensemble vide et les réunions à trou.',
  course: link('s5-2', '§ 5.2 Intersection et réunion'),
  example: '\\left[-2\\,;3\\right]\\cap\\left]1\\,;5\\right]=\\left]1\\,;3\\right]',
  generate(rng: Rng): ExerciseBody {
    // On choisit d’abord le type de résultat, puis on construit I et J.
    const op = rng.pick(['cap', 'cup'] as const);
    const flavor = rng.pick(op === 'cap' ? (['overlap', 'empty', 'touch'] as const) : (['overlap', 'gap', 'touch'] as const));

    const a = q(rng.int(-6, 0));
    const b = add(a, q(rng.int(2, 5)));
    const c = flavor === 'empty' || flavor === 'gap'
      ? add(b, q(rng.int(1, 3)))
      : q(a.n + 1 + rng.int(0, Math.max(0, b.n - a.n - 1)));
    const d = add(c, q(rng.int(2, 5)));

    // Ajuster c pour overlap / touch
    let Iset: RealSet;
    let Jset: RealSet;
    const IclosedL = rng.chance(0.6);
    const IclosedR = rng.chance(0.6);
    const JclosedL = rng.chance(0.6);
    const JclosedR = rng.chance(0.6);

    if (flavor === 'overlap') {
      // I = [a;b], J = [c;d] with a < c < b < d
      const gap = b.n - a.n;
      const c2 = q(a.n + rng.int(1, Math.max(1, gap - 1)));
      const d2 = q(Math.max(c2.n + 2, b.n + rng.int(1, 3)));
      Iset = bounded(a, b, IclosedL, IclosedR);
      Jset = bounded(c2, d2, JclosedL, JclosedR);
    } else if (flavor === 'touch') {
      // I ends at t, J starts at t
      const t = b;
      Iset = bounded(a, t, IclosedL, IclosedR);
      Jset = bounded(t, d, JclosedL, JclosedR);
    } else {
      // empty / gap : I ends at b, J starts at c > b
      const c2 = add(b, q(rng.int(1, 3)));
      const d2 = add(c2, q(rng.int(2, 4)));
      Iset = bounded(a, b, IclosedL, IclosedR);
      Jset = bounded(c2, d2, JclosedL, JclosedR);
    }

    // Parfois on inverse I et J (l’ordre d’écriture)
    if (rng.chance(0.5)) [Iset, Jset] = [Jset, Iset];

    const result = op === 'cap' ? inter(Iset, Jset) : union(Iset, Jset);
    const opTex = op === 'cap' ? '\\cap' : '\\cup';
    const opName = op === 'cap' ? 'l’intersection' : 'la réunion';
    const mistakes: ExerciseBody['mistakes'] = [];
    const other = op === 'cap' ? union(Iset, Jset) : inter(Iset, Jset);
    if (!setEq(other, result)) {
      mistakes.push({
        on: 'interval',
        set: other,
        msg: op === 'cap'
          ? 'Tu as calculé la réunion (les réels qui sont dans I ou dans J) au lieu de l’intersection (dans I et dans J).'
          : 'Tu as calculé l’intersection (les réels qui sont dans I et dans J) au lieu de la réunion.',
      });
    }
    if (op === 'cap' && result.kind !== 'empty') {
      mistakes.push({
        on: 'interval',
        set: EMPTY,
        msg: 'Les deux intervalles ont des réels en commun : l’intersection n’est pas vide. Dessine-les sur la même droite.',
      });
    }
    return {
      title: op === 'cap' ? 'Intersection' : 'Réunion',
      statement: `On pose $I = ${texSet(Iset)}$ et $J = ${texSet(Jset)}$. Déterminer $I ${opTex} J$.`,
      display: `I ${opTex} J = ${texSet(Iset)} ${opTex} ${texSet(Jset)}`,
      form: op === 'cap' ? 'Si aucun réel n’est dans les deux, on écrit ∅.' : 'S’il reste un « trou », on laisse la réunion de deux intervalles.',
      answer: { kind: 'interval', expect: result, attempts: 2 },
      hint: op === 'cap'
        ? 'Dessine I et J sur la même droite. L’intersection est la partie commune. Une borne n’est dans l’intersection que si elle appartient aux deux intervalles.'
        : 'Dessine I et J sur la même droite. La réunion est tout ce qui est colorié. S’il y a un trou, on laisse deux intervalles reliés par ∪.',
      mistakes,
      solution: [
        `On représente $${texSet(Iset)}$ et $${texSet(Jset)}$ sur la même droite.`,
        op === 'cap'
          ? `L’intersection $I \\cap J$ est l’ensemble des réels qui sont **dans I et dans J**. Une borne n’est comprise que si elle appartient aux deux.`
          : `La réunion $I \\cup J$ est l’ensemble des réels qui sont **dans I ou dans J** (au moins l’un des deux).`,
        result.kind === 'empty'
          ? `Les deux intervalles ne se rencontrent pas : $I \\cap J = \\varnothing$.`
          : `Ainsi $I ${opTex} J = ${texSet(result)}$.`,
      ],
      expected: `$I ${opTex} J = ${texSet(result)}$`,
      key: `iu:${op}:${setKey(Iset)}:${setKey(Jset)}`,
      data: { kind: 'interunion', op, left: setKey(Iset), right: setKey(Jset), result: setKey(result) },
    };
  },
};

// ------------------------------------------------------------------ distance
const distance: Generator = {
  id: 'distance',
  title: 'Valeur absolue et distance',
  desc: 'Calculer |a| ou la distance |a − b| entre deux réels.',
  course: link('s6-1', '§ 6.1 La distance à zéro'),
  example: '\\lvert 5-(-2)\\rvert=7',
  generate(rng: Rng): ExerciseBody {
    const kind = rng.pick(['abs', 'dist'] as const);
    if (kind === 'abs') {
      // On choisit d’abord la valeur (positive), puis le nombre dont c’est la valeur absolue.
      const expect = rng.chance(0.7) ? q(rng.int(0, 9)) : q(rng.int(1, 15), 2);
      const src = rng.chance(0.45) ? neg(expect) : expect;
      // parfois src = expect déjà positif
      if (eq(expect, q(0))) { /* 0 only */ }
      const tex = texQ(src);
      const mistakes = [
        { on: 'num' as const, value: src, msg: 'La valeur absolue est une distance : elle ne peut pas être négative. $\\lvert a\\rvert = -a$ lorsque $a$ est négatif, et $-a$ est alors positif.' },
        { on: 'num' as const, value: neg(expect), msg: 'Une valeur absolue est toujours positive (ou nulle). Tu as indiqué l’opposé du résultat.' },
      ];
      return {
        title: 'Valeur absolue',
        statement: `Calculer $\\lvert ${tex} \\rvert$.`,
        display: `\\lvert ${tex} \\rvert`,
        answer: { kind: 'num', label: `$\\lvert ${tex} \\rvert =$`, expect, attempts: 2 },
        hint: `Par définition, $\\lvert a\\rvert = a$ si $a \\geqslant 0$, et $\\lvert a\\rvert = -a$ si $a \\leqslant 0$. C’est la distance entre $0$ et $a$.`,
        mistakes,
        solution: [
          eq(src, expect) || src.n >= 0
            ? `$${tex} \\geqslant 0$, donc $\\lvert ${tex} \\rvert = ${texQ(expect)}$.`
            : `$${tex} < 0$, donc $\\lvert ${tex} \\rvert = -(${tex}) = ${texQ(expect)}$.`,
          `C’est la distance entre $0$ et $${tex}$ sur la droite numérique.`,
        ],
        expected: `$\\lvert ${tex} \\rvert = ${texQ(expect)}$`,
        key: `abs:${tex}`,
        data: { kind: 'abs', value: src, expect },
      };
    }
    // distance : on choisit d’abord d > 0, puis deux nombres dont la distance est d.
    const expect = rng.chance(0.6) ? q(rng.int(1, 10)) : q(rng.int(1, 15), 2);
    const a = rng.chance(0.7) ? q(rng.int(-8, 8)) : q(rng.signed(1, 9), 2);
    const sign = rng.chance(0.5) ? 1 : -1;
    const b = sign === 1 ? add(a, expect) : sub(a, expect);
    const mistakes = [
      { on: 'num' as const, value: sub(a, b), msg: 'Une distance est toujours positive : c’est $\\lvert a-b\\rvert$, pas $a-b$.' },
      { on: 'num' as const, value: absQ(sub(absQ(a), absQ(b))), msg: 'Tu as oublié les signes. La distance entre $a$ et $b$ est $\\lvert a-b\\rvert$, en conservant chaque signe, par exemple $\\lvert 5-(-2)\\rvert = 7$ et non $5-2=3$.' },
    ];
    return {
      title: 'Distance entre deux réels',
      statement: `Calculer la distance entre $${texQ(a)}$ et $${texQ(b)}$.`,
      display: `\\lvert ${texQ(a)} - (${texQ(b)}) \\rvert`,
      form: 'On écrit la différence complète, avec les signes, puis on prend la valeur absolue.',
      answer: { kind: 'num', label: `$\\lvert ${texQ(a)} - (${texQ(b)}) \\rvert =$`, expect, attempts: 2 },
      hint: `La distance entre deux réels $a$ et $b$ est $\\lvert a-b\\rvert$ (égale à $\\lvert b-a\\rvert$). Écris la différence avec ses parenthèses, surtout s’il y a des nombres négatifs.`,
      mistakes,
      solution: [
        `La distance entre $${texQ(a)}$ et $${texQ(b)}$ est $\\lvert ${texQ(a)} - (${texQ(b)}) \\rvert$.`,
        `$\\lvert ${texQ(a)} - (${texQ(b)}) \\rvert = \\lvert ${texQ(sub(a, b))} \\rvert = ${texQ(expect)}$.`,
        `On retrouve le même résultat avec $\\lvert ${texQ(b)} - (${texQ(a)}) \\rvert$.`,
      ],
      expected: `$${texQ(expect)}$`,
      key: `dist:${texQ(a)}:${texQ(b)}`,
      data: { kind: 'distance', a, b, expect },
    };
  },
};

// ------------------------------------------------------------------ centre-rayon
const centreRayon: Generator = {
  id: 'centre-rayon',
  title: 'Centre et rayon',
  desc: 'Traduire |x − a| ≤ r (ou < r) en intervalle, y compris |x + a|.',
  course: link('s6-2', '§ 6.2 Intervalle de centre a et de rayon r'),
  example: '\\lvert x+3\\rvert<0{,}5\\iff x\\in\\left]-3{,}5\\,;-2{,}5\\right[',
  generate(rng: Rng): ExerciseBody {
    // On choisit d’abord le centre a et le rayon r > 0, puis l’écriture de l’énoncé.
    const a = rng.chance(0.5) ? q(rng.int(-6, 6)) : q(rng.signed(1, 7), 2);
    const r = rng.pick([q(1), q(2), q(3), q(4), q(1, 2), q(3, 2), q(5, 2), q(1, 4)]);
    const strict = rng.chance(0.4);
    const lo = sub(a, r);
    const hi = add(a, r);
    const set = bounded(lo, hi, !strict, !strict);
    const plusForm = a.n !== 0 && rng.chance(0.5);
    const inner = plusForm ? `x + (${texQ(neg(a))})`.replace('+ (-', '− ').replace(')', '') : `x - (${texQ(a)})`;
    // Cleaner inner:
    let innerTex: string;
    if (plusForm) {
      // |x + (-a)| written as |x + k| with k = -a, or |x - a|
      const k = neg(a);
      innerTex = k.n < 0 ? `x - ${texQ(absQ(k))}` : `x + ${texQ(k)}`;
    } else {
      innerTex = a.n < 0 ? `x + ${texQ(absQ(a))}` : eq(a, q(0)) ? 'x' : `x - ${texQ(a)}`;
    }
    const rel = strict ? '<' : '\\leqslant';
    const display = `\\lvert ${innerTex} \\rvert ${rel} ${texQ(r)}`;
    const wrongCentre = plusForm || (innerTex.includes('+') && a.n !== 0);
    const mistakes: ExerciseBody['mistakes'] = [];
    if (a.n !== 0) {
      const wrong = bounded(sub(neg(a), r), add(neg(a), r), !strict, !strict);
      if (!setEq(wrong, set)) {
        mistakes.push({
          on: 'interval',
          set: wrong,
          msg: `Tu as pris $${texQ(neg(a))}$ pour centre au lieu de $${texQ(a)}$. On réécrit $\\lvert ${innerTex} \\rvert = \\lvert x - (${texQ(a)}) \\rvert$ : le centre est $${texQ(a)}$.`,
        });
      }
    }
    const openFlip = bounded(lo, hi, strict, strict);
    if (!setEq(openFlip, set)) {
      mistakes.push({
        on: 'interval',
        set: openFlip,
        msg: strict
          ? 'L’inégalité est stricte ($<$) : les bornes sont exclues, les crochets sont ouverts.'
          : 'L’inégalité est large ($\\leqslant$) : les bornes sont comprises, les crochets sont fermés.',
      });
    }
    return {
      title: 'Intervalle de centre et de rayon',
      statement: `Écrire sous forme d’intervalle l’ensemble des réels $x$ tels que $${display}$.`,
      display,
      form: 'On écrit d’abord |x − a|, on lit le centre a et le rayon r, puis [a − r ; a + r].',
      answer: { kind: 'interval', expect: set, attempts: 2 },
      hint: `Réécris l’intérieur sous la forme $\\lvert x - a\\rvert$. Par exemple $\\lvert x + 3\\rvert = \\lvert x - (-3)\\rvert$ : le centre est $-3$, pas $3$. Puis l’intervalle va de $a-r$ à $a+r$, crochets ${strict ? 'ouverts' : 'fermés'}.`,
      mistakes,
      solution: [
        `$\\lvert ${innerTex} \\rvert = \\lvert x - (${texQ(a)}) \\rvert$ : le centre est $${texQ(a)}$ et le rayon est $${texQ(r)}$.`,
        `Les réels $x$ tels que $\\lvert x - (${texQ(a)}) \\rvert ${rel} ${texQ(r)}$ sont ceux dont la distance à $${texQ(a)}$ est ${strict ? 'strictement inférieure' : 'inférieure ou égale'} à $${texQ(r)}$.`,
        `Ils forment l’intervalle $${texSet(set)}$ (de $${texQ(lo)}$ à $${texQ(hi)}$, crochets ${strict ? 'ouverts, car l’inégalité est stricte' : 'fermés, car l’inégalité est large'}).`,
      ],
      expected: `$x \\in ${texSet(set)}$`,
      key: `cr:${texQ(a)}:${texQ(r)}:${strict ? 1 : 0}:${innerTex}`,
      data: { kind: 'centre-rayon', a, r, strict, interval: setKey(set) },
    };
  },
};

export const ch01: ChapterPractice = {
  slug: CH,
  title: 'Nombres réels et intervalles',
  generators: [classer, ecrireIntervalle, appartient, interUnion, distance, centreRayon],
};

export const chapters: ChapterPractice[] = [ch01];
