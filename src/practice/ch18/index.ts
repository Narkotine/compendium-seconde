/** Générateurs du chapitre 18 — Algorithmique et Python : affectations, conditions, fonctions, boucles, compléter, ordonner, hasard, nombres de la machine. */
import { q, eq } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, mcq } from '../gen/util';

const CH = '18-algorithmique-python';
const link = linkTo(CH);
const IND = '\u00a0\u00a0\u00a0\u00a0';
const neg = (n: number) => (n < 0 ? `(${n})` : String(n));

// ------------------------------------------------------------------ affectations
type Env = { a: number; b: number };
interface Stmt { v: 'a' | 'b'; src: string; f: (e: Env) => number }
function randStmt(rng: Rng): Stmt {
  const v = rng.pick(['a', 'b'] as const), o = v === 'a' ? 'b' : 'a';
  const k = rng.int(2, 5);
  const opts: Stmt[] = [
    { v, src: `${v} = a + b`, f: (e) => e.a + e.b },
    { v, src: `${v} = ${v} - ${o}`, f: (e) => e[v] - e[o] },
    { v, src: `${v} = ${k} * ${o}`, f: (e) => k * e[o] },
    { v, src: `${v} = ${v} + ${k}`, f: (e) => e[v] + k },
    { v, src: `${v} = ${o}`, f: (e) => e[o] },
    { v, src: `${v} = ${o} - ${v}`, f: (e) => e[o] - e[v] },
  ];
  return rng.pick(opts);
}
const affectations: Generator = {
  id: 'c18-affectations',
  title: 'Suivre des affectations',
  desc: 'Exécuter pas à pas une suite d’affectations : chaque ligne utilise les valeurs du moment.',
  course: link('s1', '§ 1 Variables, affectation'),
  example: '\\texttt{a = a + b} : \\text{la nouvelle valeur remplace l’ancienne}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const a0 = rng.int(-9, 12), b0 = rng.int(-9, 12);
      if (a0 === b0) continue;
      const n = rng.int(3, 4);
      const st = Array.from({ length: n }, () => randStmt(rng));
      if (st.every((s) => s.v === st[0].v)) continue;
      const e: Env = { a: a0, b: b0 };
      const trace: string[] = [];
      for (const s of st) { e[s.v] = s.f(e); trace.push(`\`${s.src}\` : $${s.v} = ${e[s.v]}$ (et $${s.v === 'a' ? 'b' : 'a'} = ${s.v === 'a' ? e.b : e.a}$)`); }
      if (Math.abs(e.a) > 200 || Math.abs(e.b) > 200) continue;
      // erreur typique : toutes les lignes évaluées avec les valeurs de départ
      const sim: Env = { a: a0, b: b0 };
      for (const s of st) sim[s.v] = s.f({ a: a0, b: b0 });
      const ms: Mistake[] = [];
      if (sim.a !== e.a || sim.b !== e.b) ms.push({ on: 'nums', values: [q(sim.a), q(sim.b)], msg: 'Tu as utilisé les valeurs de départ à chaque ligne. Une affectation modifie la variable **immédiatement** : la ligne suivante utilise la nouvelle valeur.' });
      if (e.a !== e.b && !(sim.a === e.b && sim.b === e.a)) ms.push({ on: 'nums', values: [q(e.b), q(e.a)], msg: 'Les valeurs sont justes mais inversées : la première case est $a$, la seconde $b$.' });
      if (st.some((s) => s.src.endsWith('= a') || s.src.endsWith('= b'))) {
        // confusion avec un échange
        const idx = st.findIndex((s) => s.src === `${s.v} = ${s.v === 'a' ? 'b' : 'a'}`);
        const sw: Env = { a: a0, b: b0 };
        st.forEach((s, i) => { if (i === idx) { const t = sw.a; sw.a = sw.b; sw.b = t; } else sw[s.v] = s.f(sw); });
        if ((sw.a !== e.a || sw.b !== e.b) && !ms.some((m) => m.on === 'nums' && eq(m.values[0], q(sw.a)) && eq(m.values[1], q(sw.b)))) ms.push({ on: 'nums', values: [q(sw.a), q(sw.b)], msg: `\`${st[idx].src}\` copie une valeur, elle n’**échange** pas les deux variables : l’ancienne valeur de $${st[idx].v}$ est perdue.` });
      }
      return {
        title: 'Affectations',
        statement: 'Quelles sont les valeurs de `a` et de `b` à la fin de ce programme ?',
        code: [`a = ${a0}`, `b = ${b0}`, ...st.map((s) => s.src)].join('\n'),
        answer: { kind: 'nums', layout: 'row', fields: [{ label: '`a` :', expect: q(e.a) }, { label: '`b` :', expect: q(e.b) }], attempts: 2 },
        mistakes: ms,
        hint: 'Exécute ligne par ligne en notant les valeurs de `a` et `b` après chaque ligne : une affectation remplace l’ancienne valeur.',
        solution: [`Départ : $a = ${a0}$, $b = ${b0}$.`, ...trace],
        expected: `$a = ${e.a}$, $b = ${e.b}$`,
        key: `af:${a0}:${b0}:${st.map((s) => s.src).join('|')}`,
        data: { kind: 'gen', a0, b0, lines: st.map((s) => s.src) },
      };
    }
  },
};

