/** Générateurs du chapitre 05 — Inégalités, équations, inéquations. */
import { type Q, q, add, sub, mul, divQ, neg, eq, cmp, texQ } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { bounded, rayLo, rayHi, texSet, type RealSet } from '../engine/interval';
import { P, texPoly } from '../engine/poly';
import { linkTo, mcq, par, tf, term } from '../gen/util';
import { sameSet } from '../engine/answers';

const CH = '05-inegalites-equations-inequations';
const link = linkTo(CH);
const L = (a: number | Q, b: number | Q) => texPoly(P(b, a));
const sol = (rng: Rng): Q => (rng.chance(0.65) ? q(rng.signed(1, 9)) : q(rng.signed(1, 9), rng.pick([2, 3, 4, 5])));

// ------------------------------------------------------------------ équation du premier degré
const equation: Generator = {
  id: 'c05-equation',
  title: 'Équation du premier degré',
  desc: 'Résoudre ax + b = cx + d en regroupant les x d’un côté.',
  course: link('s3', '§ 3 Équations du premier degré'),
  example: '5x - 3 = 2x + 9 \\iff x = 4',
  generate(rng: Rng): ExerciseBody {
    const x0 = sol(rng);
    let a = 0, c = 0;
    do { a = rng.signed(1, 9); c = rng.signed(1, 9); } while (Math.abs(a - c) < 2 || Math.abs(a) === 1);
    const b = rng.signed(1, 12);
    const d = add(mul(q(a - c), x0), q(b));
    if (d.d !== 1 || Math.abs(d.n) > 60) return equation.generate(rng.fork('d'));
    const left = L(a, b), right = rng.chance(0.2) ? texQ(d) : L(c, d);
    const cc = right === texQ(d) ? 0 : c;
    const dd = right === texQ(d) ? add(mul(q(a), x0), q(b)) : d;
    const k = a - cc, rhs = sub(dd, q(b));
    const mistakes: Mistake[] = [];
    if (a + cc !== 0) mistakes.push({ on: 'num', value: divQ(rhs, q(a + cc)), msg: `Quand $${term(cc, 1, true)}$ change de membre, il change de signe : on obtient $${term(k, 1, true)}$, pas $${term(a + cc, 1, true)}$.` });
    if (k !== 0 && !eq(divQ(add(dd, q(b)), q(k)), x0)) mistakes.push({ on: 'num', value: divQ(add(dd, q(b)), q(k)), msg: `Pour faire passer $${texQ(q(b))}$ dans l’autre membre, on le soustrait des deux membres.` });
    if (rhs.n !== 0 && !eq(divQ(q(k), rhs), x0)) mistakes.push({ on: 'num', value: divQ(q(k), rhs), msg: 'Tu as divisé dans le mauvais sens : de $kx = m$, on tire $x = \\dfrac{m}{k}$.' });
    const display = `${left} = ${cc === 0 ? texQ(dd) : right}`;
    return {
      title: 'Résoudre une équation',
      statement: 'Résoudre l’équation suivante.',
      display,
      answer: { kind: 'num', label: 'Solution : $x =$', expect: x0, attempts: 2 },
      mistakes: mistakes.filter((m) => m.on === 'num' && !eq(m.value, x0)),
      hint: 'On rassemble les termes en $x$ dans un membre et les nombres dans l’autre, en faisant la même opération des deux côtés ; puis on divise par le coefficient de $x$.',
      solution: [
        cc === 0 ? `On soustrait $${texQ(q(b))}$ aux deux membres : $${texQ(q(a))}x = ${texQ(rhs)}$.` : `On soustrait $${term(cc, 1, true)}$ et $${texQ(q(b))}$ aux deux membres : $${term(a, 1, true)} - ${Math.abs(cc) === 1 ? (cc < 0 ? '(-x)' : 'x') : `${par(cc)}x`} = ${texQ(dd)} - ${par(b)}$, soit $${term(k, 1, true)} = ${texQ(rhs)}$.`,
        `On divise par $${texQ(q(k))}$ (non nul) : $x = \\dfrac{${texQ(rhs)}}{${texQ(q(k))}} = ${tf(x0)}$.`,
        `L’ensemble des solutions est $S = \\left\\{${tf(x0)}\\right\\}$.`,
      ],
      expected: `$S = \\left\\{${tf(x0)}\\right\\}$`,
      key: `eq:${display}`,
      data: { kind: 'gen', a, b, c: cc, d: dd },
    };
  },
};

