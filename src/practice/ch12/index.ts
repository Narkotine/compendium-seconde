/** Générateurs du chapitre 12 — Fonctions de référence : carré, inverse, valeur absolue, racine, cube. */
import { q, eq, mul, divQ, neg, cmp, texQ, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { bounded, rayLo, rayHi, union, reals, setEq, texSet, EMPTY, type RealSet } from '../engine/interval';
import { linkTo, mcq, par, tf } from '../gen/util';

const CH = '12-fonctions-de-reference';
const link = linkTo(CH);
const sq = (v: Q) => mul(v, v);
/** Carré parfait « propre » : entier ou fraction simple. */
function root(rng: Rng): Q { return rng.chance(0.8) ? q(rng.int(1, 9)) : q(rng.int(1, 7), rng.pick([2, 3, 5])); }

// ------------------------------------------------------------------ x² = k
const carreEq: Generator = {
  id: 'c12-carre-equation',
  title: 'Équation x² = k',
  desc: 'Résoudre x² = k : deux solutions si k > 0, une si k = 0, aucune si k < 0.',
  course: link('s1', '§ 1 La fonction carré'),
  example: 'x^2 = 9 \\iff x = 3 \\text{ ou } x = -3',
  generate(rng: Rng): ExerciseBody {
    const kind = rng.pick(['pos', 'pos', 'pos', 'neg', 'zero', 'shift']);
    if (kind === 'shift') {
      // (x − a)² = r²
      const a = rng.signed(1, 6), r = rng.int(1, 6);
      const sols = [q(a - r), q(a + r)];
      const ms: Mistake[] = [{ on: 'set', values: [q(a + r)], msg: `Il manque une solution : $x ${a < 0 ? '+' : '-'} ${Math.abs(a)} = ${r}$ **ou** $x ${a < 0 ? '+' : '-'} ${Math.abs(a)} = -${r}$.` }];
      if (!eq(q(-a - r), q(a - r)) && !(sols.some((s) => eq(s, q(-a + r))) && sols.some((s) => eq(s, q(-a - r))))) ms.push({ on: 'set', values: [q(-a - r), q(-a + r)], msg: `Signe : $x ${a < 0 ? '+' : '-'} ${Math.abs(a)} = ${r}$ donne $x = ${a + r}$ (on ajoute $${par(a)}$ des deux côtés).` });
      return {
        title: 'Équation avec un carré',
        statement: `Résoudre dans $\\mathbb{R}$ l’équation $(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2 = ${r * r}$.`,
        answer: { kind: 'set', label: 'Solutions :', expect: sols, attempts: 2 },
        mistakes: ms,
        hint: `Pose $X = x ${a < 0 ? '+' : '-'} ${Math.abs(a)}$ : $X^2 = ${r * r} \\iff X = ${r}$ ou $X = -${r}$.`,
        solution: [
          `$(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2 = ${r * r} \\iff x ${a < 0 ? '+' : '-'} ${Math.abs(a)} = ${r}$ ou $x ${a < 0 ? '+' : '-'} ${Math.abs(a)} = -${r}$.`,
          `D’où $x = ${a + r}$ ou $x = ${a - r}$.`,
        ],
        expected: `$${a - r}\\ ;\\ ${a + r}$`,
        key: `ce:s:${a}:${r}`,
        data: { kind: 'gen', form: 'shift', a, r },
      };
    }
    const r = root(rng);
    const k = kind === 'neg' ? neg(sq(r)) : kind === 'zero' ? q(0) : sq(r);
    const sols = kind === 'pos' ? [neg(r), r] : kind === 'zero' ? [q(0)] : [];
    const ms: Mistake[] = [];
    if (kind === 'pos') {
      ms.push({ on: 'set', values: [r], msg: `Il manque une solution : $(-${tf(r)})^2 = ${tf(k)}$ aussi.` });
      if (!eq(k, r)) ms.push({ on: 'set', values: [neg(k), k], msg: `Tu as oublié la racine carrée : $x^2 = ${tf(k)} \\iff x = \\sqrt{${tf(k)}}$ ou $x = -\\sqrt{${tf(k)}}$.` });
    }
    if (kind === 'neg') ms.push({ on: 'set', values: [neg(r), r], msg: `Un carré n’est jamais négatif : $x^2 = ${tf(k)}$ n’a **aucune** solution (appuie sur ∅).` });
    return {
      title: 'Équation x² = k',
      statement: `Résoudre dans $\\mathbb{R}$ l’équation $x^2 = ${tf(k)}$ (s’il n’y a pas de solution, appuyer sur ∅).`,
      answer: { kind: 'set', label: 'Solutions :', expect: sols, attempts: 2 },
      mistakes: ms,
      hint: 'Si $k > 0$, $x^2 = k \\iff x = \\sqrt{k}$ ou $x = -\\sqrt{k}$ ; si $k = 0$, une seule solution ; si $k < 0$, aucune (un carré est positif).',
      solution: [
        kind === 'pos' ? `$${tf(k)} > 0$ et $\\sqrt{${tf(k)}} = ${tf(r)}$.` : kind === 'zero' ? '$x^2 = 0 \\iff x = 0$.' : `$${tf(k)} < 0$ : un carré est toujours positif ou nul.`,
        kind === 'pos' ? `$x^2 = ${tf(k)} \\iff x = ${tf(r)}$ ou $x = -${tf(r)}$.` : kind === 'zero' ? 'Une seule solution : $0$.' : 'L’équation n’a **aucune** solution : $\\mathscr{S} = \\varnothing$.',
      ],
      expected: kind === 'neg' ? '$\\varnothing$' : `$${sols.map(tf).join('\\ ;\\ ')}$`,
      key: `ce:${tf(k)}`,
      data: { kind: 'gen', form: 'k', k },
    };
  },
};

// ------------------------------------------------------------------ x² < k
const RELS = { '<': '<', '<=': '\\leqslant', '>': '>', '>=': '\\geqslant' } as const;
type Rel = keyof typeof RELS;
function sqSet(k: Q, rel: Rel): RealSet {
  if (k.n < 0) return rel === '<' || rel === '<=' ? EMPTY : reals();
  if (k.n === 0) {
    if (rel === '<') return EMPTY;
    if (rel === '>=') return reals();
  }
  const r = q(Math.round(Math.sqrt(k.n)), Math.round(Math.sqrt(k.d)));
  const large = rel.length === 2;
  if (rel === '<' || rel === '<=') return bounded(neg(r), r, large, large);
  return union(rayHi(neg(r), large), rayLo(r, large));
}
const carreIneq: Generator = {
  id: 'c12-carre-inequation',
  title: 'Inéquation x² < k',
  desc: 'Résoudre x² < k ou x² ≥ k avec la courbe de la fonction carré (attention : pas x < √k seulement).',
  course: link('s1', '§ 1 La fonction carré'),
  example: 'x^2 < 9 \\iff -3 < x < 3',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const r = rng.chance(0.85) ? q(rng.int(1, 9)) : q(rng.int(1, 5), 2);
      const negk = rng.chance(0.12);
      const k = negk ? neg(sq(r)) : sq(r);
      const rel = rng.pick(['<', '<=', '>', '>='] as Rel[]);
      const S = sqSet(k, rel);
      const ms: Mistake[] = [];
      const large = rel.length === 2;
      if (!negk) {
        if (rel === '<' || rel === '<=') ms.push({ on: 'interval', set: rayHi(r, large), msg: `$x^2 ${RELS[rel]} ${tf(k)}$ ne donne pas $x ${RELS[rel]} ${tf(r)}$ : par exemple $x = ${tf(neg(mul(r, q(2))))}$ vérifie cette inégalité mais son carré est grand. Lis sur la parabole.` });
        else ms.push({ on: 'interval', set: rayLo(r, large), msg: `Il manque les nombres négatifs : $(-${tf(mul(r, q(2)))})^2$ est aussi plus grand que $${tf(k)}$.` });
        const opp = { '<': '>=', '<=': '>', '>': '<=', '>=': '<' } as const;
        ms.push({ on: 'interval', set: sqSet(k, opp[rel]), msg: `Tu as donné les $x$ dont le carré est ${rel.startsWith('<') ? 'grand' : 'petit'}. Lis sur la parabole où elle est ${rel.startsWith('<') ? 'au-dessous' : 'au-dessus'} de la droite $y = ${tf(k)}$.` });
        const sw = { '<': '<=', '<=': '<', '>': '>=', '>=': '>' } as const;
        ms.push({ on: 'interval', set: sqSet(k, sw[rel]), msg: large ? `L’inégalité est large : $\\pm ${tf(r)}$ sont solutions (crochets fermés).` : `L’inégalité est stricte : $\\pm ${tf(r)}$ ne sont pas solutions (crochets ouverts).` });
      } else {
        ms.push({ on: 'interval', set: rel.startsWith('<') ? reals() : EMPTY, msg: `Un carré est toujours positif ou nul, donc toujours plus grand que $${tf(k)}$.` });
      }
      const filtered = ms.filter((m) => m.on === 'interval' && !setEq(m.set, S));
      return {
        title: 'Inéquation avec un carré',
        statement: `Résoudre dans $\\mathbb{R}$ l’inéquation $x^2 ${RELS[rel]} ${tf(k)}$.`,
        answer: { kind: 'interval', expect: S, attempts: 2 },
        mistakes: filtered,
        hint: negk ? 'Un carré est toujours positif ou nul : compare-le à un nombre négatif.' : `Résous d’abord $x^2 = ${tf(k)}$ (deux solutions), puis regarde sur la parabole $y = x^2$ où elle est ${rel.startsWith('<') ? 'au-dessous' : 'au-dessus'} de la droite $y = ${tf(k)}$.`,
        solution: negk ? [
          `Pour tout réel $x$, $x^2 \\geqslant 0 > ${tf(k)}$.`,
          rel.startsWith('<') ? 'Aucun réel ne convient : $\\mathscr{S} = \\varnothing$.' : 'Tous les réels conviennent : $\\mathscr{S} = \\mathbb{R}$.',
        ] : [
          `$x^2 = ${tf(k)} \\iff x = -${tf(r)}$ ou $x = ${tf(r)}$.`,
          `La parabole est ${rel.startsWith('<') ? 'au-dessous' : 'au-dessus'} de la droite $y = ${tf(k)}$ ${rel.startsWith('<') ? `entre $-${tf(r)}$ et $${tf(r)}$` : `à l’extérieur de $[-${tf(r)}\\,;${tf(r)}]$`}.`,
          `$\\mathscr{S} = ${texSet(S)}$.`,
        ],
        expected: `$\\mathscr{S} = ${texSet(S)}$`,
        key: `ci:${tf(k)}:${rel}`,
        data: { kind: 'gen', k, rel },
      };
    }
  },
};

