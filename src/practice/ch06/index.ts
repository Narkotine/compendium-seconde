/** Générateurs du chapitre 06 — Vecteurs (sans coordonnées) : quadrillage, Chasles, colinéarité. */
import { q, eq, divQ, texQ, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { Fig } from '../engine/svg';
import { linkTo, mcq, tf } from '../gen/util';

const CH = '06-vecteurs';
const link = linkTo(CH);
const V = (s: string) => `\\overrightarrow{${s}}`;
type Pt = [number, number];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T'];

/** Points nommés sur un quadrillage 0..W × 0..H, deux à deux distincts. */
function lattice(rng: Rng, n: number, W = 10, H = 7, avoid: Pt[] = []): Pt[] {
  const pts: Pt[] = [...avoid];
  const out: Pt[] = [];
  for (let k = 0; k < 400 && out.length < n; k++) {
    const p: Pt = [rng.int(0, W), rng.int(0, H)];
    if (pts.some((x) => x[0] === p[0] && x[1] === p[1])) continue;
    pts.push(p); out.push(p);
  }
  return out;
}
const inBox = (p: Pt, W = 10, H = 7) => p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H;
const same = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1];
function gridFig(title: string, pts: { p: Pt; name: string }[]) {
  const f = new Fig({ xmin: -0.5, xmax: 10.5, ymin: -0.5, ymax: 7.5, unit: 28, bare: true, grid: false, title });
  // quadrillage aligné sur les entiers
  const g: string[] = [];
  for (let x = 0; x <= 10; x++) g.push(`M${f.X(x)} ${f.Y(-0.5)}V${f.Y(7.5)}`);
  for (let y = 0; y <= 7; y++) g.push(`M${f.X(-0.5)} ${f.Y(y)}H${f.X(10.5)}`);
  f.add(`<path class="fg-grid" d="${g.join('')}"/>`);
  for (const { p, name } of pts) f.point(p[0], p[1], name, p[1] >= 7 ? 'se' : 'ne');
  return f;
}

// ------------------------------------------------------------------ translation
const translation: Generator = {
  id: 'c06-translation',
  title: 'Image par une translation',
  desc: 'Sur un quadrillage, trouver l’image d’un point par la translation de vecteur AB.',
  course: link('s1-1', '§ 1.1 Le vecteur d’une translation'),
  example: 'C \\mapsto D \\text{ tel que } ABDC \\text{ est un parallélogramme}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const [A, B, C] = lattice(rng, 3);
      const u: Pt = [B[0] - A[0], B[1] - A[1]];
      if (Math.abs(u[0]) + Math.abs(u[1]) < 2 || u[0] === 0 && u[1] === 0) continue;
      const D: Pt = [C[0] + u[0], C[1] + u[1]];
      const Dop: Pt = [C[0] - u[0], C[1] - u[1]];
      const Dsw: Pt = [C[0] + u[1], C[1] + u[0]];
      const Dba: Pt = [B[0] + u[0], B[1] + u[1]];
      const cands = [D, Dop, Dsw, Dba];
      if (!cands.every((p) => inBox(p))) continue;
      const all = [A, B, C, ...cands];
      if (all.some((p, i) => all.findIndex((x) => same(x, p)) !== i)) continue;
      const names = rng.shuffle(LETTERS.slice(4, 12)).slice(0, 4);
      const [nA, nB, nC] = rng.shuffle(['A', 'B', 'C', 'D']).slice(0, 3).sort();
      const labeled = cands.map((p, i) => ({ p, name: names[i] }));
      const f = gridFig('Quadrillage avec des points nommés', [{ p: A, name: nA }, { p: B, name: nB }, { p: C, name: nC }, ...rng.shuffle(labeled)]);
      f.vector(A[0], A[1], B[0], B[1], undefined, 'fg-vec2');
      const msgs = [
        '',
        `Tu as appliqué le vecteur $${V(nB + nA)}$, l’opposé : on part de $${nC}$ et on se déplace **comme** de $${nA}$ vers $${nB}$.`,
        `Compte les carreaux dans le bon ordre : d’abord le déplacement horizontal de $${nA}$ à $${nB}$, puis le vertical.`,
        `On part de $${nC}$, pas de $${nB}$ : l’image de $${nC}$ est le point $M$ tel que $${V(nC + 'M')} = ${V(nA + nB)}$.`,
      ];
      const { answer, mistakes } = mcq(rng, `$${names[0]}$`, [1, 2, 3].map((i) => ({ o: `$${names[i]}$`, msg: msgs[i] })), { order: [...names].sort().map((x) => `$${x}$`) });
      return {
        title: 'Translation',
        statement: `Quelle est l’image du point $${nC}$ par la translation de vecteur $${V(nA + nB)}$ ?`,
        figure: f.render(),
        answer,
        mistakes,
        hint: `Compte le déplacement de $${nA}$ à $${nB}$ sur le quadrillage (carreaux vers la droite ou la gauche, puis vers le haut ou le bas), et applique le même déplacement à partir de $${nC}$.`,
        solution: [
          `De $${nA}$ à $${nB}$, on se déplace de $${Math.abs(u[0])}$ carreau${Math.abs(u[0]) > 1 ? 'x' : ''} vers la ${u[0] >= 0 ? 'droite' : 'gauche'} et de $${Math.abs(u[1])}$ vers le ${u[1] >= 0 ? 'haut' : 'bas'}.`,
          `On applique le même déplacement à partir de $${nC}$ : on arrive en $${names[0]}$.`,
          `Donc $${V(nC + names[0])} = ${V(nA + nB)}$ et $${nA}${nB}${names[0]}${nC}$ est un parallélogramme (éventuellement aplati).`,
        ],
        expected: `$${names[0]}$`,
        key: `tr:${A}:${B}:${C}`,
        data: { kind: 'gen', A, B, C, pts: Object.fromEntries(labeled.map((l) => [l.name, l.p])), answer: names[0] },
      };
    }
  },
};

