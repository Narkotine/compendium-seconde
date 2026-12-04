/** Générateurs du chapitre 13 — Information chiffrée : proportions, taux d’évolution, coefficients multiplicateurs. */
import { q, eq, add, sub, mul, divQ, neg, texQ, isDecimal, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, pct } from '../gen/util';

const CH = '13-information-chiffree';
const link = linkTo(CH);
const H = q(100);
const T = (v: Q) => texQ(v);
/** Coefficient multiplicateur d’un taux exprimé en % (entier ou décimal). */
const cm = (tp: Q) => add(q(1), divQ(tp, H));
const signedPct = (v: Q) => (v.n > 0 ? `+${pct(v)}` : pct(v));
function addNum(ms: Mistake[], good: Q, v: Q, msg: string) {
  if (!eq(v, good) && !ms.some((m) => m.on === 'num' && eq(m.value, v))) ms.push({ on: 'num', value: v, msg });
}
const short = (v: Q) => isDecimal(v) && Math.abs(v.n) < 1e7;
const CTX = [
  { what: 'le prix d’un vélo', unit: '€', il: 'Il', int: false },
  { what: 'le loyer d’un appartement', unit: '€', il: 'Il', int: false },
  { what: 'le nombre d’abonnés d’un club', unit: '', il: 'Il', int: true },
  { what: 'le prix d’un abonnement', unit: '€', il: 'Il', int: false },
  { what: 'la population d’un village', unit: 'habitants', il: 'Elle', int: true },
];
const u = (c: { unit: string }) => (c.unit ? `\\text{ ${c.unit}}` : '');

// ------------------------------------------------------------------ proportions
const proportion: Generator = {
  id: 'c13-proportion',
  title: 'Proportion, pourcentage de pourcentage',
  desc: 'Calculer une proportion n_A / n_E en %, ou la proportion d’une sous-partie (produit des proportions).',
  course: link('s1', '§ 1 Proportions'),
  example: '60\\,\\% \\text{ de } 40\\,\\% = 0{,}6 \\times 0{,}4 = 24\\,\\%',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.5)) {
      for (;;) {
        const nE = rng.pick([20, 25, 40, 50, 80, 125, 200, 250, 400, 500, 800, 1200]);
        const nA = rng.int(1, nE - 1);
        const p = divQ(mul(q(nA), H), q(nE));
        if (!short(p) || p.d > 10) continue;
        const ms: Mistake[] = [];
        addNum(ms, p, divQ(mul(q(nE), H), q(nA)), 'Tu as inversé : la proportion est la partie **divisée par** le tout, $\\dfrac{n_A}{n_E}$.');
        addNum(ms, p, q(nA), `$${nA}$ est un effectif, pas un pourcentage : divise par l’effectif total $${nE}$.`);
        const g = rng.pick([['élèves d’un lycée', 'sont demi-pensionnaires'], ['spectateurs', 'ont moins de 18 ans'], ['salariés d’une entreprise', 'viennent à vélo'], ['adhérents d’une association', 'sont bénévoles']]);
        return {
          title: 'Proportion',
          statement: `Parmi les $${nE}$ ${g[0]}, $${nA}$ ${g[1]}. Quelle proportion cela représente-t-il, en pourcentage ?`,
          answer: { kind: 'num', label: 'Proportion :', unit: '%', expect: p, attempts: 2 },
          mistakes: ms,
          hint: 'Proportion $= \\dfrac{\\text{effectif de la partie}}{\\text{effectif du tout}}$, puis on multiplie par $100$ pour l’écrire en pourcentage.',
          solution: [`$p = \\dfrac{${nA}}{${nE}} = ${String(Math.round(nA * 10000 / nE) / 10000).replace('.', '{,}')}$.`, `On multiplie par $100$ : $${pct(p)}$.`],
          expected: `$${pct(p)}$`,
          key: `pr:${nA}:${nE}`,
          data: { kind: 'gen', form: 'simple', nA, nE },
        };
      }
    }
    for (;;) {
      const p1 = rng.pick([10, 20, 25, 30, 40, 50, 60, 75, 80]), p2 = rng.pick([10, 20, 25, 30, 40, 50, 60, 70, 80, 90]);
      const p = divQ(q(p1 * p2), H);
      if (!short(p)) continue;
      const ms: Mistake[] = [];
      addNum(ms, p, q(p1 + p2 > 100 ? p1 + p2 - 100 : Math.abs(p1 - p2)), 'Les deux pourcentages ne portent pas sur le même tout : on ne les soustrait pas, on les **multiplie**.');
      addNum(ms, p, q(p1 + p2), 'On ne les additionne pas : un pourcentage de pourcentage se **multiplie**.');
      const g = rng.pick([['des élèves d’un lycée sont en seconde', 'de ces élèves de seconde', 'font du latin', 'des élèves du lycée'], ['des clients d’un magasin ont la carte de fidélité', 'de ces clients', 'paient sans contact', 'des clients du magasin'], ['des habitants d’une ville ont un vélo', 'de ces cyclistes', 'vont travailler à vélo', 'des habitants']]);
      return {
        title: 'Pourcentage de pourcentage',
        statement: `$${p1}\\,\\%$ ${g[0]} ; $${p2}\\,\\%$ ${g[1]} ${g[2]}. Quel pourcentage ${g[3]} cela représente-t-il ?`,
        answer: { kind: 'num', label: 'Proportion :', unit: '%', expect: p, attempts: 2 },
        mistakes: ms,
        hint: 'La partie est incluse dans une partie, elle-même incluse dans le tout : la proportion dans le tout est le **produit** des deux proportions.',
        solution: [`$${p2}\\,\\%$ de $${p1}\\,\\%$ : $${T(divQ(q(p2), H))} \\times ${T(divQ(q(p1), H))} = ${T(divQ(p, H))}$.`, `Soit $${pct(p)}$ ${g[3]}.`],
        expected: `$${pct(p)}$`,
        key: `pp:${p1}:${p2}`,
        data: { kind: 'gen', form: 'pp', p1, p2 },
      };
    }
  },
};

