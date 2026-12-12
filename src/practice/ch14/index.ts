/** Générateurs du chapitre 14 — Statistiques à une variable : moyenne, médiane, quartiles, écart type, classes. */
import { q, eq, add, mul, divQ, texQ, isDecimal, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, mcq, texTable } from '../gen/util';
import { boxSvg } from '../engine/svg';

const CH = '14-statistiques-descriptives';
const link = linkTo(CH);
const T = (v: Q | number) => texQ(typeof v === 'number' ? q(v) : v);
const short = (v: Q, maxD = 100) => isDecimal(v) && v.d <= maxD;
function addNum(ms: Mistake[], good: Q, v: Q, msg: string) {
  if (!eq(v, good) && !ms.some((m) => m.on === 'num' && eq(m.value, v))) ms.push({ on: 'num', value: v, msg });
}
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
const list = (xs: (number | Q)[]) => xs.map((x) => `$${T(x)}$`).join(', ');

const CTXP = [
  { var: 'Note', who: 'élèves', unit: '', lo: 4, hi: 20, title: 'les notes obtenues à un contrôle' },
  { var: 'Nombre d’enfants', who: 'familles', unit: '', lo: 0, hi: 6, title: 'le nombre d’enfants de familles interrogées' },
  { var: 'Pointure', who: 'clients', unit: '', lo: 36, hi: 45, title: 'les pointures vendues dans un magasin' },
  { var: 'Nombre de buts', who: 'matchs', unit: '', lo: 0, hi: 7, title: 'le nombre de buts marqués par match' },
];

// ------------------------------------------------------------------ moyenne pondérée
const moyenne: Generator = {
  id: 'c14-moyenne-ponderee',
  title: 'Moyenne pondérée',
  desc: 'Calculer la moyenne d’une série donnée par un tableau valeurs / effectifs.',
  course: link('s1', '§ 1 Moyenne'),
  example: '\\overline{x} = \\dfrac{n_1x_1 + \\cdots + n_px_p}{N}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTXP);
      const p = rng.int(4, 6);
      const N = rng.pick([10, 20, 25, 50]);
      const pool = Array.from({ length: c.hi - c.lo + 1 }, (_, k) => c.lo + k);
      if (pool.length < p) continue;
      const xs = rng.shuffle(pool).slice(0, p).sort((a, b) => a - b);
      // effectifs ≥ 1, somme N
      const cuts = rng.shuffle(Array.from({ length: N - 1 }, (_, k) => k + 1)).slice(0, p - 1).sort((a, b) => a - b);
      const ns = [...cuts, N].map((v, k) => v - (k ? cuts[k - 1] : 0));
      const S = sum(xs.map((x, k) => x * ns[k]));
      const m = divQ(q(S), q(N));
      if (!short(m)) continue;
      const ms: Mistake[] = [];
      addNum(ms, m, divQ(q(sum(xs)), q(p)), 'Tu as fait la moyenne des valeurs sans tenir compte des effectifs : chaque valeur compte autant de fois que son effectif.');
      addNum(ms, m, divQ(q(S), q(p)), `On divise par l’effectif total $N = ${N}$, pas par le nombre de valeurs différentes ($${p}$).`);
      addNum(ms, m, divQ(q(N), q(p)), 'Ceci est l’effectif moyen par valeur, pas la moyenne de la série.');
      const prods = xs.map((x, k) => `${ns[k]} \\times ${x}`).join(' + ');
      return {
        title: 'Moyenne pondérée',
        statement: `Le tableau donne ${c.title}. Calculer la moyenne $\\overline{x}$ de la série.`,
        display: texTable([`\\text{${c.var}}`, ...xs.map(String)], [['\\text{Effectif}', ...ns.map(String)]]),
        answer: { kind: 'num', label: '$\\overline{x} =$', expect: m, attempts: 2 },
        mistakes: ms,
        hint: 'Multiplie chaque valeur par son effectif, additionne, puis divise par l’effectif **total** $N$.',
        solution: [
          `Effectif total : $N = ${ns.join(' + ')} = ${N}$.`,
          `Somme des valeurs : $${prods} = ${S}$.`,
          `$\\overline{x} = \\dfrac{${S}}{${N}} = ${T(m)}$.`,
        ],
        expected: `$\\overline{x} = ${T(m)}$`,
        key: `mp:${xs.join(',')}:${ns.join(',')}`,
        data: { kind: 'gen', xs, ns },
      };
    }
  },
};

