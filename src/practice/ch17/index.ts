/** Générateurs du chapitre 17 — Ensembles et logique : opérations, cardinaux, ∈ et ⊂, négation, implication, contre-exemples. */
import { q, eq, mul, texQ, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, mcq } from '../gen/util';

const CH = '17-ensembles-et-logique';
const link = linkTo(CH);
const T = (v: Q | number) => texQ(typeof v === 'number' ? q(v) : v);
const setTex = (xs: number[]) => (xs.length ? `\\{${xs.join(', ')}\\}` : '\\varnothing');
const sameNums = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

// ------------------------------------------------------------------ opérations
const PROPS: [string, (x: number) => boolean][] = [
  ['les nombres pairs de $E$', (x) => x % 2 === 0],
  ['les multiples de $3$ de $E$', (x) => x % 3 === 0],
  ['les nombres premiers de $E$', (x) => x > 1 && [2, 3, 5, 7, 11].includes(x)],
  ['les diviseurs de $12$ appartenant à $E$', (x) => 12 % x === 0],
  ['les éléments de $E$ strictement supérieurs à $6$', (x) => x > 6],
];
const operations: Generator = {
  id: 'c17-operations',
  title: 'Intersection, réunion, complémentaire',
  desc: 'Déterminer A ∩ B, A ∪ B, le complémentaire Ā ou A ∩ B̄ dans un ensemble fini.',
  course: link('s2', '§ 2 Intersection, réunion, complémentaire'),
  example: 'A \\cap B : \\text{les éléments communs à } A \\text{ et } B',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const n = rng.int(8, 12);
      const E = Array.from({ length: n }, (_, i) => i + 1);
      const sub = () => rng.shuffle(E).slice(0, rng.int(3, 6)).sort((a, b) => a - b);
      const byProp = rng.chance(0.4);
      const prop = rng.pick(PROPS);
      const A = byProp ? E.filter(prop[1]) : sub();
      const B = sub();
      if (sameNums(A, B) || A.length < 2 || A.length === n) continue;
      const cap = A.filter((x) => B.includes(x)), cup = E.filter((x) => A.includes(x) || B.includes(x));
      const Ab = E.filter((x) => !A.includes(x)), AnB = A.filter((x) => !B.includes(x));
      const op = rng.pick(['cap', 'cup', 'bar', 'diff'] as const);
      const good = { cap, cup, bar: Ab, diff: AnB }[op];
      const opTex = { cap: 'A \\cap B', cup: 'A \\cup B', bar: '\\overline{A}', diff: 'A \\cap \\overline{B}' }[op];
      const ms: Mistake[] = [];
      const addSet = (v: number[], msg: string) => { if (!sameNums(v, good) && !ms.some((m) => m.on === 'set' && sameNums(m.values.map((x) => x.n), v))) ms.push({ on: 'set', values: v.map((x) => q(x)), msg }); };
      if (op === 'cap') addSet(cup, 'Tu as donné la **réunion** : l’intersection ne garde que les éléments **communs** à $A$ et à $B$.');
      if (op === 'cup') addSet(cap, 'Tu as donné l’**intersection** : la réunion contient les éléments de $A$ **ou** de $B$ (ou des deux).');
      if (op === 'bar') addSet(B, 'Le complémentaire de $A$ dans $E$ contient les éléments de $E$ qui ne sont **pas** dans $A$.');
      if (op === 'diff') { addSet(B.filter((x) => !A.includes(x)), 'Tu as pris les éléments de $B$ qui ne sont pas dans $A$ : on demande les éléments de $A$ qui ne sont pas dans $B$.'); addSet(cap, '$A \\cap \\overline{B}$ contient les éléments de $A$ qui ne sont **pas** dans $B$.'); }
      const meaning = { cap: 'les éléments qui sont à la fois dans $A$ et dans $B$', cup: 'les éléments qui sont dans $A$ ou dans $B$', bar: 'les éléments de $E$ qui ne sont pas dans $A$', diff: 'les éléments de $A$ qui ne sont pas dans $B$' }[op];
      return {
        title: 'Opérations sur les ensembles',
        statement: `Soit $E = \\{1, 2, \\ldots, ${n}\\}$. ${byProp ? `$A$ est l’ensemble des ${prop[0].replace(/^les /, '')}` : `$A = ${setTex(A)}$`} et $B = ${setTex(B)}$. Déterminer $${opTex}$${op === 'bar' || op === 'diff' ? ' (complémentaires pris dans $E$)' : ''}.`,
        answer: { kind: 'set', label: `$${opTex} =$`, expect: good.map((x) => q(x)), attempts: 2 },
        mistakes: ms,
        hint: `$${opTex}$ est l’ensemble de ${meaning}.`,
        solution: [...(byProp ? [`$A = ${setTex(A)}$.`] : []), `$${opTex}$ : ${meaning}.`, `$${opTex} = ${setTex(good)}$.`],
        expected: `$${opTex} = ${setTex(good)}$`,
        key: `op:${n}:${A.join(',')}:${B.join(',')}:${op}`,
        data: { kind: 'gen', n, A, B, op },
      };
    }
  },
};

