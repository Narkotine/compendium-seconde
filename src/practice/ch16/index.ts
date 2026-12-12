/** Générateurs du chapitre 16 — Probabilités : équiprobabilité, réunion, probabilités conditionnelles, arbres, dépistage. */
import { q, eq, add, sub, mul, divQ, texQ, isDecimal, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, mcq, texTable, tf } from '../gen/util';
import { tree2 } from '../engine/svg';

const CH = '16-probabilites-conditionnelles';
const link = linkTo(CH);
const T = (v: Q | number) => texQ(typeof v === 'number' ? q(v) : v);
const ONE = q(1);
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
function addNum(ms: Mistake[], good: Q, v: Q | null, msg: string) {
  if (v && !eq(v, good) && !ms.some((m) => m.on === 'num' && eq(m.value, v))) ms.push({ on: 'num', value: v, msg });
}
/** Écriture d’une probabilité : fraction si elle n’est pas décimale courte. */
const P = (v: Q) => (isDecimal(v) && v.d <= 1000 ? T(v) : tf(v));
const th = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const bar = (L: string) => `\\overline{${L}}`;
const plainBar = (L: string) => `${L}\u0304`;

// ------------------------------------------------------------------ équiprobabilité
const isPrime = (n: number) => n > 1 && Array.from({ length: n - 2 }, (_, k) => k + 2).every((d) => n % d);
const equi: Generator = {
  id: 'c16-equiprobabilite',
  title: 'Équiprobabilité',
  desc: 'Dé équilibré ou urne : P(A) = nombre d’issues favorables ÷ nombre d’issues possibles.',
  course: link('s1', '§ 1 Modèle probabiliste'),
  example: 'P(\\text{pair}) = \\dfrac{3}{6} = \\dfrac{1}{2}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      if (rng.chance(0.6)) {
        const n = rng.pick([6, 8, 10, 12, 20]);
        const k = rng.int(2, n - 1);
        const m = rng.pick([3, 4, 5]);
        const evs: [string, (x: number) => boolean, string?][] = [
          ['le nombre obtenu est pair', (x) => x % 2 === 0],
          [`le nombre obtenu est un multiple de $${m}$`, (x) => x % m === 0],
          [`le nombre obtenu est supérieur ou égal à $${k}$`, (x) => x >= k, 'ge'],
          [`le nombre obtenu est strictement supérieur à $${k}$`, (x) => x > k, 'gt'],
          ['le nombre obtenu est un nombre premier', isPrime, 'prime'],
        ];
        const [txt, pr, tag] = rng.pick(evs);
        const fav = Array.from({ length: n }, (_, i) => i + 1).filter(pr);
        if (fav.length === 0 || fav.length === n) continue;
        const p = q(fav.length, n);
        const ms: Mistake[] = [];
        addNum(ms, p, q(n - fav.length, n), 'C’est la probabilité de l’évènement **contraire** : compte les issues qui réalisent l’évènement.');
        if (tag === 'ge') addNum(ms, p, q(fav.length - 1, n), `« Supérieur ou égal à $${k}$ » inclut $${k}$ lui-même.`);
        if (tag === 'gt') addNum(ms, p, q(fav.length + 1, n), `« Strictement supérieur à $${k}$ » exclut $${k}$.`);
        if (tag === 'prime' && fav.length + 1 <= n) addNum(ms, p, q(fav.length + 1, n), '$1$ n’est pas un nombre premier : il n’a qu’un seul diviseur.');
        addNum(ms, p, q(fav.length, n - fav.length), 'On divise par le nombre d’issues **possibles**, pas par le nombre d’issues défavorables.');
        return {
          title: 'Dé équilibré',
          statement: `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Calculer la probabilité de l’évènement « ${txt} ».`,
          answer: { kind: 'num', label: '$P =$', expect: p, attempts: 2 },
          mistakes: ms,
          hint: 'Le dé est équilibré : les issues sont équiprobables. Liste les issues favorables, puis divise leur nombre par le nombre d’issues possibles.',
          solution: [`Issues possibles : $1$, $2$, …, $${n}$, soit $${n}$ issues équiprobables.`, `Issues favorables : ${fav.map((x) => `$${x}$`).join(', ')}, soit $${fav.length}$ issues.`, `$P = \\dfrac{${fav.length}}{${n}}${p.d !== n ? ` = ${tf(p)}` : ''}$.`],
          expected: `$${tf(p)}$`,
          key: `eq:d:${n}:${txt}`,
          data: { kind: 'gen', form: 'die', n, fav },
        };
      }
      const r = rng.int(1, 9), v = rng.int(1, 9), b = rng.int(1, 9);
      const N = r + v + b;
      const ask = rng.pick(['r', 'nonb', 'rv'] as const);
      const fav = ask === 'r' ? r : r + v;
      const p = q(fav, N);
      const txt = ask === 'r' ? 'la boule tirée est rouge' : ask === 'nonb' ? 'la boule tirée n’est pas bleue' : 'la boule tirée est rouge ou verte';
      const ms: Mistake[] = [];
      addNum(ms, p, q(fav, N - fav), 'On divise par le nombre **total** de boules, pas par le nombre de boules défavorables.');
      addNum(ms, p, q(N - fav, N), 'C’est la probabilité de l’évènement **contraire**.');
      if (ask === 'r') addNum(ms, p, q(1, 3), 'Les trois couleurs ne sont pas équiprobables : ce sont les **boules** qui le sont, et il n’y a pas autant de boules de chaque couleur.');
      return {
        title: 'Urne',
        statement: `Une urne contient $${r}$ boules rouges, $${v}$ vertes et $${b}$ bleues, indiscernables au toucher. On tire une boule au hasard. Calculer la probabilité de l’évènement « ${txt} ».`,
        answer: { kind: 'num', label: '$P =$', expect: p, attempts: 2 },
        mistakes: ms,
        hint: 'Chaque **boule** a la même probabilité d’être tirée. Compte les boules favorables et le nombre total de boules.',
        solution: [`Il y a $${r} + ${v} + ${b} = ${N}$ boules, équiprobables.`, `Boules favorables : $${ask === 'r' ? r : `${r} + ${v} = ${fav}`}$.`, `$P = \\dfrac{${fav}}{${N}}${p.d !== N ? ` = ${tf(p)}` : ''}$.`],
        expected: `$${tf(p)}$`,
        key: `eq:u:${r}:${v}:${b}:${ask}`,
        data: { kind: 'gen', form: 'urn', r, v, b, ask },
      };
    }
  },
};