// ------------------------------------------------------------------ médiane, quartiles
function medQ(s: number[]) {
  const N = s.length;
  const me = N % 2 ? q(s[(N - 1) / 2]) : divQ(q(s[N / 2 - 1] + s[N / 2]), q(2));
  return { me, q1: s[Math.ceil(N / 4) - 1], q3: s[Math.ceil((3 * N) / 4) - 1], r1: Math.ceil(N / 4), r3: Math.ceil((3 * N) / 4) };
}
const quartiles: Generator = {
  id: 'c14-mediane-quartiles',
  title: 'Médiane et quartiles',
  desc: 'Ranger la série, puis travailler sur les rangs : médiane, Q₁ (rang N/4 arrondi au-dessus), Q₃.',
  course: link('s1', '§ 1 Médiane, quartiles'),
  example: 'N = 13 : Q_1 \\text{ de rang } 4,\\ Me \\text{ de rang } 7,\\ Q_3 \\text{ de rang } 10',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const N = rng.int(7, 15);
      const lo = rng.int(0, 10);
      const u = Array.from({ length: N }, () => lo + rng.int(0, 15));
      const s = [...u].sort((a, b) => a - b);
      const sorted = rng.chance(0.35);
      const shown = sorted ? s : u;
      if (!sorted && u.join() === s.join()) continue;
      const { me, q1, q3, r1, r3 } = medQ(s);
      const ms: Mistake[] = [];
      const fld = (field: number, good: Q, v: Q, msg: string) => {
        if (!eq(v, good) && !ms.some((m) => m.on === 'field' && m.field === field && eq(m.value, v))) ms.push({ on: 'field', field, value: v, msg });
      };
      if (!sorted) {
        const um = N % 2 ? q(u[(N - 1) / 2]) : divQ(q(u[N / 2 - 1] + u[N / 2]), q(2));
        fld(0, me, um, 'Tu as pris la valeur du milieu de la liste **non rangée** : il faut d’abord ranger les valeurs dans l’ordre croissant.');
      }
      if (N % 2) fld(0, me, q((N + 1) / 2), `$${(N + 1) / 2}$ est le **rang** de la médiane ; la médiane est la **valeur** de ce rang.`);
      if (N % 4) fld(1, q(q1), q(s[Math.floor(N / 4) - 1] ?? s[0]), `$\\dfrac{${N}}{4} = ${T(divQ(q(N), q(4)))}$ s’arrondit à l’entier **supérieur** : $Q_1$ est la valeur de rang $${r1}$.`);
      if ((3 * N) % 4) fld(2, q(q3), q(s[Math.floor((3 * N) / 4) - 1]), `$\\dfrac{3 \\times ${N}}{4} = ${T(divQ(q(3 * N), q(4)))}$ s’arrondit à l’entier **supérieur** : $Q_3$ est la valeur de rang $${r3}$.`);
      fld(1, q(q1), q(r1), `$${r1}$ est le **rang** de $Q_1$ ; $Q_1$ est la **valeur** de ce rang.`);
      const meLine = N % 2
        ? `$N = ${N}$ est impair : la médiane est la valeur de rang $\\dfrac{${N} + 1}{2} = ${(N + 1) / 2}$, $Me = ${T(me)}$.`
        : `$N = ${N}$ est pair : la médiane est la moyenne des valeurs de rangs $${N / 2}$ et $${N / 2 + 1}$, $Me = \\dfrac{${s[N / 2 - 1]} + ${s[N / 2]}}{2} = ${T(me)}$.`;
      return {
        title: 'Médiane et quartiles',
        statement: `Déterminer la médiane et les quartiles de la série${sorted ? ' rangée' : ''} suivante (effectif $${N}$) : ${list(shown)}.`,
        answer: { kind: 'nums', layout: 'row', fields: [{ label: '$Me =$', expect: me }, { label: '$Q_1 =$', expect: q(q1) }, { label: '$Q_3 =$', expect: q(q3) }], attempts: 2 },
        mistakes: ms,
        hint: 'Range d’abord les valeurs. $Q_1$ est la valeur de rang $\\dfrac{N}{4}$ arrondi à l’entier supérieur, $Q_3$ celle de rang $\\dfrac{3N}{4}$ arrondi au-dessus.',
        solution: [
          ...(sorted ? [] : [`Série rangée : ${list(s)}.`]),
          meLine,
          `$\\dfrac{${N}}{4} = ${T(divQ(q(N), q(4)))}$ : $Q_1$ est la valeur de rang $${r1}$, $Q_1 = ${q1}$.`,
          `$\\dfrac{3 \\times ${N}}{4} = ${T(divQ(q(3 * N), q(4)))}$ : $Q_3$ est la valeur de rang $${r3}$, $Q_3 = ${q3}$.`,
        ],
        expected: `$Me = ${T(me)}$, $Q_1 = ${q1}$, $Q_3 = ${q3}$`,
        key: `mq:${shown.join(',')}`,
        data: { kind: 'gen', values: shown },
      };
    }
  },
};

