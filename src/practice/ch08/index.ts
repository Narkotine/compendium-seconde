/** Générateurs du chapitre 08 — Droites du plan : vecteur directeur, équations, systèmes. */
import { q, eq, add, sub, mul, divQ, neg, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { Fig } from '../engine/svg';
import { linkTo, mcq, par, tf, term } from '../gen/util';

const CH = '08-droites-du-plan';
const link = linkTo(CH);
type Pt = [number, number];
const P = (p: (number | Q)[]) => `(${p.map((v) => (typeof v === 'number' ? String(v) : tf(v))).join('\\,;')})`;
const Qs = (...xs: number[]) => xs.map((x) => q(x));
/** a x + b y + c = 0 (a, b entiers). */
const cart = (a: number, b: number, c: number) => `${a ? term(a, 1, true, 'x') : ''}${b ? term(b, 1, !a, 'y') : ''}${c ? term(c, 0) : ''} = 0`;
/** m x + p avec m, p rationnels, fractions écrites en fractions. */
function lin(m: Q, p: Q): string {
  let s = '';
  if (m.n !== 0) {
    const a = m.n < 0 ? neg(m) : m;
    s = (m.n < 0 ? '-' : '') + (eq(a, q(1)) ? '' : tf(a)) + 'x';
  }
  if (p.n !== 0 || !s) s += s ? (p.n < 0 ? ` - ${tf(neg(p))}` : ` + ${tf(p)}`) : tf(p);
  return s;
}
function pushNums(ms: Mistake[], good: Q[], values: Q[], msg: string) {
  if (values.every((v, i) => eq(v, good[i]))) return;
  if (ms.some((m) => m.on === 'nums' && m.values.every((v, i) => eq(v, values[i])))) return;
  ms.push({ on: 'nums', values, msg });
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** « a × x + b × y » sans « 1 × », nombres négatifs entre parenthèses. */
const prod = (a: number, x: number, first = true) => (a === 1 ? (first ? String(x) : par(x)) : a === -1 ? `-${par(x)}` : `${a}\\times ${par(x)}`);
const dot = (a: number, x: number, b: number, y: number) => `${prod(a, x)} ${b < 0 ? '-' : '+'} ${prod(Math.abs(b), y, false)}`;
/** m × x pour m rationnel (sans « 1 × »). */
const mx = (m: Q, x: number) => (eq(m, q(1)) ? par(x) : eq(m, q(-1)) ? `-${par(x)}` : `${tf(m)}\\times ${par(x)}`);

// ------------------------------------------------------------------ vecteur directeur
const directeur: Generator = {
  id: 'c08-vecteur-directeur',
  title: 'Vecteur directeur',
  desc: 'Donner un vecteur directeur d’une droite d’équation ax + by + c = 0 (tout vecteur colinéaire convient).',
  course: link('s2', '§ 2 Équation cartésienne'),
  example: '2x - 5y + 4 = 0 : \\vec u(5\\,;2)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const a = rng.signed(1, 7), b = rng.signed(1, 7), c = rng.int(-9, 9);
      if (gcd(gcd(a, b), c) !== 1 || Math.abs(a) === Math.abs(b)) continue;
      const u: Pt = [-b, a];
      const ms: Mistake[] = [{ on: 'nums', values: Qs(a, b), msg: `$(a\\,;b) = ${P([a, b])}$ n’est **pas** directeur : c’est $(-b\\,;a)$ qui l’est. Contrôle : en partant d’un point de la droite et en ajoutant ce vecteur, on doit rester sur la droite.` }];
      if (b !== a) pushNums(ms, Qs(-b, a), Qs(b, a), `Il manque un signe : un vecteur directeur est $(-b\\,;a)$, ici $(${-b}\\,;${a})$.`);
      return {
        title: 'Vecteur directeur',
        statement: `La droite $d$ a pour équation $${cart(a, b, c)}$. Donner les coordonnées d’un vecteur directeur $\\vec u$ de $d$.`,
        answer: {
          kind: 'nums', layout: 'coords', before: '$\\vec u$', attempts: 2,
          fields: [{ label: '', expect: q(u[0]) }, { label: '', expect: q(u[1]) }],
          accept: (v) => !(v[0].n === 0 && v[1].n === 0) && add(mul(v[0], q(a)), mul(v[1], q(b))).n === 0,
          explain: (v) => (v[0].n === 0 && v[1].n === 0 ? 'Un vecteur directeur n’est jamais nul.' : null),
        },
        mistakes: ms,
        hint: 'Pour une droite d’équation $ax + by + c = 0$, le vecteur $(-b\\,;a)$ est un vecteur directeur, et tout vecteur non nul colinéaire aussi.',
        solution: [
          `Ici $a = ${a}$ et $b = ${b}$ : $\\vec u(-b\\,;a) = ${P(u)}$ est un vecteur directeur.`,
          `Tout vecteur non nul colinéaire convient aussi, par exemple $${P([b, -a])}$ ou $${P([-2 * b, 2 * a])}$.`,
          `Contrôle : un vecteur $(x\\,;y)$ dirige $d$ si et seulement si $ax + by = 0$ ; avec $${P(u)}$ : $${dot(a, u[0], b, u[1])} = 0$.`,
        ],
        expected: `par exemple $\\vec u${P(u)}$`,
        key: `vd:${a}:${b}:${c}`,
        data: { kind: 'gen', a, b, c },
      };
    }
  },
};

