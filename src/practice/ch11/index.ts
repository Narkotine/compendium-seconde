/** Générateurs du chapitre 11 — Fonctions affines, signe, tableaux de signes, inéquations produit/quotient. */
import { q, eq, add, sub, mul, divQ, neg, cmp, type Q } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { bounded, rayLo, rayHi, union, setEq, texSet, type RealSet } from '../engine/interval';
import { linkTo, mcq, par, tf, term } from '../gen/util';

const CH = '11-fonctions-affines-signes';
const link = linkTo(CH);
const lin = (m: number, p: number) => `${term(m, 1, true)}${p ? term(p, 0) : ''}`;
/** Facteur affine a x + b dont la racine est « propre » (entier ou demi). */
function factor(rng: Rng): { a: number; b: number; r: Q } {
  for (;;) {
    const a = rng.pick([1, 1, 2, -1, -2, 3, -3]), r = rng.chance(0.8) ? q(rng.int(-6, 6)) : q(rng.signed(1, 7), 2);
    const b = mul(q(-a), r);
    if (b.d !== 1 || b.n === 0) continue;
    return { a, b: b.n, r };
  }
}
const ivTex = (lo: Q | null, hi: Q | null) => `$\\left]${lo ? tf(lo) : '-\\infty'}\\,;${hi ? tf(hi) : '+\\infty'}\\right[$`;
const SG = ['+', '−'];

// ------------------------------------------------------------------ m et p à partir de deux images
const taux: Generator = {
  id: 'c11-taux',
  title: 'Fonction affine par deux images',
  desc: 'Trouver m et p tels que f(x) = mx + p connaissant deux images (taux d’accroissement).',
  course: link('s1', '§ 1 La fonction x ↦ mx + p'),
  example: 'm = \\dfrac{f(b) - f(a)}{b - a}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const m = q(rng.signed(1, 5)), p = q(rng.int(-8, 8));
      const a = rng.int(-4, 5), b = a + rng.signed(1, 4);
      if (a === b || a === 0) continue;
      const fa = add(mul(m, q(a)), p), fb = add(mul(m, q(b)), p);
      if (Math.abs(fa.n) > 25 || Math.abs(fb.n) > 25) continue;
      const good = [m, p];
      const ms: Mistake[] = [];
      const inv = divQ(q(b - a), sub(fb, fa));
      const push = (v: Q[], msg: string) => { if (!(eq(v[0], good[0]) && eq(v[1], good[1])) && !ms.some((x) => x.on === 'nums' && eq(x.values[0], v[0]) && eq(x.values[1], v[1]))) ms.push({ on: 'nums', values: v, msg }); };
      push([inv, sub(fa, mul(inv, q(a)))], 'Tu as inversé le taux : $m = \\dfrac{f(b) - f(a)}{b - a}$, les **images** au numérateur.');
      push([neg(m), add(fa, mul(m, q(a)))], 'Signe de $m$ : soustrais dans le même ordre en haut et en bas.');
      if (!eq(fa, p)) ms.push({ on: 'field', field: 1, value: fa, msg: `$p$ est l’image de $0$, pas celle de $${a}$ : remplace dans $${'f'}(${a}) = ${tf(m)}\\times ${par(a)} + p$.` });
      return {
        title: 'Fonction affine',
        statement: `$f$ est une fonction affine telle que $f(${a}) = ${tf(fa)}$ et $f(${b}) = ${tf(fb)}$. Déterminer $m$ et $p$ tels que $f(x) = mx + p$.`,
        answer: { kind: 'nums', layout: 'row', attempts: 2, fields: [{ label: '$m =$', expect: m }, { label: '$p =$', expect: p }] },
        mistakes: ms,
        hint: 'Taux d’accroissement : $m = \\dfrac{f(b) - f(a)}{b - a}$. Puis $p$ s’obtient en remplaçant dans $f(a) = ma + p$.',
        solution: [
          `$m = \\dfrac{${tf(fb)} - ${par(fa)}}{${b} - ${par(a)}} = \\dfrac{${tf(sub(fb, fa))}}{${b - a}} = ${tf(m)}$.`,
          `$f(${a}) = ${tf(m)}\\times ${par(a)} + p = ${tf(fa)}$, soit $${tf(mul(m, q(a)))} + p = ${tf(fa)}$, donc $p = ${tf(p)}$.`,
          `$f(x) = ${lin(m.n, p.n)}$.`,
        ],
        expected: `$f(x) = ${lin(m.n, p.n)}$`,
        key: `ta:${a}:${b}:${m.n}:${p.n}`,
        data: { kind: 'gen', a, b, fa, fb },
      };
    }
  },
};

