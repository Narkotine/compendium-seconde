/** Générateurs du chapitre 07 — Vecteurs et coordonnées (repère orthonormé). */
import { q, eq, divQ, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { Answer, ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { Fig } from '../engine/svg';
import { linkTo, mcq, par, tf } from '../gen/util';

const CH = '07-vecteurs-coordonnees';
const link = linkTo(CH);
const V = (s: string) => `\\overrightarrow{${s}}`;
type Pt = [number, number];
const P = (p: Pt | Q[]) => `(${p.map((v) => (typeof v === 'number' ? String(v) : tf(v))).join('\\,;')})`;
const coords = (x: Q | number, y: Q | number, before: string): Answer => ({
  kind: 'nums', layout: 'coords', attempts: 2, before,
  fields: [{ label: '', expect: typeof x === 'number' ? q(x) : x }, { label: '', expect: typeof y === 'number' ? q(y) : y }],
});
const nm = (rng: Rng, n: number) => rng.shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'K', 'M', 'N', 'P', 'R', 'S']).slice(0, n).sort();
/** Ajoute une erreur typique « nums » si elle diffère de la réponse et des précédentes. */
function pushNums(ms: Mistake[], good: Q[], values: Q[], msg: string) {
  if (values.every((v, i) => eq(v, good[i]))) return;
  if (ms.some((m) => m.on === 'nums' && m.values.every((v, i) => eq(v, values[i])))) return;
  ms.push({ on: 'nums', values, msg });
}
const Qs = (...xs: number[]) => xs.map((x) => q(x));
/** « k × a + l × b = ka + lb » sans « 1 × ». */
function lin(k: number, a: number, l: number, b: number): string {
  const t = (c: number, x: number, first: boolean) => {
    const s = c < 0 ? '-' : first ? '' : '+';
    const body = Math.abs(c) === 1 ? par(x) : `${Math.abs(c)}\\times ${par(x)}`;
    return `${first ? s : ` ${s} `}${body}`;
  };
  const p1 = k * a, p2 = l * b;
  const left = `${t(k, a, true)}${t(l, b, false)}`, mid = `${p1}${p2 < 0 ? ` - ${-p2}` : ` + ${p2}`}`;
  return left === mid ? left : `${left} = ${mid}`;
}