// ------------------------------------------------------------------ équation réduite par deux points
const reduite: Generator = {
  id: 'c08-equation-reduite',
  title: 'Équation réduite par deux points',
  desc: 'Calculer la pente m et l’ordonnée à l’origine p de la droite passant par deux points.',
  course: link('s3', '§ 3 Équation réduite ; pente'),
  example: 'm = \\dfrac{y_B - y_A}{x_B - x_A}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const m = rng.chance(0.75) ? q(rng.signed(1, 4)) : q(rng.signed(1, 3), rng.pick([2, 3]));
      if (m.d === 1 && rng.chance(0.3)) continue;
      const p = q(rng.int(-6, 6));
      const xA = rng.int(-5, 5) * m.d, xB = xA + rng.signed(1, 3) * m.d;
      if (xA === xB || xA === 0 || xB === 0) continue;
      const yA = add(mul(m, q(xA)), p), yB = add(mul(m, q(xB)), p);
      if (yA.d !== 1 || yB.d !== 1 || Math.abs(yA.n) > 15 || Math.abs(yB.n) > 15 || yA.n === yB.n) continue;
      const good = [m, p];
      const ms: Mistake[] = [];
      const dx = xB - xA, dy = yB.n - yA.n;
      pushNums(ms, good, [divQ(q(dx), q(dy)), sub(yA, mul(divQ(q(dx), q(dy)), q(xA)))], 'Tu as inversé le quotient : la pente est $\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{y_B - y_A}{x_B - x_A}$ (vertical sur horizontal).');
      pushNums(ms, good, [neg(m), add(yA, mul(m, q(xA)))], 'Le signe de la pente est faux : on soustrait dans le **même ordre** en haut et en bas ($y_B - y_A$ et $x_B - x_A$).');
      const msP = sub(mul(m, q(xA)), yA);
      if (!eq(msP, p)) ms.push({ on: 'field', field: 1, value: msP, msg: `La pente est juste, mais pas $p$ : on remplace dans $y = mx + p$ par les coordonnées de $A$, $${yA.n} = ${mx(m, xA)} + p$, puis on isole $p$.` });
      return {
        title: 'Équation réduite',
        statement: `Déterminer l’équation réduite $y = mx + p$ de la droite $(AB)$, avec $A${P([xA, yA])}$ et $B${P([xB, yB])}$.`,
        answer: { kind: 'nums', layout: 'row', attempts: 2, fields: [{ label: '$m =$', expect: m }, { label: '$p =$', expect: p }] },
        mistakes: ms,
        hint: 'Pente : $m = \\dfrac{y_B - y_A}{x_B - x_A}$. Puis $A$ est sur la droite : on remplace $x$ et $y$ par ses coordonnées dans $y = mx + p$ pour trouver $p$.',
        solution: [
          `$m = \\dfrac{${yB.n} - ${par(yA.n)}}{${xB} - ${par(xA)}} = \\dfrac{${dy}}{${dx}}${tf(m) === `\\dfrac{${dy}}{${dx}}` ? '' : ` = ${tf(m)}`}$.`,
          `$A$ est sur la droite : $${yA.n} = ${mx(m, xA)} + p$, soit $${yA.n} = ${tf(mul(m, q(xA)))} + p$, donc $p = ${tf(p)}$.`,
          `Équation réduite : $y = ${lin(m, p)}$. Contrôle avec $B$ : $${mx(m, xB)} ${p.n < 0 ? '-' : '+'} ${tf(p.n < 0 ? neg(p) : p)} = ${yB.n}$.`,
        ],
        expected: `$y = ${lin(m, p)}$`,
        key: `er:${xA}:${yA.n}:${xB}:${yB.n}`,
        data: { kind: 'gen', A: [xA, yA.n], B: [xB, yB.n] },
      };
    }
  },
};