// ------------------------------------------------------------------ instruction conditionnelle
const conditionnelle: Generator = {
  id: 'c18-conditionnelle',
  title: 'Fonctions et instruction conditionnelle',
  desc: 'Trouver la branche exécutée (if / elif / else), y compris aux frontières ; appeler une fonction à plusieurs arguments.',
  course: link('s2', '§ 2 Instruction conditionnelle'),
  example: '\\texttt{elif} \\text{ n’est examiné que si les conditions précédentes sont fausses}',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.3)) return multiArg(rng);
    const s1 = rng.int(-5, 5), s2 = s1 + rng.int(2, 8);
    const k1 = rng.int(2, 5), c2 = rng.int(1, 9), k3 = rng.int(2, 4);
    const trap = rng.chance(0.25);
    const op1 = rng.pick(['<', '<=']), op2 = rng.pick(['<', '<=']);
    const x = trap ? s2 + rng.int(0, 3) : rng.pick([s1, s2, s1 - rng.int(1, 3), s1 + 1, s2 + rng.int(1, 3)]);
    const br = [(v: number) => k1 * v, (v: number) => v + c2, (v: number) => v * v - k3];
    const src = [`${k1} * x`, `x + ${c2}`, `x * x - ${k3}`];
    const test = (op: string, v: number, s: number) => (op === '<' ? v < s : v <= s);
    let code: string, which: number, why: string;
    if (trap) {
      code = ['def f(x):', `${IND}if x >= ${s1}:`, `${IND}${IND}return ${src[0]}`, `${IND}elif x >= ${s2}:`, `${IND}${IND}return ${src[1]}`, `${IND}else:`, `${IND}${IND}return ${src[2]}`].join('\n');
      which = 0;
      why = `$${neg(x)} \\geqslant ${s1}$ : la première condition est vraie, la fonction renvoie \`${src[0]}\` sans examiner le \`elif\` (qui n’est jamais atteint pour $x \\geqslant ${s2}$).`;
    } else {
      code = ['def f(x):', `${IND}if x ${op1} ${s1}:`, `${IND}${IND}return ${src[0]}`, `${IND}elif x ${op2} ${s2}:`, `${IND}${IND}return ${src[1]}`, `${IND}else:`, `${IND}${IND}return ${src[2]}`].join('\n');
      which = test(op1, x, s1) ? 0 : test(op2, x, s2) ? 1 : 2;
      const sym = (op: string) => (op === '<' ? '<' : '\\leqslant');
      const nsym = (op: string) => (op === '<' ? '\\geqslant' : '>');
      why = which === 0 ? `$${neg(x)} ${sym(op1)} ${s1}$ : la première condition est vraie.`
        : which === 1 ? `$${neg(x)} ${nsym(op1)} ${s1}$ : la première condition est fausse ; $${neg(x)} ${sym(op2)} ${s2}$ : la deuxième est vraie.`
          : `$${neg(x)} ${nsym(op1)} ${s1}$ et $${neg(x)} ${nsym(op2)} ${s2}$ : les deux conditions sont fausses, on exécute le \`else\`.`;
    }
    const good = br[which](x);
    const ms: Mistake[] = [];
    [0, 1, 2].filter((i) => i !== which).forEach((i) => {
      const v = br[i](x);
      if (v === good || ms.some((m) => m.on === 'num' && m.value.n === v)) return;
      const msg = trap && i === 1 ? `Le \`elif\` n’est examiné que si la condition du \`if\` est **fausse** ; ici $${neg(x)} \\geqslant ${s1}$ est vraie.`
        : (x === s1 || x === s2) ? `Attention à la frontière : compare $${neg(x)}$ avec \`${x === s1 ? op1 : op2}\` ; \`<\` est strict, \`<=\` ne l’est pas.`
          : `$${v}$ correspond à la branche \`${src[i]}\`, qui n’est pas exécutée : teste les conditions **dans l’ordre**, la première vraie l’emporte.`;
      ms.push({ on: 'num', value: q(v), msg });
    });
    return {
      title: 'Instruction conditionnelle',
      statement: `Quelle valeur renvoie \`f(${x})\` ?`,
      code,
      answer: { kind: 'num', label: `\`f(${x})\` renvoie :`, expect: q(good), attempts: 2 },
      mistakes: ms,
      hint: 'Teste les conditions dans l’ordre : la première vraie est exécutée, les suivantes ne sont pas examinées. Attention à `<` (strict) et `<=`.',
      solution: [why, `Valeur renvoyée : \`${src[which]}\` avec $x = ${neg(x)}$, soit $${good}$.`],
      expected: `$${good}$`,
      key: `cd:${code.replace(/\s+/g, ' ')}:${x}`,
      data: { kind: 'gen', s1, s2, k1, c2, k3, op1, op2, trap, x },
    };
  },
};