// ------------------------------------------------------------------ produit nul et x² = a
const produitNul: Generator = {
  id: 'c05-produit-nul',
  title: 'Produit nul, x² = a',
  desc: 'Résoudre (ax + b)(cx + d) = 0 ou x² = a : donner toutes les solutions.',
  course: link('s4', '§ 4 Équation produit nul ; équation x² = a'),
  example: '(2x-3)(x+5) = 0 \\iff x = \\tfrac{3}{2} \\text{ ou } x = -5',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.35)) {
      const kind = rng.pick(['pos', 'pos', 'pos', 'zero', 'neg'] as const);
      const r = rng.chance(0.7) ? q(rng.int(1, 12)) : q(rng.int(1, 9), rng.pick([2, 3, 5]));
      const k = kind === 'pos' ? mul(r, r) : kind === 'zero' ? q(0) : neg(mul(r, r));
      const expect = kind === 'pos' ? [r, neg(r)] : kind === 'zero' ? [q(0)] : [];
      const mistakes: Mistake[] = kind === 'pos'
        ? [{ on: 'set', values: [r], msg: `N’oublie pas la solution négative : $(-${tf(r)})^2 = ${tf(k)}$ aussi.` }, { on: 'set', values: [k, neg(k)], msg: 'On cherche les nombres dont le **carré** vaut $' + tf(k) + '$ : il faut prendre la racine carrée.' }]
        : kind === 'neg' ? [{ on: 'set', values: [r, neg(r)], msg: 'Un carré est toujours positif ou nul : il ne peut pas valoir un nombre négatif.' }] : [];
      return {
        title: 'Équation x² = a',
        statement: 'Résoudre dans $\\mathbb{R}$ l’équation suivante.',
        display: `x^2 = ${tf(k)}`,
        answer: { kind: 'set', label: '$S =$', expect, attempts: 2 },
        mistakes: mistakes.filter((m) => m.on === 'set' && !sameSet(m.values, expect)),
        hint: 'Si $a > 0$, $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule ($0$) ; si $a < 0$, aucune.',
        solution: kind === 'pos'
          ? [`$${tf(k)} > 0$ : l’équation a deux solutions, $\\sqrt{${tf(k)}}$ et $-\\sqrt{${tf(k)}}$.`, `$\\sqrt{${tf(k)}} = ${tf(r)}$ car $(${tf(r)})^2 = ${tf(k)}$. Donc $S = \\left\\{-${tf(r)}\\,;${tf(r)}\\right\\}$.`]
          : kind === 'zero' ? ['$x^2 = 0$ équivaut à $x = 0$ (un carré est nul seulement pour $0$).', '$S = \\{0\\}$.']
            : [`Pour tout réel $x$, $x^2 \\geqslant 0$, donc $x^2$ ne peut pas valoir $${tf(k)} < 0$.`, '$S = \\varnothing$.'],
        expected: `$S = ${expect.length ? `\\left\\{${expect.map(tf).join('\\,;')}\\right\\}` : '\\varnothing'}$`,
        key: `x2:${k.n}/${k.d}`,
        data: { kind: 'gen', mode: 'carre', k, expect },
      };
    }
    const r1 = sol(rng), r2 = sol(rng);
    if (eq(r1, r2)) return produitNul.generate(rng.fork('e'));
    // facteur ax + b de racine r : a = dénominateur (signe au hasard), b = -a r
    const fac = (r: Q) => { const a = r.d * (rng.chance(0.25) ? -1 : 1) * (r.d === 1 ? rng.pick([1, 1, 2, 3]) : 1); return { a, b: -a * r.n / r.d }; };
    const f1 = fac(r1), f2 = fac(r2);
    const t1 = L(f1.a, f1.b), t2 = L(f2.a, f2.b);
    return {
      title: 'Équation produit nul',
      statement: 'Résoudre dans $\\mathbb{R}$ l’équation suivante.',
      display: `(${t1})(${t2}) = 0`,
      answer: { kind: 'set', label: '$S =$', expect: [r1, r2], attempts: 2 },
      mistakes: sameSet([neg(r1), neg(r2)], [r1, r2]) ? [] : [{ on: 'set', values: [neg(r1), neg(r2)], msg: 'Les signes sont inversés : résous chaque équation $ax + b = 0$ en isolant $x$ ($x = -\\dfrac{b}{a}$).' }],
      hint: 'Un produit est nul si et seulement si l’un au moins de ses facteurs est nul : résous les deux équations du premier degré séparément.',
      solution: [
        `Un produit est nul si et seulement si l’un de ses facteurs est nul : $${t1} = 0$ ou $${t2} = 0$.`,
        `$${t1} = 0 \\iff x = ${tf(r1)}$ ; $${t2} = 0 \\iff x = ${tf(r2)}$.`,
        `$S = \\left\\{${tf(r1)}\\,;${tf(r2)}\\right\\}$.`,
      ],
      expected: `$S = \\left\\{${tf(r1)}\\,;${tf(r2)}\\right\\}$`,
      key: `pn:${t1}:${t2}`,
      data: { kind: 'gen', mode: 'produit', f1, f2 },
    };
  },
};