// ------------------------------------------------------------------ équation cartésienne : point + vecteur
const cartesienne: Generator = {
  id: 'c08-cartesienne',
  title: 'Équation cartésienne',
  desc: 'Compléter l’équation ax + by + c = 0 de la droite passant par A et dirigée par u (calcul de c).',
  course: link('s2', '§ 2 Équation cartésienne'),
  example: '\\det(\\overrightarrow{AM}, \\vec u) = 0',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const al = rng.signed(1, 5), be = rng.signed(1, 5);
      if (gcd(al, be) !== 1) continue;
      const A: Pt = [rng.int(-5, 5), rng.int(-5, 5)];
      // det(AM, u) = (x − xA)β − α(y − yA) = βx − αy + (α yA − β xA)
      const a = be, b = -al, c = al * A[1] - be * A[0];
      if (c === 0) continue;
      const ms: Mistake[] = [
        { on: 'num', value: q(-c), msg: `Le signe de $c$ est faux : $${dot(a, A[0], b, A[1])} + c = 0$, soit $${a * A[0] + b * A[1]} + c = 0$, donne $c = ${c}$.` },
      ];
      const w = -(a * A[1] + b * A[0]);
      if (w !== c && w !== -c) ms.push({ on: 'num', value: q(w), msg: 'Tu as échangé l’abscisse et l’ordonnée de $A$ en remplaçant : $x$ reçoit l’abscisse, $y$ l’ordonnée.' });
      return {
        title: 'Équation cartésienne',
        statement: `La droite $d$ passe par $A${P(A)}$ et a pour vecteur directeur $\\vec u${P([al, be])}$. Une équation de $d$ est $${term(a, 1, true, 'x')}${term(b, 1, false, 'y')} + c = 0$. Déterminer $c$.`,
        answer: { kind: 'num', label: '$c =$', expect: q(c), attempts: 2 },
        mistakes: ms,
        hint: 'Le point $A$ est sur $d$ : ses coordonnées vérifient l’équation. Remplace $x$ et $y$ par celles de $A$, puis isole $c$.',
        solution: [
          `On vérifie d’abord la forme : $\\vec u(-b\\,;a) = ${P([-b, a])}$, c’est bien $\\vec u$.`,
          `$A \\in d$ : $${dot(a, A[0], b, A[1])} + c = 0$, soit $${a * A[0] + b * A[1]} + c = 0$, donc $c = ${c}$.`,
          `Une équation de $d$ est $${cart(a, b, c)}$.`,
        ],
        expected: `$c = ${c}$ : $${cart(a, b, c)}$`,
        key: `ca:${A}:${al}:${be}`,
        data: { kind: 'gen', A, u: [al, be], a, b },
      };
    }
  },
};