// ------------------------------------------------------------------ cardinaux
const CARD = [
  { pop: 'élèves d’une classe', a: 'font de l’allemand', b: 'font du latin', A: 'D', B: 'L', both: 'font les deux', any: 'font au moins l’une des deux options', none: 'ne font aucune des deux options' },
  { pop: 'adhérents d’un club', a: 'pratiquent la natation', b: 'pratiquent le tennis', A: 'N', B: 'T', both: 'pratiquent les deux', any: 'pratiquent au moins l’un des deux sports', none: 'ne pratiquent aucun des deux sports' },
  { pop: 'clients d’une librairie', a: 'ont acheté un roman', b: 'ont acheté une BD', A: 'R', B: 'B', both: 'ont acheté les deux', any: 'ont acheté au moins un roman ou une BD', none: 'n’ont acheté ni roman ni BD' },
];
const cardinal: Generator = {
  id: 'c17-cardinal',
  title: 'Dénombrer : réunion et produit',
  desc: 'Card(A ∪ B) = Card(A) + Card(B) − Card(A ∩ B) ; Card(A × B) = Card(A) × Card(B).',
  course: link('s2', '§ 2 Cardinal, produit cartésien'),
  example: '\\mathrm{Card}(A \\times B) = \\mathrm{Card}(A) \\times \\mathrm{Card}(B)',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.3)) {
      const e = rng.int(2, 7), p = rng.int(2, 9), d = rng.chance(0.5) ? rng.int(2, 6) : 0;
      const good = e * p * (d || 1);
      const ms: Mistake[] = [];
      const addN = (v: number, msg: string) => { if (v !== good && !ms.some((m) => m.on === 'num' && m.value.n === v)) ms.push({ on: 'num', value: q(v), msg }); };
      addN(e + p + d, 'Un menu est une **liste** (entrée ; plat' + (d ? ' ; dessert' : '') + ') : pour chaque choix d’entrée, on a tous les choix de plat. On **multiplie**.');
      if (d) addN(e * p + d, 'Le dessert se choisit aussi pour **chaque** couple (entrée ; plat) : on multiplie encore.');
      return {
        title: 'Produit cartésien',
        statement: `Une cantine propose $${e}$ entrées${d ? `, $${p}$ plats et $${d}$ desserts` : ` et $${p}$ plats`}. Un menu est formé d’une entrée${d ? ', d’un plat et d’un dessert' : ' et d’un plat'}. Combien de menus différents peut-on composer ?`,
        answer: { kind: 'num', label: 'Nombre de menus :', expect: q(good), attempts: 2 },
        mistakes: ms,
        hint: `Un menu est un ${d ? 'triplet' : 'couple'} : l’ensemble des menus est un produit cartésien, et $\\mathrm{Card}(A \\times B) = \\mathrm{Card}(A) \\times \\mathrm{Card}(B)$.`,
        solution: [`Un menu est un ${d ? 'triplet (entrée ; plat ; dessert)' : 'couple (entrée ; plat)'} : l’ensemble des menus est $E \\times P${d ? ' \\times D' : ''}$.`, `Nombre de menus : $${e} \\times ${p}${d ? ` \\times ${d}` : ''} = ${good}$.`],
        expected: `$${good}$`,
        key: `ca:p:${e}:${p}:${d}`,
        data: { kind: 'gen', form: 'prod', e, p, d },
      };
    }
    for (;;) {
      const c = rng.pick(CARD);
      const N = rng.int(20, 40), a = rng.int(5, 25), b = rng.int(5, 25), i = rng.int(1, 10);
      if (i >= Math.min(a, b) || a + b - i > N) continue;
      const ask = rng.pick(['union', 'none', 'inter'] as const);
      const u = a + b - i;
      const good = ask === 'union' ? u : ask === 'none' ? N - u : i;
      const ms: Mistake[] = [];
      const addN = (v: number, msg: string) => { if (v !== good && v >= 0 && !ms.some((m) => m.on === 'num' && m.value.n === v)) ms.push({ on: 'num', value: q(v), msg }); };
      if (ask === 'union') addN(a + b, `Les $${i}$ ${c.pop.split(' ')[0]} qui ${c.both} sont comptés deux fois dans $${a} + ${b}$ : on les retranche une fois.`);
      if (ask === 'none') { addN(N - a - b, `En retranchant $${a}$ puis $${b}$, on a enlevé deux fois les $${i}$ ${c.pop.split(' ')[0]} qui ${c.both}.`); addN(u, `$${u}$ ${c.pop.split(' ')[0]} ${c.any} ; on demande ceux qui ${c.none}.`); }
      if (ask === 'inter') { addN(a + b - N, `On retranche $${u}$ (ceux qui ${c.any}), pas l’effectif total.`); addN(N - u, `C’est le nombre de ${c.pop.split(' ')[0]} qui ${c.none}.`); }
      const intro = `Parmi les $${N}$ ${c.pop}, $${a}$ ${c.a} et $${b}$ ${c.b}`;
      const statement = ask === 'inter'
        ? `${intro} ; $${u}$ ${c.any}. Combien ${c.both} ?`
        : `${intro} ; $${i}$ ${c.both}. Combien ${ask === 'union' ? c.any : c.none} ?`;
      return {
        title: 'Cardinal d’une réunion',
        statement,
        answer: { kind: 'num', label: 'Nombre :', expect: q(good), attempts: 2 },
        mistakes: ms,
        hint: '$\\mathrm{Card}(A \\cup B) = \\mathrm{Card}(A) + \\mathrm{Card}(B) - \\mathrm{Card}(A \\cap B)$ : l’intersection est comptée deux fois dans la somme.',
        solution: ask === 'inter'
          ? [`$\\mathrm{Card}(${c.A} \\cup ${c.B}) = \\mathrm{Card}(${c.A}) + \\mathrm{Card}(${c.B}) - \\mathrm{Card}(${c.A} \\cap ${c.B})$.`, `Donc $\\mathrm{Card}(${c.A} \\cap ${c.B}) = ${a} + ${b} - ${u} = ${i}$.`]
          : [`$\\mathrm{Card}(${c.A} \\cup ${c.B}) = ${a} + ${b} - ${i} = ${u}$.`, ask === 'union' ? `$${u}$ ${c.pop.split(' ')[0]} ${c.any}.` : `Aucune des deux : $${N} - ${u} = ${N - u}$.`],
        expected: `$${good}$`,
        key: `ca:${c.A}:${N}:${a}:${b}:${i}:${ask}`,
        data: { kind: 'gen', form: ask, N, a, b, i, u },
      };
    }
  },
};