/** Fonction à deux arguments : l’ordre des arguments à l’appel compte. */
function multiArg(rng: Rng): ExerciseBody {
  for (;;) {
    const k = rng.int(2, 5), strict = rng.chance(0.5);
    const p = rng.int(-4, 12), r = rng.int(-4, 12);
    if (p === r) continue;
    const g = (a: number, b: number) => ((strict ? a > b : a >= b) ? a - b : k * a + b);
    const good = g(p, r), swapped = g(r, p);
    const other = (strict ? p > r : p >= r) ? k * p + r : p - r;
    if (swapped === good || other === good || other === swapped) continue;
    const code = ['def g(a, b):', `${IND}if a ${strict ? '>' : '>='} b:`, `${IND}${IND}return a - b`, `${IND}else:`, `${IND}${IND}return ${k} * a + b`].join('\n');
    const first = strict ? p > r : p >= r;
    return {
      title: 'Fonction à deux arguments',
      statement: `Quelle valeur renvoie \`g(${p}, ${r})\` ?`,
      code,
      answer: { kind: 'num', label: `\`g(${p}, ${r})\` renvoie :`, expect: q(good), attempts: 2 },
      mistakes: [
        { on: 'num', value: q(swapped), msg: `Les arguments sont affectés **dans l’ordre** : \`a\` reçoit $${neg(p)}$ et \`b\` reçoit $${neg(r)}$. Tu as calculé \`g(${r}, ${p})\`.` },
        { on: 'num', value: q(other), msg: `Teste d’abord la condition avec $a = ${neg(p)}$ et $b = ${neg(r)}$ : elle est ${first ? 'vraie' : 'fausse'}, c’est donc l’autre branche qui s’exécute.` },
      ],
      hint: 'À l’appel `g(…, …)`, le premier nombre va dans `a`, le second dans `b`. Teste ensuite la condition.',
      solution: [`L’appel \`g(${p}, ${r})\` affecte $a = ${neg(p)}$ et $b = ${neg(r)}$.`, `$${neg(p)} ${first ? (strict ? '>' : '\\geqslant') : (strict ? '\\leqslant' : '<')} ${neg(r)}$ : la condition est ${first ? 'vraie' : 'fausse'}, la fonction renvoie ${first ? `$a - b = ${neg(p)} - ${neg(r)} = ${good}$` : `$${k}a + b = ${k} \\times ${neg(p)} + ${neg(r)} = ${good}$`}.`],
      expected: `$${good}$`,
      key: `ma:${k}:${strict}:${p}:${r}`,
      data: { kind: 'gen', multi: true, k, strict, p, r },
    };
  }
}

