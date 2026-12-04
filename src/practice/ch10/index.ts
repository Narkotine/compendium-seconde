/** Générateurs du chapitre 10 — Variations et extremums. */
import { q, eq } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { bounded, texSet } from '../engine/interval';
import { linkTo, mcq } from '../gen/util';
import { genCurve, turningIdx, curveFig } from '../gen/curve';
import { varSvg } from '../engine/svg';

const CH = '10-variations-extremums';
const link = linkTo(CH);

/** Tableau abstrait : abscisses croissantes (entiers), valeurs alternées. */
function genTable(rng: Rng, nSeg: number) {
  for (;;) {
    const xs: number[] = [rng.int(-8, -3)];
    for (let i = 0; i < nSeg; i++) xs.push(xs[i] + rng.int(2, 5));
    let up = rng.chance(0.5);
    const ys: number[] = [rng.int(-6, 6)];
    for (let i = 0; i < nSeg; i++) { ys.push(ys[i] + (up ? 1 : -1) * rng.int(2, 7)); up = !up; }
    if (ys.some((y) => Math.abs(y) > 9)) continue;
    if (new Set(ys).size !== ys.length) continue;
    return { xs, ys };
  }
}
const isUp = (ys: number[], i: number) => ys[i + 1] > ys[i];

// ------------------------------------------------------------------ du graphique au sens de variation
const sens: Generator = {
  id: 'c10-sens-courbe',
  title: 'Sens de variation sur une courbe',
  desc: 'Lire sur la courbe, intervalle par intervalle, si la fonction est croissante ou décroissante.',
  course: link('s2', '§ 2 Tableau de variations'),
  example: '\\text{croissante sur } [-4\\,;-2] \\text{, décroissante sur } [-2\\,;1]',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const x0 = rng.int(-5, -4), x1 = rng.int(3, 5);
      const c = genCurve(rng, x0, x1, -4, 4, 2);
      const t = turningIdx(c);
      if (t.length < 4 || t.length > 5) continue;
      const rows: string[] = [], expect: number[][] = [], why: string[] = [];
      for (let k = 0; k + 1 < t.length; k++) {
        const a = c.xs[t[k]], b = c.xs[t[k + 1]], up = c.ys[t[k + 1]] > c.ys[t[k]];
        rows.push(`Sur $[${a}\\,;${b}]$`);
        expect.push([up ? 0 : 1]);
        why.push(`De $x = ${a}$ à $x = ${b}$, la courbe ${up ? 'monte' : 'descend'} (de $${c.ys[t[k]]}$ à $${c.ys[t[k + 1]]}$) : $f$ est ${up ? 'croissante' : 'décroissante'}.`);
      }
      const ms: Mistake[] = [{ on: 'grid', cells: expect.map((r) => [1 - r[0]]), msg: 'Tout est inversé : on lit la courbe **de gauche à droite**. Si elle monte quand $x$ augmente, la fonction est croissante.' }];
      return {
        title: 'Sens de variation',
        statement: `La courbe représente une fonction $f$ définie sur $[${x0}\\,;${x1}]$. Pour chaque intervalle, indiquer si $f$ est croissante ou décroissante.`,
        figure: curveFig(c, `Courbe de f sur [${x0} ; ${x1}]`).render(),
        answer: { kind: 'grid', cols: ['Sens de variation'], rows, choices: ['croissante', 'décroissante'], expect, rowWhy: why, attempts: 2 },
        mistakes: ms,
        hint: 'Parcours la courbe de gauche à droite (dans le sens des $x$ croissants) : quand elle monte, $f$ est croissante ; quand elle descend, $f$ est décroissante.',
        solution: why,
        expected: rows.map((r, i) => `${r} : ${expect[i][0] ? 'décroissante' : 'croissante'}`).join(' ; '),
        key: `sc:${c.ys.join(',')}`,
        data: { kind: 'gen', xs: c.xs, ys: c.ys },
      };
    }
  },
};