// ------------------------------------------------------------------ ∈ et ⊂
const VF = ['Vrai', 'Faux'];
const appartenance: Generator = {
  id: 'c17-appartenance',
  title: 'Appartenance et inclusion',
  desc: 'Vrai ou faux : un élément appartient (∈), un ensemble est inclus (⊂).',
  course: link('s1', '§ 1 Ensembles, éléments, inclusion'),
  example: '2 \\in \\{1, 2, 3\\} \\text{ et } \\{2\\} \\subset \\{1, 2, 3\\}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const A = rng.shuffle(Array.from({ length: 15 }, (_, i) => i - 3)).slice(0, 4).sort((a, b) => a - b);
      const inA = rng.pick(A), out = rng.pick(Array.from({ length: 15 }, (_, i) => i - 3).filter((x) => !A.includes(x)));
      const two = rng.shuffle(A).slice(0, 2).sort((a, b) => a - b);
      const pool: [string, boolean, string, string?][] = [
        [`$${inA} \\in A$`, true, `$${inA}$ est un élément de $A$.`],
        [`$${out} \\in A$`, false, `$${out}$ ne figure pas dans la liste des éléments de $A$.`],
        [`$\\{${inA}\\} \\subset A$`, true, `L’ensemble $\\{${inA}\\}$ a pour seul élément $${inA}$, qui est dans $A$ : il est inclus dans $A$.`],
        [`$${inA} \\subset A$`, false, `$${inA}$ est un **élément**, pas un ensemble : on écrit $${inA} \\in A$ ou $\\{${inA}\\} \\subset A$.`, 'conf'],
        [`$\\{${inA}\\} \\in A$`, false, `Les éléments de $A$ sont des nombres, pas des ensembles : on écrit $\\{${inA}\\} \\subset A$.`, 'conf'],
        [`$\\{${two.join(', ')}\\} \\subset A$`, true, `$${two[0]}$ et $${two[1]}$ sont tous deux des éléments de $A$.`],
        [`$\\{${[inA, out].sort((x, y) => x - y).join(', ')}\\} \\subset A$`, false, `$${out}$ n’est pas dans $A$ : il suffit d’un élément hors de $A$ pour que l’inclusion soit fausse.`],
        ['$\\varnothing \\subset A$', true, 'L’ensemble vide est inclus dans tout ensemble.'],
        [`$A \\subset \\mathbb{N}$`, A.every((x) => x >= 0), A.every((x) => x >= 0) ? 'Tous les éléments de $A$ sont des entiers naturels.' : `$${A.find((x) => x < 0)}$ est un élément de $A$ qui n’est pas un entier naturel.`],
      ];
      const rows = rng.shuffle(pool).slice(0, 4);
      if (rows.every((r) => r[1]) || rows.every((r) => !r[1])) continue;
      const expect = rows.map((r) => [r[1] ? 0 : 1]);
      const ms: Mistake[] = [];
      if (rows.some((r) => r[3] === 'conf')) ms.push({ on: 'grid', cells: rows.map((r) => [r[3] === 'conf' ? 0 : r[1] ? 0 : 1]), msg: 'Attention à la différence entre $\\in$ et $\\subset$ : un **élément** appartient ($\\in$), un **ensemble** est inclus ($\\subset$).' });
      return {
        title: 'Appartenance et inclusion',
        statement: `Soit $A = ${setTex(A)}$. Dire si chaque affirmation est vraie ou fausse.`,
        answer: { kind: 'grid', corner: 'Affirmation', cols: ['Vrai ou faux ?'], rows: rows.map((r) => r[0]), choices: VF, expect, rowWhy: rows.map((r) => r[2]), attempts: 2 },
        mistakes: ms,
        hint: 'À gauche de $\\in$ se place un **élément** ; de part et d’autre de $\\subset$, des **ensembles**. $B \\subset A$ signifie : tout élément de $B$ est dans $A$.',
        solution: rows.map((r) => `${r[0]} : ${r[1] ? 'vrai' : 'faux'}. ${r[2]}`),
        expected: rows.map((r) => `${r[0]} ${r[1] ? 'V' : 'F'}`).join(' ; '),
        key: `ap:${A.join(',')}:${rows.map((r) => r[0]).join('|')}`,
        data: { kind: 'gen', A, rows: rows.map((r) => [r[0], r[1]]) },
      };
    }
  },
};

