/** Générateurs du chapitre 18 — Algorithmique et Python : affectations, conditions, boucles, compléter, ordonner. */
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
  title: 'Instruction conditionnelle',
  desc: 'Trouver la branche exécutée (if / elif / else), y compris aux valeurs frontières.',
  course: link('s2', '§ 2 Instruction conditionnelle'),
  example: '\\texttt{elif} \\text{ n’est examiné que si les conditions précédentes sont fausses}',
  generate(rng: Rng): ExerciseBody {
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
  generators: [affectations, conditionnelle, boucleFor, boucleWhile, completer, ordonner],
};