// ------------------------------------------------------------------ coordonnées de AB
const coordVecteur: Generator = {
  id: 'c07-coord-vecteur',
  title: 'Coordonnées d’un vecteur AB',
  desc: 'Calculer (ou lire sur un repère) les coordonnées du vecteur AB : extrémité moins origine.',
  course: link('s2-1', '§ 2.1 Coordonnées de AB'),
  example: 'A(1\\,;1),\\ B(6\\,;4) \\Rightarrow \\overrightarrow{AB}(5\\,;3)',
  generate(rng: Rng): ExerciseBody {
    const fig = rng.chance(0.4);
    const R = fig ? 5 : 9;
    let A: Pt, B: Pt;
    do { A = [rng.int(-R, R), rng.int(-R + (fig ? 1 : 0), R - (fig ? 1 : 0))]; B = [rng.int(-R, R), rng.int(-R + (fig ? 1 : 0), R - (fig ? 1 : 0))]; }
    while (A[0] === B[0] || A[1] === B[1] || (A[0] < 0 && B[0] < 0 && A[1] < 0 && B[1] < 0) || Math.abs(B[0] - A[0]) === Math.abs(B[1] - A[1]));
    const [a, b] = nm(rng, 2);
    const u: Pt = [B[0] - A[0], B[1] - A[1]];
    const good = Qs(...u);
    const ms: Mistake[] = [];
    pushNums(ms, good, Qs(-u[0], -u[1]), `Tu as calculé « origine moins extrémité » : c’est $${V(b + a)}$. Pour $${V(a + b)}$, on fait **extrémité moins origine** : $x_${b} - x_${a}$.`);
    pushNums(ms, good, Qs(B[0] + A[0], B[1] + A[1]), 'Tu as additionné les coordonnées : pour un vecteur, on **soustrait** (extrémité moins origine).');
    pushNums(ms, good, Qs(u[1], u[0]), 'Tu as inversé abscisse et ordonnée : la première coordonnée est le déplacement horizontal.');
    let figure: string | undefined;
    if (fig) {
      const f = new Fig({ xmin: -6, xmax: 6, ymin: -5, ymax: 5, unit: 26, title: `Points ${a} et ${b} dans un repère orthonormé` });
      f.point(A[0], A[1], a, A[1] >= 4 ? 'se' : 'ne');
      f.point(B[0], B[1], b, B[1] >= 4 ? 'se' : 'ne');
      figure = f.render();
    }
    return {
      title: 'Coordonnées d’un vecteur',
      statement: fig
        ? `Lire les coordonnées des points $${a}$ et $${b}$ dans le repère orthonormé, puis donner les coordonnées du vecteur $${V(a + b)}$.`
        : `Dans un repère, on donne $${a}${P(A)}$ et $${b}${P(B)}$. Donner les coordonnées du vecteur $${V(a + b)}$.`,
      figure,
      answer: coords(u[0], u[1], `$${V(a + b)}$`),
      mistakes: ms,
      hint: `$${V(a + b)}(x_${b} - x_${a}\\,;y_${b} - y_${a})$ : on part de $${a}$, on arrive en $${b}$. Contrôle : si $${b}$ est à droite de $${a}$, l’abscisse est positive.`,
      solution: [
        ...(fig ? [`Lecture : $${a}${P(A)}$ et $${b}${P(B)}$.`] : []),
        `$x_${b} - x_${a} = ${B[0]} - ${par(A[0])} = ${u[0]}$ et $y_${b} - y_${a} = ${B[1]} - ${par(A[1])} = ${u[1]}$.`,
        `Donc $${V(a + b)}${P(u)}$ : ${Math.abs(u[0])} vers la ${u[0] > 0 ? 'droite' : 'gauche'} et ${Math.abs(u[1])} vers le ${u[1] > 0 ? 'haut' : 'bas'}.`,
      ],
      expected: `$${V(a + b)}${P(u)}$`,
      key: `cv:${fig ? 'f' : ''}${A}:${B}`,
      data: { kind: 'gen', A, B },
    };
  },
};

// ------------------------------------------------------------------ combinaison linéaire
const combinaison: Generator = {
  id: 'c07-combinaison',
  title: 'Combinaison de vecteurs',
  desc: 'Calculer les coordonnées de k u + l v à partir de celles de u et v.',
  course: link('s2-2', '§ 2.2 Somme et produit par un réel'),
  example: '\\vec u(1\\,;-2),\\ \\vec v(3\\,;0) : 2\\vec u - \\vec v\\,(-1\\,;-4)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const u: Pt = [rng.int(-5, 5), rng.int(-5, 5)], v: Pt = [rng.int(-5, 5), rng.int(-5, 5)];
      if (u[0] * v[1] - u[1] * v[0] === 0 || u.includes(0) && v.includes(0)) continue;
      const k = rng.pick([2, 3, -2, -3, 1, 4]), l = rng.pick([-1, -2, -3, 2, 3, 1]);
      if (k === 1 && l === 1) continue;
      const w: Pt = [k * u[0] + l * v[0], k * u[1] + l * v[1]];
      if (Math.abs(w[0]) > 30 || Math.abs(w[1]) > 30) continue;
      const good = Qs(...w);
      const ms: Mistake[] = [];
      if (l < 0) pushNums(ms, good, Qs(k * u[0] - l * v[0], k * u[1] - l * v[1]), `Attention au signe devant $\\vec v$ : on calcule $${k === 1 ? '' : `${k}\\times `}x_{\\vec u} ${l === -1 ? '-' : `- ${-l}\\times`} x_{\\vec v}$, la soustraction s’applique à chaque coordonnée.`);
      pushNums(ms, good, Qs(k * u[0] + l * v[0], u[1] + v[1]), 'Les coefficients s’appliquent aux **deux** coordonnées : multiplie aussi les ordonnées.');
      pushNums(ms, good, Qs(k * u[0] + v[0] * Math.sign(l), k * u[1] + v[1] * Math.sign(l)), `Tu as oublié de multiplier $\\vec v$ par $${Math.abs(l)}$.`);
      const cu = k === 1 ? '' : k === -1 ? '-' : String(k), cv = l === 1 ? ' + ' : l === -1 ? ' - ' : l > 0 ? ` + ${l}` : ` - ${-l}`;
      const name = `${cu}\\vec u${cv}\\vec v`;
      return {
        title: 'Combinaison de vecteurs',
        statement: `On donne $\\vec u${P(u)}$ et $\\vec v${P(v)}$. Calculer les coordonnées du vecteur $\\vec w = ${name}$.`,
        answer: coords(w[0], w[1], '$\\vec w$'),
        mistakes: ms,
        hint: 'On calcule coordonnée par coordonnée : $k\\vec u + l\\vec v\\,(kx + lx\'\\,;ky + ly\')$. Mets les nombres négatifs entre parenthèses.',
        solution: [
          `Abscisse : $${lin(k, u[0], l, v[0])} = ${w[0]}$.`,
          `Ordonnée : $${lin(k, u[1], l, v[1])} = ${w[1]}$.`,
          `Donc $\\vec w${P(w)}$.`,
        ],
        expected: `$\\vec w${P(w)}$`,
        key: `cb:${u}:${v}:${k}:${l}`,
        data: { kind: 'gen', u, v, k, l },
      };
    }
  },
};