// ------------------------------------------------------------------ négation
const negation: Generator = {
  id: 'c17-negation',
  title: 'Négation d’une proposition',
  desc: 'Nier « et », « ou », une inégalité, « pour tout » et « il existe ».',
  course: link('s3', '§ 3 Négation'),
  example: '\\text{non}(P \\text{ et } Q) = (\\text{non } P) \\text{ ou } (\\text{non } Q)',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(-9, 9), b = rng.int(-9, 9), k = rng.int(12, 18);
    const lo = Math.min(a, b), hi = Math.max(a, b) + 1 + (a === b ? 0 : 0);
    const form = rng.int(0, 4);
    let P: string, good: string, wrong: { o: string; msg: string }[];
    if (form === 0) {
      P = `$x > ${a}$`; good = `$x \\leqslant ${a}$`;
      wrong = [{ o: `$x < ${a}$`, msg: `Le contraire de « $x > ${a}$ » contient aussi le cas $x = ${a}$.` }, { o: `$x \\geqslant ${a}$`, msg: `« $x \\geqslant ${a}$ » est vrai par exemple pour $x = ${a + 1}$, comme la proposition de départ.` }, { o: `$x \\neq ${a}$`, msg: `« $x \\neq ${a}$ » est vrai par exemple pour $x = ${a + 1}$, comme la proposition de départ : ce n’est pas son contraire.` }];
    } else if (form === 1) {
      P = `« $x > ${a}$ et $y < ${b}$ »`; good = `« $x \\leqslant ${a}$ ou $y \\geqslant ${b}$ »`;
      wrong = [{ o: `« $x \\leqslant ${a}$ et $y \\geqslant ${b}$ »`, msg: 'La négation de « $P$ et $Q$ » est « non $P$ **ou** non $Q$ » : il suffit qu’une des deux conditions manque.' }, { o: `« $x < ${a}$ ou $y > ${b}$ »`, msg: 'Le contraire de $>$ est $\\leqslant$ (et celui de $<$ est $\\geqslant$) : les cas d’égalité changent de camp.' }, { o: `« $x \\leqslant ${a}$ et $y < ${b}$ »`, msg: 'Il faut nier les **deux** conditions et remplacer « et » par « ou ».' }];
    } else if (form === 2) {
      P = `« $x \\leqslant ${lo}$ ou $x \\geqslant ${hi}$ »`; good = `« $x > ${lo}$ et $x < ${hi}$ »`;
      wrong = [{ o: `« $x > ${lo}$ ou $x < ${hi}$ »`, msg: 'La négation de « $P$ ou $Q$ » est « non $P$ **et** non $Q$ ».' }, { o: `« $x \\geqslant ${lo}$ et $x \\leqslant ${hi}$ »`, msg: `Le contraire de « $x \\leqslant ${lo}$ » est « $x > ${lo}$ » (strict) : $${lo}$ vérifie la proposition de départ.` }, { o: `« $x < ${lo}$ et $x > ${hi}$ »`, msg: 'Il faut inverser chaque comparaison : le contraire de $\\leqslant$ est $>$.' }];
    } else if (form === 3) {
      P = `« Tous les élèves de la classe ont au moins ${k} de moyenne »`; good = `« Au moins un élève de la classe a moins de ${k} de moyenne »`;
      wrong = [{ o: `« Aucun élève de la classe n’a au moins ${k} de moyenne »`, msg: 'Pour que « tous » soit faux, il suffit d’**un seul** élève qui ne convient pas : c’est « il existe », pas « aucun ».' }, { o: `« Tous les élèves de la classe ont moins de ${k} de moyenne »`, msg: 'La négation de « pour tout » est « il existe » : on ne garde pas « tous ».' }, { o: `« Au moins un élève de la classe a au moins ${k} de moyenne »`, msg: 'Il faut aussi nier la propriété : « au moins $' + k + '$ » devient « moins de $' + k + '$ ».' }];
    } else {
      const c = Math.abs(a) + 1;
      P = `« Il existe un réel $x$ tel que $x^2 = ${c}$ »`; good = `« Pour tout réel $x$, $x^2 \\neq ${c}$ »`;
      wrong = [{ o: `« Il existe un réel $x$ tel que $x^2 \\neq ${c}$ »`, msg: 'La négation de « il existe » est « pour tout » : on change aussi le quantificateur.' }, { o: `« Pour tout réel $x$, $x^2 = ${c}$ »`, msg: 'Il faut aussi nier la propriété : « $=$ » devient « $\\neq$ ».' }, { o: `« Il n’existe pas de réel $x$ tel que $x^2 \\neq ${c}$ »`, msg: 'Cette phrase signifie « tout réel vérifie $x^2 = ' + c + '$ », ce n’est pas la négation.' }];
    }
    const { answer, mistakes } = mcq(rng, good, wrong);
    const sol = [
      `Négation d’une inégalité stricte : le contraire de $>$ est $\\leqslant$.`,
      'La négation de « $P$ et $Q$ » est « (non $P$) ou (non $Q$) » ; on nie aussi chaque inégalité.',
      'La négation de « $P$ ou $Q$ » est « (non $P$) et (non $Q$) » ; le contraire de $\\leqslant$ est $>$, celui de $\\geqslant$ est $<$.',
      '« Tous … » est faux dès qu’**un** élève ne convient pas : la négation de « pour tout » est « il existe », et l’on nie la propriété.',
      'La négation de « il existe » est « pour tout », et l’on nie la propriété.',
    ][form];
    return {
      title: 'Négation',
      statement: form === 0 ? `Soit $x$ un réel. Quelle est la négation de la proposition ${P} ?` : form === 1 ? `Soient $x$ et $y$ des réels. Quelle est la négation de ${P} ?` : form === 2 ? `Soit $x$ un réel. Quelle est la négation de ${P} ?` : `Quelle est la négation de ${P} ?`,
      answer,
      mistakes,
      hint: 'non(« $P$ et $Q$ ») = « non $P$ ou non $Q$ » ; non(« $P$ ou $Q$ ») = « non $P$ et non $Q$ » ; non(« pour tout ») = « il existe ». Le contraire de $>$ est $\\leqslant$.',
      solution: [sol, `Négation : ${good}.`],
      expected: good,
      key: `ng:${form}:${a}:${b}:${form === 3 ? k : ''}`,
      data: { kind: 'gen', form, good },
    };
  },
};

