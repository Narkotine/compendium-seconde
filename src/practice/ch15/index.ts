/** Générateurs du chapitre 15 — Tableaux croisés : variables qualitatives, effectifs, fréquences marginales et conditionnelles. */
import { q, eq, mul, divQ, texQ, isDecimal, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { linkTo, mcq, pct, texTable } from '../gen/util';
import { stackSvg } from '../engine/svg';

const CH = '15-tableaux-croises';
const link = linkTo(CH);
const T = (v: Q | number) => texQ(typeof v === 'number' ? q(v) : v);
const H = q(100);
const de = (w: string) => (/^[aeéèiouy]/i.test(w) ? `d’${w}` : `de ${w}`);
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
/** Pourcentage « propre » : décimal avec au plus deux chiffres après la virgule. */
const nicePct = (a: number, b: number) => { const p = divQ(mul(q(a), H), q(b)); return isDecimal(p) && p.d <= 4 ? p : null; };
function addNum(ms: Mistake[], good: Q, v: Q | null, msg: string) {
  if (v && isDecimal(v) && !eq(v, good) && !ms.some((m) => m.on === 'num' && eq(m.value, v))) ms.push({ on: 'num', value: v, msg });
}

interface Mod { label: string; L: string; vp: string; np: string }
interface Ctx { pop: string; corner: string; rows: Mod[]; cols: Mod[] }
const CTX: Ctx[] = [
  {
    pop: 'élèves', corner: 'Niveau, transport',
    rows: [{ label: 'Seconde', L: 'S', vp: 'sont en seconde', np: 'élèves de seconde' }, { label: 'Première', L: 'P', vp: 'sont en première', np: 'élèves de première' }, { label: 'Terminale', L: 'T', vp: 'sont en terminale', np: 'élèves de terminale' }],
    cols: [{ label: 'Bus', L: 'B', vp: 'viennent en bus', np: 'élèves venant en bus' }, { label: 'Vélo', L: 'V', vp: 'viennent à vélo', np: 'élèves venant à vélo' }, { label: 'À pied', L: 'M', vp: 'viennent à pied', np: 'élèves venant à pied' }],
  },
  {
    pop: 'élèves', corner: 'Élève, régime',
    rows: [{ label: 'Fille', L: 'F', vp: 'sont des filles', np: 'filles' }, { label: 'Garçon', L: 'G', vp: 'sont des garçons', np: 'garçons' }],
    cols: [{ label: 'Externe', L: 'E', vp: 'sont externes', np: 'externes' }, { label: 'Demi-pens.', L: 'D', vp: 'sont demi-pensionnaires', np: 'demi-pensionnaires' }, { label: 'Interne', L: 'I', vp: 'sont internes', np: 'internes' }],
  },
  {
    pop: 'clients', corner: 'Âge, carte',
    rows: [{ label: 'Moins de 30 ans', L: 'J', vp: 'ont moins de 30 ans', np: 'clients de moins de 30 ans' }, { label: '30 ans et plus', L: 'A', vp: 'ont 30 ans ou plus', np: 'clients de 30 ans et plus' }],
    cols: [{ label: 'Carte', L: 'C', vp: 'ont une carte de fidélité', np: 'clients ayant une carte de fidélité' }, { label: 'Sans carte', L: 'K', vp: 'n’ont pas de carte de fidélité', np: 'clients sans carte de fidélité' }],
  },
  {
    pop: 'personnes', corner: 'Sport, sommeil',
    rows: [{ label: 'Sportif', L: 'S', vp: 'font du sport chaque semaine', np: 'personnes sportives' }, { label: 'Non sportif', L: 'N', vp: 'ne font pas de sport', np: 'personnes non sportives' }],
    cols: [{ label: 'Dort bien', L: 'D', vp: 'dorment bien', np: 'personnes qui dorment bien' }, { label: 'Dort mal', L: 'R', vp: 'dorment mal', np: 'personnes qui dorment mal' }],
  },
];
const ROWT = [20, 25, 40, 50, 60, 75, 80, 100, 120, 125, 150, 200, 250];

/** Tableau croisé aléatoire (lignes de totaux ronds). */
function makeTable(rng: Rng, c: Ctx) {
  const tot = c.rows.map(() => rng.pick(ROWT));
  const cells = tot.map((t) => {
    const k = c.cols.length;
    for (;;) {
      const cuts = Array.from({ length: k - 1 }, () => rng.int(1, t - 1)).sort((a, b) => a - b);
      const v = [...cuts, t].map((x, i) => x - (i ? cuts[i - 1] : 0));
      if (v.every((x) => x >= 2)) return v;
    }
  });
  const colT = c.cols.map((_, j) => sum(cells.map((r) => r[j])));
  return { cells, tot, colT, N: sum(tot) };
}
type Tab = ReturnType<typeof makeTable>;
function tableTex(c: Ctx, t: Tab, hide?: (i: number, j: number) => string | null) {
  const cell = (i: number, j: number, v: number) => hide?.(i, j) ?? String(v);
  const R = c.rows.length, K = c.cols.length;
  return texTable(['', ...c.cols.map((m) => `\\text{${m.label}}`), '\\text{Total}'], [
    ...c.rows.map((m, i) => [`\\text{${m.label}}`, ...t.cells[i].map((v, j) => cell(i, j, v)), cell(i, K, t.tot[i])]),
    ['\\text{Total}', ...t.colT.map((v, j) => cell(R, j, v)), cell(R, K, t.N)],
  ]);
}

// ------------------------------------------------------------------ type de variable
const VARS: [string, 0 | 1 | 2, string?][] = [
  ['le moyen de transport principal d’un élève', 0], ['la couleur des yeux', 0], ['le département de naissance (75, 13, 69…)', 0, 'Les numéros de département sont des codes : faire leur moyenne n’a aucun sens.'],
  ['le sport pratiqué', 0], ['la marque du téléphone', 0], ['le groupe sanguin', 0], ['la langue vivante étudiée', 0], ['le code postal de la commune', 0, 'Un code postal est un code, pas une quantité : faire la moyenne des codes n’a aucun sens.'],
  ['la mention au baccalauréat', 1], ['le degré de satisfaction (pas du tout, un peu, beaucoup)', 1], ['le niveau de classe (seconde, première, terminale)', 1], ['la taille de vêtement (S, M, L, XL)', 1],
  ['le classement d’un hôtel (1 à 5 étoiles)', 1, 'Les étoiles indiquent un rang : l’ordre a un sens, mais pas une moyenne de « nombres d’étoiles » comme une quantité mesurée.'],
  ['la fréquence de lecture (jamais, parfois, souvent)', 1], ['le niveau de diplôme', 1],
  ['l’âge en années', 2], ['la taille en centimètres', 2], ['le nombre de frères et sœurs', 2], ['le temps de trajet en minutes', 2], ['la note au dernier contrôle', 2], ['le montant du panier d’achat en euros', 2], ['la masse d’un colis en kilogrammes', 2],
];
const KINDS = ['qualitative nominale', 'qualitative ordinale', 'quantitative'];
const typeVar: Generator = {
  id: 'c15-type-variable',
  title: 'Nature d’une variable',
  desc: 'Reconnaître une variable qualitative nominale, qualitative ordinale ou quantitative.',
  course: link('s1', '§ 1 Variables qualitatives'),
  example: '\\text{mention au bac : qualitative ordinale}',
  generate(rng: Rng): ExerciseBody {
    const [v, k, special] = rng.pick(VARS);
    const why = [
      'Ses modalités n’ont pas d’ordre naturel et ne sont pas des quantités : elle est qualitative nominale.',
      'Ses modalités sont naturellement ordonnées, mais ce ne sont pas des quantités sur lesquelles on calcule : elle est qualitative ordinale.',
      'Elle prend des valeurs numériques sur lesquelles une moyenne a un sens : elle est quantitative.',
    ];
    const msgFor = (i: number): string => {
      if (k === 2) return 'Les valeurs sont des nombres sur lesquels on calcule (une moyenne a un sens) : la variable est quantitative.';
      if (i === 2) return special ?? 'Ce ne sont pas des quantités : une moyenne n’aurait pas de sens.';
      return k === 0 ? 'Peut-on ranger les modalités dans un ordre naturel ? Non : la variable est nominale.' : 'Les modalités ont un ordre naturel (on peut dire laquelle « vient avant ») : la variable est ordinale.';
    };
    const wrong = [0, 1, 2].filter((i) => i !== k).map((i) => ({ o: KINDS[i], msg: msgFor(i) }));
    const { answer, mistakes } = mcq(rng, KINDS[k], wrong, { order: KINDS });
    return {
      title: 'Nature d’une variable',
      statement: `Dans une enquête, on relève ${v}. Quelle est la nature de cette variable ?`,
      answer,
      mistakes,
      hint: 'Une moyenne a-t-elle un sens ? Si oui, la variable est quantitative. Sinon, les modalités ont-elles un ordre naturel (ordinale) ou non (nominale) ?',
      solution: [`Variable : ${v}.`, special && k !== 2 ? `${special} ${why[k]}` : why[k]],
      expected: KINDS[k],
      key: `tv:${v}`,
      data: { kind: 'gen', v, k },
    };
  },
};

// ------------------------------------------------------------------ compléter un tableau
const completer: Generator = {
  id: 'c15-completer',
  title: 'Compléter un tableau croisé',
  desc: 'Retrouver les cases manquantes par différences avec les totaux.',
  course: link('s2', '§ 2 Tableau croisé d’effectifs'),
  example: '\\text{case} = \\text{total de la ligne} - \\text{autres cases}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const t = makeTable(rng, c);
      const R = c.rows.length, K = c.cols.length;
      const grid = [...t.cells.map((r, i) => [...r, t.tot[i]]), [...t.colT, t.N]];
      const all: [number, number][] = [];
      for (let i = 0; i <= R; i++) for (let j = 0; j <= K; j++) all.push([i, j]);
      const nh = rng.int(3, 4);
      const hidden = rng.shuffle(all).slice(0, nh);
      // résolution par propagation : une ligne ou colonne (totaux compris) avec une seule inconnue
      const known = grid.map((r) => r.map(() => true));
      hidden.forEach(([i, j]) => (known[i][j] = false));
      const steps: string[] = [];
      const how: Record<string, { line: [number, number][]; total: [number, number] }> = {};
      const letters = 'abcd';
      const name = (i: number, j: number) => { const h = hidden.findIndex(([a, b]) => a === i && b === j); return h >= 0 ? letters[h] : String(grid[i][j]); };
      let progress = true;
      while (progress) {
        progress = false;
        const lines: [number, number][][] = [...Array.from({ length: R + 1 }, (_, i) => Array.from({ length: K + 1 }, (_, j) => [i, j] as [number, number])), ...Array.from({ length: K + 1 }, (_, j) => Array.from({ length: R + 1 }, (_, i) => [i, j] as [number, number]))];
        for (const ln of lines) {
          const unk = ln.filter(([i, j]) => !known[i][j]);
          if (unk.length !== 1) continue;
          const [ui, uj] = unk[0];
          const tot = ln[ln.length - 1];
          const parts = ln.slice(0, -1);
          const isTot = ui === tot[0] && uj === tot[1];
          const v = grid[ui][uj];
          steps.push(isTot ? `$${name(ui, uj)} = ${parts.map(([i, j]) => grid[i][j]).join(' + ')} = ${v}$.` : `$${name(ui, uj)} = ${grid[tot[0]][tot[1]]} - ${parts.filter(([i, j]) => !(i === ui && j === uj)).map(([i, j]) => grid[i][j]).join(' - ')} = ${v}$.`);
          how[`${ui},${uj}`] = { line: parts, total: tot };
          known[ui][uj] = true;
          progress = true;
        }
      }
      if (known.some((r) => r.some((x) => !x))) continue;
      const ms: Mistake[] = [];
      hidden.forEach(([i, j], f) => {
        const h = how[`${i},${j}`];
        const isTot = h.total[0] === i && h.total[1] === j;
        if (isTot) return;
        const wrongV = grid[h.total[0]][h.total[1]] + sum(h.line.filter(([a, b]) => !(a === i && b === j)).map(([a, b]) => grid[a][b]));
        ms.push({ on: 'field', field: f, value: q(wrongV), msg: `Pour $${letters[f]}$, on part du **total** et on **retranche** les autres cases ; on n’additionne pas tout.` });
      });
      return {
        title: 'Compléter un tableau croisé',
        statement: `Le tableau croisé donne la répartition de $${t.N}$ ${c.pop}. Compléter les cases manquantes.`,
        display: tableTex(c, t, (i, j) => { const h = hidden.findIndex(([a, b]) => a === i && b === j); return h >= 0 ? `\\boldsymbol{${letters[h]}}` : null; }),
        answer: { kind: 'nums', layout: 'row', fields: hidden.map(([i, j], f) => ({ label: `$${letters[f]} =$`, expect: q(grid[i][j]) })), attempts: 2 },
        mistakes: ms,
        hint: 'Chaque ligne et chaque colonne a pour somme son total. Cherche une ligne ou une colonne où il ne manque qu’**une** case.',
        solution: [...steps, `Contrôle : $${t.tot.join(' + ')} = ${t.colT.join(' + ')} = ${t.N}$.`],
        expected: hidden.map(([i, j], f) => `$${letters[f]} = ${grid[i][j]}$`).join(', '),
        key: `co:${grid.flat().join(',')}:${hidden.map((h) => h.join('.')).join('|')}`,
        data: { kind: 'gen', grid, hidden },
      };
    }
  },
};