// ------------------------------------------------------------------ hasard
const hasard: Generator = {
  id: 'c18-hasard',
  title: 'Le hasard en Python',
  desc: 'randint (bornes comprises), random (réel de [0 ; 1[) et fréquence calculée par une simulation.',
  course: link('s4', '§ 4 Fonctions, module random'),
  example: '\\texttt{randint(1, 6)} \\in \\{1, 2, \\dots, 6\\}',
  generate(rng: Rng): ExerciseBody {
    const form = rng.int(0, 2);
    if (form === 0) {
      const a = rng.int(-5, 5), b = a + rng.int(3, 20), n = b - a + 1;
      return {
        title: 'Valeurs de randint',
        statement: `Combien de valeurs différentes l’instruction \`randint(${a}, ${b})\` peut-elle renvoyer ?`,
        code: 'from random import randint\n' + `x = randint(${a}, ${b})`,
        answer: { kind: 'num', label: 'Nombre de valeurs :', expect: q(n), attempts: 2 },
        mistakes: [{ on: 'num', value: q(n - 1), msg: `\`randint(${a}, ${b})\` inclut **les deux bornes** : de $${a}$ à $${b}$, il y a $${b} - ${neg(a)} + 1$ entiers.` }, { on: 'num', value: q(n + 1), msg: `Compte les entiers de $${a}$ à $${b}$ : $${b} - ${neg(a)} + 1$, pas un de plus.` }],
        hint: '`randint(a, b)` renvoie un entier entre $a$ et $b$, **bornes comprises**. De $a$ à $b$, il y a $b - a + 1$ entiers.',
        solution: [`\`randint(${a}, ${b})\` renvoie un entier de $${a}$ à $${b}$, bornes comprises.`, `Nombre d’entiers : $${b} - ${neg(a)} + 1 = ${n}$.`],
        expected: `$${n}$`,
        key: `ha:0:${a}:${b}`,
        data: { kind: 'gen', form, a, b },
      };
    }
    if (form === 1) {
      const k = rng.int(2, 20), c = rng.int(-5, 10);
      return {
        title: 'Valeurs de random',
        statement: 'La fonction `random()` renvoie un réel de l’intervalle $[0\\,;1[$. Quelles sont la plus petite et la plus grande valeur que peut prendre `x` ?',
        code: 'from random import random\n' + `x = int(${k} * random()) ${c < 0 ? '-' : '+'} ${Math.abs(c)}`,
        answer: { kind: 'nums', layout: 'row', fields: [{ label: 'min :', expect: q(c) }, { label: 'max :', expect: q(c + k - 1) }], attempts: 2 },
        mistakes: [
          { on: 'nums', values: [q(c), q(c + k)], msg: `\`random()\` est **strictement** inférieur à $1$ : \`${k} * random()\` reste dans $[0\\,;${k}[$, et \`int\` en garde la partie entière, au plus $${k - 1}$.` },
          { on: 'nums', values: [q(c + 1), q(c + k)], msg: `\`random()\` peut valoir $0$ : \`int(${k} * random())\` prend toutes les valeurs entières de $0$ à $${k - 1}$.` },
        ],
        hint: `\`random()\` est dans $[0\\,;1[$, donc \`${k} * random()\` est dans $[0\\,;${k}[$ ; \`int\` garde la partie entière.`,
        solution: [`\`${k} * random()\` est un réel de $[0\\,;${k}[$ ; sa partie entière \`int(…)\` est un entier de $0$ à $${k - 1}$.`, `En ${c < 0 ? 'retranchant' : 'ajoutant'} $${Math.abs(c)}$ : $x$ va de $${c}$ à $${c + k - 1}$.`],
        expected: `min $${c}$, max $${c + k - 1}$`,
        key: `ha:1:${k}:${c}`,
        data: { kind: 'gen', form, k, c },
      };
    }
    const n = rng.pick([100, 500, 1000, 10000]);
    const nT = n >= 1000 ? `${Math.floor(n / 1000)}\\,000` : String(n);
    const ev = rng.pick([
      { test: 'randint(1, 6) == 6', what: 'du $6$', p: '\\dfrac{1}{6}', trials: 'lancers de dé' },
      { test: 'randint(0, 1) == 1', what: 'de pile (codé $1$)', p: '\\dfrac{1}{2}', trials: 'lancers de pièce' },
      { test: 'random() < 0.3', what: 'de l’évènement « `random() < 0.3` »', p: '0{,}3', trials: 'tirages' },
    ]);
    const { answer, mistakes } = mcq(rng, `la fréquence d’apparition ${ev.what} sur ces $${nT}$ ${ev.trials}`, [
      { o: `la probabilité exacte d’obtenir l’évènement ($${ev.p}$)`, msg: `\`c / ${n}\` est une **fréquence observée** : elle change d’une exécution à l’autre et s’approche seulement de $${ev.p}$ quand $n$ est grand.` },
      { o: 'le nombre de fois où l’évènement a été obtenu', msg: `C’est \`c\` qui compte les succès ; \`c / ${n}\` les divise par le nombre d’essais : c’est une proportion.` },
      { o: `le nombre d’essais, $${nT}$`, msg: `\`range(${n})\` fixe le nombre d’essais ; la valeur affichée est \`c / ${n}\`, avec \`c\` le nombre de succès.` },
    ]);
    return {
      title: 'Lire une simulation',
      statement: 'Que représente la valeur affichée par ce programme ?',
      code: [`from random import ${ev.test.startsWith('random') ? 'random' : 'randint'}`, 'c = 0', `for i in range(${n}):`, `${IND}if ${ev.test}:`, `${IND}${IND}c = c + 1`, `print(c / ${n})`].join('\n'),
      answer, mistakes,
      hint: '`c` augmente de $1$ à chaque succès ; on divise à la fin par le nombre d’essais.',
      solution: [`À chaque tour, \`c\` augmente de $1$ si l’évènement se produit : à la fin, \`c\` est le nombre de succès sur $${nT}$ essais.`, `\`c / ${n}\` est donc la **fréquence** observée ; d’après la loi des grands nombres, elle est proche de $${ev.p}$ pour $n$ grand, sans lui être égale.`],
      expected: 'la fréquence observée',
      key: `ha:2:${n}:${ev.test}`,
      data: { kind: 'gen', form },
    };
  },
};