// ------------------------------------------------------------------ implication
const implication: Generator = {
  id: 'c17-implication',
  title: 'Réciproque et contraposée',
  desc: 'Écrire la réciproque Q ⇒ P ou la contraposée (non Q) ⇒ (non P) d’une implication.',
  course: link('s4', '§ 4 Implication, réciproque, contraposée'),
  example: '\\text{contraposée de } P \\Rightarrow Q : (\\text{non } Q) \\Rightarrow (\\text{non } P)',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(2, 12), b = rng.int(1, a - 1), m = rng.pick([2, 3, 5]);
    const tpl: [string, string, string, string][] = [
      [`$x = ${a}$`, `$x^2 = ${a * a}$`, `$x \\neq ${a}$`, `$x^2 \\neq ${a * a}$`],
      [`$x > ${a}$`, `$x > ${b}$`, `$x \\leqslant ${a}$`, `$x \\leqslant ${b}$`],
      [`$n$ est un multiple de $${m * a}$`, `$n$ est un multiple de $${m}$`, `$n$ n’est pas un multiple de $${m * a}$`, `$n$ n’est pas un multiple de $${m}$`],
      [`$x \\geqslant ${a}$`, `$x^2 \\geqslant ${a * a}$`, `$x < ${a}$`, `$x^2 < ${a * a}$`],
    ];
    const t = rng.int(0, tpl.length - 1);
    const [P, Q, nP, nQ] = tpl[t];
    const ask = rng.pick(['reciproque', 'contraposee'] as const);
    const si = (h: string, c: string) => `« si ${h}, alors ${c} »`;
    const rec = si(Q, P), con = si(nQ, nP), inv = si(nP, nQ), neg = si(P, nQ);
    const good = ask === 'reciproque' ? rec : con;
    const msgs: Record<string, string> = {
      [rec]: 'C’est la **réciproque** : on a seulement échangé hypothèse et conclusion, sans les nier.',
      [con]: 'C’est la **contraposée** : on a échangé **et** nié hypothèse et conclusion.',
      [inv]: 'On a nié sans échanger : ce n’est ni la réciproque ni la contraposée (c’est la contraposée de la réciproque).',
      [neg]: 'On a seulement nié la conclusion : cette phrase n’est ni la réciproque ni la contraposée.',
    };
    const { answer, mistakes } = mcq(rng, good, [rec, con, inv, neg].filter((o) => o !== good).map((o) => ({ o, msg: msgs[o] })));
    const v = t === 2 ? '$n$ un entier' : '$x$ un réel';
    return {
      title: ask === 'reciproque' ? 'Réciproque' : 'Contraposée',
      statement: `Soit ${v}. Quelle est la ${ask === 'reciproque' ? 'réciproque' : 'contraposée'} de l’implication ${si(P, Q)} ?`,
      answer,
      mistakes,
      hint: ask === 'reciproque' ? 'La réciproque de « si $P$, alors $Q$ » est « si $Q$, alors $P$ » : on échange hypothèse et conclusion.' : 'La contraposée de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ » : on échange **et** on nie.',
      solution: [`Hypothèse $P$ : ${P} ; conclusion $Q$ : ${Q}.`, ask === 'reciproque' ? `Réciproque ($Q \\Rightarrow P$) : ${rec}.` : `Contraposée ((non $Q$) $\\Rightarrow$ (non $P$)) : ${con}. Elle a la même valeur de vérité que l’implication.`],
      expected: good,
      key: `im:${t}:${a}:${b}:${m}:${ask}`,
      data: { kind: 'gen', ask, P, Q, nP, nQ },
    };
  },
};