// ------------------------------------------------------------------ appartenance
const appartient: Generator = {
  id: 'c08-appartenance',
  title: 'Point sur une droite',
  desc: 'Reconnaître, parmi plusieurs points, celui dont les coordonnées vérifient l’équation.',
  course: link('s1', '§ 1 Vecteur directeur ; point d’une droite'),
  example: 'M(x\\,;y) \\in d \\iff ax + by + c = 0',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const red = rng.chance(0.5);
      const a = rng.signed(1, 4), b = red ? -1 : rng.signed(2, 4);
      const x0 = rng.int(-4, 4), y0 = rng.int(-6, 6);
      const c = -(a * x0 + b * y0);
      const on = (p: Pt) => a * p[0] + b * p[1] + c === 0;
      const good: Pt = [x0, y0];
      const sw: Pt = [y0, x0], op: Pt = [x0, -y0], sh: Pt = [x0 + 1, y0];
      const cand = [sw, op, sh];
      if (cand.some(on) || x0 === y0 || y0 === 0) continue;
      const eqTex = red ? `y = ${term(a, 1, true, 'x')}${c ? term(c, 0) : ''}` : cart(a, b, c);
      const { answer, mistakes } = mcq(rng, `$${P(good)}$`, [
        { o: `$${P(sw)}$`, msg: 'Tu as remplacé $x$ par l’ordonnée et $y$ par l’abscisse : dans $(x\\,;y)$, l’abscisse vient en premier.' },
        { o: `$${P(op)}$`, msg: 'Erreur de signe en remplaçant : mets les nombres négatifs entre parenthèses.' },
        { o: `$${P(sh)}$`, msg: 'Ce point ne vérifie pas l’équation : calcule le membre de gauche avec ses coordonnées.' },
      ]);
      const val = (p: Pt) => (red ? `${prod(a, p[0])}${c ? (c < 0 ? ` - ${-c}` : ` + ${c}`) : ''} = ${a * p[0] + c}` : `${dot(a, p[0], b, p[1])}${c ? (c < 0 ? ` - ${-c}` : ` + ${c}`) : ''} = ${a * p[0] + b * p[1] + c}`);
      return {
        title: 'Point sur une droite',
        statement: `Lequel de ces points appartient à la droite $d$ d’équation $${eqTex}$ ?`,
        answer,
        mistakes,
        hint: red ? 'Un point $(x\\,;y)$ est sur $d$ si son ordonnée est égale à l’image de son abscisse : calcule le second membre avec $x$ et compare à $y$.' : 'Un point est sur $d$ si ses coordonnées vérifient l’équation : remplace $x$ et $y$, le résultat doit être $0$.',
        solution: [
          red ? `Pour $${P(good)}$ : $${val(good)}$, c’est bien l’ordonnée $${y0}$.` : `Pour $${P(good)}$ : $${val(good)}$ ✓.`,
          red ? `Pour $${P(sw)}$ : $${val(sw)} \\neq ${sw[1]}$ ; pour $${P(sh)}$ : $${val(sh)} \\neq ${sh[1]}$.` : `Pour $${P(sw)}$ : $${val(sw)} \\neq 0$ ; pour $${P(sh)}$ : $${val(sh)} \\neq 0$.`,
          `Le point $${P(good)}$ appartient à $d$.`,
        ],
        expected: `$${P(good)}$`,
        key: `ap:${a}:${b}:${c}:${x0}`,
        data: { kind: 'gen', a, b, c, red },
      };
    }
  },
};