// ------------------------------------------------------------------ fréquence marginale / conditionnelle
const marginale: Generator = {
  id: 'c15-marginale',
  title: 'Fréquence marginale',
  desc: 'Fréquence d’une modalité dans toute la population : total de la modalité ÷ effectif total.',
  course: link('s3', '§ 3 Fréquences marginales'),
  example: 'f(B) = \\dfrac{\\mathrm{Card}(B)}{N}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const t = makeTable(rng, c);
      const byRow = rng.chance(0.5);
      const idx = rng.int(0, (byRow ? c.rows : c.cols).length - 1);
      const m = (byRow ? c.rows : c.cols)[idx];
      const card = byRow ? t.tot[idx] : t.colT[idx];
      const p = nicePct(card, t.N);
      if (!p) continue;
      const ms: Mistake[] = [];
      if (!byRow) addNum(ms, p, nicePct(t.cells[0][idx], t.tot[0]), `C’est la fréquence parmi les ${c.rows[0].np} seulement ; on demande la fréquence dans **toute** la population ($N = ${t.N}$).`);
      if (!byRow) addNum(ms, p, nicePct(t.cells[0][idx], t.N), `$${t.cells[0][idx]}$ est une seule case ; il faut le **total** de la colonne « ${m.label} ».`);
      if (byRow) addNum(ms, p, nicePct(t.cells[idx][0], t.N), `$${t.cells[idx][0]}$ est une seule case ; il faut le **total** de la ligne « ${m.label} ».`);
      addNum(ms, p, q(card), `$${card}$ est un effectif ; la fréquence s’obtient en divisant par l’effectif total $${t.N}$.`);
      return {
        title: 'Fréquence marginale',
        statement: `Le tableau croisé donne la répartition de $${t.N}$ ${c.pop}. Quel pourcentage des ${c.pop} ${m.vp} ?`,
        display: tableTex(c, t),
        answer: { kind: 'num', label: `$f(${m.L}) =$`, unit: '%', expect: p, attempts: 2 },
        mistakes: ms,
        hint: 'Une fréquence marginale se calcule sur **toute** la population : total de la modalité divisé par l’effectif total $N$.',
        solution: [`$\\mathrm{Card}(${m.L}) = ${card}$ (total de la ${byRow ? 'ligne' : 'colonne'} « ${m.label} ») et $N = ${t.N}$.`, `$f(${m.L}) = \\dfrac{${card}}{${t.N}} = ${T(divQ(p, H))}$, soit $${pct(p)}$.`],
        expected: `$${pct(p)}$`,
        key: `ma:${t.cells.flat().join(',')}:${byRow ? 'r' : 'c'}${idx}`,
        data: { kind: 'gen', cells: t.cells, byRow, idx },
      };
    }
  },
};