// ------------------------------------------------------------------ écart type
const ecartType: Generator = {
  id: 'c14-ecart-type',
  title: 'Écart type',
  desc: 'Calculer l’écart type d’une petite série : moyenne, carrés des écarts, moyenne des carrés, racine.',
  course: link('s2', '§ 2 Écart type'),
  example: '\\sigma = \\sqrt{\\dfrac{(x_1 - \\overline{x})^2 + \\cdots + (x_N - \\overline{x})^2}{N}}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const N = rng.int(4, 8);
      const xs = Array.from({ length: N }, () => rng.int(0, 20)).sort((a, b) => a - b);
      const S = sum(xs);
      if (S % N) continue;
      const m = S / N;
      const ds = xs.map((x) => x - m);
      const SS = sum(ds.map((d) => d * d));
      if (SS === 0 || SS % N) continue;
      const V = SS / N;
      const sd = Math.round(Math.sqrt(V));
      if (sd * sd !== V) continue;
      const ms: Mistake[] = [];
      addNum(ms, q(sd), q(V), `$${V}$ est la moyenne des carrés des écarts (la variance) : l’écart type est sa **racine carrée**.`);
      const r = Math.round(Math.sqrt(SS));
      if (r * r === SS) addNum(ms, q(sd), q(r), 'Il faut diviser la somme des carrés par l’effectif $N$ avant de prendre la racine.');
      addNum(ms, q(sd), divQ(q(sum(ds.map(Math.abs))), q(N)), 'Tu as fait la moyenne des écarts **sans les élever au carré** : l’écart type utilise les carrés des écarts.');
      addNum(ms, q(sd), q(0), 'La somme des écarts à la moyenne est toujours nulle : c’est pour cela qu’on élève les écarts au carré.');
      const sq = ds.map((d) => (d < 0 ? `(${d})^2` : `${d}^2`)).join(' + ');
      return {
        title: 'Écart type',
        statement: `Calculer l’écart type $\\sigma$ de la série : ${list(xs)}.`,
        answer: { kind: 'num', label: '$\\sigma =$', expect: q(sd), attempts: 2 },
        mistakes: ms,
        hint: 'Calcule la moyenne, puis la moyenne des **carrés** des écarts à la moyenne ; l’écart type est la racine carrée de ce nombre.',
        solution: [
          `Moyenne : $\\overline{x} = \\dfrac{${S}}{${N}} = ${m}$.`,
          `Carrés des écarts : $${sq} = ${SS}$.`,
          `Moyenne des carrés : $\\dfrac{${SS}}{${N}} = ${V}$, donc $\\sigma = \\sqrt{${V}} = ${sd}$.`,
        ],
        expected: `$\\sigma = ${sd}$`,
        key: `et:${xs.join(',')}`,
        data: { kind: 'gen', xs },
      };
    }
  },
};

// ------------------------------------------------------------------ transformation affine
const TRANSF = [
  { a: q(1), b: 'pts', text: (b: number) => `on ajoute $${b}$ points à chaque note`, unit: '' },
  { a: q(2), b: 'none', text: () => 'on multiplie chaque valeur par $2$', unit: '' },
  { a: q(10), b: 'none', text: () => 'on convertit les valeurs de centimètres en millimètres (chaque valeur est multipliée par $10$)', unit: '' },
  { a: q(18, 10), b: '32', text: () => 'on convertit les températures de degrés Celsius en degrés Fahrenheit : $F = 1{,}8\\,C + 32$', unit: '' },
  { a: q(1, 2), b: 'none', text: () => 'on divise chaque valeur par $2$', unit: '' },
  { a: q(3), b: 'rand', text: (b: number) => `on remplace chaque valeur $x_i$ par $3x_i ${b < 0 ? '-' : '+'} ${Math.abs(b)}$`, unit: '' },
];
const transformation: Generator = {
  id: 'c14-transformation',
  title: 'Moyenne et écart type d’une série transformée',
  desc: 'Effet de x ↦ ax + b : la moyenne devient ax̄ + b, l’écart type aσ (b ne change pas la dispersion).',
  course: link('s2', '§ 2 Propriété'),
  example: 'x_i + 3 : \\overline{x} + 3 \\text{ et } \\sigma \\text{ inchangé}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const tr = rng.pick(TRANSF);
      const b = tr.b === 'pts' ? rng.int(1, 3) : tr.b === '32' ? 32 : tr.b === 'rand' ? rng.signed(1, 9) : 0;
      const m = q(rng.int(20, 160), rng.pick([1, 10]));
      const s = q(rng.int(5, 40), 10);
      const a = tr.a;
      const m2 = add(mul(a, m), q(b)), s2 = mul(a, s);
      if (!short(m2) || !short(s2) || m2.n <= 0) continue;
      const ms: Mistake[] = [];
      if (b !== 0) {
        ms.push({ on: 'field', field: 1, value: add(s2, q(b)), msg: `${b < 0 ? 'Retrancher' : 'Ajouter'} $${Math.abs(b)}$ ${b < 0 ? 'de' : 'à'} toutes les valeurs les décale toutes autant : la dispersion, donc l’écart type, ne change pas pour ce terme.` });
        if (!eq(a, q(1))) ms.push({ on: 'field', field: 0, value: mul(a, m), msg: `Tu as oublié le terme $${b}$ : la moyenne devient $a\\overline{x} + b$.` });
      }
      if (!eq(a, q(1)) && !eq(s, s2) && !eq(add(s2, q(b)), s)) ms.push({ on: 'field', field: 1, value: s, msg: `Multiplier les valeurs par $${T(a)}$ multiplie aussi les écarts à la moyenne : l’écart type est multiplié par $${T(a)}$.` });
      const ctx = tr.b === 'pts' ? 'Les notes d’un contrôle ont' : tr.b === '32' ? 'Des températures relevées (en °C) ont' : 'Une série a';
      return {
        title: 'Série transformée',
        statement: `${ctx} pour moyenne $\\overline{x} = ${T(m)}$ et pour écart type $\\sigma = ${T(s)}$. ${tr.text(b).charAt(0).toUpperCase() + tr.text(b).slice(1)}. Donner la moyenne et l’écart type de la nouvelle série.`,
        answer: { kind: 'nums', layout: 'row', fields: [{ label: 'Moyenne :', expect: m2 }, { label: 'Écart type :', expect: s2 }], attempts: 2 },
        mistakes: ms,
        hint: 'Si chaque $x_i$ devient $ax_i + b$ (avec $a > 0$), la moyenne devient $a\\overline{x} + b$ et l’écart type $a\\sigma$ : ajouter $b$ ne change pas la dispersion.',
        solution: [
          `Chaque valeur $x_i$ devient $${eq(a, q(1)) ? '' : T(a)}x_i${b ? (b < 0 ? ` - ${-b}` : ` + ${b}`) : ''}$.`,
          `Moyenne : $${eq(a, q(1)) ? '' : `${T(a)} \\times `}${T(m)}${b ? (b < 0 ? ` - ${-b}` : ` + ${b}`) : ''} = ${T(m2)}$.`,
          eq(a, q(1)) ? `Écart type : les écarts à la moyenne sont inchangés, donc $\\sigma = ${T(s2)}$.` : `Écart type : multiplié par $${T(a)}$${b ? `, le terme $${b}$ ne compte pas` : ''} : $${T(a)} \\times ${T(s)} = ${T(s2)}$.`,
        ],
        expected: `Moyenne $${T(m2)}$, écart type $${T(s2)}$`,
        key: `tr:${T(a)}:${b}:${T(m)}:${T(s)}`,
        data: { kind: 'gen', a, b, m, s },
      };
    }
  },
};