// ------------------------------------------------------------------ encadrer x²
const encCarre: Generator = {
  id: 'c12-encadrer-carre',
  title: 'Encadrer x² connaissant x',
  desc: 'Encadrer x² quand x est dans un intervalle : attention aux négatifs et à un intervalle qui contient 0.',
  course: link('s6', '§ 6 Comparer et encadrer'),
  example: '-3 \\leqslant x \\leqslant 1 \\Rightarrow 0 \\leqslant x^2 \\leqslant 9',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const kind = rng.pick(['pos', 'neg', 'mix', 'mix']);
      let a: number, b: number;
      if (kind === 'pos') { a = rng.int(1, 6); b = a + rng.int(1, 5); }
      else if (kind === 'neg') { b = -rng.int(1, 6); a = b - rng.int(1, 5); }
      else { a = -rng.int(1, 7); b = rng.int(1, 7); if (-a === b) continue; }
      const lo = kind === 'pos' ? a * a : kind === 'neg' ? b * b : 0, hi = Math.max(a * a, b * b);
      const S = bounded(q(lo), q(hi), true, true);
      const ms: Mistake[] = [];
      if (kind === 'mix') {
        ms.push({ on: 'interval', set: bounded(q(Math.min(a * a, b * b)), q(hi), true, true), msg: `$0$ est dans l’intervalle : $x^2$ peut valoir $0$, c’est le minimum. On ne se contente pas des carrés des bornes.` });
      }
      if (kind === 'neg') ms.push({ on: 'interval', set: bounded(q(a), q(b), true, true), msg: 'C’est l’intervalle de $x$ ; on demande celui de $x^2$.' });
      if (kind === 'pos') ms.push({ on: 'interval', set: bounded(q(2 * a), q(2 * b), true, true), msg: '$x^2$ n’est pas $2x$ : calcule les carrés des bornes.' });
      return {
        title: 'Encadrer un carré',
        statement: `On sait que $${a} \\leqslant x \\leqslant ${b}$. Dans quel intervalle se trouve $x^2$ ?`,
        answer: { kind: 'interval', expect: S, attempts: 2 },
        mistakes: ms,
        hint: 'Dresse le tableau de variations de la fonction carré **sur l’intervalle donné** : décroissante sur les négatifs, croissante sur les positifs. Si $0$ est dedans, le minimum est $0$.',
        solution: kind === 'pos' ? [
          `Sur $[${a}\\,;${b}]$ (nombres positifs), la fonction carré est croissante : l’ordre est conservé.`,
          `$${a * a} \\leqslant x^2 \\leqslant ${b * b}$, donc $x^2 \\in ${texSet(S)}$.`,
        ] : kind === 'neg' ? [
          `Sur $[${a}\\,;${b}]$ (nombres négatifs), la fonction carré est décroissante : l’ordre est **renversé**.`,
          `$${par(a)}^2 \\geqslant x^2 \\geqslant ${par(b)}^2$, soit $${b * b} \\leqslant x^2 \\leqslant ${a * a}$ : $x^2 \\in ${texSet(S)}$.`,
        ] : [
          `$[${a}\\,;${b}]$ contient $0$ : la fonction carré décroît sur $[${a}\\,;0]$ (de $${a * a}$ à $0$) puis croît sur $[0\\,;${b}]$ (de $0$ à $${b * b}$).`,
          `Minimum $0$, maximum $${hi}$ : $x^2 \\in ${texSet(S)}$.`,
        ],
        expected: `$x^2 \\in ${texSet(S)}$`,
        key: `ec:${a}:${b}`,
        data: { kind: 'gen', a, b },
      };
    }
  },
};