// ------------------------------------------------------------------ taux d’évolution
const taux: Generator = {
  id: 'c13-taux',
  title: 'Calculer un taux d’évolution',
  desc: 'Taux t = (V1 − V0) / V0 en pourcentage (négatif pour une baisse).',
  course: link('s2', '§ 2 Variation, coefficient multiplicateur, taux d’évolution'),
  example: '80 \\to 92 : t = \\dfrac{12}{80} = 15\\,\\%',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const V0 = rng.pick([20, 40, 50, 80, 120, 150, 200, 250, 400, 500, 640, 800]);
      const tp = q(rng.signed(1, 16) * 5, rng.chance(0.15) ? 2 : 1);
      const V1 = mul(q(V0), cm(tp));
      if (!short(V1) || V1.d > 100 || V1.n <= 0 || tp.n <= -100 * tp.d || (c.int && V1.d !== 1)) continue;
      const ms: Mistake[] = [];
      addNum(ms, tp, mul(divQ(sub(V1, q(V0)), V1), H), `On divise par la valeur **initiale** $${V0}$, pas par la valeur finale.`);
      addNum(ms, tp, sub(V1, q(V0)), `$${T(sub(V1, q(V0)))}$ est la variation **absolue** ; le taux est cette variation divisée par la valeur initiale.`);
      addNum(ms, tp, mul(divQ(V1, q(V0)), H), `$\\dfrac{V_1}{V_0}$ est le coefficient multiplicateur ; le taux est $CM - 1$.`);
      return {
        title: 'Taux d’évolution',
        statement: `En un an, ${c.what} est passé${c.il === 'Elle' ? 'e' : ''} de $${V0}${u(c)}$ à $${T(V1)}${u(c)}$. Calculer le taux d’évolution, en pourcentage (négatif si c’est une baisse).`,
        answer: { kind: 'num', label: '$t =$', unit: '%', expect: tp, attempts: 2 },
        mistakes: ms,
        hint: '$t = \\dfrac{V_1 - V_0}{V_0}$ : variation absolue divisée par la valeur **initiale**, puis $\\times 100$.',
        solution: [
          `Variation absolue : $${T(V1)} - ${V0} = ${T(sub(V1, q(V0)))}$.`,
          `$t = \\dfrac{${T(sub(V1, q(V0)))}}{${V0}} = ${T(divQ(tp, H))}$, soit $${signedPct(tp)}$ (${tp.n > 0 ? 'hausse' : 'baisse'}).`,
        ],
        expected: `$t = ${signedPct(tp)}$`,
        key: `tx:${V0}:${T(V1)}`,
        data: { kind: 'gen', V0, V1 },
      };
    }
  },
};