// ------------------------------------------------------------------ sens de variation
const SENS = ['croissante', 'décroissante', 'constante'];
const sens: Generator = {
  id: 'c11-sens',
  title: 'Sens de variation d’une fonction affine',
  desc: 'Lire le signe de m (coefficient de x, pas le terme constant) pour conclure.',
  course: link('s2', '§ 2 Sens de variation selon le signe de m'),
  example: 'f(x) = 3 - 2x : m = -2 < 0, \\text{ décroissante}',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const m = rng.chance(0.12) ? 0 : rng.signed(1, 6) * (rng.chance(0.5) ? 1 : 1);
      const p = rng.signed(1, 9);
      if (m !== 0 && Math.sign(m) === Math.sign(p) && rng.chance(0.6)) continue; // piège : signes opposés
      const frac = m !== 0 && rng.chance(0.25);
      const style = rng.int(0, 2);
      let tex: string, mv: Q;
      if (m === 0) { mv = q(0); tex = rng.chance(0.5) ? String(p) : `\\dfrac{${3 * p}}{3}`; }
      else if (frac) { mv = q(m, 3); tex = `\\dfrac{${lin(m, p * 3)}}{3}`; }
      else if (style === 0) { mv = q(m); tex = `${p}${m ? term(m, 1) : ''}`; }
      else if (style === 1) { mv = q(m); tex = lin(m, p); }
      else { mv = q(m); tex = m ? `${m < 0 ? '-' : ''}${Math.abs(m) === 1 ? '' : Math.abs(m)}(x${term(p, 0)})` : String(p); if (m) { mv = q(m); } }
      const pp = style === 2 && m ? m * p : p;
      const res = mv.n > 0 ? 0 : mv.n < 0 ? 1 : 2;
      const msgs = [
        `Le sens dépend du signe de $m$, le coefficient de $x$${mv.n < 0 ? ` : ici $m = ${tf(mv)} < 0$` : ''}. Le terme constant n’intervient pas.`,
        `Le sens dépend du signe de $m$, le coefficient de $x$${mv.n > 0 ? ` : ici $m = ${tf(mv)} > 0$` : ''}. Le terme constant n’intervient pas.`,
        'Il y a bien un terme en $x$ : la fonction n’est pas constante.',
      ];
      const wrong = [0, 1, 2].filter((i) => i !== res).map((i) => ({ o: SENS[i], msg: res === 2 ? 'Il n’y a pas de terme en $x$ ($m = 0$) : $f$ est constante.' : msgs[i] }));
      const { answer, mistakes } = mcq(rng, SENS[res], wrong, { order: SENS });
      return {
        title: 'Sens de variation',
        statement: `Quel est le sens de variation sur $\\mathbb{R}$ de la fonction $f(x) = ${tex}$ ?`,
        answer,
        mistakes,
        hint: 'Écris $f(x)$ sous la forme $mx + p$ (développe ou réordonne si besoin) : $f$ est croissante si $m > 0$, décroissante si $m < 0$, constante si $m = 0$.',
        solution: [
          m === 0 ? `$f(x) = ${p}$ pour tout $x$ : il n’y a pas de terme en $x$, $m = 0$.` : `Sous la forme $mx + p$ : $f(x) = ${frac ? `${eq(mv, q(1)) ? '' : eq(mv, q(-1)) ? '-' : tf(mv)}x${term(p, 0)}` : lin(m, pp)}$, donc $m = ${tf(mv)}$.`,
          res === 0 ? '$m > 0$ : $f$ est **croissante** sur $\\mathbb{R}$.' : res === 1 ? '$m < 0$ : $f$ est **décroissante** sur $\\mathbb{R}$.' : '$f$ est **constante** sur $\\mathbb{R}$.',
        ],
        expected: SENS[res],
        key: `se:${tex}`,
        data: { kind: 'gen', tex, m: mv },
      };
    }
  },
};