// ------------------------------------------------------------------ réunion
const REU = [
  { pop: 'des élèves d’un lycée', A: 'S', B: 'M', a: 'pratique un sport', b: 'joue d’un instrument de musique' },
  { pop: 'des clients d’un magasin', A: 'C', B: 'L', a: 'possède la carte du magasin', b: 'a acheté un livre' },
  { pop: 'des habitants d’une ville', A: 'V', B: 'T', a: 'utilise un vélo', b: 'prend les transports en commun' },
];
const reunion: Generator = {
  id: 'c16-reunion',
  title: 'Réunion, intersection, contraire',
  desc: 'Utiliser P(A ∪ B) = P(A) + P(B) − P(A ∩ B) et P(Ā) = 1 − P(A).',
  course: link('s1', '§ 1 Propriétés'),
  example: 'P(A \\cup B) = 0{,}6 + 0{,}3 - 0{,}15 = 0{,}75',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(REU);
      const a = q(rng.int(2, 16) * 5, 100), b = q(rng.int(2, 16) * 5, 100);
      const i = q(rng.int(1, 12) * 5, 100);
      const u = sub(add(a, b), i);
      if (i.n * a.d > a.n * i.d || i.n * b.d > b.n * i.d || u.n > u.d || eq(i, a) || eq(i, b)) continue;
      const form = rng.pick(['union', 'inter', 'neither'] as const);
      const ms: Mistake[] = [];
      const givens = `$P(${c.A}) = ${T(a)}$, $P(${c.B}) = ${T(b)}$`;
      const intro = `On choisit au hasard une personne parmi l’ensemble ${c.pop}. On note $${c.A}$ : « elle ${c.a} » et $${c.B}$ : « elle ${c.b} ».`;
      if (form === 'inter') {
        addNum(ms, i, mul(a, b), `On ne multiplie pas $P(${c.A})$ et $P(${c.B})$ sans information supplémentaire : utilise la formule de la réunion.`);
        addNum(ms, i, sub(add(a, b), ONE), `Écris la formule de la réunion et isole $P(${c.A} \\cap ${c.B})$.`);
        addNum(ms, i, sub(u, add(a, b)), `Attention au signe : $P(${c.A} \\cap ${c.B}) = P(${c.A}) + P(${c.B}) - P(${c.A} \\cup ${c.B})$.`);
        return {
          title: 'Intersection',
          statement: `${intro} On sait que ${givens} et $P(${c.A} \\cup ${c.B}) = ${T(u)}$. Calculer $P(${c.A} \\cap ${c.B})$.`,
          answer: { kind: 'num', label: `$P(${c.A} \\cap ${c.B}) =$`, expect: i, attempts: 2 },
          mistakes: ms,
          hint: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ : isole l’inconnue.',
          solution: [`$P(${c.A} \\cup ${c.B}) = P(${c.A}) + P(${c.B}) - P(${c.A} \\cap ${c.B})$, donc $P(${c.A} \\cap ${c.B}) = P(${c.A}) + P(${c.B}) - P(${c.A} \\cup ${c.B})$.`, `$P(${c.A} \\cap ${c.B}) = ${T(a)} + ${T(b)} - ${T(u)} = ${T(i)}$.`],
          expected: `$${T(i)}$`,
          key: `re:i:${c.A}:${T(a)}:${T(b)}:${T(u)}`,
          data: { kind: 'gen', form, a, b, i },
        };
      }
      const good = form === 'union' ? u : sub(ONE, u);
      addNum(ms, good, add(a, b), `$${c.A}$ et $${c.B}$ ne sont pas incompatibles : les personnes des deux groupes sont comptées deux fois, il faut retrancher $P(${c.A} \\cap ${c.B})$.`);
      addNum(ms, good, add(add(a, b), i), 'On **retranche** l’intersection, comptée deux fois, on ne l’ajoute pas.');
      if (form === 'neither') addNum(ms, good, u, `$${T(u)}$ est $P(${c.A} \\cup ${c.B})$ ; « ni l’un ni l’autre » est l’évènement **contraire**.`);
      else addNum(ms, good, sub(ONE, u), 'Tu as calculé la probabilité de l’évènement contraire.');
      return {
        title: form === 'union' ? 'Réunion' : 'Ni l’un ni l’autre',
        statement: `${intro} On sait que ${givens} et $P(${c.A} \\cap ${c.B}) = ${T(i)}$. ${form === 'union' ? `Calculer $P(${c.A} \\cup ${c.B})$.` : 'Calculer la probabilité que la personne ne vérifie ni l’un ni l’autre.'}`,
        answer: { kind: 'num', label: form === 'union' ? `$P(${c.A} \\cup ${c.B}) =$` : '$P =$', expect: good, attempts: 2 },
        mistakes: ms,
        hint: form === 'union' ? '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ : l’intersection est comptée deux fois dans $P(A) + P(B)$.' : '« Ni $A$ ni $B$ » est le contraire de « $A$ ou $B$ » : calcule d’abord $P(A \\cup B)$.',
        solution: [
          `$P(${c.A} \\cup ${c.B}) = ${T(a)} + ${T(b)} - ${T(i)} = ${T(u)}$.`,
          form === 'union' ? 'On a retranché l’intersection, comptée deux fois dans la somme.' : `« Ni l’un ni l’autre » est l’évènement contraire de $${c.A} \\cup ${c.B}$ : $P = 1 - ${T(u)} = ${T(good)}$.`,
        ],
        expected: `$${T(good)}$`,
        key: `re:${form}:${c.A}:${T(a)}:${T(b)}:${T(i)}`,
        data: { kind: 'gen', form, a, b, i },
      };
    }
  },
};