// ------------------------------------------------------------------ quatrième sommet
const parallelogramme: Generator = {
  id: 'c07-parallelogramme',
  title: 'Quatrième sommet d’un parallélogramme',
  desc: 'Trouver D tel que ABCD soit un parallélogramme, grâce à l’égalité AB = DC.',
  course: link('s2-2', '§ 2.2 Égalité de vecteurs en coordonnées'),
  example: '\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD \\text{ parallélogramme}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const A: Pt = [rng.int(-6, 6), rng.int(-6, 6)], B: Pt = [rng.int(-6, 6), rng.int(-6, 6)], C: Pt = [rng.int(-6, 6), rng.int(-6, 6)];
      const d = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
      if (d === 0) continue;
      const D: Pt = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
      const good = Qs(...D);
      const ms: Mistake[] = [];
      pushNums(ms, good, Qs(B[0] + C[0] - A[0], B[1] + C[1] - A[1]), 'Tu as construit $ABDC$ ($\\overrightarrow{AB} = \\overrightarrow{CD}$) : dans $ABCD$, les sommets se suivent, il faut $\\overrightarrow{AB} = \\overrightarrow{DC}$.');
      pushNums(ms, good, Qs(A[0] + B[0] - C[0], A[1] + B[1] - C[1]), 'Ce point donne le parallélogramme $ACBD$ : relis l’ordre des sommets, $\\overrightarrow{AB} = \\overrightarrow{DC}$.');
      const AB: Pt = [B[0] - A[0], B[1] - A[1]];
      return {
        title: 'Parallélogramme',
        statement: `On donne $A${P(A)}$, $B${P(B)}$ et $C${P(C)}$. Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme.`,
        answer: coords(D[0], D[1], '$D$'),
        mistakes: ms,
        hint: '$ABCD$ est un parallélogramme si et seulement si $\\overrightarrow{AB} = \\overrightarrow{DC}$. Écris cette égalité coordonnée par coordonnée, avec $D(x\\,;y)$.',
        solution: [
          `$\\overrightarrow{AB}${P(AB)}$ et, avec $D(x\\,;y)$, $\\overrightarrow{DC}(${C[0]} - x\\,;${C[1]} - y)$.`,
          `$\\overrightarrow{AB} = \\overrightarrow{DC}$ donne $${C[0]} - x = ${AB[0]}$ et $${C[1]} - y = ${AB[1]}$.`,
          `D’où $x = ${C[0]} - ${par(AB[0])} = ${D[0]}$ et $y = ${C[1]} - ${par(AB[1])} = ${D[1]}$ : $D${P(D)}$.`,
        ],
        expected: `$D${P(D)}$`,
        key: `pg:${A}:${B}:${C}`,
        data: { kind: 'gen', A, B, C },
      };
    }
  },
};

