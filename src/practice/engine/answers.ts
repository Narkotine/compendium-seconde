/**
 * Vérification d’une saisie : égalité exacte, messages ciblés, saisie illisible
 * sans consommer d’essai. Les corrigés restent du ressort des générateurs.
 */
import { eq, parseQ, plainQ, gcd, type Q } from './q';
import { diagnoseSet, parseSet, setEq, plainSet } from './interval';
import { parseExpr, toPoly, peq, isDeveloped, factorDegrees, ParseError, type Poly } from './poly';
import type { Answer, Mistake } from './types';

export type StudentValue =
  | { kind: 'choice'; index: number }
  | { kind: 'num'; raw: string }
  | { kind: 'interval'; raw: string }
  | { kind: 'nums'; raw: string[] }
  | { kind: 'set'; raw: string }
  | { kind: 'expr'; raw: string }
  | { kind: 'order'; order: number[] }
  | { kind: 'grid'; cells: number[][] };

export type CheckResult =
  | { status: 'ok' }
  | { status: 'unreadable'; msg: string }
  | { status: 'wrong'; msg?: string };

const NUM_HELP = 'Je n’arrive pas à lire ce nombre. Essaie un entier, un décimal (virgule) ou une fraction, par exemple 3/2 ou -1,5.';

/** Lecture d’un ensemble fini « 2 ; -3 », « {2 ; -3} », « ∅ » ou vide. */
export function parseFiniteSet(raw: string): Q[] | null {
  const t = raw.trim().replace(/^S\s*=\s*/i, '').replace(/^\{|\}$/g, '').trim();
  if (t === '' || t === '∅' || /^vide$/i.test(t)) return [];
  const parts = t.split(/\s*;\s*/).filter((x) => x !== '');
  const vals: Q[] = [];
  for (const p of parts) {
    const v = parseQ(p);
    if (!v) return null;
    if (!vals.some((w) => eq(w, v))) vals.push(v);
  }
  return vals;
}
export const sameSet = (a: Q[], b: Q[]) => a.length === b.length && a.every((x) => b.some((y) => eq(x, y)));

function signHint(got: Q, expect: Q) {
  return expect.n !== 0 && got.n === -expect.n && got.d === expect.d;
}