// ------------------------------------------------------------------ appliquer un taux
const appliquer: Generator = {
  id: 'c13-appliquer',
  title: 'Appliquer un pourcentage',
  desc: 'Calculer la valeur finale avec le coefficient multiplicateur 1 + t.',
  course: link('s2', '§ 2 Coefficient multiplicateur'),
  example: '45 \\text{ baisse de } 30\\,\\% : 45 \\times 0{,}7 = 31{,}5',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const V0 = rng.int(4, 90) * rng.pick([5, 10]);
      const tp = q(rng.signed(1, 12) * 5);
      if (tp.n <= -100) continue;
      const V1 = mul(q(V0), cm(tp));
      if (!short(V1) || V1.d > 100 || (c.int && V1.d !== 1)) continue;
      const ms: Mistake[] = [];
      addNum(ms, V1, mul(q(V0), divQ(tp, H)), `$${T(mul(q(V0), divQ(q(Math.abs(tp.n)), H)))}$ est seulement la variation ; il faut l’${tp.n > 0 ? 'ajouter à' : 'enlever de'} la valeur initiale, ou multiplier directement par $${T(cm(tp))}$.`);
      addNum(ms, V1, add(q(V0), tp), 'On ne peut pas ajouter un pourcentage à un prix : multiplie par le coefficient $1 + t$.');
      addNum(ms, V1, mul(q(V0), cm(neg(tp))), `Le sens est inversé : ${tp.n > 0 ? 'une hausse' : 'une baisse'} de $${pct(q(Math.abs(tp.n)))}$ correspond au coefficient $${T(cm(tp))}$.`);
      return {
        title: 'Appliquer un taux',
        statement: `${c.what.charAt(0).toUpperCase() + c.what.slice(1)} vaut $${V0}${u(c)}$. ${c.il} ${tp.n > 0 ? 'augmente' : 'baisse'} de $${pct(q(Math.abs(tp.n)))}$. Quelle est la nouvelle valeur ?`,
        answer: { kind: 'num', label: 'Nouvelle valeur :', unit: c.unit || undefined, expect: V1, attempts: 2 },
        mistakes: ms,
        hint: `${tp.n > 0 ? 'Augmenter' : 'Diminuer'} de $t\\,\\%$, c’est multiplier par $1 ${tp.n > 0 ? '+' : '-'} \\dfrac{t}{100}$.`,
        solution: [`Coefficient multiplicateur : $CM = 1 ${tp.n > 0 ? '+' : '-'} ${T(divQ(q(Math.abs(tp.n)), H))} = ${T(cm(tp))}$.`, `$V_1 = ${V0} \\times ${T(cm(tp))} = ${T(V1)}$.`],
        expected: `$${T(V1)}${u(c)}$`,
        key: `ap:${V0}:${tp.n}`,
        data: { kind: 'gen', V0, tp },
      };
    }
  },
};