// ------------------------------------------------------------------ distance
const TRIPLES: Pt[] = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [0, 5], [7, 0], [0, 6], [9, 12], [12, 9]];
const distance: Generator = {
  id: 'c07-distance',
  title: 'Distance entre deux points',
  desc: 'Calculer AB (ou AB²) dans un repère orthonormé avec la formule de la distance.',
  course: link('s3', '§ 3 Norme d’un vecteur, distance entre deux points'),
  example: 'AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}',
  generate(rng: Rng): ExerciseBody {
    const exact = rng.chance(0.5);
    let A: Pt, B: Pt, d: Pt;
    if (exact) {
      const t = rng.pick(TRIPLES);
      d = [t[0] * rng.pick([1, -1]), t[1] * rng.pick([1, -1])];
      do { A = [rng.int(-6, 6), rng.int(-6, 6)]; B = [A[0] + d[0], A[1] + d[1]]; } while (Math.abs(B[0]) > 9 || Math.abs(B[1]) > 9);
    } else {
      do { A = [rng.int(-6, 6), rng.int(-6, 6)]; B = [rng.int(-6, 6), rng.int(-6, 6)]; d = [B[0] - A[0], B[1] - A[1]]; }
      while (d[0] === 0 || d[1] === 0 || Number.isInteger(Math.sqrt(d[0] ** 2 + d[1] ** 2)) || (d[0] > 0 && d[1] > 0));
    }
    const s = d[0] ** 2 + d[1] ** 2;
    const r = Math.round(Math.sqrt(s));
    const [a, b] = nm(rng, 2);
    const ms: Mistake[] = [];
    const add = (v: number, msg: string) => { if (v !== (exact ? r : s) && !ms.some((m) => m.on === 'num' && eq(m.value, q(v)))) ms.push({ on: 'num', value: q(v), msg }); };
    if (exact) {
      add(s, `C’est $${a}${b}^2$ : il reste à prendre la racine carrée, $${a}${b} = \\sqrt{${s}}$.`);
      add(Math.abs(d[0]) + Math.abs(d[1]), `$\\sqrt{x^2 + y^2} \\neq x + y$ : une racine de somme ne se coupe pas. Calcule d’abord $${a}${b}^2$.`);
    } else {
      const neg = (d[0] < 0 ? -1 : 1) * d[0] ** 2 + (d[1] < 0 ? -1 : 1) * d[1] ** 2;
      add(neg, 'Un carré n’est jamais négatif : $(-3)^2 = 9$. Mets les différences négatives entre parenthèses avant d’élever au carré.');
      add((d[0] + d[1]) ** 2, 'On additionne les **carrés** des deux différences, pas le carré de leur somme.');
      add((B[0] + A[0]) ** 2 + (B[1] + A[1]) ** 2, 'Dans la formule, on **soustrait** les coordonnées : $x_B - x_A$, pas $x_B + x_A$.');
    }
    return {
      title: 'Distance',
      statement: `Dans un repère orthonormé, on donne $${a}${P(A)}$ et $${b}${P(B)}$. ${exact ? `Calculer la distance $${a}${b}$.` : `Calculer $${a}${b}^2$ (le carré de la distance).`}`,
      answer: { kind: 'num', label: exact ? `$${a}${b} =$` : `$${a}${b}^2 =$`, expect: q(exact ? r : s), attempts: 2 },
      mistakes: ms,
      hint: `$${a}${b}^2 = (x_${b} - x_${a})^2 + (y_${b} - y_${a})^2$ (repère orthonormé). ${exact ? 'Puis on prend la racine carrée.' : 'Attention aux carrés de nombres négatifs.'}`,
      solution: [
        `$x_${b} - x_${a} = ${B[0]} - ${par(A[0])} = ${d[0]}$ et $y_${b} - y_${a} = ${B[1]} - ${par(A[1])} = ${d[1]}$.`,
        `$${a}${b}^2 = ${par(d[0])}^2 + ${par(d[1])}^2 = ${d[0] ** 2} + ${d[1] ** 2} = ${s}$.`,
        exact ? `$${a}${b} = \\sqrt{${s}} = ${r}$.` : `Donc $${a}${b}^2 = ${s}$ et $${a}${b} = \\sqrt{${s}}$.`,
      ],
      expected: exact ? `$${a}${b} = ${r}$` : `$${a}${b}^2 = ${s}$`,
      key: `di:${A}:${B}:${exact}`,
      data: { kind: 'gen', A, B, exact },
    };
  },
};

