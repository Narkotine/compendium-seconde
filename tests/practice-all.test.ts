/**
 * Propriétés des générateurs des chapitres 02 à 18, sur N graines par type (2000 par défaut) :
 * reproductibilité, réponse juste acceptée, erreurs typiques reconnues avec leur message,
 * pas de cas dégénéré, TeX valide, réponse revérifiée indépendamment (tests/verify.ts).
 * Usage : tsx tests/practice-all.test.ts [graines] [filtre de chapitre]
 */
import katex from 'katex';
import { practiceChapters } from '../src/practice/registry';
import { generate } from '../src/practice/engine/build';
import { hashSeed } from '../src/practice/engine/rng';
import { checkAnswer, correctInput, type StudentValue } from '../src/practice/engine/answers';
import { plainQ, eq } from '../src/practice/engine/q';
import { plainSet, setEq } from '../src/practice/engine/interval';
import { plainPoly, peq } from '../src/practice/engine/poly';
import type { Exercise, Mistake } from '../src/practice/engine/types';
import { verifiers } from './verify';

const N = Math.max(1, Number(process.argv[2] || 2000));
const FILTER = process.argv[3] || '';
const KATEX_SEEDS = Math.min(N, 150);
let fails = 0, n = 0, totalTypes = 0;
const t = (ok: boolean, msg: string, extra = '') => {
  n++;
  if (!ok) fails++;
  if (!ok || process.env.VERBOSE) console.log(`${ok ? '✓' : '✗'} ${msg}${!ok && extra !== '' ? ' — ' + extra : ''}`);
};