// ------------------------------------------------------------------ conditionnelle sur un tableau
const TAB = [
  { pop: 'élèves', A: ['F', 'Fille', 'l’élève est une fille'], Ab: 'Garçon', B: ['L', 'Lunettes', 'l’élève porte des lunettes'], Bb: 'Sans lunettes' },
  { pop: 'salariés', A: ['C', 'Cadre', 'le salarié est cadre'], Ab: 'Non cadre', B: ['V', 'Vélo', 'le salarié vient à vélo'], Bb: 'Autre transport' },
  { pop: 'patients', A: ['V', 'Vacciné', 'le patient est vacciné'], Ab: 'Non vacciné', B: ['G', 'Grippe', 'le patient a eu la grippe'], Bb: 'Pas de grippe' },
];
const condTab: Generator = {
  id: 'c16-cond-tableau',
  title: 'Probabilité conditionnelle sur un tableau',
  desc: 'Tirage au hasard d’un individu : P_A(B) = Card(A ∩ B) ÷ Card(A), à distinguer de P_B(A) et P(A ∩ B).',
  course: link('s3', '§ 3 Probabilité conditionnelle'),
  example: 'P_A(B) = \\dfrac{\\mathrm{Card}(A \\cap B)}{\\mathrm{Card}(A)}',
  generate(rng: Rng): ExerciseBody {
    const c = rng.pick(TAB);
    const x = [[rng.int(5, 60), rng.int(5, 60)], [rng.int(5, 60), rng.int(5, 60)]];
    const rT = [x[0][0] + x[0][1], x[1][0] + x[1][1]], cT = [x[0][0] + x[1][0], x[0][1] + x[1][1]], N = sum(rT);
    const [A, B] = [c.A, c.B];
    const form = rng.pick(['AB', 'BA', 'inter'] as const);
    const cell = x[0][0];
    const good = form === 'AB' ? q(cell, rT[0]) : form === 'BA' ? q(cell, cT[0]) : q(cell, N);
    const ms: Mistake[] = [];
    if (form !== 'AB') addNum(ms, good, q(cell, rT[0]), `C’est $P_{${A[0]}}(${B[0]})$ : le dénominateur serait l’effectif de $${A[0]}$.`);
    if (form !== 'BA') addNum(ms, good, q(cell, cT[0]), `C’est $P_{${B[0]}}(${A[0]})$ : le dénominateur serait l’effectif de $${B[0]}$.`);
    if (form !== 'inter') addNum(ms, good, q(cell, N), `C’est $P(${A[0]} \\cap ${B[0]})$, sur tout l’effectif ; ici on sait déjà que ${form === 'AB' ? A[2] : B[2]}.`);
    addNum(ms, good, form === 'AB' ? q(cT[0], N) : form === 'BA' ? q(rT[0], N) : q(rT[0] * cT[0], N * N), form === 'inter' ? `Le produit $P(${A[0]}) \\times P(${B[0]})$ ne donne pas $P(${A[0]} \\cap ${B[0]})$ en général : lis la case du tableau.` : 'C’est une probabilité sans condition, sur tout l’effectif.');
    const ques = form === 'AB' ? `$P_{${A[0]}}(${B[0]})$, probabilité de $${B[0]}$ sachant $${A[0]}$` : form === 'BA' ? `$P_{${B[0]}}(${A[0]})$, probabilité de $${A[0]}$ sachant $${B[0]}$` : `$P(${A[0]} \\cap ${B[0]})$, probabilité de « $${A[0]}$ et $${B[0]}$ »`;
    const den = form === 'AB' ? rT[0] : form === 'BA' ? cT[0] : N;
    return {
      title: 'Conditionnelle sur un tableau',
      statement: `On choisit au hasard un des $${N}$ ${c.pop} recensés dans le tableau. On note $${A[0]}$ : « ${A[2]} » et $${B[0]}$ : « ${B[2]} ». Calculer ${ques}.`,
      display: texTable(['', `\\text{${B[1]}}`, `\\text{${c.Bb}}`, '\\text{Total}'], [[`\\text{${A[1]}}`, String(x[0][0]), String(x[0][1]), String(rT[0])], [`\\text{${c.Ab}}`, String(x[1][0]), String(x[1][1]), String(rT[1])], ['\\text{Total}', String(cT[0]), String(cT[1]), String(N)]]),
      answer: { kind: 'num', label: `$${form === 'AB' ? `P_{${A[0]}}(${B[0]})` : form === 'BA' ? `P_{${B[0]}}(${A[0]})` : `P(${A[0]} \\cap ${B[0]})`} =$`, expect: good, attempts: 2 },
      mistakes: ms,
      hint: 'Tirage au hasard : chaque individu a la même probabilité. « Sachant $A$ » restreint l’univers à $A$ : le dénominateur devient $\\mathrm{Card}(A)$.',
      solution: [
        form === 'inter' ? `$${A[0]} \\cap ${B[0]}$ correspond à la case « ${A[1]}, ${B[1]} » : $${cell}$ individus sur $${N}$.` : `On se restreint à $${form === 'AB' ? A[0] : B[0]}$, qui compte $${den}$ individus ; parmi eux, $${cell}$ sont aussi dans $${form === 'AB' ? B[0] : A[0]}$.`,
        `$P = \\dfrac{${cell}}{${den}}${good.d !== den ? ` = ${tf(good)}` : ''}$.`,
      ],
      expected: `$${tf(good)}$`,
      key: `ct:${c.pop}:${x.flat().join(',')}:${form}`,
      data: { kind: 'gen', x, form },
    };
  },
};