// ------------------------------------------------------------------ milieu / symétrique
const milieu: Generator = {
  id: 'c07-milieu',
  title: 'Milieu et symétrique',
  desc: 'Coordonnées du milieu d’un segment, ou du symétrique d’un point par rapport à un autre.',
  course: link('s4', '§ 4 Milieu d’un segment'),
  example: 'I\\left(\\dfrac{x_A + x_B}{2}\\,;\\dfrac{y_A + y_B}{2}\\right)',
  generate(rng: Rng): ExerciseBody {
    const sym = rng.chance(0.4);
    let A: Pt, B: Pt;
    do { A = [rng.int(-8, 8), rng.int(-8, 8)]; B = [rng.int(-8, 8), rng.int(-8, 8)]; } while (A[0] === B[0] || A[1] === B[1] || (sym && (Math.abs(2 * B[0] - A[0]) > 16 || Math.abs(2 * B[1] - A[1]) > 16)));
    const [a, b] = nm(rng, 2);
    const ms: Mistake[] = [];
    if (!sym) {
      const I = [q(A[0] + B[0], 2), q(A[1] + B[1], 2)];
      pushNums(ms, I, [q(B[0] - A[0], 2), q(B[1] - A[1], 2)], `Tu as calculé $\\dfrac{x_${b} - x_${a}}{2}$ : c’est la moitié de $${V(a + b)}$, pas le milieu. Le milieu est une **moyenne** : on additionne.`);
      pushNums(ms, I, Qs(A[0] + B[0], A[1] + B[1]), 'Il manque la division par $2$ : le milieu est la moyenne des coordonnées.');
      return {
        title: 'Milieu',
        statement: `On donne $${a}${P(A)}$ et $${b}${P(B)}$. Déterminer les coordonnées du milieu $I$ du segment $[${a}${b}]$.`,
        answer: coords(I[0], I[1], '$I$'),
        mistakes: ms,
        hint: `$I\\left(\\dfrac{x_${a} + x_${b}}{2}\\,;\\dfrac{y_${a} + y_${b}}{2}\\right)$ : on fait la moyenne des abscisses, puis celle des ordonnées. Une fraction est acceptée.`,
        solution: [
          `$x_I = \\dfrac{${A[0]} + ${par(B[0])}}{2} = \\dfrac{${A[0] + B[0]}}{2}${I[0].d === 1 ? ` = ${I[0].n}` : ''}$.`,
          `$y_I = \\dfrac{${A[1]} + ${par(B[1])}}{2} = \\dfrac{${A[1] + B[1]}}{2}${I[1].d === 1 ? ` = ${I[1].n}` : ''}$.`,
          `Donc $I${P(I)}$.`,
        ],
        expected: `$I${P(I)}$`,
        key: `mi:${A}:${B}`,
        data: { kind: 'gen', A, B, sym },
      };
    }
    const S: Pt = [2 * B[0] - A[0], 2 * B[1] - A[1]];
    const good = Qs(...S);
    pushNums(ms, good, [q(A[0] + B[0], 2), q(A[1] + B[1], 2)], `Tu as calculé le milieu de $[${a}${b}]$. Ici, c’est $${b}$ qui est le milieu de $[${a}${a}']$.`);
    pushNums(ms, good, Qs(2 * A[0] - B[0], 2 * A[1] - B[1]), `Tu as construit le symétrique de $${b}$ par rapport à $${a}$ : relis l’énoncé.`);
    pushNums(ms, good, Qs(B[0] - A[0], B[1] - A[1]), `Ce sont les coordonnées de $${V(a + b)}$. Le point cherché vérifie $${V(b + a + "'")} = ${V(a + b)}$.`);
    return {
      title: 'Symétrique d’un point',
      statement: `On donne $${a}${P(A)}$ et $${b}${P(B)}$. Déterminer les coordonnées du point $${a}'$, symétrique de $${a}$ par rapport à $${b}$.`,
      answer: coords(S[0], S[1], `$${a}'$`),
      mistakes: ms,
      hint: `$${b}$ est le milieu de $[${a}${a}']$ : écris $\\dfrac{x_${a} + x}{2} = x_${b}$ avec $${a}'(x\\,;y)$, et de même pour $y$.`,
      solution: [
        `$${b}$ est le milieu de $[${a}${a}']$. Avec $${a}'(x\\,;y)$ : $\\dfrac{${A[0]} + x}{2} = ${B[0]}$ et $\\dfrac{${A[1]} + y}{2} = ${B[1]}$.`,
        `Donc $${A[0]} + x = ${2 * B[0]}$, soit $x = ${S[0]}$ ; et $${A[1]} + y = ${2 * B[1]}$, soit $y = ${S[1]}$.`,
        `$${a}'${P(S)}$.`,
      ],
      expected: `$${a}'${P(S)}$`,
      key: `sy:${A}:${B}`,
      data: { kind: 'gen', A, B, sym },
    };
  },
};