// ------------------------------------------------------------------ ajout / suppression
const ajout: Generator = {
  id: 'c14-ajout-valeur',
  title: 'Ajouter ou retirer une valeur',
  desc: 'Passer par la somme N·x̄ pour obtenir la nouvelle moyenne, ou la valeur à ajouter pour atteindre une moyenne.',
  course: link('s3', '§ 3 Ajouter ou supprimer une valeur'),
  example: '\\text{somme} = N\\overline{x},\\ \\text{puis } \\dfrac{N\\overline{x} + v}{N + 1}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const form = rng.pick(['add', 'remove', 'target'] as const);
      const N = rng.int(3, 12);
      const m = q(rng.int(16, 32), 2); // 8 à 16, au demi-point
      const S = mul(q(N), m);
      if (S.d !== 1) continue;
      const ms: Mistake[] = [];
      if (form === 'target') {
        const M = add(m, q(rng.int(1, 4), 2));
        const x = add(mul(q(N + 1), M), q(-S.n));
        if (x.d !== 1 || x.n > 20 || x.n < 0) continue;
        addNum(ms, x, add(mul(q(2), M), q(-m.n, m.d)), 'Ce raisonnement donnerait à la dernière note autant de poids qu’à toutes les autres réunies : passe par la somme des notes.');
        addNum(ms, x, M, `Avec une note de $${T(M)}$, la moyenne resterait inférieure à $${T(M)}$ : il faut compenser les notes précédentes.`);
        addNum(ms, x, add(mul(q(N), M), q(-S.n)), `Après le prochain contrôle, il y aura $${N + 1}$ notes : la somme visée est $${N + 1} \\times ${T(M)}$.`);
        return {
          title: 'Note à obtenir',
          statement: `Après $${N}$ contrôles, la moyenne de Léa est $${T(m)}$. Quelle note doit-elle obtenir au contrôle suivant pour que sa moyenne soit exactement $${T(M)}$ ? (tous les contrôles ont le même coefficient)`,
          answer: { kind: 'num', label: 'Note :', expect: x, attempts: 2 },
          mistakes: ms,
          hint: 'Passe par les sommes : somme actuelle $= N \\times \\overline{x}$, somme visée $= (N + 1) \\times$ moyenne visée.',
          solution: [`Somme actuelle : $${N} \\times ${T(m)} = ${S.n}$.`, `Somme visée : $${N + 1} \\times ${T(M)} = ${T(mul(q(N + 1), M))}$.`, `Note nécessaire : $${T(mul(q(N + 1), M))} - ${S.n} = ${x.n}$.`],
          expected: `$${x.n}$`,
          key: `aj:t:${N}:${T(m)}:${T(M)}`,
          data: { kind: 'gen', form, N, m, M },
        };
      }
      const v = rng.int(0, 20);
      const add1 = form === 'add';
      const S2 = add1 ? S.n + v : S.n - v;
      const N2 = add1 ? N + 1 : N - 1;
      if (N2 < 2) continue;
      const m2 = divQ(q(S2), q(N2));
      if (!short(m2) || eq(m2, m) || S2 < 0) continue;
      if (add1) addNum(ms, m2, divQ(add(m, q(v)), q(2)), `Faire la moyenne de $${T(m)}$ et $${v}$ donnerait à la nouvelle valeur autant de poids qu’aux $${N}$ autres réunies : passe par la somme.`);
      addNum(ms, m2, divQ(q(S2), q(N)), `L’effectif change aussi : il y a maintenant $${N2}$ valeurs.`);
      addNum(ms, m2, add1 ? add(m, q(v)) : add(m, q(-v)), add1 ? 'On n’ajoute pas une valeur à la moyenne : on l’ajoute à la **somme** des valeurs.' : 'On ne retire pas une valeur de la moyenne : on la retire de la **somme** des valeurs.');
      return {
        title: add1 ? 'Ajouter une valeur' : 'Retirer une valeur',
        statement: `Une série de $${N}$ valeurs a pour moyenne $${T(m)}$. On ${add1 ? 'ajoute' : 'retire'} la valeur $${v}$${add1 ? '' : ', qui faisait partie de la série'}. Quelle est la moyenne de la nouvelle série ?`,
        answer: { kind: 'num', label: 'Nouvelle moyenne :', expect: m2, attempts: 2 },
        mistakes: ms,
        hint: 'La moyenne ne se met pas à jour directement : retrouve la **somme** $N \\times \\overline{x}$, modifie-la, puis divise par le nouvel effectif.',
        solution: [`Somme des valeurs : $${N} \\times ${T(m)} = ${S.n}$.`, `Nouvelle somme : $${S.n} ${add1 ? '+' : '-'} ${v} = ${S2}$, pour $${N2}$ valeurs.`, `Nouvelle moyenne : $\\dfrac{${S2}}{${N2}} = ${T(m2)}$.`],
        expected: `$${T(m2)}$`,
        key: `aj:${form}:${N}:${T(m)}:${v}`,
        data: { kind: 'gen', form, N, m, v },
      };
    }
  },
};

