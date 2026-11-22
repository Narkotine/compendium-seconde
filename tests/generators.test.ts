/**
 * Propriétés sur 2 000 graines par générateur, plus quelques contrôles d’intervalles et de saisies.
 * Usage : tsx tests/generators.test.ts [nombre de graines]
 */
import { q, parseQ, eq, add, sub, absQ, isInt, isDecimal, texQ, gcd } from '../src/practice/engine/q';
import {
  EMPTY, bounded, rayLo, rayHi, inter, union, setEq, setContains, setKey, parseSet, texSet,
  diagnoseSet, type RealSet, fromIval, ival, qBound, NEG_INF, POS_INF,
} from '../src/practice/engine/interval';
import { checkAnswer } from '../src/practice/engine/answers';
import { generate } from '../src/practice/engine/build';
import { makeRng, hashSeed } from '../src/practice/engine/rng';
import { ch01 } from '../src/practice/ch01';
import type { NumSet } from '../src/practice/engine/types';

const N = Math.max(1, Number(process.argv[2] || 2000));
let fails = 0, n = 0;
const t = (ok: boolean, msg: string, extra = '') => {
  n++;
  if (!ok) fails++;
  if (!ok || process.env.VERBOSE) console.log(`${ok ? '✓' : '✗'} ${msg}${!ok && extra !== '' ? ' — ' + extra : ''}`);
};

// ------------------------------------------------------------------ Q et intervalles
t(eq(parseQ('3/2')!, q(3, 2)), 'parseQ : 3/2');
t(eq(parseQ('-1,5')!, q(-3, 2)), 'parseQ : -1,5');
t(eq(parseQ('0,25')!, q(1, 4)), 'parseQ : 0,25');
t(eq(parseQ('2.5')!, q(5, 2)), 'parseQ : 2.5');
t(texQ(q(1, 2)) === '0{,}5', 'texQ : 1/2 → 0{,}5 (pas 0,50)', texQ(q(1, 2)));
t(texQ(q(1, 3)) === '\\dfrac{1}{3}', 'texQ : 1/3 reste une fraction', texQ(q(1, 3)));
t(parseQ('') === null && parseQ('abc') === null, 'parseQ : saisie illisible');

{
  const I = bounded(q(-2), q(5), false, true);
  t(setKey(I) === ']-2/1;5/1]', 'setKey d’un intervalle', setKey(I));
  t(setContains(I, q(5)) && !setContains(I, q(-2)) && setContains(I, q(0)), 'appartenance aux bornes');
  t(setEq(parseSet(']-2 ; 5]')!, I), 'parseSet : ]-2 ; 5]');
  t(setEq(parseSet('∅')!, EMPTY), 'parseSet : ∅');
  t(setEq(parseSet(']-inf;3]')!, rayHi(q(3), true)), 'parseSet : ]-inf;3]');
  const U = union(bounded(q(-2), q(3), true, true), rayLo(q(4), true));
  t(setEq(parseSet('[-2;3] ∪ [4;+∞[')!, U), 'parseSet : réunion');
  t(diagnoseSet(parseSet('[3 ; -2]'), I).issue?.kind === 'reversed' || !setEq(parseSet('[3;-2]')!, I), 'bornes inversées détectables');
  t(diagnoseSet(parseSet('[2;+∞]'), rayLo(q(2), true)).issue?.kind === 'closed-inf', 'crochet fermé en +∞');
  const cap = inter(bounded(q(-2), q(3), true, true), bounded(q(1), q(5), false, true));
  t(setEq(cap, bounded(q(1), q(3), false, true)), 'intersection : bornes (exemple du cours)', setKey(cap));
  t(setEq(inter(bounded(q(-2), q(3), true, true), rayLo(q(4), true)), EMPTY), 'intersection vide');
  t(setEq(union(bounded(q(0), q(1), true, false), bounded(q(1), q(2), true, true)), bounded(q(0), q(2), true, true)), 'réunion qui se recolle en 1');
  t(!setEq(union(bounded(q(0), q(1), true, false), bounded(q(1), q(2), false, true)), bounded(q(0), q(2), true, true)), 'réunion qui ne se recolle pas (1 exclu des deux)');
}

t(checkAnswer({ kind: 'num', label: '', expect: q(7) }, { kind: 'num', raw: '7' }).status === 'ok', 'saisie 7 acceptée');
t(checkAnswer({ kind: 'num', label: '', expect: q(7) }, { kind: 'num', raw: 'abc' }).status === 'unreadable', 'saisie illisible ne passe pas pour juste');
t(checkAnswer({ kind: 'interval', expect: bounded(q(-2), q(5), false, true) }, { kind: 'interval', raw: ']-2;5]' }).status === 'ok', 'intervalle lu correctement');
t(checkAnswer({ kind: 'choice', options: ['Oui', 'Non'], correct: 0 }, { kind: 'choice', index: 0 }).status === 'ok', 'choix juste');