// ------------------------------------------------------------------ lire une droite
const lire: Generator = {
  id: 'c08-lire-droite',
  title: 'Lire l’équation d’une droite',
  desc: 'Sur un repère, lire l’ordonnée à l’origine p et la pente m (déplacements Δy / Δx).',
  course: link('s4', '§ 4 Tracer une droite ; lire une équation'),
  example: 'm = \\dfrac{\\Delta y}{\\Delta x}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const m = rng.chance(0.6) ? q(rng.signed(1, 3)) : q(rng.signed(1, 3), rng.pick([2, 3]));
      if (m.d !== 1 && Math.abs(m.n) >= m.d * 2) continue;
      const p = q(rng.int(-3, 3));
      const f = new Fig({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, unit: 26, title: 'Une droite tracée dans un repère orthonormé' });
      f.line(m.n / m.d, p.n, 'fg-line', 'd');
      // deux points entiers marqués
      f.point(0, p.n, undefined, 'ne', 'fg-pt2');
      const x2 = m.d, y2 = p.n + m.n;
      if (Math.abs(y2) > 4.5) continue;
      f.point(x2, y2, undefined, 'ne', 'fg-pt2');
      const good = [m, p];
      const ms: Mistake[] = [];
      pushNums(ms, good, [divQ(q(m.d), q(m.n)), p], 'Tu as calculé $\\dfrac{\\Delta x}{\\Delta y}$ : la pente est le déplacement **vertical** divisé par le déplacement **horizontal**.');
      pushNums(ms, good, [neg(m), p], `Le signe de la pente : la droite ${m.n > 0 ? 'monte' : 'descend'} quand on va vers la droite, donc $m$ est ${m.n > 0 ? 'positif' : 'négatif'}.`);
      if (p.n !== 0) pushNums(ms, good, [m, divQ(neg(p), m)], '$p$ se lit sur l’axe des **ordonnées** (là où $x = 0$), pas sur l’axe des abscisses.');
      return {
        title: 'Lire une droite',
        statement: 'Lire sur le graphique l’équation réduite $y = mx + p$ de la droite $d$.',
        figure: f.render(),
        answer: { kind: 'nums', layout: 'row', attempts: 2, fields: [{ label: '$m =$', expect: m }, { label: '$p =$', expect: p }] },
        mistakes: ms,
        hint: '$p$ est l’ordonnée du point où $d$ coupe l’axe des ordonnées. Pour $m$, pars d’un point à coordonnées entières, avance horizontalement jusqu’au point marqué suivant et compte de combien on monte (ou descend) : $m = \\dfrac{\\Delta y}{\\Delta x}$.',
        solution: [
          `La droite coupe l’axe des ordonnées au point $${P([0, p.n])}$ : $p = ${p.n}$.`,
          `Du point $${P([0, p.n])}$ au point $${P([x2, y2])}$, on avance de $${x2}$ et on ${m.n > 0 ? 'monte' : 'descend'} de $${Math.abs(m.n)}$ : $m = \\dfrac{${m.n}}{${x2}}${m.d === 1 && x2 === 1 ? ` = ${m.n}` : ''}$.`,
          `Donc $d : y = ${lin(m, p)}$.`,
        ],
        expected: `$y = ${lin(m, p)}$`,
        key: `ld:${m.n}/${m.d}:${p.n}`,
        data: { kind: 'gen', P1: [0, p.n], P2: [x2, y2] },
      };
    }
  },
};

// ------------------------------------------------------------------ position relative
const POS = ['Sécantes', 'Parallèles et distinctes', 'Confondues'];
const position: Generator = {
  id: 'c08-position',
  title: 'Parallèles ou sécantes ?',
  desc: 'Comparer les pentes (ou le déterminant des vecteurs directeurs) pour situer deux droites.',
  course: link('s5', '§ 5 Droites parallèles, droites sécantes'),
  example: 'y = mx + p \\parallel y = m\'x + p\' \\iff m = m\'',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const kind = rng.pick([0, 0, 1, 1, 2]);
      const m = rng.signed(1, 4), p = rng.int(-6, 6);
      // d : y = m x + p ; d' : cartésienne k(m x − y + p') = 0
      const m2 = kind === 0 ? m + rng.signed(1, 2) : m;
      const p2 = kind === 2 ? p : kind === 1 ? p + rng.signed(1, 4) : rng.int(-6, 6);
      if (m2 === 0) continue;
      const k = rng.pick([2, 3, -2, -1]);
      const a = k * m2, b = -k, c = k * p2;
      const ok = POS[kind];
      const red2 = q(p2);
      const msgs: Record<string, string> = {
        Sécantes: kind === 0 ? '' : `Les deux droites ont la même pente $${m}$ : elles sont parallèles (voire confondues), pas sécantes.`,
        'Parallèles et distinctes': kind === 0 ? `Les pentes sont différentes ($${m}$ et $${m2}$) : les droites sont sécantes. Isole d’abord $y$ dans l’équation de $d'$.` : 'Même pente et même ordonnée à l’origine : les deux équations décrivent la même droite.',
        Confondues: kind === 0 ? `Les pentes sont différentes ($${m}$ et $${m2}$) : les droites sont sécantes.` : `Même pente, mais ordonnées à l’origine différentes ($${p}$ et $${p2}$) : parallèles et distinctes.`,
      };
      const { answer, mistakes } = mcq(rng, ok, POS.filter((x) => x !== ok).map((o) => ({ o, msg: msgs[o] })), { order: POS });
      return {
        title: 'Position de deux droites',
        statement: `On donne $d : y = ${term(m, 1, true, 'x')}${p ? term(p, 0) : ''}$ et $d' : ${cart(a, b, c)}$. Quelle est la position relative de $d$ et $d'$ ?`,
        answer,
        mistakes,
        hint: 'Mets les deux équations sous forme réduite $y = mx + p$ : même pente → parallèles (confondues si en plus même $p$) ; pentes différentes → sécantes.',
        solution: [
          `On isole $y$ dans $d'$ : $${term(-b, 1, true, 'y')} = ${term(a, 1, true, 'x')}${c ? term(c, 0) : ''}$, donc $y = ${lin(q(m2), red2)}$.`,
          `Pente de $d$ : $${m}$ ; pente de $d'$ : $${m2}$.`,
          kind === 0 ? 'Les pentes sont différentes : les droites sont **sécantes**.' : kind === 1 ? `Même pente, ordonnées à l’origine différentes ($${p}$ et $${p2}$) : **parallèles et distinctes**.` : 'Même pente et même ordonnée à l’origine : les droites sont **confondues**.',
        ],
        expected: ok,
        key: `po:${m}:${p}:${a}:${c}`,
        data: { kind: 'gen', m, p, a, b, c },
      };
    }
  },
};