// ------------------------------------------------------------------ inverse
const inverse: Generator = {
  id: 'c12-inverse',
  title: 'Encadrer 1/x',
  desc: 'Encadrer l’inverse de x : la fonction inverse renverse l’ordre sur ]0 ; +∞[ et sur ]−∞ ; 0[.',
  course: link('s2', '§ 2 La fonction inverse'),
  example: '2 \\leqslant x \\leqslant 5 \\Rightarrow \\dfrac{1}{5} \\leqslant \\dfrac{1}{x} \\leqslant \\dfrac{1}{2}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const negv = rng.chance(0.35);
      let a = rng.int(1, 8), b = a + rng.int(1, 6);
      if (negv) [a, b] = [-b, -a];
      const lo = divQ(q(1), q(b)), hi = divQ(q(1), q(a));
      const S = bounded(lo, hi, true, true);
      const St = `\\left[${tf(lo)}\\,;${tf(hi)}\\right]`;
      const ms: Mistake[] = [{ on: 'interval', set: bounded(q(a), q(b), true, true), msg: 'C’est l’intervalle de $x$ ; on demande celui de $\\dfrac{1}{x}$.' }];
      if (negv) ms.push({ on: 'interval', set: bounded(neg(hi), neg(lo), true, true), msg: 'L’inverse d’un nombre négatif est **négatif** : attention au signe.' });
      return {
        title: 'Encadrer un inverse',
        statement: `On sait que $${a} \\leqslant x \\leqslant ${b}$. Dans quel intervalle se trouve $\\dfrac{1}{x}$ ? (fractions acceptées, par exemple 1/3)`,
        answer: { kind: 'interval', expect: S, attempts: 2 },
        mistakes: ms,
        hint: `Sur $${negv ? '\\left]-\\infty\\,;0\\right[' : '\\left]0\\,;+\\infty\\right['}$, la fonction inverse est **décroissante** : elle renverse l’ordre. Calcule les inverses des bornes, puis remets-les dans l’ordre.`,
        solution: [
          `$${a}$ et $${b}$ sont ${negv ? 'négatifs' : 'positifs'} : sur cet intervalle, la fonction inverse est décroissante.`,
          `$${a} \\leqslant x \\leqslant ${b}$ donne $\\dfrac{1}{${a < 0 ? `(${a})` : a}} \\geqslant \\dfrac{1}{x} \\geqslant \\dfrac{1}{${b < 0 ? `(${b})` : b}}$, soit $${tf(lo)} \\leqslant \\dfrac{1}{x} \\leqslant ${tf(hi)}$.`,
          `$\\dfrac{1}{x} \\in ${St}$.`,
        ],
        expected: `$\\dfrac{1}{x} \\in ${St}$`,
        key: `iv:${a}:${b}`,
        data: { kind: 'gen', a, b },
      };
    }
  },
};