// ------------------------------------------------------------------ arbres
const TREE = [
  { A: 'M', B: 'D', a: 'la pièce vient de la machine 1', abar: 'la pièce vient de la machine 2', b: 'la pièce est défectueuse', intro: 'Une usine fabrique des pièces sur deux machines. On choisit une pièce au hasard.' },
  { A: 'R', B: 'L', a: 'il pleut', abar: 'il ne pleut pas', b: 'Lina arrive en retard', intro: 'Un matin d’automne est choisi au hasard.' },
  { A: 'J', B: 'V', a: 'la personne a moins de 30 ans', abar: 'la personne a 30 ans ou plus', b: 'la personne vient à vélo', intro: 'On interroge au hasard une personne à l’entrée d’un parc.' },
  { A: 'S', B: 'R', a: 'l’élève a révisé', abar: 'l’élève n’a pas révisé', b: 'l’élève réussit le contrôle', intro: 'On choisit au hasard un élève d’une classe.' },
];
function treeData(rng: Rng) {
  const c = rng.pick(TREE);
  const pA = q(rng.pick([10, 20, 25, 30, 40, 45, 55, 60, 70, 75, 80, 90]), 100);
  const pBA = q(rng.int(1, 19) * 5, 100), pBAb = q(rng.int(1, 19) * 5, 100);
  return { c, pA, pBA, pBAb, pAb: sub(ONE, pA) };
}
const treeFig = (c: { A: string; B: string }, l: string[]) => tree2({ a: c.A, abar: plainBar(c.A), b: c.B, bbar: plainBar(c.B), pA: l[0], pAbar: l[1], pBA: l[2], pBbarA: l[3], pBAbar: l[4], pBbarAbar: l[5], title: 'Arbre pondéré' });
const dec = (v: Q) => T(v).replace('{,}', ',');
const arbre: Generator = {
  id: 'c16-arbre',
  title: 'Arbre pondéré : chemins',
  desc: 'Probabilité d’un chemin (produit des branches) et probabilité totale (somme des chemins).',
  course: link('s4', '§ 4 Arbres pondérés'),
  example: 'P(A \\cap B) = P(A) \\times P_A(B)',
  generate(rng: Rng): ExerciseBody {
    const { c, pA, pBA, pBAb, pAb } = treeData(rng);
    const form = rng.pick(['AB', 'AbB', 'B'] as const);
    const iAB = mul(pA, pBA), iAbB = mul(pAb, pBAb), pB = add(iAB, iAbB);
    const good = form === 'AB' ? iAB : form === 'AbB' ? iAbB : pB;
    const ms: Mistake[] = [];
    if (form === 'AB') { addNum(ms, good, pBA, `$${T(pBA)}$ est $P_{${c.A}}(${c.B})$, une probabilité **sachant** $${c.A}$ ; la probabilité du chemin est un **produit**.`); addNum(ms, good, add(pA, pBA), 'Le long d’un chemin, on **multiplie** les probabilités, on ne les additionne pas.'); }
    if (form === 'AbB') { addNum(ms, good, pBAb, `$${T(pBAb)}$ est une probabilité **sachant** $${bar(c.A)}$ ; la probabilité du chemin est un **produit**.`); addNum(ms, good, mul(pA, pBAb), `Le chemin passe par $${bar(c.A)}$, de probabilité $1 - ${T(pA)} = ${T(pAb)}$.`); }
    if (form === 'B') { addNum(ms, good, iAB, `C’est seulement le chemin passant par $${c.A}$ ; $${c.B}$ peut aussi être réalisé en passant par $${bar(c.A)}$.`); addNum(ms, good, add(pBA, pBAb), 'On n’additionne pas des probabilités conditionnelles : on additionne les probabilités des **chemins** (produits).'); addNum(ms, good, iAbB, `C’est seulement le chemin passant par $${bar(c.A)}$.`); }
    const what = form === 'AB' ? `$P(${c.A} \\cap ${c.B})$` : form === 'AbB' ? `$P(${bar(c.A)} \\cap ${c.B})$` : `$P(${c.B})$`;
    return {
      title: 'Arbre pondéré',
      statement: `${c.intro} On note $${c.A}$ : « ${c.a} » et $${c.B}$ : « ${c.b} ». La situation est décrite par l’arbre ci-dessous. Calculer ${what}.`,
      figure: treeFig(c, [dec(pA), dec(pAb), dec(pBA), dec(sub(ONE, pBA)), dec(pBAb), dec(sub(ONE, pBAb))]),
      answer: { kind: 'num', label: `${what.slice(0, -1)} =$`, expect: good, attempts: 2 },
      mistakes: ms,
      hint: form === 'B' ? `$${c.B}$ est au bout de **deux** chemins : calcule chacun (produit des branches), puis additionne.` : 'La probabilité d’un chemin est le **produit** des probabilités rencontrées le long de ce chemin.',
      solution: form === 'B'
        ? [`Chemin $${c.A} \\to ${c.B}$ : $${T(pA)} \\times ${T(pBA)} = ${T(iAB)}$.`, `Chemin $${bar(c.A)} \\to ${c.B}$ : $${T(pAb)} \\times ${T(pBAb)} = ${T(iAbB)}$.`, `$P(${c.B}) = ${T(iAB)} + ${T(iAbB)} = ${T(pB)}$.`]
        : form === 'AB' ? [`On suit le chemin $${c.A} \\to ${c.B}$.`, `$P(${c.A} \\cap ${c.B}) = P(${c.A}) \\times P_{${c.A}}(${c.B}) = ${T(pA)} \\times ${T(pBA)} = ${T(iAB)}$.`]
          : [`On suit le chemin $${bar(c.A)} \\to ${c.B}$.`, `$P(${bar(c.A)} \\cap ${c.B}) = ${T(pAb)} \\times ${T(pBAb)} = ${T(iAbB)}$.`],
      expected: `$${T(good)}$`,
      key: `ar:${c.A}:${T(pA)}:${T(pBA)}:${T(pBAb)}:${form}`,
      data: { kind: 'gen', pA, pBA, pBAb, form },
    };
  },
};