export function checkAnswer(answer: Answer, value: StudentValue, mistakes?: Mistake[]): CheckResult {
  const ms = mistakes ?? [];
  switch (answer.kind) {
    case 'choice': {
      if (value.kind !== 'choice') return { status: 'unreadable', msg: 'Choisis une des propositions.' };
      if (value.index === answer.correct) return { status: 'ok' };
      const m = ms.find((x) => x.on === 'choice' && x.index === value.index);
      return { status: 'wrong', msg: m?.msg };
    }
    case 'num': {
      if (value.kind !== 'num') return { status: 'unreadable', msg: 'Entre un nombre.' };
      const got = parseQ(value.raw);
      if (!got) return { status: 'unreadable', msg: NUM_HELP };
      if (eq(got, answer.expect)) {
        if (answer.form === 'irreducible') {
          const f = value.raw.replace(/\s/g, '').match(/^[+\-−]?(\d+)\/([+\-]?\d+)$/);
          if (f && gcd(Number(f[1]), Number(f[2])) > 1) {
            return { status: 'wrong', msg: `C’est la bonne valeur, mais la fraction n’est pas irréductible : on peut encore simplifier par $${gcd(Number(f[1]), Number(f[2]))}$.` };
          }
        }
        return { status: 'ok' };
      }
      const m = ms.find((x) => x.on === 'num' && eq(x.value, got));
      if (m) return { status: 'wrong', msg: m.msg };
      if (signHint(got, answer.expect)) return { status: 'wrong', msg: 'Tu as trouvé l’opposé de la bonne valeur : vérifie les signes.' };
      return { status: 'wrong' };
    }
    case 'nums': {
      if (value.kind !== 'nums') return { status: 'unreadable', msg: 'Remplis les cases.' };
      const got: Q[] = [];
      for (const r of value.raw) {
        if (!r.trim()) return { status: 'unreadable', msg: 'Remplis toutes les cases avant de valider.' };
        const v = parseQ(r);
        if (!v) return { status: 'unreadable', msg: NUM_HELP };
        got.push(v);
      }
      const ok = answer.accept ? answer.accept(got) : got.every((v, i) => eq(v, answer.fields[i].expect));
      if (ok) return { status: 'ok' };
      const m = ms.find((x) => x.on === 'nums' && x.values.length === got.length && x.values.every((v, i) => eq(v, got[i])));
      if (m) return { status: 'wrong', msg: m.msg };
      const ex = answer.explain?.(got);
      if (ex) return { status: 'wrong', msg: ex };
      const f = ms.find((x) => x.on === 'field' && eq(got[x.field], x.value) && !eq(got[x.field], answer.fields[x.field].expect));
      if (f) return { status: 'wrong', msg: f.msg };
      if (!answer.accept && answer.fields.length > 1) {
        const bad = answer.fields.map((fl, i) => (eq(got[i], fl.expect) ? -1 : i)).filter((i) => i >= 0);
        if (bad.length < answer.fields.length) {
          const names = bad.map((i) => answer.fields[i].label.replace(/\s*=\s*\$?$/, '$').replace(/^\$?\s*\$$/, '')).filter((x) => x && x !== '$');
          return { status: 'wrong', msg: `Une partie est juste${names.length ? ` ; revois ${names.join(', ')}` : ''}.` };
        }
      }
      return { status: 'wrong' };
    }
    case 'set': {
      if (value.kind !== 'set') return { status: 'unreadable', msg: 'Entre les solutions.' };
      const got = parseFiniteSet(value.raw);
      if (!got) return { status: 'unreadable', msg: 'Sépare les solutions par un point-virgule, par exemple 2 ; -3/2. S’il n’y a aucune solution, appuie sur ∅.' };
      if (sameSet(got, answer.expect)) return { status: 'ok' };
      const m = ms.find((x) => x.on === 'set' && sameSet(x.values, got));
      if (m) return { status: 'wrong', msg: m.msg };
      if (got.length < answer.expect.length && got.every((g) => answer.expect.some((e) => eq(e, g)))) {
        return { status: 'wrong', msg: got.length ? 'Les valeurs données sont justes, mais il manque au moins une solution.' : 'Il y a au moins une solution : l’ensemble n’est pas vide.' };
      }
      if (got.length > answer.expect.length && answer.expect.every((e) => got.some((g) => eq(e, g)))) {
        return { status: 'wrong', msg: answer.expect.length ? 'Toutes les solutions y sont, mais tu en as ajouté une de trop.' : 'Cette équation n’a aucune solution : l’ensemble est vide.' };
      }
      return { status: 'wrong' };
    }
    case 'expr': {
      if (value.kind !== 'expr') return { status: 'unreadable', msg: 'Entre une expression.' };
      let poly: Poly;
      let node;
      try {
        node = parseExpr(value.raw);
        poly = toPoly(node, answer.v);
      } catch (e) {
        return { status: 'unreadable', msg: e instanceof ParseError ? `${e.message} Exemple d’écriture : 3x^2 - 2(x + 1).` : 'Je n’arrive pas à lire cette expression.' };
      }
      if (peq(poly, answer.expect)) {
        if (answer.form === 'dev' && !isDeveloped(node, answer.v)) {
          return { status: 'wrong', msg: 'Ton expression est bien égale à la bonne réponse, mais elle n’est pas développée et réduite : il ne doit rester ni parenthèse, ni deux termes de même degré.' };
        }
        if (answer.form === 'fact') {
          const ds = factorDegrees(node, answer.v);
          const want = [...(answer.degs ?? [1, 1])].sort((a, b) => a - b);
          if (!ds || ds.length < want.length) return { status: 'wrong', msg: 'Ton expression est bien égale à la bonne réponse, mais ce n’est pas un produit de facteurs : il faut factoriser.' };
          if (ds.join(',') !== want.join(',')) return { status: 'wrong', msg: 'C’est égal, mais pas sous la forme d’un produit de facteurs du premier degré.' };
        }
        return { status: 'ok' };
      }
      const m = ms.find((x) => x.on === 'expr' && peq(x.value, poly));
      if (m) return { status: 'wrong', msg: m.msg };
      return { status: 'wrong' };
    }
    case 'order': {
      if (value.kind !== 'order') return { status: 'unreadable', msg: 'Range les cartes.' };
      if (value.order.join(',') === answer.order.join(',')) return { status: 'ok' };
      const m = ms.find((x) => x.on === 'order' && x.order.join(',') === value.order.join(','));
      if (m) return { status: 'wrong', msg: m.msg };
      const w = answer.why?.(value.order);
      return { status: 'wrong', msg: w ?? undefined };
    }
    case 'grid': {
      if (value.kind !== 'grid') return { status: 'unreadable', msg: 'Remplis le tableau.' };
      if (value.cells.some((r) => r.some((c) => c < 0))) return { status: 'unreadable', msg: 'Remplis toutes les cases du tableau (un clic change la valeur).' };
      const same = (a: number[][], b: number[][]) => a.every((r, i) => r.every((c, j) => c === b[i][j]));
      if (same(value.cells, answer.expect)) return { status: 'ok' };
      const m = ms.find((x) => x.on === 'grid' && same(value.cells, x.cells));
      if (m) return { status: 'wrong', msg: m.msg };
      const badRows = answer.expect.map((r, i) => (r.every((c, j) => c === value.cells[i][j]) ? -1 : i)).filter((i) => i >= 0);
      const why = badRows.map((i) => answer.rowWhy?.[i]).filter(Boolean);
      if (answer.rows.length > 1) {
        const names = badRows.map((i) => answer.rows[i]);
        return { status: 'wrong', msg: `${badRows.length === 1 ? 'Une ligne contient une erreur' : `${badRows.length} lignes contiennent une erreur`} : ${names.join(' ; ')}.${why.length === 1 ? ' ' + why[0] : ''}` };
      }
      return { status: 'wrong', msg: why[0] ?? undefined };
    }
    case 'interval': {
      if (value.kind !== 'interval') return { status: 'unreadable', msg: 'Entre un intervalle.' };
      const got = parseSet(value.raw);
      const diag = diagnoseSet(got, answer.expect);
      if (diag.issue?.kind === 'unreadable') return { status: 'unreadable', msg: diag.msg || 'Je n’arrive pas à lire cet intervalle.' };
      if (diag.ok || (got && setEq(got, answer.expect))) return { status: 'ok' };
      const m = got && ms.find((x) => x.on === 'interval' && setEq(x.set, got));
      if (m) return { status: 'wrong', msg: m.msg };
      if (diag.msg) return { status: 'wrong', msg: diag.msg };
      return { status: 'wrong' };
    }
  }
}

/** Saisie qui donne la bonne réponse (tests, e2e). */
export function correctInput(answer: Answer): StudentValue {
  switch (answer.kind) {
    case 'choice': return { kind: 'choice', index: answer.correct };
    case 'num': return { kind: 'num', raw: plainQ(answer.expect) };
    case 'nums': return { kind: 'nums', raw: answer.fields.map((f) => plainQ(f.expect)) };
    case 'set': return { kind: 'set', raw: answer.expect.map(plainQ).join(' ; ') };
    case 'expr': return { kind: 'expr', raw: answer.plain };
    case 'order': return { kind: 'order', order: [...answer.order] };
    case 'grid': return { kind: 'grid', cells: answer.expect.map((r) => [...r]) };
    case 'interval': return { kind: 'interval', raw: plainSet(answer.expect) };
  }
}