// ------------------------------------------------------------------ nombres de la machine
const machine: Generator = {
  id: 'c18-machine',
  title: 'Calculs et nombres de la machine',
  desc: 'Opérateurs / // % ** ; les flottants sont des valeurs approchées : ne pas tester l’égalité avec ==.',
  course: link('s1', '§ 1 Types et opérations'),
  example: '\\texttt{0.1 + 0.2 == 0.3} \\to \\texttt{False}',
  generate(rng: Rng): ExerciseBody {
    const form = rng.pick([0, 1, 2, 2]);
    if (form <= 1) {
      let a: number, b: number;
      do { a = rng.int(1, 9); b = rng.int(1, 9); } while (a / 10 + b / 10 === (a + b) / 10);
      const sa = `0.${a}`, sb = `0.${b}`, sc = String((a + b) / 10);
      if (form === 0) {
        const { answer, mistakes } = mcq(rng, '`False`', [
          { o: '`True`', msg: `En mathématiques $${sa.replace('.', '{,}')} + ${sb.replace('.', '{,}')} = ${sc.replace('.', '{,}')}$, mais la machine code les nombres en binaire : $${sa.replace('.', '{,}')}$ n’a pas d’écriture binaire finie, le résultat est seulement approché.` },
          { o: 'une erreur', msg: '`==` est l’opérateur de comparaison : l’instruction est correcte et renvoie un booléen.' },
        ], { order: ['`True`', '`False`', 'une erreur'] });
        return {
          title: 'Égalité de flottants',
          statement: 'Qu’affiche cette instruction ?',
          code: `print(${sa} + ${sb} == ${sc})`,
          answer, mistakes,
          hint: 'Les nombres décimaux comme $0{,}1$ sont stockés en binaire avec un nombre fini de chiffres : ce sont des valeurs approchées.',
          solution: [`La machine stocke $${sa.replace('.', '{,}')}$ et $${sb.replace('.', '{,}')}$ en binaire, avec une petite erreur d’arrondi ; la somme calculée vaut \`${a / 10 + b / 10}\`.`, `Ce n’est pas exactement le flottant \`${sc}\` : la comparaison renvoie \`False\`.`],
          expected: '`False`',
          key: `ma:0:${a}:${b}`,
          data: { kind: 'gen', form, a, b },
        };
      }
      const { answer, mistakes } = mcq(rng, `\`abs(x + y - z) < 1e-9\``, [
        { o: '`x + y == z`', msg: `Avec des flottants, \`x + y == z\` peut renvoyer \`False\` alors que l’égalité est vraie en mathématiques : ici \`${sa} + ${sb}\` vaut \`${a / 10 + b / 10}\`.` },
        { o: '`x + y = z`', msg: '`=` est l’affectation, pas une comparaison : cette ligne provoque une erreur de syntaxe.' },
        { o: '`round(x + y) == z`', msg: '`round(…)` arrondit à l’**entier** : la comparaison avec un nombre non entier est fausse.' },
      ]);
      return {
        title: 'Tester une égalité',
        statement: `On a \`x = ${sa}\`, \`y = ${sb}\` et \`z = ${sc}\`. Quel test permet de vérifier de façon fiable que $x + y = z$ ?`,
        answer, mistakes,
        hint: 'Les flottants sont des valeurs approchées : on teste si l’écart est très petit plutôt que l’égalité exacte.',
        solution: [`\`${sa} + ${sb}\` vaut \`${a / 10 + b / 10}\` en machine : le test \`==\` échoue.`, 'On compare donc l’écart à une tolérance : `abs(x + y - z) < 1e-9`.'],
        expected: '`abs(x + y - z) < 1e-9`',
        key: `ma:1:${a}:${b}`,
        data: { kind: 'gen', form, a, b },
      };
    }
    const op = rng.pick(['/', '//', '%', '**']);
    let a: number, b: number;
    if (op === '**') { a = rng.int(2, 5); b = rng.int(2, 4); } else if (op === '/') { b = rng.pick([2, 4, 5, 8]); do a = rng.int(7, 45); while (a % b === 0); } else { b = rng.int(2, 9); do a = rng.int(10, 60); while (a % b === 0 || Math.floor(a / b) === a % b); }
    const val = op === '/' ? a / b : op === '//' ? Math.floor(a / b) : op === '%' ? a % b : a ** b;
    const good = op === '/' ? q(a, b) : q(val);
    const ms: Mistake[] = [];
    if (op === '/') ms.push({ on: 'num', value: q(Math.floor(a / b)), msg: '`/` est la division **décimale** ; c’est `//` qui donne le quotient entier.' });
    if (op === '//') ms.push({ on: 'num', value: q(a % b), msg: `\`//\` donne le **quotient** entier ; le reste s’obtient avec \`%\`.` }, { on: 'num', value: q(a, b), msg: '`//` est la division **entière** : le résultat est le quotient, sans partie décimale.' });
    if (op === '%') ms.push({ on: 'num', value: q(Math.floor(a / b)), msg: `\`%\` donne le **reste** de la division euclidienne ; le quotient s’obtient avec \`//\`.` });
    if (op === '**') ms.push({ on: 'num', value: q(a * b), msg: `\`**\` est la puissance : \`${a} ** ${b}\` $= ${a}^{${b}}$, pas $${a} \\times ${b}$.` }, { on: 'num', value: q(b ** a), msg: `\`${a} ** ${b}\` $= ${a}^{${b}}$ : la base est le premier nombre.` });
    const sol = op === '/' ? `\`/\` est la division décimale : $${a} \\div ${b} = ${String(val).replace('.', '{,}')}$.`
      : op === '//' ? `$${a} = ${b} \\times ${Math.floor(a / b)} + ${a % b}$ : \`//\` donne le quotient entier, $${val}$.`
        : op === '%' ? `$${a} = ${b} \\times ${Math.floor(a / b)} + ${a % b}$ : \`%\` donne le reste, $${val}$.`
          : `\`**\` est la puissance : $${a}^{${b}} = ${val}$.`;
    return {
      title: 'Opérateurs Python',
      statement: 'Quelle valeur affiche cette instruction ?',
      code: `print(${a} ${op} ${b})`,
      answer: { kind: 'num', label: 'Affichage :', expect: good, attempts: 2 },
      mistakes: ms.filter((m) => m.on !== 'num' || !eq(m.value, good)),
      hint: '`/` : division décimale ; `//` : quotient entier ; `%` : reste ; `**` : puissance.',
      solution: [op === '**' ? `\`a ** b\` calcule $a^b$, le produit de $b$ facteurs égaux à $a$.` : op === '/' ? '`/` renvoie toujours un flottant, même entre deux entiers.' : `On pose la division euclidienne de $${a}$ par $${b}$ : $${b} \\times ${Math.floor(a / b)} = ${b * Math.floor(a / b)}$ et il reste $${a % b}$.`, sol],
      expected: `$${String(val).replace('.', '{,}')}$`,
      key: `ma:2:${a}${op}${b}`,
      data: { kind: 'gen', form, op, a, b },
    };
  },
};