// ------------------------------------------------------------------ équation quotient
const quotient: Generator = {
  id: 'c05-quotient',
  title: 'Équation quotient',
  desc: 'Résoudre A(x)/B(x) = k en écartant la valeur interdite.',
  course: link('s5', '§ 5 Équation quotient'),
  example: '\\dfrac{2x+1}{x-3} = 0 \\iff x = -\\tfrac{1}{2}',
  generate(rng: Rng): ExerciseBody {
    const forb = rng.signed(1, 7);
    if (rng.chance(0.35)) {
      // (x - p)(x - forb) / (x - forb) = 0 : seule p est solution
      const p = rng.intNot(-8, 8, forb);
      const num = `(${L(1, -p)})(${L(1, -forb)})`;
      return {
        title: 'Équation quotient',
        statement: 'Résoudre dans $\\mathbb{R}$ l’équation suivante.',
        display: `\\dfrac{${num}}{${L(1, -forb)}} = 0`,
        answer: { kind: 'set', label: '$S =$', expect: [q(p)], attempts: 2 },
        mistakes: [{ on: 'set', values: [q(p), q(forb)], msg: `$${forb}$ annule le dénominateur : c’est une valeur interdite, elle ne peut pas être solution.` }],
        hint: 'Commence par la valeur interdite (dénominateur nul). Puis un quotient est nul si et seulement si son numérateur est nul… et que son dénominateur ne l’est pas.',
        solution: [
          `Valeur interdite : $${L(1, -forb)} = 0 \\iff x = ${forb}$.`,
          `Pour $x \\neq ${forb}$, le quotient est nul si et seulement si $${num} = 0$, c’est-à-dire $x = ${p}$ ou $x = ${forb}$.`,
          `On écarte $${forb}$ (valeur interdite) : $S = \\{${p}\\}$.`,
        ],
        expected: `$S = \\{${p}\\}$`,
        key: `qz:${p}:${forb}`,
        data: { kind: 'gen', mode: 'zero', p, forb },
      };
    }
    // (a x + b)/(x - forb) = k avec solution x0 ≠ forb
    const x0 = q(rng.intNot(-9, 9, forb));
    const k = rng.signed(1, 5), a = rng.intNot(-5, 5, 0, k);
    // a x0 + b = k (x0 - forb)
    const b = sub(mul(q(k), sub(x0, q(forb))), mul(q(a), x0));
    const tex = `\\dfrac{${L(a, b)}}{${L(1, -forb)}} = ${k}`;
    return {
      title: 'Équation quotient',
      statement: 'Résoudre dans $\\mathbb{R}$ l’équation suivante.',
      display: tex,
      answer: { kind: 'set', label: '$S =$', expect: [x0], attempts: 2 },
      mistakes: [{ on: 'set', values: [q(forb)], msg: `$${forb}$ est la valeur interdite (dénominateur nul) : elle ne peut pas être solution.` }],
      hint: `Valeur interdite d’abord ($x \\neq ${forb}$). Puis on multiplie les deux membres par $${L(1, -forb)}$, non nul, et on résout l’équation du premier degré obtenue.`,
      solution: [
        `Valeur interdite : $x = ${forb}$. Pour $x \\neq ${forb}$, on multiplie par $${L(1, -forb)}$ : $${L(a, b)} = ${k}(${L(1, -forb)})$.`,
        `$${L(a, b)} = ${L(k, -k * forb)}$, donc $${texQ(q(a - k))}x = ${texQ(sub(q(-k * forb), b))}$ et $x = ${tf(x0)}$.`,
        `$${tf(x0)} \\neq ${forb}$ : la solution convient. $S = \\left\\{${tf(x0)}\\right\\}$.`,
      ],
      expected: `$S = \\left\\{${tf(x0)}\\right\\}$`,
      key: `qk:${tex}`,
      data: { kind: 'gen', mode: 'k', a, b, k, forb },
    };
  },
};