// ------------------------------------------------------------------ signe de mx + p
const signe: Generator = {
  id: 'c11-signe-affine',
  title: 'Signe de mx + p',
  desc: 'Compléter le tableau de signes d’une expression affine : signe de m à droite du zéro.',
  course: link('s3', '§ 3 Signe de mx + p'),
  example: '-2x + 6 : + \\text{ puis } - \\text{ (zéro en } 3)',
  generate(rng: Rng): ExerciseBody {
    const { a, b, r } = factor(rng);
    const neg1 = a < 0;
    const expect = [[neg1 ? 0 : 1, neg1 ? 1 : 0]];
    return {
      title: 'Signe d’une expression affine',
      statement: `Compléter le tableau de signes de $${lin(a, b)}$ (elle s’annule en $${tf(r)}$).`,
      answer: { kind: 'grid', corner: '$x$', cols: [ivTex(null, r), ivTex(r, null)], rows: [`$${lin(a, b)}$`], choices: SG, expect, attempts: 2 },
      mistakes: [{ on: 'grid', cells: [[1 - expect[0][0], 1 - expect[0][1]]], msg: neg1 ? `Ici $m = ${a} < 0$ : c’est « $+$ puis $-$ ». Le schéma « $-$ puis $+$ » ne vaut que si $m > 0$.` : `Ici $m = ${a} > 0$ : à droite du zéro, l’expression a le signe de $m$, donc « $-$ puis $+$ ».` }],
      hint: `À droite du zéro $${tf(r)}$, $${lin(a, b)}$ a le **signe de $m$** (coefficient de $x$) ; à gauche, le signe contraire.`,
      solution: [
        `$${lin(a, b)} = 0 \\iff x = ${tf(r)}$.`,
        `$m = ${a}$ est ${neg1 ? 'négatif' : 'positif'} : à droite de $${tf(r)}$ l’expression est **${neg1 ? 'négative' : 'positive'}**, à gauche **${neg1 ? 'positive' : 'négative'}**.`,
        `Contrôle : en $x = ${tf(add(r, q(1)))}$, on trouve $${tf(add(mul(q(a), add(r, q(1))), q(b)))}$, ${neg1 ? 'négatif' : 'positif'} ✓.`,
      ],
      expected: neg1 ? '$+$ puis $-$' : '$-$ puis $+$',
      key: `sa:${a}:${b}`,
      data: { kind: 'gen', a, b },
    };
  },
};