// ------------------------------------------------------------------ boucle for
const boucleFor: Generator = {
  id: 'c18-for',
  title: 'Boucle bornée for',
  desc: 'Compter les tours de range(a, b) (b exclu) et suivre l’accumulateur.',
  course: link('s3', '§ 3 Boucle bornée'),
  example: '\\texttt{range(1, 5)} : 1, 2, 3, 4',
  generate(rng: Rng): ExerciseBody {
    const a = rng.chance(0.4) ? null : rng.int(1, 4);
    const b = (a ?? 0) + rng.int(3, 6);
    const kind = rng.int(0, 3);
    const k = rng.int(2, 5);
    const s0 = kind === 3 ? 1 : rng.pick([0, 0, 1, 10]);
    const body = [`s = s + i`, `s = s + ${k} * i`, `s = s + i * i`, `s = s * ${k}`][kind];
    const step = (s: number, i: number) => [s + i, s + k * i, s + i * i, s * k][kind];
    const run = (from: number, to: number) => { let s = s0; const tr: number[] = []; for (let i = from; i < to; i++) { s = step(s, i); tr.push(i); } return { s, tr }; };
    const from = a ?? 0;
    const { s, tr } = run(from, b);
    const ms: Mistake[] = [];
    const add = (v: number, msg: string) => { if (v !== s && !ms.some((m) => m.on === 'num' && m.value.n === v)) ms.push({ on: 'num', value: q(v), msg }); };
    add(run(from, b + 1).s, `\`range(${a === null ? b : `${a}, ${b}`})\` s’arrête **avant** $${b}$ : $i$ prend les valeurs ${tr.map((x) => `$${x}$`).join(', ')}.`);
    if (a === null) add(run(1, b + 1).s, `\`range(${b})\` commence à $0$ et s’arrête à $${b - 1}$.`);
    else add(run(from + 1, b).s, `\`range(${a}, ${b})\` commence à $${a}$ (inclus).`);
    return {
      title: 'Boucle for',
      statement: 'Quelle est la valeur de `s` à la fin de ce programme ?',
      code: [`s = ${s0}`, `for i in range(${a === null ? b : `${a}, ${b}`}):`, `${IND}${body}`].join('\n'),
      answer: { kind: 'num', label: '`s` :', expect: q(s), attempts: 2 },
      mistakes: ms,
      hint: '`range(a, b)` donne les entiers de $a$ inclus à $b$ **exclu** ; `range(b)` commence à $0$. Écris la valeur de `s` après chaque tour.',
      solution: [
        `$i$ prend les valeurs ${tr.map((x) => `$${x}$`).join(', ')}, soit $${tr.length}$ tours.`,
        `Valeurs successives : $s = ${s0}${tr.map((i) => ` \\to ${run(from, i + 1).s}`).join('')}$.`,
        `À la fin, $s = ${s}$.`,
      ],
      expected: `$${s}$`,
      key: `fo:${s0}:${a}:${b}:${body}`,
      data: { kind: 'gen', s0, from, to: b, body: kind, k },
    };
  },
};

// ------------------------------------------------------------------ boucle while
const boucleWhile: Generator = {
  id: 'c18-while',
  title: 'Boucle non bornée while',
  desc: 'Suivre une boucle while jusqu’à ce que la condition devienne fausse : nombre de tours et valeur finale.',
  course: link('s3', '§ 3 Boucle non bornée'),
  example: '\\texttt{while u < 100} : \\text{on s’arrête dès que } u \\geqslant 100',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const mult = rng.chance(0.5);
      const u0 = rng.int(1, 9), r = mult ? rng.pick([2, 3]) : rng.int(3, 15);
      const M = rng.int(20, 200);
      const op = rng.pick(['<', '<=']);
      let u = u0, n = 0; const tr: number[] = [u0];
      while (op === '<' ? u < M : u <= M) { u = mult ? u * r : u + r; n++; tr.push(u); if (n > 30) break; }
      if (n < 2 || n > 9) continue;
      const ms: Mistake[] = [];
      const prev = tr[tr.length - 2];
      ms.push({ on: 'nums', values: [q(n - 1), q(prev)], msg: `On s’arrête quand la condition est **fausse** : avec $u = ${prev}$, \`u ${op} ${M}\` est encore vraie, donc on fait un tour de plus.` });
      if (!ms.some((m) => m.on === 'nums' && eq(m.values[0], q(n + 1)))) ms.push({ on: 'nums', values: [q(n + 1), q(mult ? u * r : u + r)], msg: `Avec $u = ${u}$, la condition \`u ${op} ${M}\` est fausse : la boucle s’arrête, il n’y a pas de tour supplémentaire.` });
      const upd = mult ? `u = ${r} * u` : `u = u + ${r}`;
      return {
        title: 'Boucle while',
        statement: 'Quelles sont les valeurs de `n` et de `u` à la fin de ce programme ?',
        code: [`u = ${u0}`, 'n = 0', `while u ${op} ${M}:`, `${IND}${upd}`, `${IND}n = n + 1`].join('\n'),
        answer: { kind: 'nums', layout: 'row', fields: [{ label: '`n` :', expect: q(n) }, { label: '`u` :', expect: q(u) }], attempts: 2 },
        mistakes: ms,
        hint: `Avant chaque tour, on teste \`u ${op} ${M}\`. Dresse un tableau des valeurs de \`n\` et \`u\` tour par tour.`,
        solution: [
          `Valeurs successives de $u$ : ${tr.map((x) => `$${x}$`).join(', ')}.`,
          `Pour $u = ${prev}$, la condition est vraie ; pour $u = ${u}$, \`u ${op} ${M}\` est fausse : la boucle s’arrête après $${n}$ tours.`,
          `À la fin : $n = ${n}$ et $u = ${u}$.`,
        ],
        expected: `$n = ${n}$, $u = ${u}$`,
        key: `wh:${u0}:${r}:${mult}:${M}:${op}`,
        data: { kind: 'gen', u0, r, mult, M, op },
      };
    }
  },
};