// ------------------------------------------------------------------ valeur absolue
const absolue: Generator = {
  id: 'c12-valeur-absolue',
  title: 'Inéquation avec une valeur absolue',
  desc: 'Traduire |x − a| ≤ r par une distance au centre a, puis par un intervalle.',
  course: link('s3', '§ 3 La fonction valeur absolue'),
  example: '|x - 2| \\leqslant 3 \\iff x \\in [-1\\,;5]',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(-6, 6), r = rng.int(1, 6);
    const rel = rng.pick(['<', '<=', '>', '>='] as Rel[]);
    const large = rel.length === 2;
    const inside = rel.startsWith('<');
    const mk = (c: number, rel2: Rel) => (rel2.startsWith('<') ? bounded(q(c - r), q(c + r), rel2.length === 2, rel2.length === 2) : union(rayHi(q(c - r), rel2.length === 2), rayLo(q(c + r), rel2.length === 2)));
    const S = mk(a, rel);
    const ms: Mistake[] = [];
    if (a !== 0) ms.push({ on: 'interval', set: mk(-a, rel), msg: `$|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}|$ est la distance de $x$ à $${a}$ (écris $x ${a < 0 ? `+ ${-a} = x - (${a})` : `- ${a}`}$) : le centre est $${a}$, pas $${-a}$.` });
    const opp = { '<': '>=', '<=': '>', '>': '<=', '>=': '<' } as const;
    ms.push({ on: 'interval', set: mk(a, opp[rel]), msg: `${inside ? 'On veut les nombres **proches** de' : 'On veut les nombres **éloignés** de'} $${a}$ (distance ${inside ? 'inférieure' : 'supérieure'} à $${r}$).` });
    const absTex = a === 0 ? '|x|' : `|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}|`;
    return {
      title: 'Valeur absolue',
      statement: `Résoudre dans $\\mathbb{R}$ l’inéquation $${absTex} ${RELS[rel]} ${r}$.`,
      answer: { kind: 'interval', expect: S, attempts: 2 },
      mistakes: ms,
      hint: `$${absTex}$ est la distance entre $x$ et $${a}$. On cherche les $x$ à une distance ${inside ? 'inférieure' : 'supérieure'} ${large ? 'ou égale ' : ''}à $${r}$ de $${a}$ : place $${a} - ${r}$ et $${a} + ${r}$ sur une droite graduée.`,
      solution: [
        `$${absTex} = d(x\\,;${a})$ : distance de $x$ au centre $${a}$.`,
        `Les nombres à distance ${inside ? (large ? 'au plus' : 'strictement inférieure à') : (large ? 'au moins' : 'strictement supérieure à')} $${r}$ de $${a}$ sont ${inside ? 'entre' : 'à l’extérieur de'} $${a - r}$ et $${a + r}$${large ? ' (bornes comprises)' : ' (bornes exclues)'}.`,
        `$\\mathscr{S} = ${texSet(S)}$.`,
      ],
      expected: `$\\mathscr{S} = ${texSet(S)}$`,
      key: `va:${a}:${r}:${rel}`,
      data: { kind: 'gen', a, r, rel },
    };
  },
};