// ------------------------------------------------------------------ valeur initiale
const initiale: Generator = {
  id: 'c13-valeur-initiale',
  title: 'Retrouver la valeur initiale',
  desc: 'Diviser la valeur finale par le coefficient multiplicateur (et non retirer le pourcentage).',
  course: link('s2', '§ 2 Les trois calculs de base'),
  example: 'V_0 = \\dfrac{150}{1{,}2} = 125',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const V0 = q(rng.int(4, 80) * 5);
      const tp = q(rng.signed(1, 10) * 5);
      if (tp.n <= -100) continue;
      const V1 = mul(V0, cm(tp));
      if (!short(V1) || V1.d > 10 || (c.int && V1.d !== 1)) continue;
      const ms: Mistake[] = [];
      addNum(ms, V0, mul(V1, cm(neg(tp))), `Le pourcentage portait sur la valeur **initiale**, pas sur $${T(V1)}$ : on ne peut pas ${tp.n > 0 ? 'retirer' : 'rajouter'} $${pct(q(Math.abs(tp.n)))}$ de la valeur finale. On divise par le coefficient.`);
      addNum(ms, V0, mul(V1, cm(tp)), `Tu as appliqué l’évolution une seconde fois : on remonte dans le temps, donc on **divise** par $${T(cm(tp))}$.`);
      return {
        title: 'Valeur initiale',
        statement: `Après ${tp.n > 0 ? 'une hausse' : 'une baisse'} de $${pct(q(Math.abs(tp.n)))}$, ${c.what} vaut $${T(V1)}${u(c)}$. Quelle était sa valeur avant ${tp.n > 0 ? 'la hausse' : 'la baisse'} ?`,
        answer: { kind: 'num', label: 'Valeur initiale :', unit: c.unit || undefined, expect: V0, attempts: 2 },
        mistakes: ms,
        hint: '$V_1 = V_0 \\times CM$, donc $V_0 = \\dfrac{V_1}{CM}$. Calcule d’abord le coefficient multiplicateur.',
        solution: [`$CM = ${T(cm(tp))}$ et $V_1 = V_0 \\times ${T(cm(tp))}$.`, `$V_0 = \\dfrac{${T(V1)}}{${T(cm(tp))}} = ${T(V0)}$.`, `Contrôle : $${T(V0)} \\times ${T(cm(tp))} = ${T(V1)}$ ✓.`],
        expected: `$${T(V0)}${u(c)}$`,
        key: `vi:${T(V1)}:${tp.n}`,
        data: { kind: 'gen', V1, tp },
      };
    }
  },
};

// ------------------------------------------------------------------ évolutions successives
const successives: Generator = {
  id: 'c13-successives',
  title: 'Évolutions successives',
  desc: 'Taux global de deux évolutions successives : on multiplie les coefficients (on n’additionne pas les taux).',
  course: link('s3', '§ 3 Évolutions successives'),
  example: '+10\\,\\% \\text{ puis } -10\\,\\% : 1{,}1 \\times 0{,}9 = 0{,}99,\\ -1\\,\\%',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const t1 = q(rng.signed(1, 10) * 5), t2 = q(rng.signed(1, 10) * 5);
      if (t1.n <= -100 || t2.n <= -100) continue;
      const g = mul(cm(t1), cm(t2));
      const tg = mul(sub(g, q(1)), H);
      if (tg.n === 0 && rng.chance(0.5)) continue;
      const ms: Mistake[] = [];
      addNum(ms, tg, add(t1, t2), `On n’additionne pas les taux : le second s’applique à la **nouvelle** valeur. On multiplie les coefficients $${T(cm(t1))} \\times ${T(cm(t2))}$.`);
      addNum(ms, tg, mul(g, H), `$${T(g)}$ est le coefficient global ; le taux global est $CM - 1$.`);
      const w = (t: Q) => `${t.n > 0 ? 'une hausse' : 'une baisse'} de $${pct(q(Math.abs(t.n)))}$`;
      return {
        title: 'Évolutions successives',
        statement: `Un prix subit ${w(t1)}, puis ${w(t2)}. Quel est le taux d’évolution global, en pourcentage ?`,
        answer: { kind: 'num', label: 'Taux global :', unit: '%', expect: tg, attempts: 2 },
        mistakes: ms,
        hint: 'Chaque évolution correspond à un coefficient multiplicateur ; le coefficient global est leur **produit**. Le taux global vaut $CM - 1$.',
        solution: [
          `Coefficients : $${T(cm(t1))}$ puis $${T(cm(t2))}$.`,
          `$CM = ${T(cm(t1))} \\times ${T(cm(t2))} = ${T(g)}$.`,
          `$t = ${T(g)} - 1 = ${T(sub(g, q(1)))}$, soit $${tg.n === 0 ? pct(tg) : signedPct(tg)}$.`,
        ],
        expected: `$${tg.n === 0 ? pct(tg) : signedPct(tg)}$`,
        key: `su:${t1.n}:${t2.n}`,
        data: { kind: 'gen', t1, t2 },
      };
    }
  },
};