const branches: Generator = {
  id: 'c16-branches',
  title: 'Compléter un arbre',
  desc: 'Les branches issues d’un même nœud ont pour somme 1 : retrouver les probabilités manquantes.',
  course: link('s4', '§ 4 Arbres pondérés'),
  example: 'P_A(\\overline{B}) = 1 - P_A(B)',
  generate(rng: Rng): ExerciseBody {
    const { c, pA, pBA, pBAb, pAb } = treeData(rng);
    const nBA = sub(ONE, pBA), nBAb = sub(ONE, pBAb);
    const ms: Mistake[] = [];
    if (!eq(pAb, nBA)) ms.push({ on: 'field', field: 1, value: pAb, msg: `$P_{${c.A}}(${bar(c.B)})$ se lit sur les branches issues de $${c.A}$ : $1 - P_{${c.A}}(${c.B}) = 1 - ${T(pBA)}$.` });
    if (!eq(sub(ONE, pBA), pAb) && !eq(pBA, pAb)) ms.push({ on: 'field', field: 0, value: sub(ONE, pBA), msg: `$P(${bar(c.A)})$ se lit sur les branches issues de la racine : $1 - P(${c.A})$.` });
    if (!eq(pBA, nBAb)) ms.push({ on: 'field', field: 2, value: pBA, msg: `Les branches issues de $${bar(c.A)}$ portent des probabilités **sachant** $${bar(c.A)}$ : $1 - ${T(pBAb)}$.` });
    return {
      title: 'Compléter un arbre',
      statement: `${c.intro} On note $${c.A}$ : « ${c.a} » et $${c.B}$ : « ${c.b} ». Compléter les probabilités manquantes de l’arbre.`,
      figure: treeFig(c, [dec(pA), '?', dec(pBA), '?', dec(pBAb), '?']),
      answer: { kind: 'nums', layout: 'row', fields: [{ label: `$P(${bar(c.A)}) =$`, expect: pAb }, { label: `$P_{${c.A}}(${bar(c.B)}) =$`, expect: nBA }, { label: `$P_{${bar(c.A)}}(${bar(c.B)}) =$`, expect: nBAb }], attempts: 2 },
      mistakes: ms,
      hint: 'La somme des probabilités des branches issues d’un **même nœud** vaut $1$.',
      solution: [`Racine : $P(${bar(c.A)}) = 1 - ${T(pA)} = ${T(pAb)}$.`, `Nœud $${c.A}$ : $P_{${c.A}}(${bar(c.B)}) = 1 - ${T(pBA)} = ${T(nBA)}$.`, `Nœud $${bar(c.A)}$ : $P_{${bar(c.A)}}(${bar(c.B)}) = 1 - ${T(pBAb)} = ${T(nBAb)}$.`],
      expected: `$${T(pAb)}$ ; $${T(nBA)}$ ; $${T(nBAb)}$`,
      key: `br:${c.A}:${T(pA)}:${T(pBA)}:${T(pBAb)}`,
      data: { kind: 'gen', pA, pBA, pBAb },
    };
  },
};