// ------------------------------------------------------------------ contre-exemple
const contreExemple: Generator = {
  id: 'c17-contre-exemple',
  title: 'Trouver un contre-exemple',
  desc: 'Réfuter une affirmation « pour tout… » par un exemple où l’hypothèse est vraie et la conclusion fausse.',
  course: link('s5', '§ 5 Raisonnements : contre-exemple'),
  example: 'x = -4 : (-4)^2 > 9 \\text{ mais } -4 \\leqslant 3',
  generate(rng: Rng): ExerciseBody {
    const form = rng.int(0, 5);
    const k = rng.int(form === 2 ? 2 : 1, 9);
    const PAIRS: [number, number][] = [[4, 6], [6, 9], [4, 10], [6, 8], [10, 15], [6, 10], [9, 12], [8, 12], [6, 15], [4, 14]];
    const [pa, pb] = rng.pick(PAIRS);
    const lcm = (pa * pb) / gcd(pa, pb);
    const f = (v: Q) => v.n / v.d;
    let claim: string, accept: (x: Q) => boolean, ex: Q, bad: Q, badMsg: string, why: () => string, v = 'x';
    if (form === 0) {
      claim = `Pour tout réel $x$, si $x^2 > ${k * k}$, alors $x > ${k}$.`;
      accept = (x) => f(x) * f(x) > k * k && f(x) <= k; ex = q(-(k + 1)); bad = q(k + 1);
      badMsg = `Pour $x = ${k + 1}$, la conclusion $x > ${k}$ est vraie : ce n’est pas un contre-exemple. Il faut $x^2 > ${k * k}$ **et** $x \\leqslant ${k}$.`;
      why = () => `$(${-(k + 1)})^2 = ${(k + 1) ** 2} > ${k * k}$ mais $${-(k + 1)} \\leqslant ${k}$`;
    } else if (form === 1) {
      claim = `Pour tout réel $x$, si $x < ${k}$, alors $x^2 < ${k * k}$.`;
      accept = (x) => f(x) < k && f(x) * f(x) >= k * k; ex = q(-k); bad = q(k - 1);
      badMsg = `Pour $x = ${k - 1}$, on a bien $x^2 < ${k * k}$ : ce n’est pas un contre-exemple. Cherche un $x < ${k}$ dont le carré est grand : un nombre négatif.`;
      why = () => `$${-k} < ${k}$ mais $(${-k})^2 = ${k * k}$, qui n’est pas strictement inférieur à $${k * k}$`;
    } else if (form === 2) {
      claim = `Pour tout réel $x$, $x^2 \\geqslant ${k}x$.`;
      accept = (x) => f(x) * f(x) < k * f(x); ex = q(k, 2); bad = q(2 * k);
      badMsg = `Pour $x = ${2 * k}$, on a $x^2 = ${4 * k * k} \\geqslant ${2 * k * k}$ : l’inégalité est vraie, ce n’est pas un contre-exemple. Essaie un nombre entre $0$ et $${k}$.`;
      why = () => `pour $x = ${T(q(k, 2))}$ : $x^2 = ${T(q(k * k, 4))}$ et $${k}x = ${T(q(k * k, 2))}$, donc $x^2 < ${k}x$`;
    } else if (form === 3) {
      v = 'n';
      claim = `Pour tout entier $n$, si $n$ est un multiple de $${pa}$ et de $${pb}$, alors $n$ est un multiple de $${pa * pb}$.`;
      accept = (x) => x.d === 1 && x.n % pa === 0 && x.n % pb === 0 && x.n % (pa * pb) !== 0; ex = q(lcm); bad = q(pa * pb);
      badMsg = `$${pa * pb}$ est bien un multiple de $${pa * pb}$ : ce n’est pas un contre-exemple. Cherche un multiple commun à $${pa}$ et $${pb}$ plus petit.`;
      why = () => `$${lcm} = ${lcm / pa} \\times ${pa} = ${lcm / pb} \\times ${pb}$, mais $${lcm}$ n’est pas un multiple de $${pa * pb}$`;
    } else if (form === 4) {
      claim = `Pour tout réel $x$, $(x + ${k})^2 = x^2 + ${k * k}$.`;
      accept = (x) => (f(x) + k) ** 2 !== f(x) ** 2 + k * k; ex = q(1); bad = q(0);
      badMsg = `Pour $x = 0$, les deux membres valent $${k * k}$ : l’égalité est vraie, ce n’est pas un contre-exemple.`;
      why = () => `pour $x = 1$ : $(1 + ${k})^2 = ${(k + 1) ** 2}$ alors que $1^2 + ${k * k} = ${1 + k * k}$`;
    } else {
      claim = `Pour tout réel $x$, si $x^2 = ${k * k}$, alors $x = ${k}$.`;
      accept = (x) => f(x) * f(x) === k * k && f(x) !== k; ex = q(-k); bad = q(k);
      badMsg = `Pour $x = ${k}$, la conclusion est vraie : ce n’est pas un contre-exemple.`;
      why = () => `$(${-k})^2 = ${k * k}$ mais $${-k} \\neq ${k}$`;
    }
    const ms: Mistake[] = [{ on: 'field', field: 0, value: bad, msg: badMsg }];
    return {
      title: 'Contre-exemple',
      statement: `L’affirmation suivante est fausse : « ${claim} » Donner un contre-exemple.`,
      answer: {
        kind: 'nums', fields: [{ label: `$${v} =$`, expect: ex }], attempts: 2,
        accept: (vals) => accept(vals[0]),
        explain: (vals) => (eq(vals[0], bad) ? null : 'Ce nombre vérifie l’affirmation (ou ne vérifie pas l’hypothèse) : un contre-exemple doit rendre l’hypothèse vraie et la conclusion fausse.'),
      },
      mistakes: ms,
      hint: form === 2 || form === 4 ? 'Cherche une valeur pour laquelle l’égalité ou l’inégalité annoncée est fausse.' : 'Un contre-exemple vérifie l’**hypothèse** mais pas la **conclusion**.',
      solution: [`Pour réfuter « pour tout… », un seul exemple suffit.`, `Par exemple ${v === 'n' ? '$n' : '$x'} = ${T(ex)}$ : ${why()}.`, 'D’autres valeurs conviennent aussi.'],
      expected: `par exemple $${v} = ${T(ex)}$`,
      key: `ce:${form}:${form === 3 ? `${pa}.${pb}` : k}`,
      data: { kind: 'gen', form, k, pa, pb },
    };
  },
};
function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : Math.abs(a); }

