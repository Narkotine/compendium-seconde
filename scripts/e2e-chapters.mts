/**
 * E2E Chrome headless des exercices des chapitres 02 à 18 : chaque hub liste ses types,
 * et pour CHAQUE type on ouvre une série, on tente l’erreur typique (message ciblé attendu),
 * puis on saisit la bonne réponse avec le vrai widget (cases, grille, cartes, intervalle…).
 * Usage : tsx scripts/e2e-chapters.mts [url] [filtre de chapitre]
 */
import puppeteer, { type Page } from 'puppeteer-core';
import { serve } from './serve-dist.mjs';
import { generate, uniqueSeed } from '../src/practice/engine/build.ts';
import { startSeries } from '../src/practice/engine/series.ts';
import { practiceChapters, typeIds } from '../src/practice/registry.ts';
import { seedToStr } from '../src/practice/engine/rng.ts';
import { plainQ } from '../src/practice/engine/q.ts';
import { plainPoly } from '../src/practice/engine/poly.ts';
import type { Answer, Exercise, Mistake, ChapterPractice } from '../src/practice/engine/types.ts';
import type { RealSet } from '../src/practice/engine/interval.ts';

const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
let BASE = process.argv[2] && process.argv[2].startsWith('http') ? process.argv[2] : undefined;
const FILTER = process.argv.find((a, i) => i >= 2 && !a.startsWith('http')) || '';
let srv: { close: () => void } | null = null;
if (!BASE) { const s = await serve(); srv = s.srv; BASE = `${s.origin}/compendium-seconde/`; }

let fails = 0, n = 0;
const t = (ok: boolean, msg: string, extra = '') => { n++; if (!ok) fails++; console.log(`${ok ? '✓' : '✗'} ${msg}${!ok && extra ? ' — ' + extra : ''}`); };
const SEED = 0x2c0de;

function first(ch: ChapterPractice, type: string): Exercise {
  const s = startSeries({ slug: ch.slug, type, types: typeIds(ch), seed: SEED, length: { kind: 'fixed', n: 3 } });
  const seen = new Set<string>();
  const it = s.items[0];
  const u = uniqueSeed(ch, it.type, it.seed, seen, 0);
  return generate(ch, it.type, u.seed);
}

/** Texte visible d’un message (sans les formules). */
const plainMsg = (m: string) => m.replace(/\$[^$]*\$/g, ' ').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim().split(' ').filter((w) => w.length > 3).slice(0, 4);

async function fillText(p: Page, sel: string, v: string) {
  await p.$eval(sel, (el, val) => { const i = el as HTMLInputElement; i.value = ''; i.focus(); }, v);
  await p.type(sel, v);
}

async function fill(p: Page, a: Answer, v: { kind: string; [k: string]: any }) {
  switch (a.kind) {
    case 'choice': await p.click(`button.choice[data-i="${v.index}"]`); break;
    case 'num': await fillText(p, '#ans-num', v.raw); break;
    case 'nums': for (let i = 0; i < v.raw.length; i++) await fillText(p, `input.ans-field[data-i="${i}"]`, v.raw[i]); break;
    case 'set': {
      const pressed = await p.$eval('[data-role="set-empty"]', (e) => e.getAttribute('aria-pressed') === 'true');
      if (v.raw === '∅') { if (!pressed) await p.click('[data-role="set-empty"]'); }
      else { if (pressed) await p.click('[data-role="set-empty"]'); await fillText(p, '#ans-set', v.raw); }
      break;
    }
    case 'expr': await fillText(p, '#ans-expr', v.raw); break;
    case 'order': {
      // range avec les flèches : pour chaque position, remonter la bonne carte
      const target: number[] = v.order;
      for (let pos = 0; pos < target.length; pos++) {
        for (let guard = 0; guard < 12; guard++) {
          const cur = await p.$$eval('[data-role="order-card"]', (els) => els.map((e) => Number((e as HTMLElement).dataset.i)));
          const at = cur.indexOf(target[pos]);
          if (at <= pos) break;
          await p.click(`[data-role="order-card"][data-i="${target[pos]}"] [data-move="-1"]`);
        }
      }
      break;
    }
    case 'grid': {
      const cells: number[][] = v.cells;
      for (let r = 0; r < cells.length; r++) for (let c = 0; c < cells[r].length; c++) {
        const cur = Number(await p.$eval(`[data-role="cell"][data-r="${r}"][data-c="${c}"]`, (e) => e.getAttribute('data-v')));
        const clicks = cur < 0 ? cells[r][c] + 1 : ((cells[r][c] - cur) % a.choices.length + a.choices.length) % a.choices.length;
        for (let k = 0; k < clicks; k++) await p.click(`[data-role="cell"][data-r="${r}"][data-c="${c}"]`);
      }
      break;
    }
    case 'interval': await fillInterval(p, v.set as RealSet); break;
  }
}

async function fillInterval(p: Page, s: RealSet) {
  // remise à zéro : on recharge l’état du widget en effaçant les champs
  await p.$$eval('.bound', (els) => els.forEach((e) => ((e as HTMLInputElement).value = '')));
  if (s.kind === 'empty') { await p.click('[data-role="ival-empty"]'); return; }
  for (let i = 0; i < s.parts.length; i++) {
    const I = s.parts[i];
    if (i === 1) await p.click('[data-role="ival-union"]');
    const part = `[data-role="ival-part"][data-i="${i}"]`;
    const setB = async (end: 'lo' | 'hi', closed: boolean) => {
      const open = await p.$eval(`${part} .bracket[data-end="${end}"]`, (e) => (e as HTMLElement).dataset.open);
      if ((open === '1') !== closed) await p.click(`${part} .bracket[data-end="${end}"]`);
    };
    if (I.lo.kind === 'neginf') { await p.click(`${part} [data-role="inf"][data-end="lo"]`); await setB('lo', false); }
    else { await p.type(`${part} .bound[data-end="lo"]`, plainQ(I.lo.v)); await setB('lo', I.loClosed); }
    if (I.hi.kind === 'posinf') { await p.click(`${part} [data-role="inf"][data-end="hi"]`); await setB('hi', false); }
    else { await p.type(`${part} .bound[data-end="hi"]`, plainQ(I.hi.v)); await setB('hi', I.hiClosed); }
  }
}