// ------------------------------------------------------------------ évolution réciproque
const RECIP: [number, number][] = [[25, 1], [-20, 1], [100, 1], [-50, 1], [60, 1], [-375, 10], [150, 1], [-60, 1], [300, 1], [-75, 1], [400, 1], [-80, 1], [-25, 1], [25, 3], [-10, 1], [-90, 1], [900, 1], [-40, 1], [-875, 10]];
const reciproque: Generator = {
  id: 'c13-reciproque',
  title: 'Évolution réciproque',
  desc: 'Taux qui ramène à la valeur initiale : coefficient 1 / CM (ce n’est pas l’opposé du taux).',
  course: link('s4', '§ 4 Évolution réciproque'),
  example: '+25\\,\\% \\text{ est compensé par } -20\\,\\% \\text{ car } \\dfrac{1}{1{,}25} = 0{,}8',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const [n, d] = rng.pick(RECIP);
      const tp = q(n, d);
      const c = cm(tp);
      const r = divQ(q(1), c);
      const tr = mul(sub(r, q(1)), H);
      if (!short(tp) || !short(tr) || !short(c) || !short(r)) continue;
      const ms: Mistake[] = [];
      addNum(ms, tr, neg(tp), `Ce n’est pas l’opposé : $${signedPct(neg(tp))}$ s’appliquerait à la nouvelle valeur, plus ${tp.n > 0 ? 'grande' : 'petite'}. Le coefficient réciproque est $\\dfrac{1}{${T(c)}}$.`);
      addNum(ms, tr, mul(r, H), `$${T(r)}$ est le coefficient réciproque ; le taux est $CM' - 1$.`);
      const w = tp.n > 0 ? 'augmenté' : 'baissé';
      const V0 = q(rng.int(2, 40) * 20);
      const V1 = mul(V0, c);
      if (!short(V1) || V1.d > 100) continue;
      return {
        title: 'Évolution réciproque',
        statement: `Un prix de $${T(V0)}$ € a ${w} de $${pct(q(Math.abs(tp.n), tp.d))}$ : il vaut maintenant $${T(V1)}$ €. De quel pourcentage doit-il évoluer pour revenir à sa valeur de départ ? (négatif si c’est une baisse)`,
        answer: { kind: 'num', label: '$t\' =$', unit: '%', expect: tr, attempts: 2 },
        mistakes: ms,
        hint: 'L’évolution réciproque a pour coefficient $\\dfrac{1}{CM}$ ; son taux est $\\dfrac{1}{CM} - 1$.',
        solution: [`$CM = ${T(c)}$, donc $CM' = \\dfrac{1}{${T(c)}} = ${T(r)}$.`, `$t' = ${T(r)} - 1 = ${T(sub(r, q(1)))}$, soit $${signedPct(tr)}$.`, `Contrôle : $${T(V1)} \\times ${T(r)} = ${T(mul(V1, r))}$ € ✓.`],
        expected: `$t' = ${signedPct(tr)}$`,
        key: `re:${n}:${d}:${T(V0)}`,
        data: { kind: 'gen', tp },
      };
    }
  },
};

export const ch13: ChapterPractice = {
  slug: CH,
  title: 'Information chiffrée',
  generators: [proportion, taux, appliquer, initiale, successives, reciproque],
};
