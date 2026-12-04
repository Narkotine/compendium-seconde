/** Générateurs du chapitre 09 — Fonctions : image, antécédent, ensemble de définition, lectures graphiques. */
import { q, eq, add, divQ, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { bounded, rayLo, rayHi, union, setEq, texSet } from '../engine/interval';
import { linkTo, mcq, par, tf, term } from '../gen/util';
import { genCurve, cleanLevel, antecedents, solveLevel, curveFig } from '../gen/curve';

const CH = '09-fonctions-generalites';
const link = linkTo(CH);
/** Polynôme a x² + b x + c en TeX. */
const tri = (a: number, b: number, c: number) => `${a ? term(a, 2, true) : ''}${b ? term(b, 1, !a) : ''}${c || (!a && !b) ? term(c, 0, !a && !b) : ''}`;
const NAMES = ['f', 'g', 'h'];

// ------------------------------------------------------------------ image par une formule
const image: Generator = {
  id: 'c09-image',
  title: 'Calculer une image',
  desc: 'Calculer f(a) pour une fonction donnée par une formule, en remplaçant x par a entre parenthèses.',
  course: link('s1', '§ 1 Fonction, image, antécédent'),
  example: 'f(-1) = (-1)^2 - 2\\times(-1) - 3 = 0',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const fn = rng.pick(NAMES);
      const kind = rng.pick(['tri', 'tri', 'neg', 'quot']);
      const x = rng.signed(1, 5);
      if (kind === 'quot') {
        // f(x) = (a x + b) / (x + d)
        const a = rng.signed(1, 4), b = rng.int(-6, 6), d = rng.int(-5, 5);
        if (x + d === 0 || d === 0 || b === 0) continue;
        const v = divQ(q(a * x + b), q(x + d));
        if (v.d > 9) continue;
        const ms: Mistake[] = [];
        const w = divQ(q(a * x + b), q(x)) ;
        const add1 = (val: Q, msg: string) => { if (!eq(val, v) && !ms.some((m) => m.on === 'num' && eq(m.value, val))) ms.push({ on: 'num', value: val, msg }); };
        add1(add(w, q(d)), `On divise **tout** le numérateur par **tout** le dénominateur : calcule séparément $${a}\\times ${par(x)}${b < 0 ? ` - ${-b}` : ` + ${b}`}$ et $${par(x)}${d < 0 ? ` - ${-d}` : ` + ${d}`}$, puis fais le quotient.`);
        if (d !== x) add1(divQ(q(-a * x + b), q(-x + d)), 'Erreur de signe en remplaçant : écris $x$ entre parenthèses partout.');
        const fx = `\\dfrac{${term(a, 1, true)}${term(b, 0)}}{x${term(d, 0)}}`;
        return {
          title: 'Calculer une image',
          statement: `Soit $${fn}$ la fonction définie par $${fn}(x) = ${fx}$. Calculer l’image de $${x}$ par $${fn}$ (fraction irréductible ou entier).`,
          answer: { kind: 'num', label: `$${fn}(${x}) =$`, expect: v, attempts: 2 },
          mistakes: ms,
          hint: `On remplace $x$ par $${par(x)}$ dans le numérateur et dans le dénominateur, on calcule chacun, puis on simplifie la fraction.`,
          solution: [
            `$${fn}(${x}) = \\dfrac{${a}\\times ${par(x)}${b < 0 ? ` - ${-b}` : ` + ${b}`}}{${par(x)}${d < 0 ? ` - ${-d}` : ` + ${d}`}} = \\dfrac{${a * x + b}}{${x + d}}${tf(v) === `\\dfrac{${a * x + b}}{${x + d}}` ? '' : ` = ${tf(v)}`}$.`,
            `L’image de $${x}$ par $${fn}$ est $${tf(v)}$.`,
          ],
          expected: `$${fn}(${x}) = ${tf(v)}$`,
          key: `im:q:${a}:${b}:${d}:${x}`,
          data: { kind: 'gen', form: 'quot', a, b, d, x },
        };
      }
      const a = kind === 'neg' ? -rng.int(1, 3) : rng.pick([1, 1, 2, 3, -1, -2]), b = rng.int(-6, 6), c = rng.int(-9, 9);
      if (x > 0 && rng.chance(0.75)) continue; // le plus souvent un nombre négatif
      const v = a * x * x + b * x + c;
      const ms: Mistake[] = [];
      const add1 = (val: number, msg: string) => { if (val !== v && !ms.some((m) => m.on === 'num' && eq(m.value, q(val)))) ms.push({ on: 'num', value: q(val), msg }); };
      if (x < 0) add1(-a * x * x + b * x + c, `$(${x})^2 = ${x * x}$ : le carré d’un nombre négatif est positif. Sans parenthèses, $-${-x}^2$ vaudrait $-${x * x}$, ce n’est pas ce qu’on calcule.`);
      if (b !== 0) add1(a * x * x - b * x + c, `Erreur de signe sur le terme en $x$ : $${b}\\times ${par(x)} = ${b * x}$.`);
      add1(a * 2 * x + b * x + c, `$x^2$ n’est pas $2x$ : $(${x})^2 = ${par(x)}\\times ${par(x)} = ${x * x}$.`);
      return {
        title: 'Calculer une image',
        statement: `Soit $${fn}$ la fonction définie sur $\\mathbb{R}$ par $${fn}(x) = ${tri(a, b, c)}$. Calculer $${fn}(${x})$.`,
        answer: { kind: 'num', label: `$${fn}(${x}) =$`, expect: q(v), attempts: 2 },
        mistakes: ms,
        hint: `Remplace chaque $x$ par $${par(x)}$, **avec les parenthèses**, puis applique les priorités : d’abord le carré, puis les produits, enfin les sommes.`,
        solution: [
          `$${fn}(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a}\\times `}${par(x)}^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)}\\times `}${par(x)}` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}$.`,
          `$= ${a === 1 ? '' : a === -1 ? '-' : `${a}\\times `}${x * x}${b ? ` ${b * x < 0 ? '-' : '+'} ${Math.abs(b * x)}` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${v}$.`,
        ],
        expected: `$${fn}(${x}) = ${v}$`,
        key: `im:${a}:${b}:${c}:${x}`,
        data: { kind: 'gen', form: 'tri', a, b, c, x },
      };
    }
  },
};

// ------------------------------------------------------------------ antécédents par le calcul
const antecedent: Generator = {
  id: 'c09-antecedent',
  title: 'Antécédents par le calcul',
  desc: 'Trouver le(s) antécédent(s) d’un nombre en résolvant f(x) = k (affine ou x² + c).',
  course: link('s1', '§ 1 Fonction, image, antécédent'),
  example: '3x - 1 = 2 \\iff x = 1',
  generate(rng: Rng): ExerciseBody {
    const fn = rng.pick(NAMES);
    if (rng.chance(0.5)) {
      for (;;) {
        const m = rng.signed(2, 6), p = rng.int(-9, 9), k = rng.int(-12, 12);
        const x = divQ(q(k - p), q(m));
        if (x.d > 6 || k === p) continue;
        const ms: Mistake[] = [];
        const img = q(m * k + p);
        if (!eq(img, x)) ms.push({ on: 'set', values: [img], msg: `Tu as calculé l’image de $${k}$, $${fn}(${k}) = ${m * k + p}$. Un antécédent de $${k}$ est un $x$ tel que $${fn}(x) = ${k}$ : on résout une équation.` });
        const w = divQ(q(k + p), q(m));
        if (!eq(w, x) && !eq(w, img)) ms.push({ on: 'set', values: [w], msg: `En passant $${p}$ de l’autre côté, on change son signe : $${term(m, 1, true)} = ${k} - ${par(p)}$.` });
        return {
          title: 'Antécédent',
          statement: `Soit $${fn}(x) = ${term(m, 1, true)}${p ? term(p, 0) : ''}$. Déterminer le ou les antécédents de $${k}$ par $${fn}$.`,
          answer: { kind: 'set', label: 'Antécédent(s) :', expect: [x], attempts: 2 },
          mistakes: ms,
          hint: `On cherche les $x$ tels que $${fn}(x) = ${k}$ : résous l’équation $${term(m, 1, true)}${p ? term(p, 0) : ''} = ${k}$.`,
          solution: [
            `$${fn}(x) = ${k} \\iff ${term(m, 1, true)}${p ? term(p, 0) : ''} = ${k} \\iff ${term(m, 1, true)} = ${k - p} \\iff x = ${tf(x)}$.`,
            `$${k}$ a un unique antécédent par $${fn}$ : $${tf(x)}$.`,
          ],
          expected: `$${tf(x)}$`,
          key: `an:a:${m}:${p}:${k}`,
          data: { kind: 'gen', form: 'aff', m, p, k },
        };
      }
    }
    for (;;) {
      const c = rng.int(-8, 8), r = rng.int(0, 7);
      const none = rng.chance(0.2);
      const k = none ? c - rng.int(1, 6) : c + r * r;
      const sols = none ? [] : r === 0 ? [q(0)] : [q(-r), q(r)];
      const ms: Mistake[] = [];
      if (!none && r > 0) {
        ms.push({ on: 'set', values: [q(r)], msg: `Il manque une solution : $x^2 = ${r * r}$ a **deux** solutions, $${r}$ et $-${r}$.` });
        if (r > 1) ms.push({ on: 'set', values: [q(-(r * r)), q(r * r)], msg: `$x^2 = ${r * r}$ donne $x = \\sqrt{${r * r}} = ${r}$ ou $x = -${r}$ : n’oublie pas la racine carrée.` });
      }
      if (none) {
        const s = Math.sqrt(c - k);
        if (Number.isInteger(s)) ms.push({ on: 'set', values: [q(-s), q(s)], msg: `$x^2 = ${k - c}$ : un carré n’est jamais négatif, il n’y a **aucune** solution (appuie sur ∅).` });
      }
      return {
        title: 'Antécédents',
        statement: `Soit $${fn}(x) = x^2${c ? term(c, 0) : ''}$ sur $\\mathbb{R}$. Déterminer les antécédents de $${k}$ par $${fn}$ (s’il n’y en a pas, appuyer sur ∅).`,
        answer: { kind: 'set', label: 'Antécédent(s) :', expect: sols, attempts: 2 },
        mistakes: ms,
        hint: `Résous $x^2${c ? term(c, 0) : ''} = ${k}$, soit $x^2 = ${k - c}$. Selon le signe de $${k - c}$ : deux solutions, une seule ($0$) ou aucune.`,
        solution: [
          `$${fn}(x) = ${k} \\iff x^2 = ${k - c}$.`,
          none ? `Un carré est toujours positif ou nul, et $${k - c} < 0$ : **aucune** solution, $${k}$ n’a pas d’antécédent.` : r === 0 ? '$x^2 = 0 \\iff x = 0$ : un seul antécédent, $0$.' : `$x^2 = ${r * r} \\iff x = ${r}$ ou $x = -${r}$ : deux antécédents.`,
        ],
        expected: none ? '$\\varnothing$ (aucun antécédent)' : `$${sols.map((s) => tf(s)).join('\\ ;\\ ')}$`,
        key: `an:c:${c}:${k}`,
        data: { kind: 'gen', form: 'sq', c, k },
      };
    }
  },
};

// ------------------------------------------------------------------ ensemble de définition
const domaine: Generator = {
  id: 'c09-domaine',
  title: 'Ensemble de définition',
  desc: 'Déterminer D_f : valeur interdite d’un quotient, ou radicande positif d’une racine carrée.',
  course: link('s2', '§ 2 Ensemble de définition'),
  example: 'g(x) = \\dfrac{1}{x + 1} : D_g = \\left]-\\infty\\,;-1\\right[ \\cup \\left]-1\\,;+\\infty\\right[',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const fn = rng.pick(NAMES);
      const a = rng.signed(1, 4), b = rng.int(-9, 9);
      if (b === 0) continue;
      const v = divQ(q(-b), q(a));
      if (v.d > 4) continue;
      const lin = `${term(a, 1, true)}${term(b, 0)}`;
      const ms: Mistake[] = [];
      if (rng.chance(0.5)) {
        const num = rng.int(1, 9);
        const D = union(rayHi(v, false), rayLo(v, false));
        ms.push({ on: 'interval', set: union(rayHi(v, true), rayLo(v, true)), msg: `La valeur interdite $${tf(v)}$ doit être **exclue des deux côtés** : avec des crochets fermés, la réunion serait $\\mathbb{R}$ tout entier.` });
        const w = divQ(q(b), q(a));
        if (!eq(w, v)) ms.push({ on: 'interval', set: union(rayHi(w, false), rayLo(w, false)), msg: `La valeur interdite annule le dénominateur : résous $${lin} = 0$, ce qui donne $x = ${tf(v)}$ (attention au signe).` });
        return {
          title: 'Ensemble de définition',
          statement: `Déterminer l’ensemble de définition de la fonction $${fn}(x) = \\dfrac{${num}}{${lin}}$.`,
          answer: { kind: 'interval', expect: D, attempts: 2 },
          mistakes: ms,
          hint: 'On ne divise pas par $0$ : cherche la valeur de $x$ qui annule le dénominateur, puis exclus-la (réunion de deux intervalles ouverts en cette valeur).',
          solution: [
            `$${fn}(x)$ existe si et seulement si $${lin} \\neq 0$, soit $x \\neq ${tf(v)}$.`,
            `$D_${fn} = ${texSet(D)}$ (on note aussi $\\mathbb{R} \\setminus \\left\\{${tf(v)}\\right\\}$).`,
          ],
          expected: `$D_${fn} = ${texSet(D)}$`,
          key: `do:q:${a}:${b}`,
          data: { kind: 'gen', form: 'quot', a, b },
        };
      }
      const D = a > 0 ? rayLo(v, true) : rayHi(v, true);
      ms.push({ on: 'interval', set: a > 0 ? rayLo(v, false) : rayHi(v, false), msg: `$\\sqrt{0} = 0$ existe : la borne $${tf(v)}$ est **incluse** (crochet fermé).` });
      if (a < 0) ms.push({ on: 'interval', set: rayLo(v, true), msg: `En divisant par $${a}$ (négatif), on change le sens de l’inégalité : $${lin} \\geqslant 0 \\iff x \\leqslant ${tf(v)}$.` });
      else ms.push({ on: 'interval', set: rayHi(v, true), msg: `$${lin} \\geqslant 0 \\iff x \\geqslant ${tf(v)}$ : ce sont les nombres **à droite** de $${tf(v)}$.` });
      return {
        title: 'Ensemble de définition',
        statement: `Déterminer l’ensemble de définition de la fonction $${fn}(x) = \\sqrt{${lin}}$.`,
        answer: { kind: 'interval', expect: D, attempts: 2 },
        mistakes: ms,
        hint: 'La racine carrée n’existe que pour un nombre positif ou nul : résous l’inéquation $\\text{radicande} \\geqslant 0$ (attention si tu divises par un nombre négatif).',
        solution: [
          `$${fn}(x)$ existe si et seulement si $${lin} \\geqslant 0$, soit $${term(a, 1, true)} \\geqslant ${-b}$.`,
          a > 0 ? `On divise par $${a} > 0$ : $x \\geqslant ${tf(v)}$.` : `On divise par $${a} < 0$, ce qui **change le sens** : $x \\leqslant ${tf(v)}$.`,
          `$D_${fn} = ${texSet(D)}$.`,
        ],
        expected: `$D_${fn} = ${texSet(D)}$`,
        key: `do:r:${a}:${b}`,
        data: { kind: 'gen', form: 'sqrt', a, b },
      };
    }
  },
};

// ------------------------------------------------------------------ lecture graphique : image
const lectureImage: Generator = {
  id: 'c09-lecture-image',
  title: 'Lire une image sur une courbe',
  desc: 'Lire graphiquement l’image d’un nombre : on part de l’axe des abscisses vers la courbe.',
  course: link('s3', '§ 3 Courbe représentative'),
  example: 'f(2) \\text{ : ordonnée du point de } \\mathscr{C}_f \\text{ d’abscisse } 2',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const x0 = rng.int(-5, -3), x1 = rng.int(3, 5);
      const c = genCurve(rng, x0, x1);
      const a = rng.int(x0, x1);
      const i = c.xs.indexOf(a), v = c.ys[i];
      if (v === a) continue;
      const ms: Mistake[] = [];
      const ants = antecedents(c, a);
      if (cleanLevel(c, a) && ants.length === 1 && ants[0] !== v) ms.push({ on: 'num', value: q(ants[0]), msg: `Tu as lu un **antécédent** de $${a}$ (en partant de l’axe des ordonnées). Pour l’image, on part de $${a}$ sur l’axe des **abscisses**.` });
      if (-v !== v && !ms.some((m) => m.on === 'num' && m.value.n === -v)) ms.push({ on: 'num', value: q(-v), msg: 'Attention au signe : le point de la courbe est-il au-dessus ou au-dessous de l’axe des abscisses ?' });
      const fig = curveFig(c, `Courbe de f sur [${x0} ; ${x1}]`);
      return {
        title: 'Lecture d’image',
        statement: `La courbe $\\mathscr{C}_f$ représente une fonction $f$ définie sur $[${x0}\\,;${x1}]$. Lire l’image de $${a}$ par $f$.`,
        figure: fig.render(),
        answer: { kind: 'num', label: `$f(${a}) =$`, expect: q(v), attempts: 2 },
        mistakes: ms,
        hint: `Pars de $${a}$ sur l’axe des abscisses, va verticalement jusqu’à la courbe, puis horizontalement jusqu’à l’axe des ordonnées : lis la valeur.`,
        solution: [
          `Le point de $\\mathscr{C}_f$ d’abscisse $${a}$ a pour ordonnée $${v}$ (il passe par un nœud du quadrillage).`,
          `Donc $f(${a}) = ${v}$ : l’image de $${a}$ est $${v}$.`,
        ],
        expected: `$f(${a}) = ${v}$`,
        key: `li:${c.ys.join(',')}:${a}`,
        data: { kind: 'gen', xs: c.xs, ys: c.ys, a },
      };
    }
  },
};

// ------------------------------------------------------------------ lecture graphique : antécédents
const lectureAnte: Generator = {
  id: 'c09-lecture-antecedents',
  title: 'Lire des antécédents sur une courbe',
  desc: 'Lire graphiquement tous les antécédents d’un nombre k avec la droite horizontale y = k.',
  course: link('s3', '§ 3 Courbe représentative'),
  example: 'f(x) = k \\text{ : abscisses des points d’ordonnée } k',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const x0 = rng.int(-5, -3), x1 = rng.int(3, 5);
      const c = genCurve(rng, x0, x1, -4, 4, 2);
      const k = rng.int(-3, 3);
      if (!cleanLevel(c, k)) continue;
      const ants = antecedents(c, k);
      if (ants.length < 2 || ants.length > 3) continue;
      const ms: Mistake[] = [];
      const ik = c.xs.indexOf(k);
      if (ik >= 0 && !ants.includes(c.ys[ik])) ms.push({ on: 'set', values: [q(c.ys[ik])], msg: `Tu as lu l’**image** de $${k}$. Les antécédents de $${k}$ se lisent en partant de $${k}$ sur l’axe des **ordonnées**.` });
      ms.push({ on: 'set', values: ants.slice(0, -1).map((x) => q(x)), msg: `Il en manque : trace toute la droite horizontale $y = ${k}$ et relève **tous** ses points d’intersection avec la courbe.` });
      const fig = curveFig(c, `Courbe de f sur [${x0} ; ${x1}]`);
      return {
        title: 'Lecture d’antécédents',
        statement: `La courbe $\\mathscr{C}_f$ représente une fonction $f$ définie sur $[${x0}\\,;${x1}]$. Lire tous les antécédents de $${k}$ par $f$.`,
        figure: fig.render(),
        answer: { kind: 'set', label: 'Antécédents :', expect: ants.map((x) => q(x)), attempts: 2 },
        mistakes: ms,
        hint: `Trace la droite horizontale d’équation $y = ${k}$ : les antécédents sont les **abscisses** de ses points d’intersection avec $\\mathscr{C}_f$.`,
        solution: [
          `La droite $y = ${k}$ coupe $\\mathscr{C}_f$ en ${ants.length} points, d’abscisses $${ants.join('\\,;\\ ')}$.`,
          `Les antécédents de $${k}$ par $f$ sont donc $${ants.join('$, $')}$.`,
        ],
        expected: `$${ants.join('\\ ;\\ ')}$`,
        key: `la:${c.ys.join(',')}:${k}`,
        data: { kind: 'gen', xs: c.xs, ys: c.ys, k },
      };
    }
  },
};

// ------------------------------------------------------------------ résolution graphique d’inéquation
const RELS = [
  { r: '<' as const, tex: '<', word: 'strictement au-dessous de' },
  { r: '>' as const, tex: '>', word: 'strictement au-dessus de' },
  { r: '<=' as const, tex: '\\leqslant', word: 'au-dessous de ou sur' },
  { r: '>=' as const, tex: '\\geqslant', word: 'au-dessus de ou sur' },
];
const resolution: Generator = {
  id: 'c09-resolution',
  title: 'Résoudre graphiquement f(x) ≥ k',
  desc: 'Lire sur la courbe l’ensemble des solutions d’une inéquation f(x) < k, f(x) ≥ k…',
  course: link('s4', '§ 4 Résolutions graphiques'),
  example: 'f(x) < k \\text{ : courbe strictement au-dessous de } y = k',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const x0 = rng.int(-5, -3), x1 = rng.int(3, 5);
      const c = genCurve(rng, x0, x1, -4, 4, 1);
      const k = rng.int(-3, 3);
      if (!cleanLevel(c, k)) continue;
      const ants = antecedents(c, k);
      if (ants.length < 1 || ants.length > 2 || c.ys[0] === k || c.ys[c.ys.length - 1] === k) continue;
      const R = rng.pick(RELS);
      const S = solveLevel(c, R.r, k);
      if (S.kind === 'empty' || S.parts.length > 2) continue;
      if (setEq(S, bounded(q(x0), q(x1), true, true))) continue;
      const ms: Mistake[] = [];
      const opp = { '<': '>=', '>': '<=', '<=': '>', '>=': '<' } as const;
      const C = solveLevel(c, opp[R.r], k);
      if (C.kind !== 'empty' && C.parts.length <= 2) ms.push({ on: 'interval', set: C, msg: `Tu as donné les $x$ où la courbe est de l’autre côté de la droite $y = ${k}$. On cherche où elle est ${R.word} la droite.` });
      const sw = { '<': '<=', '>': '>=', '<=': '<', '>=': '>' } as const;
      const W = solveLevel(c, sw[R.r], k);
      if (!setEq(W, S) && W.kind !== 'empty' && W.parts.length <= 2) ms.push({ on: 'interval', set: W, msg: R.r.length === 1 ? `L’inégalité est **stricte** : les points où $f(x) = ${k}$ ne conviennent pas (crochet${ants.length > 1 ? 's' : ''} ouvert${ants.length > 1 ? 's' : ''} en $${ants.join('$ et $')}$).` : `L’inégalité est **large** : les points où $f(x) = ${k}$ conviennent (crochet${ants.length > 1 ? 's' : ''} fermé${ants.length > 1 ? 's' : ''} en $${ants.join('$ et $')}$).` });
      const fig = curveFig(c, `Courbe de f sur [${x0} ; ${x1}] et droite y = ${k}`, { level: k });
      return {
        title: 'Résolution graphique',
        statement: `La courbe $\\mathscr{C}_f$ représente une fonction $f$ définie sur $[${x0}\\,;${x1}]$ ; la droite en pointillés a pour équation $y = ${k}$. Résoudre graphiquement $f(x) ${R.tex} ${k}$.`,
        figure: fig.render(),
        answer: { kind: 'interval', expect: S, attempts: 2 },
        mistakes: ms,
        hint: `Repère les points où la courbe coupe la droite $y = ${k}$, puis les parties de la courbe ${R.word} la droite. Les solutions sont les **abscisses** de ces points ; ${R.r.length === 1 ? 'inégalité stricte : bornes d’intersection exclues' : 'inégalité large : bornes d’intersection incluses'}.`,
        solution: [
          `La courbe coupe la droite $y = ${k}$ ${ants.length === 1 ? 'au point d’abscisse' : 'aux points d’abscisses'} $${ants.join('$ et $')}$.`,
          `La courbe est ${R.word} la droite pour $x$ dans $${texSet(S)}$ (sur l’intervalle de définition $[${x0}\\,;${x1}]$).`,
          `$\\mathscr{S} = ${texSet(S)}$.`,
        ],
        expected: `$\\mathscr{S} = ${texSet(S)}$`,
        key: `rg:${c.ys.join(',')}:${k}:${R.r}`,
        data: { kind: 'gen', xs: c.xs, ys: c.ys, k, rel: R.r },
      };
    }
  },
};

// ------------------------------------------------------------------ point sur la courbe
const pointCourbe: Generator = {
  id: 'c09-point-courbe',
  title: 'Un point est-il sur la courbe ?',
  desc: 'Décider si M(a ; b) appartient à la courbe de f en comparant b et f(a).',
  course: link('s3', '§ 3 Courbe représentative'),
  example: 'M(a\\,;b) \\in \\mathscr{C}_f \\iff b = f(a)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const a2 = rng.pick([1, -1, 2]), b = rng.int(-5, 5), c = rng.int(-6, 6);
      const x = rng.signed(1, 4);
      const v = a2 * x * x + b * x + c;
      const on = rng.chance(0.5);
      const trap = -a2 * x * x + b * x + c;
      const y = on ? v : x < 0 && trap !== v && rng.chance(0.7) ? trap : v + rng.signed(1, 3);
      if (y === v && !on) continue;
      const yes = 'Oui, il est sur la courbe', no = 'Non, il n’est pas sur la courbe';
      const { answer, mistakes } = mcq(rng, on ? yes : no, [{ o: on ? no : yes, msg: on ? `Calcule $f(${x})$ avec des parenthèses : on trouve $${v}$, qui est bien l’ordonnée de $M$.` : y === trap ? `$(${x})^2 = ${x * x}$, pas $-${x * x}$ : $f(${x}) = ${v} \\neq ${y}$.` : `$f(${x}) = ${v}$, alors que l’ordonnée de $M$ est $${y}$.` }], { order: [yes, no] });
      return {
        title: 'Point et courbe',
        statement: `Soit $f(x) = ${tri(a2, b, c)}$ et $\\mathscr{C}_f$ sa courbe. Le point $M(${x}\\,;${y})$ appartient-il à $\\mathscr{C}_f$ ?`,
        answer,
        mistakes,
        hint: `$M(a\\,;b)$ est sur $\\mathscr{C}_f$ si et seulement si $b = f(a)$ : calcule $f(${x})$ et compare avec $${y}$.`,
        solution: [
          `$f(${x}) = ${a2 === 1 ? '' : a2 === -1 ? '-' : `${a2}\\times `}${par(x)}^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)}\\times `}${par(x)}` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${v}$.`,
          on ? `$f(${x}) = ${y}$ : $M$ **appartient** à $\\mathscr{C}_f$.` : `$f(${x}) = ${v} \\neq ${y}$ : $M$ **n’appartient pas** à $\\mathscr{C}_f$.`,
        ],
        expected: on ? yes : no,
        key: `pc:${a2}:${b}:${c}:${x}:${y}`,
        data: { kind: 'gen', a: a2, b, c, x, y },
      };
    }
  },
};

export const ch09: ChapterPractice = {
  slug: CH,
  title: 'Fonctions : généralités',
  generators: [image, antecedent, domaine, pointCourbe, lectureImage, lectureAnte, resolution],
};