// ------------------------------------------------------------------ classes
const CTXC = [
  { what: 'les durées de trajet (en minutes) des élèves d’un lycée', var: 'Durée (min)', amp: 10, lo: 0 },
  { what: 'les tailles (en cm) des joueurs d’un club', var: 'Taille (cm)', amp: 10, lo: 150 },
  { what: 'les masses (en g) de pommes d’une récolte', var: 'Masse (g)', amp: 20, lo: 100 },
  { what: 'les âges des adhérents d’une association', var: 'Âge (ans)', amp: 5, lo: 15 },
];
const classes: Generator = {
  id: 'c14-classes',
  title: 'Données en classes',
  desc: 'Estimer la moyenne avec les centres des classes, ou trouver la classe médiane avec les effectifs cumulés.',
  course: link('s4', '§ 4 Données regroupées en classes'),
  example: '[20 \\,;30[ \\text{ a pour centre } 25',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTXC);
      const k = rng.int(4, 5);
      const lo = c.lo + c.amp * rng.int(0, 2);
      const ns = Array.from({ length: k }, () => rng.int(2, 18));
      const N = sum(ns);
      const bounds = Array.from({ length: k + 1 }, (_, i) => lo + i * c.amp);
      const cls = ns.map((_, i) => `[${bounds[i]}\\,;${bounds[i + 1]}[`);
      const head = [`\\text{${c.var}}`, ...cls];
      const display = texTable(head, [['\\text{Effectif}', ...ns.map(String)]]);
      const centers = ns.map((_, i) => q(2 * bounds[i] + c.amp, 2));
      if (rng.chance(0.55)) {
        const S = centers.reduce((s, x, i) => add(s, mul(x, q(ns[i]))), q(0));
        const m = divQ(S, q(N));
        if (!short(m, 10)) continue;
        const ms: Mistake[] = [];
        addNum(ms, m, divQ(q(sum(ns.map((n, i) => n * bounds[i]))), q(N)), 'Tu as utilisé les bornes **inférieures** des classes : on prend leur **centre**, la moyenne des deux bornes.');
        addNum(ms, m, divQ(q(sum(ns.map((n, i) => n * bounds[i + 1]))), q(N)), 'Tu as utilisé les bornes **supérieures** des classes : on prend leur **centre**, la moyenne des deux bornes.');
        addNum(ms, m, divQ(S, q(k)), `On divise par l’effectif total $N = ${N}$, pas par le nombre de classes.`);
        return {
          title: 'Moyenne par les centres',
          statement: `Le tableau donne ${c.what}. Estimer la moyenne de la série (valeur exacte, sans arrondi).`,
          display,
          answer: { kind: 'num', label: '$\\overline{x} \\approx$', expect: m, attempts: 2 },
          mistakes: ms,
          hint: 'Dans chaque classe, on remplace les valeurs par le **centre** de la classe, puis on calcule une moyenne pondérée par les effectifs.',
          solution: [
            `Centres des classes : ${centers.map((x) => `$${T(x)}$`).join(', ')} ; effectif total $N = ${N}$.`,
            `Somme : $${centers.map((x, i) => `${ns[i]} \\times ${T(x)}`).join(' + ')} = ${T(S)}$.`,
            `$\\overline{x} \\approx \\dfrac{${T(S)}}{${N}} = ${T(m)}$.`,
          ],
          expected: `$\\overline{x} \\approx ${T(m)}$`,
          key: `cl:m:${lo}:${c.amp}:${ns.join(',')}`,
          data: { kind: 'gen', form: 'mean', bounds, ns },
        };
      }
      const cum = ns.map((_, i) => sum(ns.slice(0, i + 1)));
      if (cum.some((x) => 2 * x === N)) continue;
      const iMed = cum.findIndex((x) => 2 * x > N);
      const maxN = Math.max(...ns);
      const iMode = ns.indexOf(maxN);
      const wrong: { o: string; msg?: string }[] = [];
      if (iMode !== iMed && ns.filter((n) => n === maxN).length === 1) wrong.push({ o: `$${cls[iMode]}$`, msg: 'C’est la classe de plus grand effectif (classe modale) : la classe médiane se lit sur les **effectifs cumulés**.' });
      const iMid = Math.floor(k / 2);
      if (iMid !== iMed && iMid !== iMode) wrong.push({ o: `$${cls[iMid]}$`, msg: 'C’est la classe du milieu du tableau, mais la médiane dépend des effectifs : cherche où les effectifs cumulés dépassent la moitié de $N$.' });
      for (let i = 0; i < k; i++) if (i !== iMed) wrong.push({ o: `$${cls[i]}$`, msg: `Effectifs cumulés : la moitié de l’effectif ($${T(divQ(q(N), q(2)))}$) est dépassée dans la classe $${cls[iMed]}$.` });
      const { answer, mistakes } = mcq(rng, `$${cls[iMed]}$`, wrong, { order: cls.map((x) => `$${x}$`) });
      return {
        title: 'Classe médiane',
        statement: `Le tableau donne ${c.what}. Quelle est la classe médiane ?`,
        display,
        answer,
        mistakes,
        hint: 'Calcule les effectifs cumulés croissants : la classe médiane est la première où l’effectif cumulé dépasse la moitié de l’effectif total.',
        solution: [
          `Effectif total : $N = ${N}$, moitié : $${T(divQ(q(N), q(2)))}$.`,
          `Effectifs cumulés : ${cum.map((x) => `$${x}$`).join(', ')}.`,
          `${iMed ? `$${cum[iMed - 1]} < ${T(divQ(q(N), q(2)))}$ et` : ''} $${cum[iMed]} > ${T(divQ(q(N), q(2)))}$ : la classe médiane est $${cls[iMed]}$.`,
        ],
        expected: `$${cls[iMed]}$`,
        key: `cl:c:${lo}:${c.amp}:${ns.join(',')}`,
        data: { kind: 'gen', form: 'median', bounds, ns, chosen: iMed },
      };
    }
  },
};