// ------------------------------------------------------------------ compléter
const completer: Generator = {
  id: 'c18-completer',
  title: 'Compléter un programme',
  desc: 'Choisir ce qui manque : bornes de range, test de parité, condition d’arrêt, == ou =.',
  course: link('s6', '§ 6 Lire, compléter, corriger'),
  example: '\\texttt{range(1, n + 1)} : 1, 2, \\ldots, n',
  generate(rng: Rng): ExerciseBody {
    const form = rng.int(0, 3);
    const k = rng.int(2, 9), M = rng.pick([64, 128, 256, 512, 1024]);
    const p = rng.pick(['n', 'm', 'N']);
    let statement: string, code: string, good: string, wrong: { o: string; msg: string }[], sol: string[];
    if (form === 0) {
      const f = rng.pick(['i', `${k} * i`, 'i * i']);
      const tex = f === 'i' ? 'i' : f === 'i * i' ? 'i^2' : `${k}i`;
      statement = `La fonction doit renvoyer la somme des $${tex}$ pour $i$ allant de $1$ à $${p}$ (inclus). Que faut-il écrire à la place de \`...\` ?`;
      code = [`def somme(${p}):`, `${IND}s = 0`, `${IND}for i in range(...):`, `${IND}${IND}s = s + ${f}`, `${IND}return s`].join('\n');
      good = `\`1, ${p} + 1\``;
      wrong = [{ o: `\`${p}\``, msg: `\`range(${p})\` donne $0, 1, \\ldots, ${p} - 1$ : il manque $${p}$.` }, { o: `\`1, ${p}\``, msg: `\`range(1, ${p})\` s’arrête à $${p} - 1$ : la borne de droite est **exclue**.` }, { o: `\`0, ${p}\``, msg: `\`range(0, ${p})\` donne $0, \\ldots, ${p} - 1$ : il manque $${p}$.` }];
      sol = [`Il faut que $i$ prenne les valeurs $1, 2, \\ldots, ${p}$.`, `\`range(1, ${p} + 1)\` commence à $1$ et s’arrête juste avant $${p} + 1$, donc à $${p}$.`];
    } else if (form === 1) {
      const r = rng.pick([0, 1]);
      statement = `La fonction doit renvoyer \`True\` si l’entier \`${p}\` est ${r === 0 ? 'pair' : 'impair'}, \`False\` sinon. Que faut-il écrire à la place de \`...\` ?`;
      code = [`def test(${p}):`, `${IND}return ${p} % 2 == ...`].join('\n');
      good = `\`${r}\``;
      wrong = [{ o: `\`${1 - r}\``, msg: `\`${p} % 2\` est le **reste** de la division par $2$ : il vaut $0$ pour un nombre pair, $1$ pour un nombre impair.` }, { o: '`2`', msg: 'Le reste d’une division par $2$ vaut $0$ ou $1$, jamais $2$.' }, { o: `\`${p}\``, msg: `\`${p} % 2 == ${p}\` compare le reste à \`${p}\` lui-même : ce n’est pas un test de parité.` }];
      sol = [`\`${p} % 2\` est le reste de la division euclidienne de \`${p}\` par $2$.`, `Un entier est ${r === 0 ? 'pair' : 'impair'} si ce reste vaut $${r}$.`];
    } else if (form === 2) {
      statement = `La fonction doit renvoyer le plus petit entier \`n\` tel que $2^n > ${M}$. Quelle condition faut-il écrire à la place de \`...\` ?`;
      code = ['def seuil():', `${IND}n = 0`, `${IND}while ...:`, `${IND}${IND}n = n + 1`, `${IND}return n`].join('\n');
      good = `\`2**n <= ${M}\``;
      const e = Math.log2(M);
      wrong = [{ o: `\`2**n > ${M}\``, msg: 'La boucle tourne **tant que** la condition est vraie : on continue tant que le seuil n’est **pas** dépassé.' }, { o: `\`2**n < ${M}\``, msg: `Pour $n = ${e}$, $2^n = ${M}$ : la boucle s’arrêterait alors que $2^{${e}} > ${M}$ est faux.` }, { o: `\`2**n == ${M}\``, msg: 'Avec `==`, la boucle s’arrête dès le premier tour (au départ $2^0 = 1$).' }];
      sol = [`On continue tant que $2^n \\leqslant ${M}$ ; on s’arrête au premier $n$ tel que $2^n > ${M}$.`, `Ici, $2^{${e}} = ${M}$ n’est pas strictement supérieur à $${M}$ : la condition doit être \`2**n <= ${M}\`, et la fonction renvoie $${e + 1}$.`];
    } else {
      statement = `La fonction doit renvoyer \`"gagné"\` si \`x\` vaut $${k}$, \`"perdu"\` sinon. Que faut-il écrire à la place de \`...\` ?`;
      code = ['def jeu(x):', `${IND}if x ... ${k}:`, `${IND}${IND}return "gagné"`, `${IND}return "perdu"`].join('\n');
      good = '`==`';
      wrong = [{ o: '`=`', msg: '`=` est l’**affectation** (ranger une valeur) ; pour tester une égalité, on écrit `==`.' }, { o: '`!=`', msg: '`!=` signifie « différent de » : la fonction renverrait "gagné" pour toutes les autres valeurs.' }, { o: '`>=`', msg: `\`>=\` accepterait aussi les valeurs supérieures à $${k}$.` }];
      sol = ['Dans une condition, on teste une égalité avec `==`.', '`=` sert seulement à affecter une valeur à une variable.'];
    }
    const { answer, mistakes } = mcq(rng, good, wrong);
    return {
      title: 'Compléter un programme',
      statement,
      code,
      answer,
      mistakes,
      hint: ['`range(a, b)` va de $a$ inclus à $b$ **exclu**.', '`n % 2` est le reste de la division de `n` par $2$.', 'Une boucle `while` tourne **tant que** la condition est vraie.', '`=` affecte, `==` compare.'][form],
      solution: sol,
      expected: good,
      key: `cp:${form}:${k}:${M}:${p}:${code.length}`,
      data: { kind: 'gen', form, good },
    };
  },
};