function correctValue(a: Answer): any {
  switch (a.kind) {
    case 'choice': return { kind: 'choice', index: a.correct };
    case 'num': return { kind: 'num', raw: plainQ(a.expect) };
    case 'nums': return { kind: 'nums', raw: a.fields.map((f) => plainQ(f.expect)) };
    case 'set': return { kind: 'set', raw: a.expect.length ? a.expect.map(plainQ).join(' ; ') : '∅' };
    case 'expr': return { kind: 'expr', raw: a.plain };
    case 'order': return { kind: 'order', order: a.order };
    case 'grid': return { kind: 'grid', cells: a.expect };
    case 'interval': return { kind: 'interval', set: a.expect };
  }
}
function mistakeValue(ex: Exercise, m: Mistake): any {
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
    case 'interval': return { kind: 'interval', set: m.set };
  }
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const p = await (await browser.createBrowserContext()).newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
const errors: string[] = [];
p.on('pageerror', (e) => errors.push(String(e)));
p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
const kindsSeen = new Set<string>();
try {
  console.log(`Site testé (exercices des chapitres 02 à 18) : ${BASE}`);
  await p.goto(BASE, { waitUntil: 'domcontentloaded' });
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('compendium-seconde.settings', JSON.stringify({ theme: 'light', seriesLength: 3 })); });
  for (const ch of practiceChapters) {
    if (ch.slug.startsWith('01-') || (FILTER && !ch.slug.startsWith(FILTER))) continue;
    // lien depuis le chapitre, puis hub
    await p.goto(`${BASE}#/ch/${ch.slug}`, { waitUntil: 'networkidle0' });
    await p.waitForSelector('.practice-cta a', { timeout: 8000 });
    await p.click('.practice-cta a');
    await p.waitForSelector('.ex-types');
    const titles = await p.$$eval('.ex-types li h2', (els) => els.map((e) => e.textContent?.replace(/★/g, '').trim()));
    t(titles.length === ch.generators.length && ch.generators.every((g, i) => titles[i] === g.title), `${ch.slug} : le hub liste ses ${ch.generators.length} types`, titles.join(' | '));
    for (const g of ch.generators) {
      const ex = first(ch, g.id);
      kindsSeen.add(ex.answer.kind);
      await p.goto('about:blank');
      await p.goto(`${BASE}#/entrainement/${ch.slug}/serie?t=${g.id}&g=${seedToStr(SEED)}`, { waitUntil: 'networkidle0' });
      await p.waitForSelector(`main[data-type="${g.id}"] .ex-card`);
      if (ex.figure) t(await p.$('.ex-fig svg') !== null, `${g.id} : figure affichée`);
      const m = (ex.mistakes ?? [])[0];
      let mistakeOk = true;
      if (m) {
        const mv = mistakeValue(ex, m);
        if (mv) {
          await fill(p, ex.answer, mv);
          await p.click('[data-role="submit"]');
          await p.waitForSelector('.fb', { timeout: 5000 });
          const fb = await p.$eval('.ex-feedback', (e) => e.textContent || '');
          const words = plainMsg(m.msg);
          mistakeOk = words.every((w) => fb.includes(w));
          t(mistakeOk, `${g.id} : erreur typique → message ciblé`, `« ${fb.slice(0, 120)} » / attendu ${words.join(' ')}`);
          if (ex.answer.kind === 'choice' && (ex.answer.attempts ?? 2) === 1) continue;
          if (await p.$('[data-role="next-question"]')) continue; // essais épuisés
          if (ex.answer.kind === 'set' && mv.raw === '∅') await p.click('[data-role="set-empty"]');
        }
      }
      const before = await p.$eval('.ex-feedback', (e) => e.textContent || '').catch(() => '');
      await fill(p, ex.answer, correctValue(ex.answer));
      await p.click('[data-role="submit"]');
      await p.waitForFunction((old) => { const f = document.querySelector('.ex-feedback'); return !!f && !!document.querySelector('.fb') && f.textContent !== old; }, { timeout: 5000 }, before).catch(() => {});
      const ok = await p.$eval('.ex-feedback', (e) => e.textContent || '');
      t(/C’est juste/.test(ok), `${g.id} (${ex.answer.kind}) : bonne réponse saisie avec le widget et acceptée`, ok.slice(0, 160));
    }
  }
  t(['choice', 'num', 'nums', 'set', 'expr', 'order', 'grid', 'interval'].every((k) => kindsSeen.has(k)) || !!FILTER, `tous les modes de saisie parcourus (${[...kindsSeen].join(', ')})`);
  const keys = await p.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)]);
  t(keys.every((k) => k.startsWith('compendium-seconde.')), 'clés de stockage toujours préfixées', keys.join(','));
  t(errors.length === 0, 'aucune erreur dans la console', errors.slice(0, 5).join(' | '));
} catch (e) {
  t(false, 'exception', String((e as Error)?.stack || e));
} finally {
  await browser.close();
  srv?.close();
}
console.log(`\n${n - fails}/${n} tests e2e (chapitres 02 à 18) OK`);
process.exit(fails ? 1 : 0);