// ------------------------------------------------------------------ extremums d’un tableau
const extremum: Generator = {
  id: 'c10-extremum',
  title: 'Maximum ou minimum d’après un tableau',
  desc: 'Lire dans un tableau de variations la valeur d’un extremum et l’abscisse où il est atteint.',
  course: link('s3', '§ 3 Maximum, minimum'),
  example: '\\text{maximum } 3 \\text{ atteint en } x = -2',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const { xs, ys } = genTable(rng, rng.int(2, 4));
      const isMax = rng.chance(0.5);
      const best = isMax ? Math.max(...ys) : Math.min(...ys);
      const at = xs[ys.indexOf(best)];
      if (best === at) continue;
      // candidats concurrents (même nature, valeur moins bonne)
      const same = ys.filter((y, i) => y !== best && (isMax ? (i === 0 ? !isUp(ys, 0) : i === ys.length - 1 ? isUp(ys, i - 1) : isUp(ys, i - 1)) : (i === 0 ? isUp(ys, 0) : i === ys.length - 1 ? !isUp(ys, i - 1) : !isUp(ys, i - 1))));
      if (!same.length) continue;
      const word = isMax ? 'maximum' : 'minimum';
      const good = [q(best), q(at)];
      const ms: Mistake[] = [];
      ms.push({ on: 'nums', values: [q(at), q(best)], msg: `Tu as échangé : le ${word} est une **valeur** de $f$ (ligne du bas), atteinte **en** une abscisse (ligne des $x$).` });
      const other = same[0];
      if (other !== at || xs[ys.indexOf(other)] !== best) ms.push({ on: 'nums', values: [q(other), q(xs[ys.indexOf(other)])], msg: `$${other}$ est un ${word} **local** ; compare toutes les valeurs ${isMax ? 'hautes' : 'basses'} du tableau, y compris aux bornes.` });
      const domain = `[${xs[0]}\\,;${xs[xs.length - 1]}]`;
      return {
        title: `Le ${word}`,
        statement: `Voici le tableau de variations d’une fonction $f$ définie sur $${domain}$. Donner le ${word} de $f$ et la valeur de $x$ où il est atteint.`,
        figure: varSvg(xs, ys),
        answer: { kind: 'nums', layout: 'row', attempts: 2, fields: [{ label: `${isMax ? 'Maximum' : 'Minimum'} :`, expect: good[0] }, { label: 'atteint en $x =$', expect: good[1] }] },
        mistakes: ms.filter((m) => m.on === 'nums' && !(eq(m.values[0], good[0]) && eq(m.values[1], good[1]))),
        hint: `Les ${isMax ? 'valeurs « hautes » (au bout des flèches montantes)' : 'valeurs « basses » (au bout des flèches descendantes)'} sont les candidats, **bornes comprises** : compare-les toutes.`,
        solution: [
          `Les valeurs ${isMax ? 'hautes' : 'basses'} du tableau sont $${[best, ...same].sort((a, b) => (isMax ? b - a : a - b)).join('$, $')}$.`,
          `La ${isMax ? 'plus grande' : 'plus petite'} est $${best}$, en $x = ${at}$.`,
          `Le ${word} de $f$ sur $${domain}$ est $${best}$, atteint en $x = ${at}$.`,
        ],
        expected: `${word} $${best}$, atteint en $x = ${at}$`,
        key: `ex:${xs.join(',')}:${ys.join(',')}:${isMax}`,
        data: { kind: 'gen', xs, ys, isMax },
      };
    }
  },
};