// ------------------------------------------------------------------ dépistage
const depistage: Generator = {
  id: 'c16-depistage',
  title: 'Test de dépistage',
  desc: 'Distinguer P_M(T) (sensibilité) et P_T(M) : raisonner sur 10 000 personnes.',
  course: link('s5', '§ 5 Tests de dépistage'),
  example: 'P_T(M) = \\dfrac{\\text{malades positifs}}{\\text{positifs}}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const N = 10000;
      const prev = rng.pick([1, 2, 4, 5, 10, 20]);
      const se = rng.pick([80, 90, 95, 98, 99]), sp = rng.pick([90, 95, 98, 99]);
      const M = (N * prev) / 100, S = N - M;
      const VP = (M * se) / 100, FP = (S * (100 - sp)) / 100;
      if (!Number.isInteger(VP) || !Number.isInteger(FP)) continue;
      const good = q(VP, VP + FP);
      const ms: Mistake[] = [];
      addNum(ms, good, q(se, 100), `$${se}$ % est $P_M(T)$, la probabilité d’être positif **sachant** qu’on est malade ; on demande $P_T(M)$, l’inverse.`);
      addNum(ms, good, q(VP, N), 'C’est $P(M \\cap T)$ : on doit diviser par le nombre de **positifs**, pas par toute la population.');
      addNum(ms, good, q(sp, 100), 'La spécificité concerne les non-malades testés négatifs, pas les positifs.');
      addNum(ms, good, q(VP, M + FP), 'Le dénominateur est le nombre de **positifs** : malades positifs + non-malades positifs.');
      return {
        title: 'Test de dépistage',
        statement: `Une maladie touche $${prev}$ % d’une population. Un test de dépistage est positif pour $${se}$ % des malades, et négatif pour $${sp}$ % des personnes non malades. On choisit une personne au hasard ; $M$ : « elle est malade », $T$ : « son test est positif ». Calculer $P_T(M)$ (valeur exacte, fraction acceptée).`,
      answer: { kind: 'num', label: '$P_T(M) =$', expect: good, attempts: 2 },
        mistakes: ms,
        hint: 'Imagine $10\\,000$ personnes : combien de malades, combien de malades positifs, combien de non-malades positifs ? $P_T(M)$ se calcule **parmi les positifs**.',
        solution: [
          `Sur $10\\,000$ personnes : $${th(M)}$ malades et $${th(S)}$ non malades.`,
          `Positifs : $${se}$ % de $${th(M)}$, soit $${th(VP)}$ malades, et $${100 - sp}$ % de $${th(S)}$, soit $${th(FP)}$ non malades : $${th(VP + FP)}$ positifs.`,
          `$P_T(M) = \\dfrac{${th(VP)}}{${th(VP + FP)}}${good.d !== VP + FP ? ` = ${tf(good)}` : ''}${isDecimal(good) ? ` = ${T(good)}` : ` \\approx ${(VP / (VP + FP)).toFixed(3).replace('.', '{,}')}`}$.`,
        ],
        expected: `$${tf(good)}$`,
        key: `dp:${prev}:${se}:${sp}`,
        data: { kind: 'gen', prev, se, sp },
      };
    }
  },
};