// ------------------------------------------------------------------ égalité de vecteurs
const egalite: Generator = {
  id: 'c06-egalite',
  title: 'Vecteurs égaux',
  desc: 'Reconnaître sur un quadrillage le vecteur égal à un vecteur donné (même direction, sens, longueur).',
  course: link('s1-2', '§ 1.2 Égalité de deux vecteurs'),
  example: '\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD \\text{ parallélogramme}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const [A, B, C] = lattice(rng, 3);
      const u: Pt = [B[0] - A[0], B[1] - A[1]];
      if (Math.abs(u[0]) < 1 || Math.abs(u[1]) < 1 || Math.abs(u[0]) === Math.abs(u[1])) continue;
      const D: Pt = [C[0] + u[0], C[1] + u[1]];
      const E: Pt = [C[0] - u[1] * Math.sign(u[0]) * 0 + u[1], C[1] + u[0]]; // même longueur, autre direction
      const F: Pt = [C[0] + u[0], C[1] - u[1]];
      if (![D, E, F].every((p) => inBox(p))) continue;
      const all = [A, B, C, D, E, F];
      if (all.some((p, i) => all.findIndex((x) => same(x, p)) !== i)) continue;
      const nm = rng.shuffle(LETTERS.slice(0, 10)).slice(0, 6);
      const [nA, nB, nC, nD, nE, nF] = nm;
      const f = gridFig('Quadrillage avec des points nommés', all.map((p, i) => ({ p, name: nm[i] })));
      const ok = `$${V(nC + nD)}$`;
      const { answer, mistakes } = mcq(rng, ok, [
        { o: `$${V(nD + nC)}$`, msg: `$${V(nD + nC)}$ a la même direction et la même longueur, mais le **sens** est opposé : c’est $-${V(nA + nB)}$.` },
        { o: `$${V(nC + nE)}$`, msg: 'Même longueur, mais pas la même direction : deux vecteurs égaux ont les mêmes déplacements horizontal et vertical.' },
        { o: `$${V(nC + nF)}$`, msg: 'Le déplacement vertical n’est pas le bon (il est inversé) : compte les carreaux dans chaque direction.' },
      ]);
      return {
        title: 'Égalité de vecteurs',
        statement: `Parmi les vecteurs proposés, lequel est égal à $${V(nA + nB)}$ ?`,
        figure: f.render(),
        answer,
        mistakes,
        hint: `Deux vecteurs sont égaux s’ils ont même direction, même sens et même longueur : sur le quadrillage, le même déplacement (horizontal puis vertical). Compte celui de $${nA}$ vers $${nB}$.`,
        solution: [
          `De $${nA}$ à $${nB}$ : $${Math.abs(u[0])}$ carreau${Math.abs(u[0]) > 1 ? 'x' : ''} vers la ${u[0] > 0 ? 'droite' : 'gauche'}, $${Math.abs(u[1])}$ vers le ${u[1] > 0 ? 'haut' : 'bas'}.`,
          `De $${nC}$ à $${nD}$, on retrouve exactement ce déplacement : $${V(nA + nB)} = ${V(nC + nD)}$.`,
          `Conséquence : $${nA}${nB}${nD}${nC}$ est un parallélogramme.`,
        ],
        expected: ok,
        key: `eg:${A}:${B}:${C}`,
        data: { kind: 'gen', P: Object.fromEntries(all.map((p, i) => [nm[i], p])), u: [nA, nB], answer: [nC, nD] },
      };
    }
  },
};