// ------------------------------------------------------------------ déterminant
const determinant: Generator = {
  id: 'c07-determinant',
  title: 'Déterminant de deux vecteurs',
  desc: 'Calculer det(u, v) = xy’ − x’y et conclure sur la colinéarité.',
  course: link('s5', '§ 5 Déterminant ; critère de colinéarité'),
  example: '\\det(\\vec u, \\vec v) = xy\' - x\'y',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const zero = rng.chance(0.3);
      const u: Pt = [rng.signed(1, 6), rng.signed(1, 6)];
      let v: Pt;
      if (zero) v = u[0] % 2 === 0 && u[1] % 2 === 0 && rng.chance(0.5) ? [u[0] / 2 * 3, u[1] / 2 * 3] : (() => { const k = rng.pick([2, 3, -2, -1, -3]); return [k * u[0], k * u[1]] as Pt; })();
      else v = [rng.int(-6, 6), rng.int(-6, 6)];
      const det = u[0] * v[1] - v[0] * u[1];
      if (!zero && det === 0) continue;
      if (v[0] === 0 && v[1] === 0) continue;
      const wrongs = [u[0] * v[1] + v[0] * u[1], u[0] * v[0] - u[1] * v[1]];
      if (wrongs.includes(det)) continue;
      const ms: Mistake[] = [
        { on: 'num', value: q(wrongs[0]), msg: 'Le déterminant est une **différence** : $xy\' - x\'y$, pas une somme.' },
        { on: 'num', value: q(wrongs[1]), msg: 'Tu as multiplié les abscisses entre elles et les ordonnées entre elles : on croise, $x \\times y\' - x\' \\times y$.' },
      ];
      if (det !== 0) ms.push({ on: 'num', value: q(-det), msg: 'Tu as calculé $x\'y - xy\'$ : l’ordre compte, $\\det(\\vec u, \\vec v) = xy\' - x\'y$ (on commence par l’abscisse de $\\vec u$).' });
      return {
        title: 'Déterminant',
        statement: `On donne $\\vec u${P(u)}$ et $\\vec v${P(v)}$. Calculer $\\det(\\vec u, \\vec v)$. Les vecteurs sont-ils colinéaires ?`,
        answer: { kind: 'num', label: '$\\det(\\vec u, \\vec v) =$', expect: q(det), attempts: 2 },
        mistakes: ms.filter((m, i) => ms.findIndex((x) => eq((x as any).value, (m as any).value)) === i),
        hint: '$\\det(\\vec u, \\vec v) = \\begin{vmatrix} x & x\' \\\\ y & y\' \\end{vmatrix} = xy\' - x\'y$ : produit en croix, diagonale descendante moins diagonale montante.',
        solution: [
          `$\\det(\\vec u, \\vec v) = \\begin{vmatrix} ${u[0]} & ${v[0]} \\\\ ${u[1]} & ${v[1]} \\end{vmatrix} = ${u[0]}\\times ${par(v[1])} - ${par(v[0])}\\times ${par(u[1])} = ${u[0] * v[1]} - ${par(v[0] * u[1])} = ${det}$.`,
          det === 0 ? 'Le déterminant est nul : $\\vec u$ et $\\vec v$ sont **colinéaires** (coordonnées proportionnelles).' : 'Le déterminant n’est pas nul : $\\vec u$ et $\\vec v$ ne sont **pas colinéaires**.',
        ],
        expected: `$\\det(\\vec u, \\vec v) = ${det}$ : ${det === 0 ? 'colinéaires' : 'non colinéaires'}`,
        key: `de:${u}:${v}`,
        data: { kind: 'gen', u, v },
      };
    }
  },
};