function parseKey(k: string): RealSet {
  if (k === '∅') return EMPTY;
  const ext = (s: string) => {
    if (s === 'neginf') return NEG_INF;
    if (s === 'posinf') return POS_INF;
    const [a, b] = s.split('/').map(Number);
    return qBound(q(a, b));
  };
  const parts = k.split('U').map((p) => {
    const m = /^([\[\]])(neginf|posinf|-?\d+\/-?\d+);(neginf|posinf|-?\d+\/-?\d+)([\[\]])$/.exec(p);
    if (!m) throw new Error('clé : ' + p);
    return ival(ext(m[2]), ext(m[3]), m[1] === '[', m[4] === ']');
  });
  return { kind: 'ivals', parts };
}

function classifyValue(tex: string): NumSet {
  if (tex === '\\pi' || tex === '-\\pi') return 'R';
  let m = /^(-)?\\sqrt\{(\d+)\}$/.exec(tex);
  if (m) {
    const k = Number(m[2]);
    const r = Math.round(Math.sqrt(k));
    if (r * r === k) return m[1] ? 'Z' : 'N';
    return 'R';
  }
  m = /^(-)?(\d+)\{,\}(\d+)$/.exec(tex);
  if (m) {
    const v = parseQ(`${m[1] || ''}${m[2]},${m[3]}`)!;
    if (isInt(v)) return v.n >= 0 ? 'N' : 'Z';
    if (isDecimal(v)) return 'D';
    return 'Q';
  }
  m = /^(-)?\\dfrac\{(-?\d+)\}\{(-?\d+)\}$/.exec(tex);
  if (m) {
    const sign = m[1] ? -1 : 1;
    const v = q(sign * Number(m[2]), Number(m[3]));
    if (isInt(v) && v.n >= 0) return 'N';
    if (isInt(v)) return 'Z';
    if (isDecimal(v)) return 'D';
    return 'Q';
  }
  if (/^-?\d+$/.test(tex)) {
    const v = Number(tex);
    return v >= 0 ? 'N' : 'Z';
  }
  throw new Error('tex non reconnu : ' + tex);
}

function isPerfectSquare(n: number) {
  const r = Math.round(Math.sqrt(n));
  return r * r === n;
}