// ------------------------------------------------------------------ Chasles
const chasles: Generator = {
  id: 'c06-chasles',
  title: 'Relation de Chasles',
  desc: 'Simplifier une somme ou une différence de vecteurs avec la relation de Chasles.',
  course: link('s2-1', '§ 2.1 Relation de Chasles'),
  example: '\\overrightarrow{AB} + \\overrightarrow{CA} = \\overrightarrow{CB}',
  generate(rng: Rng): ExerciseBody {
    const [a, b, c, d] = rng.shuffle(LETTERS.slice(0, 12)).slice(0, 4);
    const t = rng.int(0, 5);
    let tex: string, res: string, steps: string[], wrong: { o: string; msg: string }[];
    const zero = '\\overrightarrow{0}';
    if (t === 0) {
      tex = `${V(a + b)} + ${V(b + c)}`; res = a + c;
      steps = [`L’extrémité du premier vecteur est l’origine du second : Chasles s’applique directement.`, `$${tex} = ${V(a + c)}$.`];
      wrong = [{ o: V(c + a), msg: 'On va de la première lettre à la dernière : de ' + a + ' à ' + c + '.' }, { o: V(b + b), msg: 'Les lettres du milieu (identiques) disparaissent : il reste la première et la dernière.' }];
    } else if (t === 1) {
      tex = `${V(a + b)} + ${V(c + a)}`; res = c + b;
      steps = [`On change l’ordre de la somme : $${tex} = ${V(c + a)} + ${V(a + b)}$.`, `Chasles : $${V(c + a)} + ${V(a + b)} = ${V(c + b)}$.`];
      wrong = [{ o: V(b + c), msg: `Réordonne d’abord : $${V(c + a)} + ${V(a + b)}$, puis lis de la première à la dernière lettre.` }, { o: V(a + a), msg: 'Chasles ne s’applique que si l’extrémité du premier est l’origine du second : change l’ordre des termes.' }];
    } else if (t === 2) {
      tex = `${V(a + b)} - ${V(a + c)}`; res = c + b;
      steps = [`Soustraire un vecteur, c’est ajouter son opposé : $-${V(a + c)} = ${V(c + a)}$.`, `$${tex} = ${V(c + a)} + ${V(a + b)} = ${V(c + b)}$.`];
      wrong = [{ o: V(b + c), msg: `$-${V(a + c)} = ${V(c + a)}$ ; puis $${V(c + a)} + ${V(a + b)} = ${V(c + b)}$ : attention au sens.` }, { o: V(a + a) === '' ? zero : zero, msg: 'Les deux vecteurs ont la même origine mais pas la même extrémité : la différence n’est pas nulle.' }];
    } else if (t === 3) {
      tex = `${V(a + b)} + ${V(b + c)} + ${V(c + d)}`; res = a + d;
      steps = [`On enchaîne : $${V(a + b)} + ${V(b + c)} = ${V(a + c)}$.`, `Puis $${V(a + c)} + ${V(c + d)} = ${V(a + d)}$.`];
      wrong = [{ o: V(d + a), msg: 'On va de la toute première lettre à la toute dernière.' }, { o: V(a + c), msg: 'Tu as oublié le dernier vecteur.' }];
    } else if (t === 4) {
      tex = `${V(a + b)} + ${V(b + c)} + ${V(c + a)}`; res = '0';
      steps = [`$${V(a + b)} + ${V(b + c)} = ${V(a + c)}$.`, `Puis $${V(a + c)} + ${V(c + a)} = ${V(a + a)} = ${zero}$ : on revient au point de départ.`];
      wrong = [{ o: V(a + c), msg: 'Après $' + V(a + c) + '$, il reste $' + V(c + a) + '$ : on revient en ' + a + '.' }, { o: V(c + a), msg: 'Additionne les trois : le chemin part de ' + a + ' et y revient.' }];
    } else {
      tex = `${V(d + a)} + ${V(a + b)} - ${V(d + b)}`; res = '0';
      steps = [`$${V(d + a)} + ${V(a + b)} = ${V(d + b)}$ (Chasles).`, `Donc $${tex} = ${V(d + b)} - ${V(d + b)} = ${zero}$.`];
      wrong = [{ o: V(d + b), msg: `$${V(d + a)} + ${V(a + b)} = ${V(d + b)}$, et il faut encore soustraire $${V(d + b)}$.` }, { o: `2${V(d + b)}`, msg: 'On **soustrait** le dernier vecteur : le résultat est nul.' }];
    }
    const good = res === '0' ? zero : V(res);
    const distract = [...wrong, { o: V(b + d === res ? a + d : b + d), msg: 'Relis les lettres : Chasles relie l’extrémité d’un vecteur à l’origine du suivant.' }];
    const { answer, mistakes } = mcq(rng, `$${good}$`, distract.filter((w) => w.o !== good).map((w) => ({ o: `$${w.o}$`, msg: w.msg })));
    return {
      title: 'Chasles',
      statement: 'Simplifier l’expression vectorielle.',
      display: tex,
      answer,
      mistakes,
      hint: 'Relation de Chasles : $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$. On peut changer l’ordre d’une somme, et $-\\overrightarrow{AB} = \\overrightarrow{BA}$.',
      solution: steps,
      expected: `$${tex} = ${good}$`,
      key: `ch:${t}:${a}${b}${c}${d}`,
      data: { kind: 'gen', tex, res },
    };
  },
};