// ------------------------------------------------------------------ paramètre de colinéarité
const parametre: Generator = {
  id: 'c07-colineaire-m',
  title: 'Trouver un paramètre (colinéarité)',
  desc: 'Déterminer le réel m pour que deux vecteurs soient colinéaires (déterminant nul).',
  course: link('s5', '§ 5 Critère de colinéarité'),
  example: '\\vec u(m\\,;3),\\ \\vec v(4\\,;6) : 6m - 12 = 0 \\iff m = 2',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      // u(m ; a), v(c ; d) : md − ca = 0 → m = ca / d
      const a = rng.signed(1, 6), c = rng.signed(1, 8), d = rng.signed(1, 6);
      const m = divQ(q(c * a), q(d));
      if (m.d > 4 || Math.abs(d) === 1 && Math.abs(c) === 1 || Math.abs(d) === Math.abs(a)) continue;
      const ms: Mistake[] = [];
      const mOpp = divQ(q(-c * a), q(d)), mInv = divQ(q(d * a), q(c)), mAlt = divQ(q(c * d), q(a));
      const msg = [
        'Le signe est faux : l’équation est $md - ca = 0$, donc $m = \\dfrac{ca}{d}$.',
        'Tu as inversé le rapport : écris le déterminant $m \\times y\' - x\' \\times y$, puis isole $m$.',
        'Tu as croisé les mauvaises coordonnées : le déterminant est $x y\' - x\' y$, avec $x = m$.',
      ];
      [mOpp, mInv, mAlt].forEach((v, i) => { if (!eq(v, m) && !ms.some((x) => x.on === 'num' && eq(x.value, v))) ms.push({ on: 'num', value: v, msg: msg[i] }); });
      return {
        title: 'Paramètre et colinéarité',
        statement: `On donne $\\vec u(m\\,;${a})$ et $\\vec v(${c}\\,;${d})$. Déterminer le réel $m$ pour que $\\vec u$ et $\\vec v$ soient colinéaires.`,
        answer: { kind: 'num', label: '$m =$', expect: m, attempts: 2 },
        mistakes: ms,
        hint: 'Deux vecteurs sont colinéaires si et seulement si leur déterminant est nul. Écris $\\det(\\vec u, \\vec v)$ en fonction de $m$ et résous l’équation.',
        solution: [
          `$\\det(\\vec u, \\vec v) = m\\times ${par(d)} - ${par(c)}\\times ${par(a)} = ${d === 1 ? '' : d === -1 ? '-' : d}m ${c * a < 0 ? '+' : '-'} ${Math.abs(c * a)}$.`,
          `Colinéaires $\\iff ${d === 1 ? '' : d === -1 ? '-' : d}m ${c * a < 0 ? '+' : '-'} ${Math.abs(c * a)} = 0 \\iff m = \\dfrac{${c * a}}{${d}}${m.d === Math.abs(d) && Math.abs(m.n) === Math.abs(c * a) ? '' : ` = ${tf(m)}`}$.`,
          `Contrôle par proportionnalité : avec $m = ${tf(m)}$, $\\vec v = ${tf(divQ(q(d), q(a))) === '1' ? '' : tf(divQ(q(d), q(a))) === '-1' ? '-' : tf(divQ(q(d), q(a)))}\\vec u$.`,
        ],
        expected: `$m = ${tf(m)}$`,
        key: `pm:${a}:${c}:${d}`,
        data: { kind: 'gen', a, c, d },
      };
    }
  },
};