// ------------------------------------------------------------------ système
const systeme: Generator = {
  id: 'c08-systeme',
  title: 'Point d’intersection (système)',
  desc: 'Résoudre un système de deux équations pour trouver le point commun de deux droites sécantes.',
  course: link('s5', '§ 5 Systèmes'),
  example: '\\begin{cases} x + y = 5 \\\\ 2x - y = 1 \\end{cases} \\iff (2\\,;3)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const x = rng.int(-5, 5), y = rng.int(-5, 5);
      const a1 = rng.pick([1, 1, 2, 3, -1]), b1 = rng.pick([1, -1, 2, -2, 3]);
      const a2 = rng.pick([1, 2, -1, 3, -3]), b2 = rng.pick([1, -1, -2, 2, 4]);
      if (a1 * b2 - a2 * b1 === 0 || x === y) continue;
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      const L = (a: number, b: number) => `${term(a, 1, true, 'x')}${term(b, 1, false, 'y')}`;
      const ms: Mistake[] = [];
      pushNums(ms, Qs(x, y), Qs(y, x), 'Tu as inversé $x$ et $y$ : le couple s’écrit $(x\\,;y)$, abscisse d’abord.');
      // méthode par substitution si un coefficient vaut ±1
      const det = a1 * b2 - a2 * b1;
      return {
        title: 'Système',
        statement: 'Résoudre le système (les droites sont sécantes) et donner le couple solution $(x\\,;y)$.',
        display: `\\begin{cases} ${L(a1, b1)} = ${c1} \\\\ ${L(a2, b2)} = ${c2} \\end{cases}`,
        answer: { kind: 'nums', layout: 'coords', attempts: 2, fields: [{ label: '', expect: q(x) }, { label: '', expect: q(y) }] },
        mistakes: ms,
        hint: 'Substitution : isole une inconnue dans l’équation la plus simple et remplace-la dans l’autre. Ou combinaison : multiplie les équations pour qu’une inconnue disparaisse en les additionnant. Pense à calculer **les deux** inconnues.',
        solution: [
          `Élimination de $y$ : on multiplie la première équation par $${par(b2)}$, la seconde par $${par(b1)}$, et on soustrait : $(${a1 * b2} - ${par(a2 * b1)})x = ${c1 * b2} - ${par(c2 * b1)}$, ${det === 1 ? 'donc' : `soit $${term(det, 1, true, 'x')} = ${c1 * b2 - c2 * b1}$, donc`} $x = ${x}$.`,
          `On remplace dans la première équation : $${prod(a1, x)}${term(b1, 1, false, 'y')} = ${c1}$, d’où ${Math.abs(b1) === 1 ? '' : `$${Math.abs(b1)}y = ${b1 < 0 ? a1 * x - c1 : c1 - a1 * x}$ et `}$y = ${y}$.`,
          `Contrôle dans la seconde : $${dot(a2, x, b2, y)} = ${c2}$ ✓. Solution : $${P([x, y])}$.`,
        ],
        expected: `$${P([x, y])}$`,
        key: `sy:${a1},${b1},${c1}:${a2},${b2},${c2}`,
        data: { kind: 'gen', l1: [a1, b1, c1], l2: [a2, b2, c2] },
      };
    }
  },
};

export const ch08: ChapterPractice = {
  slug: CH,
  title: 'Droites du plan',
  generators: [directeur, appartient, cartesienne, reduite, lire, position, systeme],
};