// ------------------------------------------------------------------ décomposer
const decomposer: Generator = {
  id: 'c06-decomposer',
  title: 'Décomposer un vecteur',
  desc: 'Sur un quadrillage, écrire w = x u + y v avec u et v non colinéaires.',
  course: link('s4', '§ 4 Décomposer un vecteur selon deux vecteurs non colinéaires'),
  example: '\\vec w = 2\\vec u - \\vec v',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const u: Pt = rng.pick([[2, 0], [1, 1], [0, 2], [2, 1], [1, 2], [1, 0], [0, 1], [-1, 1], [1, -1]] as Pt[]);
      const v: Pt = rng.pick([[0, 1], [1, 0], [1, 2], [-1, 1], [2, -1], [1, -1], [0, 2], [-1, 2]] as Pt[]);
      if (u[0] * v[1] - u[1] * v[0] === 0) continue;
      const x = rng.signed(1, 3), y = rng.int(-3, 3);
      const w: Pt = [x * u[0] + y * v[0], x * u[1] + y * v[1]];
      if (Math.abs(w[0]) > 7 || Math.abs(w[1]) > 5 || (w[0] === 0 && w[1] === 0)) continue;
      const f = new Fig({ xmin: -0.5, xmax: 12.5, ymin: -0.5, ymax: 6.5, unit: 26, bare: true, grid: false, title: 'Vecteurs u, v et w sur un quadrillage' });
      const g: string[] = [];
      for (let k = 0; k <= 12; k++) g.push(`M${f.X(k)} ${f.Y(-0.5)}V${f.Y(6.5)}`);
      for (let k = 0; k <= 6; k++) g.push(`M${f.X(-0.5)} ${f.Y(k)}H${f.X(12.5)}`);
      f.add(`<path class="fg-grid" d="${g.join('')}"/>`);
      const ou: Pt = [1 + Math.max(0, -u[0]), 4 + Math.max(0, -u[1])], ov: Pt = [1 + Math.max(0, -v[0]), Math.max(0, -v[1])];
      let ow: Pt | null = null;
      for (let oy = 0; oy <= 6 && !ow; oy++) for (let ox = 5; ox <= 12 && !ow; ox++) if (inBox([ox + w[0], oy + w[1]] as Pt, 12, 6) && ox + w[0] >= 5) ow = [ox, oy];
      if (!ow) continue;
      f.vector(ou[0], ou[1], ou[0] + u[0], ou[1] + u[1], 'u', 'fg-vec');
      f.vector(ov[0], ov[1], ov[0] + v[0], ov[1] + v[1], 'v', 'fg-vec2');
      f.vector(ow[0], ow[1], ow[0] + w[0], ow[1] + w[1], 'w', 'fg-vec3');
      const mistakes: Mistake[] = [];
      if (x !== y) mistakes.push({ on: 'nums', values: [q(y), q(x)], msg: 'Tu as échangé les deux coefficients : $x$ va devant $\\vec u$ et $y$ devant $\\vec v$.' });
      if (y !== 0) mistakes.push({ on: 'nums', values: [q(x), q(-y)], msg: 'Le signe du coefficient de $\\vec v$ est faux : regarde si on suit $\\vec v$ dans son sens ou dans le sens contraire.' });
      const comb = `${x === 1 ? '' : x === -1 ? '-' : x}\\vec u${y === 0 ? '' : y > 0 ? ` + ${y === 1 ? '' : y}\\vec v` : ` - ${y === -1 ? '' : -y}\\vec v`}`;
      return {
        title: 'Décomposer un vecteur',
        statement: 'Sur le quadrillage, trouver les réels $x$ et $y$ tels que $\\vec w = x\\vec u + y\\vec v$.',
        figure: f.render(),
        answer: { kind: 'nums', fields: [{ label: '$x =$', expect: q(x) }, { label: '$y =$', expect: q(y) }], layout: 'row', attempts: 2 },
        mistakes,
        hint: 'Pars de l’origine de $\\vec w$ et cherche un chemin vers son extrémité en ne faisant que des pas $\\vec u$ (ou $-\\vec u$) puis des pas $\\vec v$ (ou $-\\vec v$). Compte les pas.',
        solution: [
          `$\\vec u$ correspond au déplacement $(${u[0]}\\,;${u[1]})$ en carreaux, $\\vec v$ à $(${v[0]}\\,;${v[1]})$ et $\\vec w$ à $(${w[0]}\\,;${w[1]})$.`,
          `$${x}\\times(${u[0]}\\,;${u[1]}) + ${y < 0 ? `(${y})` : y}\\times(${v[0]}\\,;${v[1]}) = (${w[0]}\\,;${w[1]})$ : en faisant $${x}$ pas $\\vec u$ puis $${y}$ pas $\\vec v$, on arrive bien au bout de $\\vec w$.`,
          `Donc $\\vec w = ${comb}$, soit $x = ${x}$ et $y = ${y}$.`,
        ],
        expected: `$\\vec w = ${comb}$`,
        key: `dc:${u}:${v}:${x}:${y}`,
        data: { kind: 'gen', u, v, w },
      };
    }
  },
};