// ------------------------------------------------------------------ démonstrations à remettre dans l’ordre
/** Mélange des étapes ; `wrong` donne des suites d’étapes (indices canoniques) erronées, avec leur message. */
function proofOrder(rng: Rng, steps: string[], wrong: [number[], string][]) {
  const n = steps.length;
  const id = Array.from({ length: n }, (_, i) => i);
  let perm = rng.shuffle(id);
  while (perm.every((p, i) => p === i)) perm = rng.shuffle(id);
  const items = perm.map((i) => steps[i]);
  const order = id.map((i) => perm.indexOf(i));
  const mistakes: Mistake[] = wrong.map(([seq, msg]) => ({ on: 'order', order: seq.map((l) => order[l]), msg }));
  return { items, order, mistakes, perm };
}
const lin = (a: number) => (a > 0 ? `x - ${a}` : `x + ${-a}`);

const disjonction: Generator = {
  id: 'c17-disjonction',
  title: 'Disjonction des cas',
  desc: 'Remettre dans l’ordre une démonstration qui étudie tous les cas possibles.',
  course: link('s5', '§ 5 Raisonnements : disjonction des cas'),
  example: '\\text{cas 1, cas 2, donc dans tous les cas}',
  generate(rng: Rng): ExerciseBody {
    let claim: string, first: string, steps: string[], wrong: [number[], string][];
    const CONC = 'La conclusion vient en dernier : on ne peut l’affirmer qu’après avoir traité **tous** les cas.';
    if (rng.chance(0.5)) {
      const k = 2 * rng.int(0, 7) + 1, minus = rng.chance(0.4);
      const kn = `${minus ? '-' : '+'} ${k === 1 ? '' : k}n`;
      const fac = `n(n ${minus ? '-' : '+'} ${k})`;
      claim = `pour tout entier naturel $n$, $n^2 ${kn}$ est pair`;
      first = 'le cas où $n$ est pair';
      steps = [
        `On factorise : $n^2 ${kn} = ${fac}$.`,
        `Cas 1 : $n$ est pair. Alors le produit $${fac}$ est pair, car l’un de ses facteurs est pair.`,
        `Cas 2 : $n$ est impair. Comme $${k}$ est impair, $n ${minus ? '-' : '+'} ${k}$ est pair, donc $${fac}$ est pair.`,
        `Dans tous les cas, $n^2 ${kn}$ est pair.`,
      ];
      wrong = [[[3, 0, 1, 2], CONC], [[0, 2, 1, 3], 'L’énoncé demande de traiter d’abord le cas où $n$ est pair.'], [[1, 2, 0, 3], 'La factorisation sert dans les deux cas : elle se fait au début, avant de séparer les cas.']];
    } else {
      let a = rng.int(-9, 9); if (a === 0) a = 4;
      const xa = lin(a);
      claim = `pour tout réel $x$, $|${xa}| + ${xa} \\geqslant 0$`;
      first = `le cas $x \\geqslant ${a}$`;
      steps = [
        `Cas 1 : $x \\geqslant ${a}$. Alors $${xa} \\geqslant 0$, donc $|${xa}| = ${xa}$.`,
        `On obtient $|${xa}| + ${xa} = 2(${xa}) \\geqslant 0$.`,
        `Cas 2 : $x < ${a}$. Alors $${xa} < 0$, donc $|${xa}| = -(${xa})$.`,
        `On obtient $|${xa}| + ${xa} = -(${xa}) + ${xa} = 0$, donc l’inégalité est vraie.`,
        `Dans tous les cas, $|${xa}| + ${xa} \\geqslant 0$.`,
      ];
      wrong = [[[4, 0, 1, 2, 3], CONC], [[2, 3, 0, 1, 4], `L’énoncé demande de traiter d’abord le cas $x \\geqslant ${a}$.`], [[0, 3, 2, 1, 4], `Si $x \\geqslant ${a}$, $|${xa}| = ${xa}$ : la somme vaut $2(${xa})$, pas $0$. Chaque calcul suit le cas qui le justifie.`]];
    }
    const { items, order, mistakes, perm } = proofOrder(rng, steps, wrong);
    return {
      title: 'Disjonction des cas',
      statement: `On veut démontrer que ${claim}. Les étapes de la démonstration ont été mélangées. Remettre les étapes dans l’ordre (on traite d’abord ${first}).`,
      answer: { kind: 'order', items, order, first: 'première étape', last: 'dernière étape', attempts: 2 },
      mistakes,
      hint: 'Une disjonction des cas : on prépare (si besoin), on traite chaque cas avec sa justification, puis on conclut « dans tous les cas ».',
      solution: [...steps.map((t, i) => `${i + 1}. ${t}`), 'Les cas couvrent toutes les possibilités : la propriété est donc démontrée pour tous les nombres.'],
      expected: 'l’ordre ci-dessous',
      key: `dj:${claim}:${perm.join('')}`,
      data: { kind: 'gen', steps },
    };
  },
};