const conditionnelle: Generator = {
  id: 'c15-conditionnelle',
  title: 'Fréquence conditionnelle',
  desc: '« Parmi les A, quelle part est B ? » : f_A(B) = Card(A ∩ B) ÷ Card(A).',
  course: link('s3', '§ 3 Fréquences conditionnelles'),
  example: 'f_A(B) = \\dfrac{\\mathrm{Card}(A \\cap B)}{\\mathrm{Card}(A)}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const t = makeTable(rng, c);
      const i = rng.int(0, c.rows.length - 1), j = rng.int(0, c.cols.length - 1);
      const refRow = rng.chance(0.6);
      const A = refRow ? c.rows[i] : c.cols[j], B = refRow ? c.cols[j] : c.rows[i];
      const cardA = refRow ? t.tot[i] : t.colT[j], cardB = refRow ? t.colT[j] : t.tot[i];
      const cell = t.cells[i][j];
      const p = nicePct(cell, cardA);
      if (!p) continue;
      const ms: Mistake[] = [];
      addNum(ms, p, nicePct(cell, cardB), `Tu as calculé $f_{${B.L}}(${A.L})$ : « parmi les ${A.np} » désigne le **dénominateur**, $\\mathrm{Card}(${A.L}) = ${cardA}$.`);
      addNum(ms, p, nicePct(cell, t.N), `Tu as calculé $f(${A.L} \\cap ${B.L})$, la part dans toute la population ; ici la référence est l’ensemble des ${A.np}.`);
      addNum(ms, p, nicePct(cardB, t.N), `C’est la fréquence de « ${B.label} » dans toute la population, pas parmi les ${A.np}.`);
      return {
        title: 'Fréquence conditionnelle',
        statement: `Le tableau croisé donne la répartition de $${t.N}$ ${c.pop}. Parmi les ${A.np}, quel pourcentage ${B.vp} ?`,
        display: tableTex(c, t),
        answer: { kind: 'num', label: `$f_{${A.L}}(${B.L}) =$`, unit: '%', expect: p, attempts: 2 },
        mistakes: ms,
        hint: '« Parmi les… » indique la sous-population de référence : c’est elle qui donne le **dénominateur**.',
        solution: [
          `Référence : les ${A.np}, $\\mathrm{Card}(${A.L}) = ${cardA}$ ; parmi eux, $\\mathrm{Card}(${A.L} \\cap ${B.L}) = ${cell}$.`,
          `$f_{${A.L}}(${B.L}) = \\dfrac{${cell}}{${cardA}} = ${T(divQ(p, H))}$, soit $${pct(p)}$.`,
        ],
        expected: `$${pct(p)}$`,
        key: `cd:${t.cells.flat().join(',')}:${i}:${j}:${refRow}`,
        data: { kind: 'gen', cells: t.cells, i, j, refRow },
      };
    }
  },
};