// ------------------------------------------------------------------ inéquation
const inequation: Generator = {
  id: 'c05-inequation',
  title: 'Inéquation du premier degré',
  desc: 'Résoudre ax + b < cx + d et écrire les solutions sous forme d’intervalle.',
  course: link('s6', '§ 6 Inéquations du premier degré'),
  example: '-3x + 2 \\leqslant 8 \\iff x \\in [-2\\,;+\\infty[',
  generate(rng: Rng): ExerciseBody {
    const x0 = sol(rng);
    let a = 0, c = 0;
    do { a = rng.signed(1, 7); c = rng.chance(0.4) ? 0 : rng.signed(1, 7); } while (Math.abs(a - c) < 2);
    const b = rng.signed(1, 9);
    const d = add(mul(q(a - c), x0), q(b));
    if (d.d !== 1) return inequation.generate(rng.fork('d'));
    const rel = rng.pick(['<', '\\leqslant', '>', '\\geqslant'] as const);
    const strict = rel === '<' || rel === '>';
    const k = a - c;
    // ax+b rel cx+d  ⟺ k x rel (d-b) ⟺ x rel' x0 (inversé si k < 0)
    const less = (rel === '<' || rel === '\\leqslant') !== (k < 0);
    const set: RealSet = less ? rayHi(x0, !strict) : rayLo(x0, !strict);
    const wrong: RealSet = less ? rayLo(x0, !strict) : rayHi(x0, !strict);
    const flip = { '<': '>', '\\leqslant': '\\geqslant', '>': '<', '\\geqslant': '\\leqslant' }[rel];
    const display = `${L(a, b)} ${rel} ${c === 0 ? texQ(d) : L(c, d)}`;
    return {
      title: 'Résoudre une inéquation',
      statement: 'Résoudre l’inéquation et donner l’ensemble des solutions sous forme d’intervalle.',
      display,
      answer: { kind: 'interval', expect: set, attempts: 2 },
      mistakes: [{ on: 'interval', set: wrong, msg: k < 0 ? `Tu as divisé par $${k}$, un nombre **négatif** : il faut changer le sens de l’inégalité.` : `Tu as changé le sens de l’inégalité, mais on a divisé par $${k}$, un nombre positif : le sens ne change pas.` }],
      hint: 'Comme pour une équation, on regroupe les $x$. Attention : multiplier ou diviser par un nombre négatif **change le sens** de l’inégalité.',
      solution: [
        `On regroupe : $${texQ(q(k))}x ${rel} ${texQ(sub(d, q(b)))}$.`,
        k < 0 ? `On divise par $${k} < 0$ : le sens change, $x ${flip} ${tf(x0)}$.` : `On divise par $${k} > 0$ : le sens est conservé, $x ${rel} ${tf(x0)}$.`,
        `$S = ${texSet(set)}$ (crochet ${strict ? 'ouvert' : 'fermé'} en $${tf(x0)}$ car l’inégalité est ${strict ? 'stricte' : 'large'}).`,
      ],
      expected: `$S = ${texSet(set)}$`,
      key: `ineq:${display}`,
      data: { kind: 'gen', a, b, c, d, rel },
    };
  },
};