// ------------------------------------------------------------------ tableau de signes d’un produit / quotient
function twoFactors(rng: Rng) {
  for (;;) {
    const f1 = factor(rng), f2 = factor(rng);
    if (eq(f1.r, f2.r)) continue;
    return cmp(f1.r, f2.r) < 0 ? [f1, f2] : [f2, f1];
  }
}
const signAt = (a: number, b: number, x: Q) => Math.sign(a * x.n / x.d + b);
const tableau: Generator = {
  id: 'c11-tableau-signes',
  title: 'Tableau de signes d’un produit',
  desc: 'Compléter le tableau de signes de (ax + b)(cx + d) ou d’un quotient, ligne par ligne (règle des signes).',
  course: link('s4', '§ 4 Tableau de signes d’un produit, d’un quotient'),
  example: '(x + 1)(-x + 2) : - \\,|\\, + \\,|\\, -',
  generate(rng: Rng): ExerciseBody {
    const [f1, f2] = twoFactors(rng);
    const quot = rng.chance(0.35);
    const mids = [sub(f1.r, q(1)), divQ(add(f1.r, f2.r), q(2)), add(f2.r, q(1))];
    const row = (a: number, b: number) => mids.map((x) => (signAt(a, b, x) > 0 ? 0 : 1));
    const r1 = row(f1.a, f1.b), r2 = row(f2.a, f2.b);
    const pr = r1.map((s, i) => (s === r2[i] ? 0 : 1));
    // ordre d’affichage : on mélange les deux facteurs
    const sw = rng.chance(0.5);
    const F = sw ? [f2, f1] : [f1, f2];
    const R = sw ? [r2, r1] : [r1, r2];
    const e1 = `(${lin(F[0].a, F[0].b)})`, e2 = `(${lin(F[1].a, F[1].b)})`;
    const expr = quot ? `\\dfrac{${lin(F[0].a, F[0].b)}}{${lin(F[1].a, F[1].b)}}` : `${e1}${e2}`;
    const cols = [ivTex(null, f1.r), ivTex(f1.r, f2.r), ivTex(f2.r, null)];
    const rows = [`$${lin(F[0].a, F[0].b)}$`, `$${lin(F[1].a, F[1].b)}$`, `$${expr}$`];
    const expect = [R[0], R[1], pr];
    // erreur typique : facteur à coefficient négatif traité comme « − puis + »
    const naive = (a: number, rr: Q) => mids.map((x) => (cmp(x, rr) > 0 ? 0 : 1));
    const n0 = naive(F[0].a, F[0].r), n1 = naive(F[1].a, F[1].r);
    const ms: Mistake[] = [];
    if (F[0].a < 0 || F[1].a < 0) {
      const np = n0.map((s, i) => (s === n1[i] ? 0 : 1));
      ms.push({ on: 'grid', cells: [n0, n1, np], msg: `Un facteur a un coefficient de $x$ **négatif** : son signe est « $+$ puis $-$ », pas « $-$ puis $+$ ».` });
    }
    ms.push({ on: 'grid', cells: [R[0], R[1], pr.map((s) => 1 - s)], msg: 'Les lignes des facteurs sont justes, mais pas la dernière : règle des signes, deux signes **identiques** donnent $+$, deux signes **contraires** donnent $-$.' });
    return {
      title: quot ? 'Tableau de signes d’un quotient' : 'Tableau de signes d’un produit',
      statement: `Compléter le tableau de signes de $${expr}$. Les zéros des facteurs sont $${tf(f1.r)}$ et $${tf(f2.r)}$.`,
      answer: { kind: 'grid', corner: '$x$', cols, rows, choices: SG, expect, attempts: 2, rowWhy: [
        `$${lin(F[0].a, F[0].b)}$ s’annule en $${tf(F[0].r)}$ et a le signe de $${F[0].a}$ à droite.`,
        `$${lin(F[1].a, F[1].b)}$ s’annule en $${tf(F[1].r)}$ et a le signe de $${F[1].a}$ à droite.`,
        'Dernière ligne : règle des signes, colonne par colonne.',
      ] },
      mistakes: ms,
      hint: 'Ligne par ligne : chaque facteur affine a le signe de son coefficient de $x$ à droite de son zéro, le signe contraire à gauche. Puis, colonne par colonne, la règle des signes.',
      solution: [
        `$${lin(F[0].a, F[0].b)}$ : ${R[0].map((s) => SG[s]).join(' | ')} (coefficient $${F[0].a}$, zéro $${tf(F[0].r)}$).`,
        `$${lin(F[1].a, F[1].b)}$ : ${R[1].map((s) => SG[s]).join(' | ')} (coefficient $${F[1].a}$, zéro $${tf(F[1].r)}$).`,
        `${quot ? 'Quotient' : 'Produit'} : ${pr.map((s) => SG[s]).join(' | ')}${quot ? `, avec une valeur interdite (double barre) en $${tf(F[1].r)}$` : ''}.`,
      ],
      expected: `${quot ? 'Quotient' : 'Produit'} : ${pr.map((s) => SG[s]).join(' | ')}`,
      key: `ts:${quot}:${F.map((f) => `${f.a},${f.b}`).join(':')}`,
      data: { kind: 'gen', F: F.map((f) => [f.a, f.b]), quot },
    };
  },
};