// ------------------------------------------------------------------ formulation
const formulation: Generator = {
  id: 'c15-formulation',
  title: 'Traduire une phrase en fréquence',
  desc: 'Repérer la population de référence (« parmi », « des », « chez ») et écrire f_A(B), f_B(A), f(A ∩ B) ou f(B).',
  course: link('s4', '§ 4 Lire les formulations des médias'),
  example: '\\text{« 30 \\% des sportifs dorment bien » : } f_S(D)',
  generate(rng: Rng): ExerciseBody {
    const c = rng.pick(CTX);
    const a = rng.pick(c.rows), b = rng.pick(c.cols);
    const x = rng.int(2, 19) * 5;
    const form = rng.int(0, 4);
    const fAB = `$f_{${a.L}}(${b.L})$`, fBA = `$f_{${b.L}}(${a.L})$`, fI = `$f(${a.L} \\cap ${b.L})$`, fB = `$f(${b.L})$`;
    const sentence = [
      `« $${x}$ % des ${a.np} ${b.vp}. »`,
      `« Parmi les ${b.np}, $${x}$ % ${a.vp}. »`,
      `« $${x}$ % des ${c.pop} ${a.vp} et ${b.vp}. »`,
      `« $${x}$ % des ${c.pop} ${b.vp}. »`,
      `« Chez les ${a.np}, $${x}$ % ${b.vp}. »`,
    ][form];
    const good = [fAB, fBA, fI, fB, fAB][form];
    const ref = [a.np, b.np, c.pop, c.pop, a.np][form];
    const msgs: Record<string, string> = {
      [fAB]: `$f_{${a.L}}(${b.L})$ se calcule parmi les ${a.np} ; ici, la référence est : ${ref}.`,
      [fBA]: `$f_{${b.L}}(${a.L})$ se calcule parmi les ${b.np} ; ici, la référence est : ${ref}.`,
      [fI]: `$f(${a.L} \\cap ${b.L})$ est la part, dans **toute** la population, de ceux qui ${a.vp} **et** ${b.vp}.`,
      [fB]: `$f(${b.L})$ est la part de « ${b.label} » dans **toute** la population, sans condition.`,
    };
    const { answer, mistakes } = mcq(rng, good, [fAB, fBA, fI, fB].filter((o) => o !== good).map((o) => ({ o, msg: msgs[o] })), { order: [fAB, fBA, fI, fB] });
    return {
      title: 'Traduire une phrase',
      statement: `On note $${a.L}$ l’ensemble des ${a.np} et $${b.L}$ celui des ${b.np}. Quelle fréquence la phrase ${sentence} donne-t-elle ?`,
      answer,
      mistakes,
      hint: 'Repère la population de référence : « parmi les… », « des… », « chez les… ». Elle se place en indice : $f_{\\text{référence}}(\\text{caractéristique})$.',
      solution: [`Population de référence : ${ref === c.pop ? `tous les ${c.pop}` : `les ${ref}`}.`, `La phrase donne $${good.slice(1, -1)} = ${x}\\,\\%$.`],
      expected: `$${good.slice(1, -1)} = ${x}\\,\\%$`,
      key: `fo:${c.corner}:${a.L}:${b.L}:${form}:${x}`,
      data: { kind: 'gen', form, good },
    };
  },
};