// ------------------------------------------------------------------ colinéarité
const colineaire: Generator = {
  id: 'c06-colineaire',
  title: 'Vecteurs colinéaires',
  desc: 'Trouver le réel k tel que v = k u, les vecteurs étant écrits avec deux vecteurs de base.',
  course: link('s3-2', '§ 3.2 Vecteurs colinéaires'),
  example: '\\vec v = -6\\vec\\imath + 4\\vec\\jmath = -2(3\\vec\\imath - 2\\vec\\jmath)',
  generate(rng: Rng): ExerciseBody {
    const a = rng.signed(1, 6), b = rng.signed(1, 6);
    const k: Q = rng.chance(0.7) ? q(rng.signed(2, 5)) : q(rng.signed(1, 5), rng.pick([2, 3]));
    const c = divQ(q(a * k.n), q(k.d)), d = divQ(q(b * k.n), q(k.d));
    if (c.d !== 1 || d.d !== 1 || eq(k, q(1)) || eq(k, q(-1))) return colineaire.generate(rng.fork('k'));
    const vec = (x: number | Q, y: number | Q) => {
      const X = typeof x === 'number' ? q(x) : x, Y = typeof y === 'number' ? q(y) : y;
      const t = (v: Q, s: string, first: boolean) => `${v.n < 0 ? '-' : first ? '' : '+'}${Math.abs(v.n) === 1 && v.d === 1 ? '' : texQ(q(Math.abs(v.n), v.d))}${s}`;
      return `${t(X, '\\vec\\imath', true)} ${t(Y, '\\vec\\jmath', false).replace(/^([+-])/, '$1 ')}`;
    };
    const mistakes: Mistake[] = [{ on: 'num', value: divQ(q(1), k), msg: 'Tu as calculé le rapport à l’envers : on cherche $k$ tel que $\\vec v = k\\vec u$, donc on divise les coefficients de $\\vec v$ par ceux de $\\vec u$.' }];
    return {
      title: 'Colinéarité',
      statement: `Dans une base $(\\vec\\imath, \\vec\\jmath)$, on donne $\\vec u = ${vec(a, b)}$ et $\\vec v = ${vec(c, d)}$. Trouver le réel $k$ tel que $\\vec v = k\\vec u$.`,
      answer: { kind: 'num', label: '$k =$', expect: k, attempts: 2 },
      mistakes: mistakes.filter((m) => m.on === 'num' && !eq(m.value, k)),
      hint: 'Si $\\vec v = k\\vec u$, chaque coefficient de $\\vec v$ est $k$ fois celui de $\\vec u$ : divise le coefficient de $\\vec\\imath$ dans $\\vec v$ par celui dans $\\vec u$, et contrôle avec $\\vec\\jmath$.',
      solution: [
        `Coefficients de $\\vec\\imath$ : $${texQ(c)} = k \\times ${a < 0 ? `(${a})` : a}$, donc $k = ${tf(k)}$.`,
        `Contrôle avec $\\vec\\jmath$ : $${tf(k)} \\times ${b < 0 ? `(${b})` : b} = ${texQ(d)}$ ✓.`,
        `Donc $\\vec v = ${tf(k)}\\,\\vec u$ : les vecteurs sont colinéaires.`,
      ],
      expected: `$k = ${tf(k)}$`,
      key: `col:${a}:${b}:${k.n}/${k.d}`,
      data: { kind: 'gen', a, b, c, d },
    };
  },
};