// ------------------------------------------------------------------ encadrer
const encadrer: Generator = {
  id: 'c05-encadrer',
  title: 'Encadrer une expression',
  desc: 'De x ∈ [m ; n], déduire un encadrement de ax + b (attention si a < 0).',
  course: link('s2', '§ 2 Règles sur les inégalités'),
  example: '1 \\leqslant x \\leqslant 4 \\Rightarrow -5 \\leqslant 3 - 2x \\leqslant 1',
  generate(rng: Rng): ExerciseBody {
    const m = rng.int(-6, 4), n = m + rng.int(1, 6);
    const a = rng.signed(2, 5), b = rng.signed(1, 9);
    const lo = Math.min(a * m + b, a * n + b), hi = Math.max(a * m + b, a * n + b);
    const set = bounded(q(lo), q(hi), true, true);
    const expr = rng.chance(0.5) ? L(a, b) : `${b} ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x`;
    const mistakes: Mistake[] = [];
    if (a > 0 && m !== n) mistakes.push({ on: 'interval', set: bounded(q(a * m), q(a * n), true, true), msg: `Tu as oublié d’ajouter $${b}$ aux deux bornes.` });
    return {
      title: 'Encadrer',
      statement: `On sait que $${m} \\leqslant x \\leqslant ${n}$. Donner le plus petit intervalle qui contient $${expr}$.`,
      display: `x \\in [${m}\\,;${n}] \\Rightarrow ${expr} \\in\\ ?`,
      answer: { kind: 'interval', expect: set, attempts: 2 },
      mistakes: mistakes.filter((x) => x.on === 'interval'),
      hint: a < 0 ? `On multiplie par $${a}$, un nombre négatif : les inégalités changent de sens, donc les bornes s’échangent.` : 'On multiplie chaque membre par le coefficient (positif : le sens est conservé), puis on ajoute le même nombre.',
      solution: [
        `On multiplie par $${a}$ ${a < 0 ? '(négatif : les inégalités changent de sens)' : '(positif : le sens est conservé)'} : $${a < 0 ? `${a * n} \\leqslant ${a}x \\leqslant ${a * m}` : `${a * m} \\leqslant ${a}x \\leqslant ${a * n}`}$.`,
        `On ajoute $${b}$ : $${lo} \\leqslant ${expr} \\leqslant ${hi}$.`,
        `Donc $${expr} \\in [${lo}\\,;${hi}]$.`,
      ],
      expected: `$${expr} \\in [${lo}\\,;${hi}]$`,
      key: `enc:${m}:${n}:${expr}`,
      data: { kind: 'gen', m, n, a, b },
    };
  },
};

// ------------------------------------------------------------------ comparer par différence
const comparer: Generator = {
  id: 'c05-comparer',
  title: 'Comparer par la différence',
  desc: 'Étudier le signe de A − B pour comparer deux expressions.',
  course: link('s1-1', '§ 1.1 Par la différence'),
  example: '(x+3)^2 - (x^2+6x) = 9 > 0',
  generate(rng: Rng): ExerciseBody {
    const t = rng.int(0, 3);
    const a = rng.int(1, 9);
    let A: string, B: string, diff: string, sign: 'pos' | 'neg' | 'zero' | 'dep', steps: string[];
    if (t === 0) {
      const c = rng.int(0, 90);
      A = `(x + ${a})^2`; B = `x^2 + ${2 * a}x${c ? ` + ${c}` : ''}`;
      const dv = a * a - c; diff = String(dv);
      sign = dv > 0 ? 'pos' : dv < 0 ? 'neg' : 'zero';
      steps = [`$A - B = x^2 + ${2 * a}x + ${a * a} - (${B}) = ${dv}$.`];
    } else if (t === 1) {
      A = `(x + ${a})(x - ${a})`; B = 'x^2'; diff = `-${a * a}`; sign = 'neg';
      steps = [`$A = x^2 - ${a * a}$ (identité remarquable), donc $A - B = -${a * a}$.`];
    } else if (t === 2) {
      A = `x^2 + ${a * a}`; B = `${2 * a}x`; diff = `(x - ${a})^2`; sign = 'dep';
      steps = [`$A - B = x^2 - ${2 * a}x + ${a * a} = (x - ${a})^2 \\geqslant 0$.`, `Cette différence est nulle pour $x = ${a}$ et strictement positive sinon : on a toujours $A \\geqslant B$, avec égalité pour $x = ${a}$.`];
    } else {
      const k = rng.int(2, 9);
      A = `${k}(x + ${a})`; B = `${k}x + ${k * a + (rng.chance(0.5) ? 1 : -1)}`;
      const dv = k * a - Number(B.split('+ ')[1]); diff = String(dv);
      sign = dv > 0 ? 'pos' : 'neg';
      steps = [`$A = ${k}x + ${k * a}$, donc $A - B = ${k * a} - ${B.split('+ ')[1]} = ${dv}$.`];
    }
    const lab = { pos: '$A > B$ pour tout $x$', neg: '$A < B$ pour tout $x$', zero: '$A = B$ pour tout $x$', dep: '$A \\geqslant B$ pour tout $x$, avec égalité pour une seule valeur' } as const;
    const all = ['pos', 'neg', 'zero', 'dep'] as const;
    const { answer, mistakes } = mcq(rng, lab[sign], all.filter((s) => s !== sign).map((s) => ({ o: lab[s], msg: s === 'zero' ? 'Calcule $A - B$ jusqu’au bout : est-elle vraiment nulle ?' : 'Développe $A$, puis calcule $A - B$ et étudie son signe.' })), { order: all.map((s) => lab[s]) });
    return {
      title: 'Comparer deux expressions',
      statement: `Pour tout réel $x$, on pose $A = ${A}$ et $B = ${B}$. Comparer $A$ et $B$.`,
      answer,
      mistakes,
      hint: 'Calcule la différence $A - B$ en développant, puis étudie son signe : $A - B > 0$ signifie $A > B$.',
      solution: [...steps, sign === 'dep' ? `Conclusion : ${lab.dep}.` : `Le signe de $A - B = ${diff}$ ne dépend pas de $x$ : ${lab[sign]}.`],
      expected: lab[sign],
      key: `cmp:${A}:${B}`,
      data: { kind: 'gen', A, B, sign },
    };
  },
};

