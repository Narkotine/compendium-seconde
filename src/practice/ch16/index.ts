/** Générateurs du chapitre 16 — Probabilités : équiprobabilité, réunion, probabilités conditionnelles, arbres, dépistage. */
import { q, eq, add, sub, mul, divQ, texQ, isDecimal, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, texTable, tf } from '../gen/util';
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

export const ch16: ChapterPractice = {
  slug: CH,
  title: 'Probabilités',
  generators: [equi, reunion, condTab, arbre, branches, depistage],
};