const absurde: Generator = {
  id: 'c17-absurde',
  title: 'Raisonnement par l’absurde',
  desc: 'Remettre dans l’ordre une démonstration par l’absurde : supposer le contraire, aboutir à une contradiction.',
  course: link('s5', '§ 5 Raisonnements : par l’absurde'),
  example: '\\text{supposer le contraire} \\Rightarrow \\text{contradiction}',
  generate(rng: Rng): ExerciseBody {
    let claim: string, steps: string[], wrong: [number[], string][], extra: Record<string, number> = {};
    const CONC = 'On ne peut conclure qu’après avoir obtenu la contradiction : la conclusion est la dernière étape.';
    const START = 'Un raisonnement par l’absurde commence par **supposer le contraire** de ce qu’on veut démontrer.';
    const t = rng.int(0, 3);
    if (t <= 1) {
      let k: number; do k = rng.int(5, 99); while (Number.isInteger(Math.sqrt(k)));
      const m = Math.floor(Math.sqrt(k));
      extra = { k, m };
      claim = `$\\sqrt{${k}}$ n’est pas un nombre entier`;
      steps = [
        `Supposons que $\\sqrt{${k}}$ soit un entier, noté $n$.`,
        `Alors $n^2 = ${k}$.`,
        `Or $${m}^2 = ${m * m}$ et $${m + 1}^2 = ${(m + 1) ** 2}$, donc $${m}^2 < n^2 < ${m + 1}^2$.`,
        `Comme $n$ est positif, on en déduit $${m} < n < ${m + 1}$.`,
        `Aucun entier n’est strictement compris entre $${m}$ et $${m + 1}$ : c’est une contradiction.`,
        `Donc $\\sqrt{${k}}$ n’est pas un entier.`,
      ];
      wrong = [[[5, 0, 1, 2, 3, 4], CONC], [[1, 0, 2, 3, 4, 5], START], [[0, 1, 3, 2, 4, 5], `L’encadrement $${m} < n < ${m + 1}$ se **déduit** de celui des carrés : il vient après.`]];
    } else if (t === 2) {
      const even = rng.chance(0.5);
      const [P, I] = even ? ['pair', 'impair'] : ['impair', 'pair'];
      claim = `pour tout entier $n$, si $n^2$ est ${P}, alors $n$ est ${P}`;
      steps = [
        `Supposons que $n^2$ soit ${P} et que $n$ soit ${I}.`,
        even ? 'On écrit $n = 2p + 1$, avec $p$ entier.' : 'On écrit $n = 2p$, avec $p$ entier.',
        even ? 'Alors $n^2 = 4p^2 + 4p + 1 = 2(2p^2 + 2p) + 1$.' : 'Alors $n^2 = 4p^2 = 2 \\times 2p^2$.',
        `Donc $n^2$ est ${I}, ce qui contredit l’hypothèse « $n^2$ est ${P} ».`,
        `Donc $n$ est ${P}.`,
      ];
      extra = { even: even ? 1 : 0 };
      wrong = [[[4, 0, 1, 2, 3], CONC], [[1, 0, 2, 3, 4], START], [[0, 2, 1, 3, 4], 'On écrit d’abord $n$ à l’aide de $p$ ; le calcul de $n^2$ vient ensuite.']];
    } else {
      const k = rng.int(2, 12);
      extra = { k };
      claim = `il n’existe pas de plus grand multiple de $${k}$`;
      steps = [
        `Supposons qu’il existe un plus grand multiple de $${k}$, noté $N$.`,
        `$N = ${k}q$ avec $q$ entier, donc $N + ${k} = ${k}(q + 1)$ est aussi un multiple de $${k}$.`,
        `Or $N + ${k} > N$.`,
        `On a trouvé un multiple de $${k}$ plus grand que $N$ : c’est une contradiction.`,
        `Donc il n’existe pas de plus grand multiple de $${k}$.`,
      ];
      wrong = [[[4, 0, 1, 2, 3], CONC], [[1, 0, 2, 3, 4], START], [[0, 2, 3, 1, 4], `Pour obtenir la contradiction, il faut d’abord savoir que $N + ${k}$ est un multiple de $${k}$.`]];
    }
    const { items, order, mistakes, perm } = proofOrder(rng, steps, wrong);
    return {
      title: 'Par l’absurde',
      statement: `On veut démontrer par l’absurde que ${claim}. Les étapes ont été mélangées. Remettre les étapes dans l’ordre.`,
      answer: { kind: 'order', items, order, first: 'première étape', last: 'dernière étape', attempts: 2 },
      mistakes,
      hint: 'Supposer le contraire, en tirer des conséquences, aboutir à une contradiction, puis conclure.',
      solution: [...steps.map((s2, i) => `${i + 1}. ${s2}`), 'La supposition mène à une contradiction : elle est fausse, donc la propriété est vraie.'],
      expected: 'l’ordre ci-dessous',
      key: `ab:${claim}:${perm.join('')}`,
      data: { kind: 'gen', steps, t, ...extra },
    };
  },
};

export const ch17: ChapterPractice = {
  slug: CH,
  title: 'Ensembles et logique',
  generators: [operations, cardinal, appartenance, negation, implication, contreExemple, disjonction, absurde],
};