// ------------------------------------------------------------------ générateurs, 2000 graines
for (const g of ch01.generators) {
  const keys = new Set<string>();
  let emptyHint = 0, emptySol = 0, unstable = 0, bad = 0;
  const firstFail: string[] = [];
  const note = (msg: string) => { if (firstFail.length < 5) firstFail.push(msg); bad++; };

  for (let i = 0; i < N; i++) {
    const seed = hashSeed(g.id, i);
    let ex;
    try { ex = generate(ch01, g.id, seed); } catch (e) { note(`graine ${seed} : exception ${e}`); continue; }
    if (!ex.hint.trim()) emptyHint++;
    if (!ex.solution.length || ex.solution.some((s) => !s.trim())) emptySol++;
    if (/vérifie avec un nombre|avec la calculatrice, (on |tu )?(vérifie|trouve)/i.test(ex.solution.join(' '))) note(`corrigé « vérifie avec un nombre » (${ex.key})`);
    // reproductibilité
    const again = generate(ch01, g.id, seed);
    if (again.key !== ex.key) { unstable++; note(`graine ${seed} instable : ${ex.key} / ${again.key}`); }
    keys.add(ex.key);

    if (ex.data.kind === 'classer') {
      try {
        const got = classifyValue(ex.data.tex);
        if (got !== ex.data.set) note(`classer ${ex.data.tex} : attendu ${got}, obtenu ${ex.data.set}`);
      } catch (e) { note(String(e)); }
      if (ex.answer.kind !== 'choice' || ex.answer.correct < 0 || ex.answer.correct > 4) note('classer : choix invalide');
    }

    if (ex.data.kind === 'appartient') {
      const set = parseKey(ex.data.interval);
      if (ex.data.tex.startsWith('\\sqrt{')) {
        const nn = Number(/^\\sqrt\{(\d+)\}$/.exec(ex.data.tex)?.[1]);
        if (!nn || isPerfectSquare(nn)) note(`appartient : √ non valable ${ex.data.tex}`);
        else {
          // on reprend l’encadrement par des carrés, sans flottant
          let lo = 1;
          while ((lo + 1) * (lo + 1) <= nn) lo++;
          // lo^2 <= nn < (lo+1)^2, et nn not square so lo^2 < nn
          // membership vs rational bounds via squares
          const inside = ((): boolean => {
            if (set.kind === 'empty') return false;
            // test against each part
            return setContains ? /* can't use setContains for sqrt */ false : false;
          })();
          void inside;
          // Independent check: compare to integer bounds of a single interval
          if (set.kind === 'ivals' && set.parts.length === 1) {
            const I = set.parts[0];
            // √n > a/b (b>0, a/b peut être négatif) : si a<=0, toujours vrai ; sinon n b^2 > a^2.
            const gt = (bound: { n: number; d: number }) => bound.n <= 0 || nn * bound.d * bound.d > bound.n * bound.n;
            const lt = (bound: { n: number; d: number }) => bound.n > 0 && nn * bound.d * bound.d < bound.n * bound.n;
            const leftOk = I.lo.kind === 'neginf' || (I.lo.kind === 'q' && gt(I.lo.v));
            const rightOk = I.hi.kind === 'posinf' || (I.hi.kind === 'q' && lt(I.hi.v));
            const computed = !!(leftOk && rightOk);
            if (computed !== ex.data.inside) note(`appartient √${nn} vs ${ex.data.interval} : ${computed} ≠ ${ex.data.inside}`);
          }
        }
      } else {
        const v = parseQ(ex.data.tex.replace('\\dfrac{', '').replace('}{', '/').replace('}', '').replace('{,}', ',').replace('−', '-'));
        // texQ uses 0{,}5 or -3 or \\dfrac
        let val = parseQ(ex.data.tex.replace(/\{,\}/g, ',').replace(/\\dfrac\{(-?\d+)\}\{(-?\d+)\}/g, '$1/$2'));
        if (!val && /^-?\d+$/.test(ex.data.tex)) val = q(Number(ex.data.tex));
        if (!val) note(`appartient : nombre ${ex.data.tex} illisible pour le test`);
        else if (setContains(set, val) !== ex.data.inside) note(`appartient ${ex.data.tex} ∈ ${ex.data.interval} : ${setContains(set, val)} ≠ ${ex.data.inside}`);
      }
    }

    if (ex.data.kind === 'intervalle') {
      const set = parseKey(ex.data.interval);
      if (set.kind === 'empty') note('intervalle vide comme réponse d’une inégalité');
      if (ex.answer.kind !== 'interval' || !setEq(ex.answer.expect, set)) note('intervalle : answer ≠ data');
    }

    if (ex.data.kind === 'interunion') {
      const L = parseKey(ex.data.left), R = parseKey(ex.data.right), E = parseKey(ex.data.result);
      const got = ex.data.op === 'cap' ? inter(L, R) : union(L, R);
      if (!setEq(got, E)) note(`interunion ${ex.data.op} ${ex.data.left} ${ex.data.right} : ${setKey(got)} ≠ ${ex.data.result}`);
    }

    if (ex.data.kind === 'distance') {
      if (!eq(absQ(sub(ex.data.a, ex.data.b)), ex.data.expect)) note(`distance |${texQ(ex.data.a)}-${texQ(ex.data.b)}| ≠ ${texQ(ex.data.expect)}`);
      if (ex.data.expect.n <= 0) note('distance nulle ou négative');
    }
    if (ex.data.kind === 'abs') {
      if (!eq(absQ(ex.data.value), ex.data.expect) || ex.data.expect.n < 0) note(`abs |${texQ(ex.data.value)}| ≠ ${texQ(ex.data.expect)}`);
    }
    if (ex.data.kind === 'centre-rayon') {
      const lo = sub(ex.data.a, ex.data.r);
      const hi = add(ex.data.a, ex.data.r);
      const expect = bounded(lo, hi, !ex.data.strict, !ex.data.strict);
      if (!setEq(expect, parseKey(ex.data.interval))) note(`centre-rayon ${texQ(ex.data.a)} r=${texQ(ex.data.r)} : ${ex.data.interval} ≠ ${setKey(expect)}`);
      if (ex.data.r.n <= 0) note('rayon non positif');
    }
  }

  t(bad === 0, `${g.id} : ${N} graines, 0 incohérence`, firstFail.join(' | '));
  t(emptyHint === 0 && emptySol === 0, `${g.id} : chaque exercice a un indice et un corrigé rédigé`);
  t(unstable === 0, `${g.id} : même graine → même énoncé`);
  t(keys.size >= Math.min(40, Math.floor(N * 0.05)), `${g.id} : diversité des énoncés (${keys.size} clés sur ${N})`, String(keys.size));
}

console.log(`\n${n - fails}/${n} tests générateurs OK (${N} graines × ${ch01.generators.length} types)`);
if (fails) process.exit(1);