// ------------------------------------------------------------------ comparer sans calculer
const FUN = [
  { id: 'carre', tex: (v: string) => `${v}^2`, ev: (x: number) => x * x },
  { id: 'inverse', tex: (v: string) => `\\dfrac{1}{${v}}`, ev: (x: number) => 1 / x },
  { id: 'racine', tex: (v: string) => `\\sqrt{${v}}`, ev: (x: number) => Math.sqrt(x) },
  { id: 'cube', tex: (v: string) => `${v}^3`, ev: (x: number) => x ** 3 },
];
const comparer: Generator = {
  id: 'c12-comparer',
  title: 'Comparer sans calculer',
  desc: 'Comparer deux carrés, inverses, racines ou cubes grâce au sens de variation de la fonction.',
  course: link('s6', '§ 6 Comparer et encadrer'),
  example: '(-2{,}7)^2 > (-2{,}5)^2 \\text{ car carré décroissante sur } \\left]-\\infty\\,;0\\right]',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const F = rng.pick(FUN);
      const negOk = F.id !== 'racine';
      const s = negOk && rng.chance(0.5) ? -1 : 1;
      const u = rng.int(11, 89), v = u + rng.int(1, 9);
      const A = q(s * u, 10), B = q(s * v, 10);
      const [x, y] = rng.chance(0.5) ? [A, B] : [B, A];
      const fx = F.ev(x.n / x.d), fy = F.ev(y.n / y.d);
      const res = fx < fy ? '<' : '>';
      const arg = (z: Q) => (F.id === 'carre' || F.id === 'cube') && z.n < 0 ? `(${texQ(z)})` : texQ(z);
      const L = F.tex(arg(x)), R = F.tex(arg(y));
      const opts = [`$${L} < ${R}$`, `$${L} > ${R}$`];
      const decr = F.id === 'inverse' || (F.id === 'carre' && s < 0);
      const { answer, mistakes } = mcq(rng, opts[res === '<' ? 0 : 1], [{ o: opts[res === '<' ? 1 : 0], msg: decr ? `Sur ${s < 0 ? '$\\left]-\\infty\\,;0\\right[$' : '$\\left]0\\,;+\\infty\\right[$'}, la fonction ${F.id} est **décroissante** : elle renverse l’ordre.` : `La fonction ${F.id === 'racine' ? 'racine carrée' : F.id} est **croissante**${F.id === 'cube' ? ' sur $\\mathbb{R}$' : ' sur $[0\\,;+\\infty[$'} : elle conserve l’ordre.` }], { order: opts });
      const cmpXY = cmp(x, y) < 0 ? '<' : '>';
      return {
        title: 'Comparer sans calculer',
        statement: 'Sans calculatrice, comparer les deux nombres.',
        display: `${L} \\quad \\text{et} \\quad ${R}`,
        answer,
        mistakes,
        hint: 'Repère la fonction en jeu (carré, inverse, racine carrée, cube) et son sens de variation **sur l’intervalle où se trouvent les deux nombres**. Croissante : même ordre ; décroissante : ordre renversé.',
        solution: [
          `$${texQ(x)} ${cmpXY} ${texQ(y)}$, et les deux nombres sont ${s < 0 ? 'négatifs' : 'positifs'}.`,
          `La fonction ${F.id === 'racine' ? 'racine carrée' : F.id} est ${decr ? '**décroissante**' : '**croissante**'} sur cet intervalle : ${decr ? 'l’ordre est renversé' : 'l’ordre est conservé'}.`,
          `Donc $${L} ${res} ${R}$.`,
        ],
        expected: `$${L} ${res} ${R}$`,
        key: `co:${F.id}:${x.n}:${y.n}`,
        data: { kind: 'gen', f: F.id, x, y },
      };
    }
  },
};