// ------------------------------------------------------------------ comparer des groupes
const comparer: Generator = {
  id: 'c15-comparer',
  title: 'Comparer des groupes',
  desc: 'Comparer des fréquences conditionnelles, pas des effectifs, quand les groupes n’ont pas la même taille.',
  course: link('s4', '§ 4 Comparer des groupes'),
  example: '\\dfrac{30}{200} = 15\\,\\% < \\dfrac{20}{100} = 20\\,\\%',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX);
      const t = makeTable(rng, c);
      const j = rng.int(0, c.cols.length - 1);
      const fr = t.cells.map((r, i) => r[j] / t.tot[i]);
      const best = fr.indexOf(Math.max(...fr));
      const most = t.cells.map((r) => r[j]).indexOf(Math.max(...t.cells.map((r) => r[j])));
      const sorted = [...fr].sort((x, y) => y - x);
      if (sorted[0] - sorted[1] < 0.03 || most === best) continue;
      if (t.cells.filter((r) => r[j] === t.cells[most][j]).length > 1) continue;
      if (fr.some((f, i) => !nicePct(t.cells[i][j], t.tot[i]))) continue;
      const b = c.cols[j];
      const opts = c.rows.map((m) => m.label);
      const wrong = c.rows.map((m, i) => ({ i, o: m.label })).filter((w) => w.i !== best).map((w) => ({ o: w.o, msg: w.i === most ? `C’est le groupe où l’**effectif** « ${b.label} » est le plus grand ($${t.cells[most][j]}$), mais ce groupe compte $${t.tot[most]}$ ${c.pop} : il faut comparer des **fréquences**.` : `La fréquence de « ${b.label} » y vaut seulement $${pct(nicePct(t.cells[w.i][j], t.tot[w.i])!)}$.` }));
      const { answer, mistakes } = mcq(rng, opts[best], wrong, { order: opts });
      return {
        title: 'Comparer des groupes',
        statement: `Le tableau croisé donne la répartition de $${t.N}$ ${c.pop}. Dans quel groupe la proportion ${de(c.pop)} qui ${b.vp} est-elle la plus grande ?`,
        display: tableTex(c, t),
        answer,
        mistakes,
        hint: 'Les groupes n’ont pas le même effectif : calcule, pour chaque groupe, la fréquence conditionnelle « case ÷ total de la ligne ».',
        solution: [
          ...c.rows.map((m, i) => `$f_{${m.L}}(${b.L}) = \\dfrac{${t.cells[i][j]}}{${t.tot[i]}} = ${pct(nicePct(t.cells[i][j], t.tot[i])!)}$.`),
          `La plus grande fréquence est celle du groupe « ${opts[best]} », même si l’effectif y est ${t.cells[best][j] < t.cells[most][j] ? 'plus petit' : 'comparable'}.`,
        ],
        expected: opts[best],
        key: `cp:${t.cells.flat().join(',')}:${j}`,
        data: { kind: 'gen', cells: t.cells, j, chosen: opts[best] },
      };
    }
  },
};