// ------------------------------------------------------------------ ordonner
const ordonner: Generator = {
  id: 'c18-ordonner',
  title: 'Remettre un programme dans l’ordre',
  desc: 'Ranger les lignes d’une fonction : initialisation avant la boucle, corps indenté, return à la fin.',
  course: link('s4', '§ 4 Fonctions'),
  example: '\\text{initialiser, boucler, renvoyer}',
  generate(rng: Rng): ExerciseBody {
    const k = rng.int(2, 9);
    const form = rng.int(0, 2);
    let lines: string[], what: string;
    if (form === 0) {
      what = `renvoie le nombre de multiples de $${k}$ compris entre $1$ et $n$`;
      lines = ['def compte(n):', `${IND}c = 0`, `${IND}for i in range(1, n + 1):`, `${IND}${IND}if i % ${k} == 0:`, `${IND}${IND}${IND}c = c + 1`, `${IND}return c`];
    } else if (form === 1) {
      const f = rng.pick(['i', 'i * i', `${k} * i + 1`, `${k} * i`]);
      what = `renvoie la somme des $${f === 'i' ? 'i' : f === 'i * i' ? 'i^2' : f.endsWith('+ 1') ? `${k}i + 1` : `${k}i`}$ pour $i$ allant de $1$ à $n$`;
      lines = ['def somme(n):', `${IND}s = 0`, `${IND}for i in range(1, n + 1):`, `${IND}${IND}s = s + ${f}`, `${IND}return s`];
    } else {
      what = `renvoie le plus petit entier $n$ tel que $${k}^n > M$`;
      lines = ['def seuil(M):', `${IND}n = 0`, `${IND}while ${k}**n <= M:`, `${IND}${IND}n = n + 1`, `${IND}return n`];
    }
    const n = lines.length;
    const id = Array.from({ length: n }, (_, i) => i);
    let perm = rng.shuffle(id);
    while (perm.every((p, i) => p === i)) perm = rng.shuffle(id);
    const items = perm.map((i) => `\`${lines[i]}\``);
    const order = id.map((i) => perm.indexOf(i));
    const asItems = (seq: number[]) => seq.map((l) => order[l]);
    const mistakes: Mistake[] = [
      // initialisation (ligne 1) placée juste après l’en-tête de boucle (ligne 2)
      { on: 'order', order: asItems([0, 2, 1, ...id.slice(3)]), msg: 'L’initialisation doit être faite **avant** la boucle : placée dedans, la variable serait remise à zéro à chaque tour.' },
      // return placé juste après l’en-tête de boucle
      { on: 'order', order: asItems([0, 1, 2, n - 1, ...id.slice(3, n - 1)]), msg: '`return` termine immédiatement la fonction : il doit venir **après** la boucle, une fois le calcul fini.' },
    ];
    return {
      title: 'Remettre dans l’ordre',
      statement: `Les lignes d’une fonction Python qui ${what} ont été mélangées (l’indentation est conservée). Remettre les lignes dans l’ordre.`,
      answer: { kind: 'order', items, order, first: 'première ligne', last: 'dernière ligne', attempts: 2 },
      mistakes,
      hint: 'D’abord la ligne `def`, puis l’initialisation, puis la boucle et son corps (plus indenté), enfin `return`.',
      solution: [`Ordre : ${lines.map((l) => `\`${l.trim()}\``).join(' ; ')}.`, 'On initialise avant la boucle, le corps de la boucle est indenté sous elle, et `return` vient à la fin, hors de la boucle.'],
      expected: lines.map((l) => `\`${l.trim()}\``).join(' ; '),
      key: `or:${lines.join('|')}:${perm.join('')}`,
      data: { kind: 'gen', lines },
    };
  },
};

export const ch18: ChapterPractice = {
  slug: CH,
  title: 'Algorithmique et Python',
  generators: [affectations, conditionnelle, boucleFor, boucleWhile, completer, ordonner, hasard, machine],
};