// ------------------------------------------------------------------ modéliser
const modeliser: Generator = {
  id: 'c05-modeliser',
  title: 'Modéliser par une inéquation',
  desc: 'Comparer deux tarifs : à partir de combien d’unités l’un devient plus avantageux ?',
  course: link('s7', '§ 7 Modéliser un problème'),
  example: '30 + 4n < 7n \\iff n > 10',
  generate(rng: Rng): ExerciseBody {
    const pa = rng.int(5, 15), pb = rng.int(2, pa - 2);
    const diff = pa - pb;
    const fee = diff * rng.int(3, 15) + (rng.chance(0.5) ? 0 : rng.int(1, diff - 1 || 1));
    const [obj, unit] = rng.pick([['séance de piscine', 'séances'], ['place de cinéma', 'places'], ['location de vélo', 'locations'], ['cours de musique', 'cours']]);
    const thr = q(fee, diff);
    const n0 = Math.floor(fee / diff) + 1;
    const mistakes: Mistake[] = [];
    if (fee % diff === 0) mistakes.push({ on: 'num', value: q(fee / diff), msg: `Pour $${fee / diff}$ ${unit}, les deux tarifs coûtent exactement la même somme : l’abonnement n’est pas encore **strictement** plus avantageux.` });
    else mistakes.push({ on: 'num', value: q(Math.floor(fee / diff)), msg: `$n > ${tf(thr)}$ : il faut le premier entier **strictement supérieur**, donc on arrondit au-dessus.` });
    return {
      title: 'Choisir un tarif',
      statement: `Tarif A : $${pa}$ € par ${obj}. Tarif B : un abonnement de $${fee}$ €, puis $${pb}$ € par ${obj}. À partir de combien de ${unit} le tarif B est-il strictement moins cher que le tarif A ?`,
      answer: { kind: 'num', label: `Nombre de ${unit} :`, expect: q(n0), attempts: 2 },
      mistakes,
      hint: `Appelle $n$ le nombre de ${unit}. Écris le prix avec chaque tarif, puis résous l’inéquation « prix B < prix A ».`,
      solution: [
        `Pour $n$ ${unit} : prix A $= ${pa}n$ et prix B $= ${fee} + ${pb}n$.`,
        `B est moins cher si $${fee} + ${pb}n < ${pa}n$, soit $${fee} < ${diff}n$, c’est-à-dire $n > ${tf(thr)}$${thr.d === 1 ? '' : ` (environ $${(fee / diff).toFixed(2).replace('.', '{,}')}$)`}.`,
        `$n$ est un entier : le plus petit qui convient est $${n0}$. Contrôle : pour $${n0}$ ${unit}, A coûte $${pa * n0}$ € et B $${fee + pb * n0}$ €.`,
      ],
      expected: `À partir de $${n0}$ ${unit}`,
      key: `mod:${pa}:${pb}:${fee}:${unit}`,
      data: { kind: 'gen', pa, pb, fee },
    };
  },
};

export const ch05: ChapterPractice = {
  slug: CH,
  title: 'Inégalités, équations, inéquations',
  generators: [comparer, encadrer, equation, produitNul, quotient, inequation, modeliser],
};
export { cmp };