// ------------------------------------------------------------------ loi des grands nombres
const EXPS = ['une punaise retombe pointe en haut', 'un bouchon retombe sur le côté', 'un gobelet retombe à l’endroit', 'une pièce de jeu tombe sur la face marquée', 'un dé truqué donne $6$'];
const r2 = (v: number) => Math.round(v * 100) / 100;
const dec4 = (v: number) => String(v).replace('.', '{,}');
const grandsNombres: Generator = {
  id: 'c16-grands-nombres',
  title: 'Loi des grands nombres',
  desc: 'Estimer une probabilité par une fréquence sur un grand échantillon ; le hasard ne « compense » pas.',
  course: link('s2', '§ 2 Loi des grands nombres'),
  example: '\\text{fréquence sur } 10\\,000 \\text{ essais} \\approx P',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.35)) {
      const coin = rng.chance(0.5), k = rng.int(3, 9);
      const good = coin ? q(1, 2) : q(1, 6);
      const ms: Mistake[] = [];
      addNum(ms, good, q(1), 'Le hasard ne « compense » pas : les lancers sont indépendants, la pièce ou le dé n’a pas de mémoire.');
      addNum(ms, good, q(0), 'Les lancers précédents n’ont aucune influence : l’issue reste possible, avec la même probabilité.');
      if (!coin) addNum(ms, good, q(1, 2), 'Un dé a six faces équiprobables : obtenir $6$ ou non, ce ne sont pas deux issues équiprobables.');
      else addNum(ms, good, q(k + 1, k + 2), 'Les lancers sont indépendants : les résultats précédents ne changent pas la probabilité du suivant.');
      return {
        title: 'Le hasard n’a pas de mémoire',
        statement: coin ? `Une pièce équilibrée vient de tomber $${k}$ fois de suite sur pile. Quelle est la probabilité qu’elle tombe sur face au lancer suivant ?` : `Avec un dé équilibré, Léo n’a pas obtenu de $6$ lors de ses $${k}$ derniers lancers. Quelle est la probabilité d’obtenir $6$ au lancer suivant ?`,
        answer: { kind: 'num', label: '$P =$', expect: good, attempts: 2 },
        mistakes: ms,
        hint: 'Les lancers sont indépendants : la loi de probabilité est la même à chaque lancer, quoi qu’il soit arrivé avant.',
        solution: [`Chaque lancer est indépendant des précédents : ${coin ? 'la pièce' : 'le dé'} n’a pas de mémoire.`, `La probabilité reste celle du modèle : $P = ${tf(good)}$. La loi des grands nombres porte sur les fréquences sur un **grand nombre** de lancers, pas sur le lancer suivant.`],
        expected: `$${tf(good)}$`,
        key: `gn:m:${coin}:${k}`,
        data: { kind: 'gen', form: 'memoire', coin },
      };
    }
    for (;;) {
      const what = rng.pick(EXPS);
      const p = rng.int(15, 85) / 100;
      if (Math.abs(p - 0.5) < 0.08) continue;
      const fr = (n: number, d: number) => Math.min(n, Math.max(0, Math.round(n * p + rng.int(-d, d)))) / n;
      const f10 = fr(10, 3), f100 = fr(100, 7), f1000 = fr(1000, 18), f10000 = fr(10000, 40);
      const good = r2(f10000);
      const mean = r2((f10 + f100 + f1000 + f10000) / 4);
      const cand = [{ v: r2(f10), msg: 'Sur $10$ essais seulement, la fréquence fluctue beaucoup : c’est le plus **grand** échantillon qui donne la meilleure estimation.' }, { v: 0.5, msg: 'Deux issues possibles ne veut pas dire deux issues équiprobables : le modèle se construit à partir des fréquences observées.' }, { v: mean, msg: 'On ne fait pas la moyenne des fréquences : l’échantillon de $10\\,000$ essais contient beaucoup plus d’information que les autres.' }];
      if (cand.some((c) => Math.abs(c.v - good) < 0.03) || new Set(cand.map((c) => c.v)).size < 3) continue;
      const show = (v: number) => `$${dec4(v)}$`;
      const { answer, mistakes } = mcq(rng, show(good), cand.map((c) => ({ o: show(c.v), msg: c.msg })));
      return {
        title: 'Estimer une probabilité',
        statement: `On a simulé ou réalisé l’expérience « ${what} » un grand nombre de fois. Le tableau donne la fréquence observée selon le nombre d’essais. Quelle valeur est la meilleure estimation de la probabilité de cet évènement ?`,
        display: texTable(['\\text{Nombre d’essais}', '10', '100', '1\\,000', '10\\,000'], [['\\text{Fréquence}', dec4(f10), dec4(f100), dec4(f1000), dec4(f10000)]]),
        answer, mistakes,
        hint: 'Loi des grands nombres : plus le nombre d’essais est grand, plus la fréquence observée est proche de la probabilité.',
        solution: [`La fréquence se stabilise quand le nombre d’essais augmente : $${dec4(f10)}$, $${dec4(f100)}$, $${dec4(f1000)}$, $${dec4(f10000)}$.`, `On estime la probabilité par la fréquence sur le plus grand échantillon : $P \\approx ${dec4(good)}$.`],
        expected: show(good),
        key: `gn:f:${what}:${f10}:${f100}:${f1000}:${f10000}`,
        data: { kind: 'gen', form: 'freq', f10000, good },
      };
    }
  },
};