const BAD_TEX = /NaN|undefined|Infinity|\[object|\+\s*-\s*\d|\+\s*\+|-\s*-\s*\d|(?<![\d.,}{])[01]\s*[xyt]\b(?!\s*[=(])/;
const FORBIDDEN = /vérifie avec un nombre|on vérifie avec la calculatrice|teste avec un nombre/i;

function mistakeInput(ex: Exercise, m: Mistake): StudentValue | null {
  const a = ex.answer;
  switch (m.on) {
    case 'choice': return { kind: 'choice', index: m.index };
    case 'num': return { kind: 'num', raw: plainQ(m.value) };
    case 'nums': return { kind: 'nums', raw: m.values.map(plainQ) };
    case 'field': return a.kind === 'nums' ? { kind: 'nums', raw: a.fields.map((f, i) => plainQ(i === m.field ? m.value : f.expect)) } : null;
    case 'set': return { kind: 'set', raw: m.values.length ? m.values.map(plainQ).join(' ; ') : '∅' };
    case 'expr': return { kind: 'expr', raw: plainPoly(m.value, a.kind === 'expr' ? a.v : 'x') };
    case 'order': return { kind: 'order', order: m.order };
    case 'grid': return { kind: 'grid', cells: m.cells };
    case 'interval': return { kind: 'interval', raw: plainSet(m.set) };
  }
}

function texBits(ex: Exercise): string[] {
  const out: string[] = [];
  const grab = (s?: string) => { if (!s) return; const re = /\$([^$]+)\$/g; let mm; while ((mm = re.exec(s))) out.push(mm[1]); };
  [ex.title, ex.statement, ex.form, ex.hint, ex.expected, ...ex.solution].forEach(grab);
  (ex.mistakes ?? []).forEach((m) => grab(m.msg));
  const a = ex.answer;
  if (a.kind === 'choice') a.options.forEach(grab);
  if (a.kind === 'num' || a.kind === 'set' || a.kind === 'expr') grab(a.label);
  if (a.kind === 'nums') { a.fields.forEach((f) => grab(f.label)); grab(a.before); grab(a.after); }
  if (a.kind === 'order') a.items.forEach(grab);
  if (a.kind === 'grid') { a.cols.forEach(grab); a.rows.forEach(grab); grab(a.corner); }
  if (ex.display) out.push(ex.display);
  if (a.kind === 'expr') out.push(a.tex);
  return out;
}

for (const ch of practiceChapters) {
  if (ch.slug.startsWith('01-')) continue;
  if (FILTER && !ch.slug.startsWith(FILTER)) continue;
  t(ch.generators.length >= 4 && ch.generators.length <= 8, `${ch.slug} : ${ch.generators.length} types (4 à 8)`);
  for (const g of ch.generators) {
    totalTypes++;
    const keys = new Set<string>();
    const errs: string[] = [];
    let bad = 0;
    const note = (msg: string) => { bad++; if (errs.length < 4) errs.push(msg); };
    const verify = verifiers[g.id];
    if (!verify) note('pas de vérification indépendante dans tests/verify.ts');
    if (!g.course.href.startsWith(`#/ch/${ch.slug}/`)) note('lien de cours hors chapitre');
    for (let i = 0; i < N; i++) {
      const seed = hashSeed(g.id, i);
      let ex: Exercise;
      try { ex = generate(ch, g.id, seed); } catch (e) { note(`graine ${seed} : exception ${(e as Error).message}`); continue; }
      const tag = `[${seed}] ${ex.key}`;
      try {
        if (generate(ch, g.id, seed).key !== ex.key) note(`${tag} instable`);
        keys.add(ex.key);
        if (!ex.hint.trim() || !ex.solution.length || ex.solution.some((s) => !s.trim())) note(`${tag} indice ou corrigé vide`);
        if (ex.solution.length < 2) note(`${tag} corrigé trop court (méthode absente)`);
        if (FORBIDDEN.test(ex.solution.join(' ') + ex.hint)) note(`${tag} corrigé « vérifie avec un nombre »`);
        const all = [ex.statement, ex.display ?? '', ex.expected, ...ex.solution, ex.hint, ex.figure ?? '', ...(ex.answer.kind === 'choice' ? ex.answer.options : [])].join(' ¤ ');
        const bt = BAD_TEX.exec(all);
        if (bt) note(`${tag} écriture suspecte « ${bt[0]} » dans « ${all.slice(Math.max(0, bt.index - 30), bt.index + 30)} »`);
        // la bonne réponse est acceptée
        const ok = checkAnswer(ex.answer, correctInput(ex.answer), ex.mistakes);
        if (ok.status !== 'ok') note(`${tag} réponse juste refusée (${ok.status} ${'msg' in ok ? ok.msg : ''})`);
        // dégénérescences propres à chaque saisie
        const a = ex.answer;
        if (a.kind === 'choice') {
          if (a.options.length < 2 || new Set(a.options).size !== a.options.length) note(`${tag} QCM : options en double ou trop peu`);
          if (a.correct < 0 || a.correct >= a.options.length) note(`${tag} QCM : bonne réponse hors liste`);
        }
        const big = (v: { n: number; d: number }) => Math.abs(v.n) > 1e7 || v.d > 1e5;
        if (a.kind === 'num' && big(a.expect)) note(`${tag} nombre démesuré`);
        if (a.kind === 'nums' && a.fields.some((f) => big(f.expect))) note(`${tag} nombre démesuré`);
        if (a.kind === 'set' && a.expect.some((v, k) => a.expect.findIndex((w) => eq(v, w)) !== k)) note(`${tag} solution en double`);
        if (a.kind === 'order' && (a.order.join() === a.order.map((_, k) => k).join() || [...a.order].sort().join() !== a.order.map((_, k) => k).sort().join())) note(`${tag} rangement trivial ou invalide`);
        if (a.kind === 'interval' && a.expect.kind === 'ivals' && a.expect.parts.length > 2) note(`${tag} plus de deux intervalles (le widget n’en saisit que deux)`);
        if (a.kind === 'grid' && (a.expect.length !== a.rows.length || a.expect.some((r) => r.length !== a.cols.length || r.some((c) => c < 0 || c >= a.choices.length)))) note(`${tag} grille invalide`);
        // erreurs typiques : reconnues, distinctes de la réponse, message affiché
        for (const m of ex.mistakes ?? []) {
          const v = mistakeInput(ex, m);
          if (!v) { note(`${tag} erreur typique incompatible (${m.on})`); continue; }
          if (!m.msg.trim()) note(`${tag} erreur typique sans message`);
          const r = checkAnswer(ex.answer, v, ex.mistakes);
          if (r.status === 'ok') note(`${tag} une erreur typique (${m.on}) est acceptée comme juste`);
          else if (r.status === 'unreadable') note(`${tag} erreur typique illisible (${m.on})`);
          else if (!r.msg) note(`${tag} erreur typique sans message affiché (${m.on})`);
        }
        if (a.kind === 'interval' && (ex.mistakes ?? []).some((m) => m.on === 'interval' && setEq(m.set, a.expect))) note(`${tag} erreur = réponse`);
        if (a.kind === 'expr' && (ex.mistakes ?? []).some((m) => m.on === 'expr' && peq(m.value, a.expect))) note(`${tag} erreur = réponse`);
        if (i < KATEX_SEEDS) {
          for (const s of texBits(ex)) {
            try { katex.renderToString(s, { throwOnError: true, strict: 'ignore' }); } catch (e) { note(`${tag} TeX invalide : ${s.slice(0, 80)} (${(e as Error).message.slice(0, 60)})`); break; }
          }
        }
        if (verify) { const v = verify(ex); if (v) note(`${tag} vérification : ${v}`); }
      } catch (e) { note(`${tag} exception pendant les contrôles : ${(e as Error).stack?.split('\n').slice(0, 3).join(' ')}`); }
    }
    t(bad === 0, `${g.id} : ${N} graines, 0 incohérence`, errs.join(' | '));
    t(keys.size >= Math.min(20, N), `${g.id} : diversité (${keys.size} énoncés différents)`, String(keys.size));
  }
}
console.log(`\n${n - fails}/${n} tests de propriétés OK (${N} graines × ${totalTypes} types des chapitres 02 à 18)`);
if (fails) process.exit(1);