// ------------------------------------------------------------------ boîte à moustaches
type Box = [number, number, number, number, number];
function randBox(rng: Rng, lo: number, hi: number): Box {
  for (;;) {
    const v = Array.from({ length: 5 }, () => rng.int(lo, hi)).sort((a, b) => a - b) as Box;
    if (new Set(v).size === 5 && v[4] - v[0] >= 6) return v;
  }
}
const BOXCTX = [
  { what: 'les notes (sur 20) d’une classe à un contrôle', name: 'Notes', lo: 0, hi: 20, step: 2 },
  { what: 'les temps (en minutes) mis par des élèves pour finir un exercice', name: 'Temps', lo: 4, hi: 24, step: 2 },
  { what: 'les nombres de SMS envoyés en une journée par des adolescents', name: 'SMS', lo: 10, hi: 30, step: 2 },
];
const boite: Generator = {
  id: 'c14-boite',
  title: 'Lire une boîte à moustaches',
  desc: 'Lire médiane et quartiles sur une boîte à moustaches, puis calculer l’écart interquartile et l’étendue.',
  course: link('s2', '§ 2 Écart interquartile ; boîte à moustaches'),
  example: 'Q_3 - Q_1 \\text{ (écart interquartile)},\\ \\max - \\min \\text{ (étendue)}',
  generate(rng: Rng): ExerciseBody {
    const c = rng.pick(BOXCTX);
    const v = randBox(rng, c.lo, c.hi);
    const [mn, q1, me, q3, mx] = v;
    const ms: Mistake[] = [];
    const fld = (field: number, good: number, val: number, msg: string) => { if (val !== good && !ms.some((m) => m.on === 'field' && m.field === field && m.value.n === val)) ms.push({ on: 'field', field, value: q(val), msg }); };
    fld(1, q3 - q1, mx - mn, 'C’est l’étendue (maximum − minimum) ; l’écart interquartile est la largeur de la **boîte**, $Q_3 - Q_1$.');
    fld(1, q3 - q1, q3 - me, 'L’écart interquartile va de $Q_1$ à $Q_3$, pas de la médiane à $Q_3$.');
    fld(2, mx - mn, q3 - q1, 'C’est l’écart interquartile ; l’étendue va d’une extrémité des moustaches à l’autre : maximum − minimum.');
    fld(0, me, Math.round((q1 + q3) / 2) === me ? -1 : Math.round((q1 + q3) / 2), 'La médiane est le trait **dans** la boîte, pas forcément son milieu.');
    const okMs = ms.filter((m) => m.on !== 'field' || m.value.n >= 0);
    return {
      title: 'Boîte à moustaches',
      statement: `La boîte à moustaches résume ${c.what}. Lire la médiane, puis calculer l’écart interquartile et l’étendue.`,
      figure: boxSvg([{ name: c.name, v }], c.lo, c.hi, c.step, 'Boîte à moustaches'),
      answer: { kind: 'nums', layout: 'row', fields: [{ label: '$Me =$', expect: q(me) }, { label: '$Q_3 - Q_1 =$', expect: q(q3 - q1) }, { label: 'Étendue :', expect: q(mx - mn) }], attempts: 2 },
      mistakes: okMs,
      hint: 'De gauche à droite : minimum, $Q_1$ (bord gauche de la boîte), médiane (trait intérieur), $Q_3$ (bord droit), maximum. Une graduation vaut $1$.',
      solution: [
        `Lecture : minimum $${mn}$, $Q_1 = ${q1}$, $Me = ${me}$, $Q_3 = ${q3}$, maximum $${mx}$.`,
        `Écart interquartile : $Q_3 - Q_1 = ${q3} - ${q1} = ${q3 - q1}$.`,
        `Étendue : $${mx} - ${mn} = ${mx - mn}$.`,
      ],
      expected: `$Me = ${me}$, $Q_3 - Q_1 = ${q3 - q1}$, étendue $${mx - mn}$`,
      key: `bx:${c.name}:${v.join(',')}`,
      data: { kind: 'gen', v },
    };
  },
};