// ------------------------------------------------------------------ inéquations produit / quotient
function solveSign(F: { a: number; b: number; r: Q }[], quot: boolean, rel: '<' | '>' | '<=' | '>='): RealSet {
  const [lo, hi] = cmp(F[0].r, F[1].r) < 0 ? [F[0].r, F[1].r] : [F[1].r, F[0].r];
  const mids = [sub(lo, q(1)), divQ(add(lo, hi), q(2)), add(hi, q(1))];
  const s = mids.map((x) => signAt(F[0].a, F[0].b, x) * signAt(F[1].a, F[1].b, x));
  const want = rel === '<' || rel === '<=' ? -1 : 1;
  const large = rel.length === 2;
  const den = quot ? F[1].r : null;
  const closed = (x: Q) => large && !(den && eq(den, x));
  let S: RealSet = { kind: 'empty' };
  if (s[0] === want) S = union(S, rayHi(lo, closed(lo)));
  if (s[1] === want) S = union(S, bounded(lo, hi, closed(lo), closed(hi)));
  if (s[2] === want) S = union(S, rayLo(hi, closed(hi)));
  return S;
}
const RELS = { '<': '<', '>': '>', '<=': '\\leqslant', '>=': '\\geqslant' } as const;
const inequation: Generator = {
  id: 'c11-inequation',
  title: 'Inéquation produit ou quotient',
  desc: 'Résoudre (ax + b)(cx + d) ≥ 0 ou un quotient ≤ 0 grâce au tableau de signes ; valeur interdite exclue.',
  course: link('s5', '§ 5 Résoudre une inéquation produit ou quotient'),
  example: '\\dfrac{x - 1}{x + 2} \\leqslant 0 \\iff x \\in \\left]-2\\,;1\\right]',
  generate(rng: Rng): ExerciseBody {
    for (;;) {
      const [f1, f2] = twoFactors(rng);
      const quot = rng.chance(0.45);
      const rel = rng.pick(['<', '>', '<=', '>='] as const);
      const F = rng.chance(0.5) ? [f1, f2] : [f2, f1];
      const S = solveSign(F, quot, rel);
      if (S.kind === 'empty') continue;
      const expr = quot ? `\\dfrac{${lin(F[0].a, F[0].b)}}{${lin(F[1].a, F[1].b)}}` : `(${lin(F[0].a, F[0].b)})(${lin(F[1].a, F[1].b)})`;
      const opp = { '<': '>=', '>': '<=', '<=': '>', '>=': '<' } as const;
      const C = solveSign(F, quot, opp[rel]);
      const ms: Mistake[] = [];
      if (C.kind !== 'empty' && !setEq(C, S)) ms.push({ on: 'interval', set: C, msg: `Tu as pris les intervalles de signe contraire : on cherche où l’expression est ${rel === '<' || rel === '<=' ? 'négative' : 'positive'}.` });
      if (quot && rel.length === 2) {
        // valeur interdite fermée par erreur
        const den = F[1].r;
        const bad = solveSign([F[0], { ...F[1], r: F[1].r }], false, rel);
        if (!setEq(bad, S)) ms.push({ on: 'interval', set: bad, msg: `$${tf(den)}$ annule le dénominateur : c’est une **valeur interdite**, toujours exclue (crochet ouvert), même avec $${RELS[rel]}$.` });
      }
      const sw = { '<': '<=', '>': '>=', '<=': '<', '>=': '>' } as const;
      const W = solveSign(F, quot, sw[rel]);
      if (!setEq(W, S) && !ms.some((m) => m.on === 'interval' && setEq(m.set, W))) ms.push({ on: 'interval', set: W, msg: rel.length === 1 ? 'Inégalité **stricte** : les valeurs qui annulent l’expression ne sont pas solutions (crochets ouverts).' : 'Inégalité **large** : les valeurs qui annulent le numérateur sont solutions (crochets fermés).' });
      return {
        title: quot ? 'Inéquation quotient' : 'Inéquation produit',
        statement: `Résoudre dans $\\mathbb{R}$ l’inéquation suivante.`,
        display: `${expr} ${RELS[rel]} 0`,
        answer: { kind: 'interval', expect: S, attempts: 2 },
        mistakes: ms,
        hint: `Dresse le tableau de signes (zéros $${tf(F[0].r)}$ et $${tf(F[1].r)}$), puis garde les intervalles où l’expression est ${rel === '<' || rel === '<=' ? 'négative' : 'positive'}. ${quot ? 'La valeur qui annule le dénominateur est toujours exclue.' : ''}`,
        solution: [
          `Zéros : $${lin(F[0].a, F[0].b)} = 0 \\iff x = ${tf(F[0].r)}$ et $${lin(F[1].a, F[1].b)} = 0 \\iff x = ${tf(F[1].r)}$${quot ? ' (valeur interdite)' : ''}.`,
          `Tableau de signes (règle des signes) : l’expression est ${rel === '<' || rel === '<=' ? 'négative' : 'positive'} sur $${texSet(solveSign(F, quot, rel.charAt(0) as '<' | '>'))}$.`,
          `${rel.length === 2 ? `On ajoute les valeurs qui annulent ${quot ? 'le numérateur' : 'l’expression'} ; ` : ''}$\\mathscr{S} = ${texSet(S)}$.`,
        ],
        expected: `$\\mathscr{S} = ${texSet(S)}$`,
        key: `in:${quot}:${rel}:${F.map((f) => `${f.a},${f.b}`).join(':')}`,
        data: { kind: 'gen', F: F.map((f) => [f.a, f.b]), quot, rel },
      };
    }
  },
};

export const ch11: ChapterPractice = {
  slug: CH,
  title: 'Fonctions affines et signes',
  generators: [taux, sens, signe, tableau, inequation],
};