// ------------------------------------------------------------------ racine carrée et cube : équations
const racineCube: Generator = {
  id: 'c12-racine-cube',
  title: 'Équations √x = k et x³ = k',
  desc: 'Résoudre √x = k (aucune solution si k < 0) et x³ = k (toujours une unique solution).',
  course: link('s4', '§ 4 Les fonctions racine carrée et cube'),
  example: '\\sqrt{x} = 3 \\iff x = 9 ;\\ x^3 = -8 \\iff x = -2',
  generate(rng: Rng): ExerciseBody {
    const cube = rng.chance(0.5);
    if (cube) {
      const r = rng.signed(1, 5);
      const k = r ** 3;
      const ms: Mistake[] = [];
      if (r < 0) ms.push({ on: 'set', values: [], msg: `$x^3 = ${k}$ a une solution : le cube d’un nombre négatif est négatif, $(${r})^3 = ${k}$.` });
      else if (r > 1) ms.push({ on: 'set', values: [q(-r), q(r)], msg: `Contrairement au carré, $x^3 = ${k}$ n’a qu’**une** solution : $(-${r})^3 = -${k}$.` });
      if (Math.abs(r) > 1) ms.push({ on: 'set', values: [q(k, 3)], msg: `$x^3 = ${k}$ ne se résout pas en divisant par $3$ : on cherche le nombre dont le cube vaut $${k}$.` });
      return {
        title: 'Équation avec un cube',
        statement: `Résoudre dans $\\mathbb{R}$ l’équation $x^3 = ${k}$.`,
        answer: { kind: 'set', label: 'Solution(s) :', expect: [q(r)], attempts: 2 },
        mistakes: ms,
        hint: 'La fonction cube est strictement croissante sur $\\mathbb{R}$ : l’équation $x^3 = k$ a exactement une solution, quel que soit le signe de $k$.',
        solution: [`$${par(r)}^3 = ${k}$.`, `La fonction cube étant strictement croissante, c’est l’unique solution : $\\mathscr{S} = \\{${r}\\}$.`],
        expected: `$${r}$`,
        key: `rc:c:${r}`,
        data: { kind: 'gen', f: 'cube', k },
      };
    }
    const k = rng.int(-4, 9);
    const sols = k >= 0 ? [q(k * k)] : [];
    const ms: Mistake[] = [];
    if (k < 0) ms.push({ on: 'set', values: [q(k * k)], msg: `Une racine carrée est toujours positive ou nulle : $\\sqrt{x} = ${k}$ n’a **aucune** solution (appuie sur ∅). Contrôle : $\\sqrt{${k * k}} = ${-k}$, pas $${k}$.` });
    if (k > 1) ms.push({ on: 'set', values: [q(-(k * k)), q(k * k)], msg: `$-${k * k}$ n’a pas de racine carrée : une seule solution, $${k * k}$.` });
    if (k > 1) ms.push({ on: 'set', values: [q(k)], msg: `$\\sqrt{${k}} \\neq ${k}$ : $\\sqrt{x} = ${k} \\iff x = ${k}^2$, on élève au carré.` });
    return {
      title: 'Équation avec une racine',
      statement: `Résoudre dans $\\mathbb{R}$ l’équation $\\sqrt{x} = ${k}$ (s’il n’y a pas de solution, appuyer sur ∅).`,
      answer: { kind: 'set', label: 'Solution(s) :', expect: sols, attempts: 2 },
      mistakes: ms.filter((m) => m.on === 'set' && !(m.values.length === sols.length && m.values.every((v, i) => eq(v, sols[i])))),
      hint: 'Une racine carrée est positive ou nulle. Si $k \\geqslant 0$, $\\sqrt{x} = k \\iff x = k^2$ ; si $k < 0$, aucune solution.',
      solution: k >= 0 ? [`$${k} \\geqslant 0$ et $\\sqrt{${k * k}} = ${k}$.`, `$\\sqrt{x} = ${k} \\iff x = ${k * k}$.`] : [`$\\sqrt{x} \\geqslant 0$ pour tout $x \\geqslant 0$, et $${k} < 0$.`, 'Aucune solution : $\\mathscr{S} = \\varnothing$.'],
      expected: k >= 0 ? `$${k * k}$` : '$\\varnothing$',
      key: `rc:r:${k}`,
      data: { kind: 'gen', f: 'sqrt', k },
    };
  },
};

export const ch12: ChapterPractice = {
  slug: CH,
  title: 'Fonctions de référence',
  generators: [carreEq, carreIneq, encCarre, inverse, absolue, comparer, racineCube],
};