// ------------------------------------------------------------------ alignement
const alignes: Generator = {
  id: 'c07-alignes',
  title: 'Points alignés ?',
  desc: 'Utiliser le déterminant de AB et AC pour décider si trois points sont alignés.',
  course: link('s6', '§ 6 Alignement, parallélisme'),
  example: 'A, B, C \\text{ alignés} \\iff \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const al = rng.chance(0.5);
      const A: Pt = [rng.int(-5, 5), rng.int(-5, 5)];
      const w: Pt = [rng.signed(1, 3), rng.signed(1, 3)];
      const t = rng.pick([2, 3, 4, -1, -2]);
      const B: Pt = [A[0] + w[0], A[1] + w[1]];
      let C: Pt = [A[0] + w[0] * t, A[1] + w[1] * t];
      if (!al) C = [C[0], C[1] + rng.pick([1, -1])];
      const AB: Pt = [B[0] - A[0], B[1] - A[1]], AC: Pt = [C[0] - A[0], C[1] - A[1]];
      const det = AB[0] * AC[1] - AC[0] * AB[1];
      if ((det === 0) !== al || [B, C].some((p) => Math.abs(p[0]) > 12 || Math.abs(p[1]) > 12)) continue;
      const ok = al ? 'Oui, alignés' : 'Non, pas alignés';
      const { answer, mistakes } = mcq(rng, ok, [{ o: al ? 'Non, pas alignés' : 'Oui, alignés', msg: al ? `Calcule $\\det(${V('AB')}, ${V('AC')})$ : il est nul, donc les vecteurs sont colinéaires et les points alignés.` : `$\\det(${V('AB')}, ${V('AC')}) = ${det} \\neq 0$ : les points ont l’air presque alignés, mais le calcul tranche.` }], { order: ['Oui, alignés', 'Non, pas alignés'] });
      return {
        title: 'Alignement',
        statement: `On donne $A${P(A)}$, $B${P(B)}$ et $C${P(C)}$. Les points $A$, $B$ et $C$ sont-ils alignés ?`,
        answer,
        mistakes,
        hint: `$A$, $B$, $C$ sont alignés si et seulement si $${V('AB')}$ et $${V('AC')}$ sont colinéaires, c’est-à-dire si leur déterminant est nul.`,
        solution: [
          `$${V('AB')}${P(AB)}$ et $${V('AC')}${P(AC)}$.`,
          `$\\det(${V('AB')}, ${V('AC')}) = ${AB[0]}\\times ${par(AC[1])} - ${par(AC[0])}\\times ${par(AB[1])} = ${AB[0] * AC[1]} - ${par(AC[0] * AB[1])} = ${det}$.`,
          det === 0 ? 'Le déterminant est nul : les vecteurs sont colinéaires et les points $A$, $B$, $C$ sont **alignés**.' : 'Le déterminant n’est pas nul : les points ne sont **pas alignés**.',
        ],
        expected: ok,
        key: `al:${A}:${B}:${C}`,
        data: { kind: 'gen', A, B, C, aligned: al },
      };
    }
  },
};

export const ch07: ChapterPractice = {
  slug: CH,
  title: 'Vecteurs et coordonnées',
  generators: [coordVecteur, combinaison, parallelogramme, distance, milieu, determinant, parametre, alignes],
};