// ------------------------------------------------------------------ comparer deux images
const CMP = ['<', '>', '?'];
const comparer: Generator = {
  id: 'c10-comparer',
  title: 'Comparer deux images',
  desc: 'Utiliser un tableau de variations pour comparer f(a) et f(b), ou reconnaître qu’on ne peut pas conclure.',
  course: link('s4', '§ 4 Comparer des images grâce aux variations'),
  example: 'f \\text{ décroissante et } a < b \\Rightarrow f(a) > f(b)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const { xs, ys } = genTable(rng, rng.int(2, 3));
      const mode = rng.pick(['same', 'same', 'other']);
      let a: number, b: number, res: string, why: string[];
      if (mode === 'same') {
        const i = rng.int(0, xs.length - 2);
        if (xs[i + 1] - xs[i] < 3) continue;
        a = rng.int(xs[i] + 1, xs[i + 1] - 2); b = rng.int(a + 1, xs[i + 1] - 1);
        const up = isUp(ys, i);
        res = up ? '<' : '>';
        why = [`$${a}$ et $${b}$ appartiennent à $[${xs[i]}\\,;${xs[i + 1]}]$, où $f$ est ${up ? 'croissante' : 'décroissante'}.`, `$${a} < ${b}$, donc $f(${a}) ${res} f(${b})$ : une fonction ${up ? 'croissante conserve' : 'décroissante renverse'} l’ordre.`];
      } else {
        const i = rng.int(0, xs.length - 3);
        a = rng.int(xs[i] + 1, xs[i + 1] - 1); b = rng.int(xs[i + 1] + 1, xs[i + 2] - 1);
        // conclusion possible si les plages de valeurs sont disjointes
        const r1 = [Math.min(ys[i], ys[i + 1]), Math.max(ys[i], ys[i + 1])], r2 = [Math.min(ys[i + 1], ys[i + 2]), Math.max(ys[i + 1], ys[i + 2])];
        if (!(r1[0] < r2[1] && r2[0] < r1[1])) continue;
        res = '?';
        why = [`$${a}$ et $${b}$ ne sont pas dans un même intervalle où $f$ est monotone ($${a} \\in [${xs[i]}\\,;${xs[i + 1]}]$, $${b} \\in [${xs[i + 1]}\\,;${xs[i + 2]}]$).`, `Les images possibles se chevauchent ($f(${a})$ entre $${r1[0]}$ et $${r1[1]}$, $f(${b})$ entre $${r2[0]}$ et $${r2[1]}$) : le tableau **ne permet pas** de conclure.`];
      }
      const lab: Record<string, string> = { '<': `$f(${a}) < f(${b})$`, '>': `$f(${a}) > f(${b})$`, '?': 'On ne peut pas conclure' };
      const msgs: Record<string, string> = {
        '<': res === '>' ? 'Sur cet intervalle $f$ est **décroissante** : elle renverse l’ordre.' : `$${a}$ et $${b}$ ne sont pas dans le même intervalle de monotonie : on ne peut rien affirmer.`,
        '>': res === '<' ? 'Sur cet intervalle $f$ est **croissante** : elle conserve l’ordre.' : `$${a}$ et $${b}$ ne sont pas dans le même intervalle de monotonie : on ne peut rien affirmer.`,
        '?': `$${a}$ et $${b}$ sont dans un **même** intervalle où $f$ est monotone : on peut conclure.`,
      };
      const { answer, mistakes } = mcq(rng, lab[res], CMP.filter((x) => x !== res).map((x) => ({ o: lab[x], msg: msgs[x] })), { order: CMP.map((x) => lab[x]) });
      return {
        title: 'Comparer des images',
        statement: `Voici le tableau de variations d’une fonction $f$. Comparer, si possible, $f(${a})$ et $f(${b})$.`,
        figure: varSvg(xs, ys),
        answer,
        mistakes,
        hint: 'Regarde si les deux nombres sont dans un **même** intervalle où $f$ est monotone. Croissante : l’ordre est conservé ; décroissante : il est renversé ; sinon, on ne peut pas conclure directement.',
        solution: why,
        expected: lab[res],
        key: `cp:${xs.join(',')}:${ys.join(',')}:${a}:${b}`,
        data: { kind: 'gen', xs, ys, a, b, res },
      };
    }
  },
};