// ------------------------------------------------------------------ simulation Python
const simulation: Generator = {
  id: 'c16-simulation',
  title: 'Simuler avec Python',
  desc: 'Lire une fonction de simulation (randint, random) et trouver la probabilité vers laquelle tend la fréquence.',
  course: link('s2', '§ 2 Simulation'),
  example: '\\texttt{randint(1, 6)} : \\text{entier de 1 à 6, bornes comprises}',
  generate(rng: Rng): ExerciseBody {
    const form = rng.int(0, 4);
    let code: string[], good: Q, ms: Mistake[] = [], sol: string[], key: string;
    const add = (v: Q, msg: string) => addNum(ms, good, v, msg);
    if (form === 0) {
      const n = rng.pick([6, 8, 10, 12, 20]), k = rng.int(3, n - 1), strict = rng.chance(0.4);
      code = ['from random import randint', '', 'def essai():', `    a = randint(1, ${n})`, `    return a ${strict ? '<' : '<='} ${k}`];
      const c = strict ? k - 1 : k;
      good = q(c, n);
      add(q(c, n - 1), `\`randint(1, ${n})\` renvoie un entier de $1$ à $${n}$, **bornes comprises** : $${n}$ issues équiprobables.`);
      add(q(strict ? k : k - 1, n), strict ? `\`a < ${k}\` exclut $${k}$ : les issues favorables vont de $1$ à $${k - 1}$.` : `\`a <= ${k}\` inclut $${k}$ : les issues favorables vont de $1$ à $${k}$.`);
      sol = [`\`randint(1, ${n})\` donne un entier de $1$ à $${n}$, chacun avec la probabilité $${tf(q(1, n))}$.`, `\`a ${strict ? '<' : '<='} ${k}\` est vrai pour $a$ de $1$ à $${c}$, soit $${c}$ issues : $P = \\dfrac{${c}}{${n}}${good.d !== n ? ` = ${tf(good)}` : ''}$.`];
      key = `${n}:${k}:${strict}`;
    } else if (form === 1) {
      const sm = rng.int(2, 12);
      const cnt = 6 - Math.abs(sm - 7);
      code = ['from random import randint', '', 'def essai():', '    a = randint(1, 6)', '    b = randint(1, 6)', `    return a + b == ${sm}`];
      good = q(cnt, 36);
      add(q(1, 11), 'Les $11$ sommes possibles ne sont pas équiprobables : ce sont les $36$ couples $(a\\,;b)$ qui le sont.');
      add(q(cnt, 6), 'Il y a $6 \\times 6 = 36$ couples $(a\\,;b)$ équiprobables, pas $6$.');
      const pairs = []; for (let a = 1; a <= 6; a++) { const b = sm - a; if (b >= 1 && b <= 6) pairs.push(`(${a}\\,;${b})`); }
      sol = [`Les couples $(a\\,;b)$ sont équiprobables : $6 \\times 6 = 36$ issues.`, `Somme $${sm}$ : $${pairs.join(', ')}$, soit $${cnt}$ couples ; $P = \\dfrac{${cnt}}{36}${good.d !== 36 ? ` = ${tf(good)}` : ''}$.`];
      key = `${sm}`;
    } else if (form === 2) {
      const pp = q(rng.int(2, 18) * 5, 100);
      code = ['from random import random', '', 'def essai():', `    return random() < ${String(pp.n / pp.d)}`];
      good = pp;
      add(sub(ONE, pp), `\`random()\` renvoie un réel de $[0\\,;1[$ ; il est inférieur à $${T(pp)}$ dans une proportion $${T(pp)}$ des cas, pas $1 - ${T(pp)}$.`);
      sol = ['`random()` renvoie un réel au hasard dans $[0\\,;1[$, uniformément.', `La probabilité qu’il soit inférieur à $${T(pp)}$ est la longueur de $[0\\,;${T(pp)}[$, soit $${T(pp)}$.`];
      key = `${T(pp)}`;
    } else if (form === 3) {
      const t = rng.int(0, 2);
      code = ['from random import randint', '', 'def essai():', '    a = randint(0, 1)', '    b = randint(0, 1)', `    return a + b == ${t}`];
      good = t === 1 ? q(1, 2) : q(1, 4);
      add(q(1, 3), 'Les sommes $0$, $1$ et $2$ ne sont pas équiprobables : ce sont les $4$ couples $(a\\,;b)$ qui le sont.');
      sol = ['Couples équiprobables : $(0\\,;0)$, $(0\\,;1)$, $(1\\,;0)$, $(1\\,;1)$.', `Somme $${t}$ : $${t === 1 ? '2' : '1'}$ couple${t === 1 ? 's' : ''} sur $4$, donc $P = ${tf(good)}$.`];
      key = `${t}`;
    } else {
      const m = rng.pick([2, 3, 4, 5]), n = rng.pick([6, 10, 12, 20]);
      const cnt = Math.floor(n / m);
      code = ['from random import randint', '', 'def essai():', `    a = randint(1, ${n})`, `    return a % ${m} == 0`];
      good = q(cnt, n);
      add(q(cnt + 1, n + 1), `\`randint(1, ${n})\` ne renvoie jamais $0$ : les issues vont de $1$ à $${n}$.`);
      add(q(1, m), `Cela vaudrait $${tf(q(1, m))}$ si $${n}$ était un multiple de $${m}$ ; ici, compte les multiples de $${m}$ entre $1$ et $${n}$.`);
      sol = [`\`a % ${m} == 0\` est vrai quand $a$ est un multiple de $${m}$.`, `Entre $1$ et $${n}$, il y a $${cnt}$ multiples de $${m}$ : $P = \\dfrac{${cnt}}{${n}}${good.d !== n ? ` = ${tf(good)}` : ''}$.`];
      key = `${m}:${n}`;
    }
    ms = ms.filter((x) => x.on !== 'num' || !eq(x.value, good));
    return {
      title: 'Simulation',
      statement: 'La fonction `essai()` simule une expérience aléatoire et renvoie `True` ou `False`. On l’appelle un très grand nombre de fois. Vers quelle probabilité la fréquence de `True` se rapproche-t-elle ? (valeur exacte)',
      code: code.join('\n'),
      answer: { kind: 'num', label: '$P =$', expect: good, attempts: 2 },
      mistakes: ms,
      hint: 'Repère les issues équiprobables (`randint(a, b)` : de $a$ à $b$ bornes comprises ; `random()` : un réel de $[0\\,;1[$), puis compte les issues favorables.',
      solution: sol,
      expected: `$${tf(good)}$`,
      key: `si:${form}:${key}`,
      data: { kind: 'gen', form, code: code.join('\n') },
    };
  },
};

export const ch16: ChapterPractice = {
  slug: CH,
  title: 'Probabilités',
  generators: [equi, reunion, condTab, arbre, branches, depistage, grandsNombres, simulation],
};