// ------------------------------------------------------------------ diagramme en barres empilées
const diagramme: Generator = {
  id: 'c15-diagramme',
  title: 'Lire un diagramme empilé à 100 %',
  desc: 'Lire une fréquence conditionnelle sur un diagramme en barres empilées (hauteur d’un morceau, pas son sommet), comparer des groupes.',
  course: link('s5', '§ 5 Représenter un croisement'),
  example: '\\text{hauteur du morceau} = \\text{haut} - \\text{bas}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const c = rng.pick(CTX.filter((x) => x.cols.length === 3 || rng.chance(0.5)));
      const G = c.rows.length, K = c.cols.length;
      const pctRows = c.rows.map(() => {
        for (;;) { const cuts = Array.from({ length: K - 1 }, () => rng.int(1, 9)).sort((a, b) => a - b); const v = [...cuts, 10].map((x, i) => (x - (i ? cuts[i - 1] : 0)) * 10); if (v.every((x) => x >= 10)) return v; }
      });
      const fig = stackSvg(c.rows.map((r) => r.label), c.cols.map((m) => m.label), pctRows, 'Diagramme en barres empilées à 100 %');
      const g = rng.int(0, G - 1), k = rng.int(K > 2 ? 1 : 0, K - 1);
      const v = pctRows[g][k], below = pctRows[g].slice(0, k).reduce((a, b) => a + b, 0);
      const form = rng.pick(['read', 'read', 'count', 'compare'] as const);
      const intro = `Le diagramme donne, pour chaque groupe, la répartition des ${c.pop} (en %).`;
      if (form === 'compare') {
        const col = pctRows.map((r) => r[k]);
        const best = col.indexOf(Math.max(...col));
        if (col.filter((x) => x === col[best]).length > 1) continue;
        const tops = pctRows.map((r) => r.slice(0, k + 1).reduce((a, b) => a + b, 0));
        const topBest = tops.indexOf(Math.max(...tops));
        const wrong = c.rows.map((r, i) => ({ i, o: r.label })).filter((w) => w.i !== best).map((w) => ({ o: w.o, msg: w.i === topBest && k > 0 ? `Le morceau « ${c.cols[k].label} » monte plus haut dans ce groupe, mais il commence aussi plus haut : sa **hauteur** n’y est que de $${col[w.i]}$ %.` : `Dans ce groupe, le morceau « ${c.cols[k].label} » mesure $${col[w.i]}$ %, moins que $${col[best]}$ %.` }));
        const { answer, mistakes } = mcq(rng, c.rows[best].label, wrong, { order: c.rows.map((r) => r.label) });
        return {
          title: 'Comparer sur un diagramme',
          statement: `${intro} Dans quel groupe la proportion ${de(c.pop)} qui ${c.cols[k].vp} est-elle la plus grande ?`,
          figure: fig, answer, mistakes,
          hint: 'La proportion se lit sur la **hauteur** du morceau (haut − bas), pas sur la position de son sommet.',
          solution: [...c.rows.map((r, i) => `${r.label} : $${pctRows[i].slice(0, k).reduce((a, b) => a + b, 0) + col[i]} - ${pctRows[i].slice(0, k).reduce((a, b) => a + b, 0)} = ${col[i]}$ %.`), `La plus grande proportion est dans le groupe « ${c.rows[best].label} ».`],
          expected: c.rows[best].label,
          key: `dg:c:${c.corner}:${pctRows.flat().join(',')}:${k}`,
          data: { kind: 'gen', form, pct: pctRows, g, k },
        };
      }
      const ms: Mistake[] = [];
      if (form === 'read') {
        if (k > 0) addNum(ms, q(v), q(below + v), `$${below + v}$ % est le **sommet** du morceau ; sa hauteur est $${below + v} - ${below}$.`);
        addNum(ms, q(v), q(100 - v), `$${100 - v}$ % est la part de **tous les autres** morceaux de la barre ($100 - ${v}$).`);
        const other = (g + 1) % G;
        if (pctRows[other][k] !== v) addNum(ms, q(v), q(pctRows[other][k]), `C’est la barre du groupe « ${c.rows[other].label} » ; lis celle du groupe « ${c.rows[g].label} ».`);
        return {
          title: 'Lire un diagramme',
          statement: `${intro} Dans le groupe « ${c.rows[g].label} », quel pourcentage des ${c.pop} ${c.cols[k].vp} ?`,
          figure: fig,
          answer: { kind: 'num', label: 'Pourcentage :', unit: '%', expect: q(v), attempts: 2 },
          mistakes: ms,
          hint: 'Repère le morceau de la bonne couleur dans la bonne barre ; sa hauteur se lit par différence : haut − bas. Une ligne du quadrillage vaut $10$ %.',
          solution: [`Dans la barre « ${c.rows[g].label} », le morceau « ${c.cols[k].label} » va de $${below}$ % à $${below + v}$ %.`, `Sa hauteur : $${below + v} - ${below} = ${v}$, soit $${v}$ %.`],
          expected: `$${v}\\,\\%$`,
          key: `dg:r:${c.corner}:${pctRows.flat().join(',')}:${g}:${k}`,
          data: { kind: 'gen', form, pct: pctRows, g, k },
        };
      }
      const N = rng.pick([20, 30, 40, 50, 60, 80, 120, 150, 200]);
      const n = (N * v) / 100;
      if (!Number.isInteger(n) || !Number.isInteger((N * (below + v)) / 100)) continue;
      if (k > 0) addNum(ms, q(n), q((N * (below + v)) / 100), `Tu as pris le sommet du morceau ($${below + v}$ %) au lieu de sa hauteur ($${v}$ %).`);
      addNum(ms, q(n), q(v), `$${v}$ % est une proportion ; il faut l’appliquer à l’effectif du groupe : $${v}$ % de $${N}$.`);
      return {
        title: 'Effectif à partir d’un diagramme',
        statement: `${intro} Le groupe « ${c.rows[g].label} » compte $${N}$ ${c.pop}. Combien d’entre eux ${c.cols[k].vp} ?`,
        figure: fig,
        answer: { kind: 'num', label: 'Effectif :', expect: q(n), attempts: 2 },
        mistakes: ms,
        hint: 'Lis la proportion (hauteur du morceau), puis calcule ce pourcentage de l’effectif du groupe.',
        solution: [`Le morceau « ${c.cols[k].label} » de la barre « ${c.rows[g].label} » mesure $${below + v} - ${below} = ${v}$ %.`, `$${v}$ % de $${N}$ : $${N} \\times ${T(q(v, 100))} = ${n}$.`],
        expected: `$${n}$`,
        key: `dg:n:${c.corner}:${pctRows.flat().join(',')}:${g}:${k}:${N}`,
        data: { kind: 'gen', form, pct: pctRows, g, k, N },
      };
    }
  },
};

export const ch15: ChapterPractice = {
  slug: CH,
  title: 'Tableaux croisés',
  generators: [typeVar, completer, marginale, conditionnelle, formulation, comparer, diagramme],
};