// ------------------------------------------------------------------ nombre de solutions
const solutions: Generator = {
  id: 'c10-nb-solutions',
  title: 'Nombre de solutions de f(x) = k',
  desc: 'Compter, à l’aide du tableau de variations, les solutions d’une équation f(x) = k.',
  course: link('s2', '§ 2 Tableau de variations'),
  example: 'k \\text{ entre les valeurs d’une flèche : une solution sur cet intervalle}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const { xs, ys } = genTable(rng, rng.int(2, 4));
      const k = rng.int(-8, 8);
      if (ys.includes(k)) continue;
      let n = 0;
      const per: string[] = [];
      for (let i = 0; i + 1 < xs.length; i++) {
        const lo = Math.min(ys[i], ys[i + 1]), hi = Math.max(ys[i], ys[i + 1]);
        const inside = k > lo && k < hi;
        if (inside) n++;
        per.push(`sur $[${xs[i]}\\,;${xs[i + 1]}]$, $f$ ${isUp(ys, i) ? 'croît' : 'décroît'} de $${ys[i]}$ à $${ys[i + 1]}$ : ${inside ? `$${k}$ est atteint **une fois**` : `$${k}$ n’est pas atteint`}`);
      }
      if (n === 0 && rng.chance(0.7)) continue;
      const ms: Mistake[] = [];
      if (n > 1) ms.push({ on: 'num', value: q(1), msg: 'Examine **chaque** flèche : sur chacune où $k$ est compris entre les deux valeurs extrêmes, il y a une solution.' });
      const tot = xs.length - 1;
      if (tot !== n) ms.push({ on: 'num', value: q(tot), msg: `Il n’y a pas forcément une solution par flèche : $${k}$ doit être **compris entre** les valeurs aux deux bouts de la flèche.` });
      return {
        title: 'Nombre de solutions',
        statement: `Voici le tableau de variations d’une fonction $f$ (flèches : variations strictes). Combien l’équation $f(x) = ${k}$ a-t-elle de solutions ?`,
        figure: varSvg(xs, ys),
        answer: { kind: 'num', label: 'Nombre de solutions :', expect: q(n), attempts: 2 },
        mistakes: ms.filter((m) => m.on === 'num' && !eq(m.value, q(n))),
        hint: `Trace mentalement une droite horizontale à la hauteur $${k}$ et examine chaque flèche : $${k}$ est-il compris entre les valeurs à ses deux extrémités ?`,
        solution: [...per.map((s) => s.charAt(0).toUpperCase() + s.slice(1) + '.'), n === 0 ? 'Au total : **aucune** solution.' : `Au total : $${n}$ solution${n > 1 ? 's' : ''}.`],
        expected: `$${n}$`,
        key: `ns:${xs.join(',')}:${ys.join(',')}:${k}`,
        data: { kind: 'gen', xs, ys, k },
      };
    }
  },
};

// ------------------------------------------------------------------ ranger des images
const ordonner: Generator = {
  id: 'c10-ordonner',
  title: 'Ranger des images',
  desc: 'Ranger des images f(a), f(b)… dans l’ordre croissant à partir du sens de variation (glisser-déposer).',
  course: link('s4', '§ 4 Comparer des images grâce aux variations'),
  example: 'f \\text{ décroissante} : a < b < c \\Rightarrow f(c) < f(b) < f(a)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const up = rng.chance(0.4);
      const lo = rng.int(-9, 0), hi = lo + rng.int(6, 12);
      const vals = rng.shuffle(Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i)).slice(0, 4);
      const xsSorted = [...vals].sort((a, b) => a - b);
      // ordre croissant des images : même ordre que x si croissante, inverse sinon
      const imgOrder = up ? xsSorted : [...xsSorted].reverse();
      const items = vals.map((v) => `$f(${v})$`);
      const order = imgOrder.map((v) => vals.indexOf(v));
      if (order.join() === order.map((_, i) => i).join()) continue;
      const xsOrderIdx = xsSorted.map((v) => vals.indexOf(v));
      const ms: Mistake[] = [];
      if (!up) ms.push({ on: 'order', order: xsOrderIdx, msg: 'Tu as rangé les images dans l’ordre des $x$. Or $f$ est **décroissante** : elle renverse l’ordre, la plus grande abscisse donne la plus petite image.' });
      else ms.push({ on: 'order', order: [...xsOrderIdx].reverse(), msg: '$f$ est **croissante** : elle conserve l’ordre. La plus petite abscisse donne la plus petite image.' });
      return {
        title: 'Ranger des images',
        statement: `La fonction $f$ est strictement ${up ? 'croissante' : 'décroissante'} sur $[${lo}\\,;${hi}]$. Ranger les images suivantes dans l’ordre croissant (de la plus petite à la plus grande).`,
        answer: { kind: 'order', items, order, first: 'la plus petite', last: 'la plus grande', attempts: 2 },
        mistakes: ms,
        hint: `Range d’abord les abscisses : $${xsSorted.join(' < ')}$. Puis ${up ? 'une fonction croissante conserve l’ordre' : 'une fonction décroissante renverse l’ordre'}.`,
        solution: [
          `Les abscisses sont dans $[${lo}\\,;${hi}]$ et $${xsSorted.join(' < ')}$.`,
          `$f$ est ${up ? 'croissante : l’ordre est conservé' : 'décroissante : l’ordre est renversé'}, donc $${imgOrder.map((v) => `f(${v})`).join(' < ')}$.`,
        ],
        expected: `$${imgOrder.map((v) => `f(${v})`).join(' < ')}$`,
        key: `or:${lo}:${hi}:${vals.join(',')}:${up}`,
        data: { kind: 'gen', vals, up },
      };
    }
  },
};