// ------------------------------------------------------------------ comparer deux séries
const comparer: Generator = {
  id: 'c14-comparer',
  title: 'Comparer deux séries',
  desc: 'Choisir l’affirmation justifiée à partir de deux boîtes à moustaches ou des couples (moyenne ; écart type).',
  course: link('s5', '§ 5 Comparer deux séries'),
  example: '\\text{même moyenne, } \\sigma \\text{ plus petit : série plus homogène}',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.4)) {
      for (;;) {
        const mA = q(rng.int(90, 140), 10), mB = q(rng.int(90, 140), 10);
        const sA = q(rng.int(10, 50), 10), sB = q(rng.int(10, 50), 10);
        const dm = Math.abs(f(mA) - f(mB)), ds = Math.abs(f(sA) - f(sB));
        if (dm > 0.6 || ds < 1.2) continue;
        const homo = f(sA) < f(sB) ? 'A' : 'B', other = homo === 'A' ? 'B' : 'A';
        const hi0 = f(mA) > f(mB) ? 'A' : f(mA) < f(mB) ? 'B' : null;
        const higher = hi0 === other ? hi0 : null;
        const opts = [`La classe ${homo} a des résultats plus homogènes.`, `La classe ${other} a des résultats plus homogènes.`, ...(higher ? [`La classe ${higher} a des résultats plus homogènes, car sa moyenne est plus élevée.`] : []), 'On ne peut rien dire de la dispersion sans connaître toutes les notes.'];
        const { answer, mistakes } = mcq(rng, opts[0], [
          { o: opts[1], msg: `L’écart type de la classe ${other} est le plus **grand** : ses notes sont plus dispersées autour de la moyenne.` },
          ...(higher ? [{ o: opts[2], msg: 'La moyenne renseigne sur la **position**, pas sur la dispersion : c’est l’écart type qui mesure l’homogénéité.' }] : []),
          { o: opts[opts.length - 1], msg: 'L’écart type suffit pour comparer les dispersions autour de la moyenne.' },
        ]);
        return {
          title: 'Comparer deux séries',
          statement: `Au même contrôle, la classe A a une moyenne de $${T(mA)}$ et un écart type de $${T(sA)}$ ; la classe B, une moyenne de $${T(mB)}$ et un écart type de $${T(sB)}$. Quelle affirmation est justifiée ?`,
          answer, mistakes,
          hint: 'La moyenne indique la position ; l’écart type mesure la dispersion autour de la moyenne : plus il est petit, plus la série est homogène.',
          solution: [`Les moyennes sont proches ($${T(mA)}$ et $${T(mB)}$).`, `$\\sigma_{${homo}} = ${T(homo === 'A' ? sA : sB)} < \\sigma_{${other}} = ${T(homo === 'A' ? sB : sA)}$ : les notes de la classe ${homo} sont plus regroupées autour de la moyenne, ses résultats sont plus homogènes.`],
          expected: opts[0],
          key: `cs:ms:${T(mA)}:${T(sA)}:${T(mB)}:${T(sB)}`,
          data: { kind: 'gen', form: 'ms', sA, sB, good: homo },
        };
      }
    }
    for (;;) {
      const c = rng.pick(BOXCTX);
      const A = randBox(rng, c.lo, c.hi), B = randBox(rng, c.lo, c.hi);
      const iA = A[3] - A[1], iB = B[3] - B[1];
      if (iA === iB || A[2] === B[2]) continue;
      const more = iA > iB ? 'A' : 'B', less = more === 'A' ? 'B' : 'A';
      const S = (n: string) => (n === 'A' ? A : B);
      const trues: [string, string][] = [
        ['t1', `Au moins la moitié des valeurs de A sont supérieures ou égales à $${A[2]}$.`],
        ['t2', `Au moins $25$ % des valeurs de B sont supérieures ou égales à $${B[3]}$.`],
        ['t3', `La série ${more} a le plus grand écart interquartile.`],
        ['t4', `Au moins $75$ % des valeurs de A sont supérieures ou égales à $${A[1]}$.`],
      ];
      const falses: [string, string, string][] = [
        ['f1', `Au moins $75$ % des valeurs de A sont supérieures ou égales à $${A[3]}$.`, `$Q_3 = ${A[3]}$ : au moins $75$ % des valeurs lui sont **inférieures** ou égales ; on sait seulement qu’au moins $25$ % lui sont supérieures ou égales.`],
        ['f2', `La moyenne de la série B vaut $${B[2]}$.`, `Le trait dans la boîte est la **médiane** ; une boîte à moustaches ne donne pas la moyenne.`],
        ['f3', `Toutes les valeurs de B sont comprises entre $${B[1]}$ et $${B[3]}$.`, 'La boîte contient environ la moitié des valeurs, les plus centrales ; les moustaches vont du minimum au maximum.'],
        ['f4', `La série ${less} a le plus grand écart interquartile.`, `Écarts interquartiles : $${iA}$ pour A, $${iB}$ pour B ; c’est la série ${more} qui a la boîte la plus large.`],
        ['f5', `Exactement la moitié des valeurs de A sont strictement inférieures à $${A[2]}$.`, 'La médiane garantit « au moins la moitié inférieures **ou égales** », pas « exactement la moitié strictement inférieures ».'],
      ];
      const t = rng.pick(trues);
      const fs = rng.shuffle(falses).slice(0, 3);
      const { answer, mistakes } = mcq(rng, t[1], fs.map((x) => ({ o: x[1], msg: x[2] })));
      void S;
      return {
        title: 'Comparer deux séries',
        statement: `Les boîtes à moustaches résument ${c.what}, pour deux groupes A et B. Quelle affirmation est justifiée ?`,
        figure: boxSvg([{ name: 'A', v: A }, { name: 'B', v: B }], c.lo, c.hi, c.step, 'Deux boîtes à moustaches'),
        answer, mistakes,
        hint: 'Au moins la moitié des valeurs sont $\\leqslant Me$ et au moins la moitié $\\geqslant Me$ ; au moins $25$ % sont $\\leqslant Q_1$, au moins $75$ % sont $\\leqslant Q_3$. La largeur de la boîte est l’écart interquartile.',
        solution: [`A : $(${A.join('\\,;')})$ ; B : $(${B.join('\\,;')})$ (min ; $Q_1$ ; $Me$ ; $Q_3$ ; max).`, `Écarts interquartiles : $${A[3]} - ${A[1]} = ${iA}$ et $${B[3]} - ${B[1]} = ${iB}$.`, `Affirmation justifiée : ${t[1]}`],
        expected: t[1],
        key: `cs:bx:${A.join(',')}:${B.join(',')}:${t[0]}:${fs.map((x) => x[0]).join('')}`,
        data: { kind: 'gen', form: 'box', A, B, t: t[0], fs: fs.map((x) => x[0]) },
      };
    }
  },
};
const f = (v: Q) => v.n / v.d;

export const ch14: ChapterPractice = {
  slug: CH,
  title: 'Statistiques à une variable',
  generators: [moyenne, quartiles, ecartType, transformation, ajout, classes, boite, comparer],
};