// ------------------------------------------------------------------ milieu
type St = { tex: (A: string, B: string, I: string, M: string) => string; truth: boolean; why: string };
const MILIEU: St[] = [
  { tex: (A, B, I) => `${V(A + I)} = ${V(I + B)}`, truth: true, why: 'I est au milieu : on va de A à I comme de I à B.' },
  { tex: (A, B, I) => `${V(A + I)} = ${V(B + I)}`, truth: false, why: 'Ces deux vecteurs sont opposés (sens contraires) : $\\overrightarrow{BI} = -\\overrightarrow{AI}$.' },
  { tex: (A, B, I) => `${V(I + A)} + ${V(I + B)} = \\overrightarrow{0}`, truth: true, why: 'Les vecteurs $\\overrightarrow{IA}$ et $\\overrightarrow{IB}$ sont opposés : leur somme est nulle.' },
  { tex: (A, B, I) => `${V(A + B)} = 2${V(A + I)}`, truth: true, why: 'De A à B, on parcourt deux fois le chemin de A à I.' },
  { tex: (A, B, I) => `${V(A + B)} = 2${V(B + I)}`, truth: false, why: '$\\overrightarrow{BI}$ va dans le sens contraire de $\\overrightarrow{AB}$ : $\\overrightarrow{AB} = 2\\overrightarrow{IB} = -2\\overrightarrow{BI}$.' },
  { tex: (A, B, I) => `${V(I + A)} = ${V(I + B)}`, truth: false, why: 'Même longueur, mais sens opposés : ces vecteurs ne sont pas égaux.' },
  { tex: (A, B, I) => `${V(A + I)} = \\dfrac{1}{2}${V(A + B)}`, truth: true, why: 'Le vecteur $\\overrightarrow{AI}$ est la moitié de $\\overrightarrow{AB}$, dans le même sens.' },
  { tex: (A, B, I, M) => `${V(M + A)} + ${V(M + B)} = 2${V(M + I)}`, truth: true, why: 'Pour tout point M : $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI} + \\overrightarrow{IA} + \\overrightarrow{IB} = 2\\overrightarrow{MI}$.' },
  { tex: (A, B, I, M) => `${V(M + A)} + ${V(M + B)} = ${V(M + I)}`, truth: false, why: 'Chasles donne $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$ : il manque le facteur 2.' },
  { tex: (A, B, I) => `${V(B + A)} = 2${V(I + A)}`, truth: true, why: 'De B à A, on parcourt deux fois le chemin de I à A.' },
];
const milieu: Generator = {
  id: 'c06-milieu',
  title: 'Milieu et vecteurs',
  desc: 'Dire si des égalités vectorielles traduisent « I est le milieu de [AB] ».',
  course: link('s5', '§ 5 Caractérisation vectorielle du milieu'),
  example: 'I \\text{ milieu de } [AB] \\iff \\overrightarrow{AI} = \\overrightarrow{IB}',
  generate(rng: Rng): ExerciseBody {
    const [A, B, I, M] = rng.shuffle(['A', 'B', 'C', 'E', 'F', 'K', 'M', 'N', 'P']).slice(0, 4);
    const picks = [...rng.shuffle(MILIEU.filter((s) => s.truth)).slice(0, 2), ...rng.shuffle(MILIEU.filter((s) => !s.truth)).slice(0, rng.int(1, 2))];
    const rows = rng.shuffle(picks).slice(0, 4);
    const map: Record<string, string> = { A, B, I, M };
    const fix = (s: string) => s.replace(/\\overrightarrow\{([ABIM]+)\}/g, (_, g: string) => `\\overrightarrow{${[...g].map((c) => map[c]).join('')}}`).replace(/\b([ABIM])\b/g, (_, c: string) => map[c]);
    const texRows = rows.map((r) => `$${r.tex(A, B, I, M)}$`);
    return {
      title: 'Milieu',
      statement: `$${I}$ est le milieu du segment $[${A}${B}]$ et $${M}$ un point quelconque. Pour chaque égalité, dire si elle est vraie ou fausse.`,
      answer: { kind: 'grid', cols: ['Vrai ou faux ?'], rows: texRows, choices: ['Vrai', 'Faux'], expect: rows.map((r) => [r.truth ? 0 : 1]), rowWhy: rows.map((r) => fix(r.why)), attempts: 2 },
      hint: `Fais un dessin : $${A}$, $${I}$, $${B}$ alignés dans cet ordre, avec $${A}${I} = ${I}${B}$. Compare pour chaque égalité la direction, le **sens** et la longueur.`,
      solution: rows.map((r, i) => `${texRows[i]} : **${r.truth ? 'vrai' : 'faux'}**. ${fix(r.why)}`),
      expected: rows.map((r, i) => `${texRows[i]} ${r.truth ? 'vrai' : 'faux'}`).join(' ; '),
      key: `mil:${A}${B}${I}${M}:${rows.map((r) => MILIEU.indexOf(r)).join(',')}`,
      data: { kind: 'gen', ids: rows.map((r) => MILIEU.indexOf(r)) },
    };
  },
};

export const ch06: ChapterPractice = {
  slug: CH,
  title: 'Vecteurs',
  generators: [translation, egalite, chasles, colineaire, decomposer, milieu],
};