// ------------------------------------------------------------------ encadrer une image
const encadrer: Generator = {
  id: 'c10-encadrer',
  title: 'Encadrer f(x) avec les variations',
  desc: 'Si x est dans un intervalle où f est monotone, encadrer f(x) entre les images des bornes.',
  course: link('s4', '§ 4 Comparer des images grâce aux variations'),
  example: 'f \\text{ croissante sur } [1\\,;4],\\ 1 \\leqslant x \\leqslant 4 \\Rightarrow f(1) \\leqslant f(x) \\leqslant f(4)',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const { xs, ys } = genTable(rng, rng.int(2, 3));
      const i = rng.int(0, xs.length - 2);
      const up = isUp(ys, i);
      const S = bounded(q(Math.min(ys[i], ys[i + 1])), q(Math.max(ys[i], ys[i + 1])), true, true);
      const X = bounded(q(xs[i]), q(xs[i + 1]), true, true);
      if (xs[i] === Math.min(ys[i], ys[i + 1]) && xs[i + 1] === Math.max(ys[i], ys[i + 1])) continue;
      const ms: Mistake[] = [{ on: 'interval', set: X, msg: `C’est l’intervalle des $x$ ; on demande où se trouvent les **images** $f(x)$ : lis les valeurs au bout de la flèche.` }];
      return {
        title: 'Encadrer une image',
        statement: `Voici le tableau de variations d’une fonction $f$. Pour $x \\in [${xs[i]}\\,;${xs[i + 1]}]$, dans quel intervalle se trouve $f(x)$ ?`,
        figure: varSvg(xs, ys),
        answer: { kind: 'interval', expect: S, attempts: 2 },
        mistakes: ms,
        hint: `Sur $[${xs[i]}\\,;${xs[i + 1]}]$, $f$ est monotone : $f(x)$ est compris entre $f(${xs[i]})$ et $f(${xs[i + 1]})$. Écris l’intervalle avec la plus petite valeur à gauche.`,
        solution: [
          `Sur $[${xs[i]}\\,;${xs[i + 1]}]$, $f$ est ${up ? 'croissante' : 'décroissante'}, de $${ys[i]}$ à $${ys[i + 1]}$.`,
          up ? `Si $${xs[i]} \\leqslant x \\leqslant ${xs[i + 1]}$, alors $${ys[i]} \\leqslant f(x) \\leqslant ${ys[i + 1]}$.` : `Si $${xs[i]} \\leqslant x \\leqslant ${xs[i + 1]}$, alors $${ys[i + 1]} \\leqslant f(x) \\leqslant ${ys[i]}$ (l’ordre est renversé).`,
          `Donc $f(x) \\in ${texSet(S)}$.`,
        ],
        expected: `$f(x) \\in ${texSet(S)}$`,
        key: `en:${xs.join(',')}:${ys.join(',')}:${i}`,
        data: { kind: 'gen', xs, ys, i },
      };
    }
  },
};

export const ch10: ChapterPractice = {
  slug: CH,
  title: 'Variations et extremums',
  generators: [sens, extremum, comparer, solutions, ordonner, encadrer],
};
