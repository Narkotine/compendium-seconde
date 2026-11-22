/**
 * Tests e2e Chrome headless : réglage de longueur, deux boutons distincts,
 * quitter la série mène au type suivant sans étoiles, proposition après 3 réussites.
 */
import puppeteer from 'puppeteer-core';
import { serve } from './serve-dist.mjs';
import { generate, uniqueSeed } from '../src/practice/engine/build.ts';
import { startSeries } from '../src/practice/engine/series.ts';
import { typeIds as typeIdsReg, practiceFor } from '../src/practice/registry.ts';
import { seedToStr } from '../src/practice/engine/rng.ts';

const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
let BASE = process.argv[2] as string | undefined, srv: { close: () => void } | null = null;
if (!BASE) {
  const s = await serve();
  srv = s.srv;
  BASE = `${s.origin}/compendium-seconde/`;
}

let fails = 0, n = 0;
const t = (ok: boolean, msg: string, extra = '') => {
  n++;
  if (!ok) fails++;
  console.log(`${ok ? '✓' : '✗'} ${msg}${!ok && extra !== '' ? ' — ' + extra : ''}`);
};

const ch = practiceFor('01-nombres-reels-intervalles')!;
const types = typeIdsReg(ch);
const SEED = 0x51e2d; // graine fixe, base 36 dans l’adresse

function prepare(type: string, length: { kind: 'adaptive' } | { kind: 'fixed'; n: number }, seed = SEED) {
  const s = startSeries({ slug: ch.slug, type, types, seed, length });
  const seen = new Set<string>();
  s.items = s.items.map((it, i) => {
    const u = uniqueSeed(ch, it.type, it.seed, seen, i);
    return { type: it.type, seed: u.seed };
  });
  return s;
}

function answers(type: string, length: { kind: 'adaptive' } | { kind: 'fixed'; n: number }, seed = SEED) {
  return prepare(type, length, seed).items.map((it) => generate(ch, it.type, it.seed));
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const ctx = await browser.createBrowserContext();
const p = await ctx.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
const errors: string[] = [];
p.on('pageerror', (e) => errors.push(String(e)));
p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

async function clearStore(extra: Record<string, unknown> = {}) {
  await p.goto(BASE, { waitUntil: 'domcontentloaded' });
  await p.evaluate((settings) => {
    localStorage.clear();
    sessionStorage.clear();
    localStorage.setItem('compendium-seconde.settings', JSON.stringify(settings));
  }, { theme: 'light', ...extra });
}

async function open(hash: string) {
  await p.goto(BASE + hash, { waitUntil: 'networkidle0' });
}

try {
  console.log(`Site testé (exercices) : ${BASE}`);

  // 1. Réglages : longueur 3 mémorisée, série de 3 questions
  await clearStore();
  await open('#/reglages');
  await p.waitForSelector('input[name="series-length"]');
  await p.click('input[name="series-length"][value="3"]');
  const stored = await p.evaluate(() => localStorage.getItem('compendium-seconde.settings'));
  t(/"seriesLength":3/.test(stored || ''), 'réglages : longueur 3 enregistrée sous compendium-seconde.settings', stored || '');
  const seriesUrl = `#/entrainement/${ch.slug}/serie?t=classer&g=${seedToStr(SEED)}`;
  await open(seriesUrl);
  await p.waitForSelector('.ex-card');
  const prog = await p.evaluate(() => document.querySelector('.serie-progress')?.textContent);
  t(/Question 1 sur 3/.test(prog || ''), 'série de longueur 3 : « Question 1 sur 3 »', prog || '');

  // 2. Deux boutons distincts (après une réponse : Question suivante + Quitter la série)
  const exs = answers('classer', { kind: 'fixed', n: 3 });
  const i0 = exs[0].answer.kind === 'choice' ? exs[0].answer.correct : -1;
  await p.click(`button.choice[data-i="${i0}"]`);
  await p.click('[data-role="submit"]');
  await p.waitForSelector('[data-role="next-question"]');
  const btns = await p.evaluate(() => {
    const next = document.querySelector<HTMLButtonElement>('[data-role="next-question"]');
    const quit = document.querySelector<HTMLButtonElement>('[data-role="quit-series"]');
    const nr = next?.getBoundingClientRect(), qr = quit?.getBoundingClientRect();
    const ns = next ? getComputedStyle(next) : null, qs = quit ? getComputedStyle(quit) : null;
    return {
      nextLabel: next?.textContent?.trim(),
      quitLabel: quit?.textContent?.trim(),
      nextClass: next?.className,
      quitClass: quit?.className,
      nextBg: ns?.backgroundColor,
      quitBg: qs?.backgroundColor,
      nextY: nr?.y, quitY: qr?.y,
      distinct: next != null && quit != null && next !== quit,
    };
  });
  t(btns.distinct && btns.nextLabel === 'Question suivante', 'bouton « Question suivante » présent après une réponse', btns.nextLabel || '');
  t(btns.quitLabel === 'Quitter la série → exercice suivant du chapitre', 'bouton « Quitter la série → exercice suivant du chapitre » présent', btns.quitLabel || '');
  t(btns.nextClass !== btns.quitClass && btns.nextBg !== btns.quitBg, 'les deux boutons ont un style différent', `${btns.nextClass} / ${btns.quitClass} ; ${btns.nextBg} / ${btns.quitBg}`);
  t(typeof btns.quitY === 'number' && typeof btns.nextY === 'number' && (btns.quitY as number) > (btns.nextY as number) + 20, 'le bouton quitter est placé plus bas, clairement à part', `${btns.nextY} vs ${btns.quitY}`);

  // 3. Quitter la série : type suivant, pas d’étoiles
  await p.evaluate(() => document.querySelector<HTMLButtonElement>('[data-role="quit-series"]')?.scrollIntoView({ block: 'center' }));
  await Promise.all([
    p.waitForFunction(() => /t=ecrire-intervalle/.test(location.hash), { timeout: 8000 }),
    p.click('[data-role="quit-series"]'),
  ]);
  await p.waitForSelector('.ex-card, .ex-types');
  const afterQuit = await p.evaluate(() => ({
    hash: location.hash,
    type: document.querySelector('main')?.getAttribute('data-type') || document.querySelector('.ex-title')?.textContent,
    progress: JSON.parse(localStorage.getItem('compendium-seconde.progress') || '{}'),
  }));
  t(afterQuit.hash.includes('t=ecrire-intervalle'), 'quitter la série ouvre l’exercice suivant du chapitre (écrire un intervalle)', afterQuit.hash);
  t((afterQuit.progress.classer?.bestStars ?? 0) === 0 && (afterQuit.progress.classer?.lastStars ?? 0) === 0, 'série quittée : aucune étoile pour ce type', JSON.stringify(afterQuit.progress.classer || {}));

  // 4. Série terminée proprement (longueur 3, 3 réussites) : 3 étoiles
  await clearStore({ seriesLength: 3 });
  await open(seriesUrl);
  await p.waitForSelector('.ex-card');
  for (let i = 0; i < 3; i++) {
    const ex = exs[i];
    const idx = ex.answer.kind === 'choice' ? ex.answer.correct : 0;
    await p.click(`button.choice[data-i="${idx}"]`);
    await p.click('[data-role="submit"]');
    await p.waitForSelector('[data-role="next-question"]');
    await p.click('[data-role="next-question"]');
    if (i < 2) await p.waitForSelector('.ex-card');
  }
  await p.waitForSelector('[data-role="series-recap"]');
  const recap = await p.evaluate(() => ({
    label: document.querySelector('[data-role="series-stars"]')?.getAttribute('aria-label'),
    progress: JSON.parse(localStorage.getItem('compendium-seconde.progress') || '{}'),
    text: document.querySelector('.serie-recap')?.textContent,
  }));
  t(recap.label === '3 étoiles sur 3', 'série terminée sans faute : 3 étoiles affichées', recap.label || '');
  t(recap.progress.classer?.bestStars === 3, '3 étoiles mémorisées sous compendium-seconde.progress', JSON.stringify(recap.progress.classer || {}));

  // 5. Mode adaptatif : proposition après 3 réussites propres
  await clearStore({ seriesLength: 'adaptive' });
  await open(seriesUrl);
  await p.waitForSelector('.ex-card');
  const ad = answers('classer', { kind: 'adaptive' });
  for (let i = 0; i < 3; i++) {
    const idx = ad[i].answer.kind === 'choice' ? ad[i].answer.correct : 0;
    await p.click(`button.choice[data-i="${idx}"]`);
    await p.click('[data-role="submit"]');
    if (i < 2) {
      await p.waitForSelector('[data-role="next-question"]');
      await p.click('[data-role="next-question"]');
      await p.waitForSelector('.ex-card');
    }
  }
  await p.waitForSelector('[data-role="series-offer"]');
  const offer = await p.evaluate(() => ({
    text: document.querySelector('[data-role="series-offer"]')?.textContent,
    accept: document.querySelector('[data-role="accept-offer"]')?.textContent,
    decline: document.querySelector('[data-role="decline-offer"]')?.textContent,
    next: !!document.querySelector('[data-role="next-question"]'),
  }));
  t(/3 exercices d’affilée/.test(offer.text || '') && /Passer à la suite/.test(offer.accept || '') && /Continuer cette série/.test(offer.decline || ''), 'proposition après 3 réussites sans indice', offer.text || '');
  t(!offer.next, '« Question suivante » est masquée pendant la proposition (on utilise les boutons de la proposition)');
  await p.click('[data-role="accept-offer"]');
  await p.waitForSelector('[data-role="series-recap"]');
  t(await p.evaluate(() => document.querySelector('[data-role="series-stars"]')?.getAttribute('aria-label')) === '3 étoiles sur 3', 'accepter la proposition : série terminée avec 3 étoiles');

  // 6. Nombre libre validé
  await clearStore();
  await open('#/reglages');
  await p.waitForSelector('#series-custom');
  await p.click('input[name="series-length"][value="custom"]');
  await p.type('#series-custom', '21');
  await p.click('#series-custom');
  await p.evaluate(() => { const el = document.getElementById('series-custom') as HTMLInputElement; el.dispatchEvent(new Event('change', { bubbles: true })); });
  const err21 = await p.evaluate(() => document.querySelector('[data-role="len-err"]')?.textContent);
  t(/entre 2 et 20/i.test(err21 || ''), 'nombre libre 21 : message d’erreur, non enregistré', err21 || '');
  t(!/"seriesLength":21/.test(await p.evaluate(() => localStorage.getItem('compendium-seconde.settings') || '')), '21 n’est pas stocké');
  await p.evaluate(() => { const el = document.getElementById('series-custom') as HTMLInputElement; el.value = '7'; el.dispatchEvent(new Event('change', { bubbles: true })); });
  const st7 = await p.evaluate(() => localStorage.getItem('compendium-seconde.settings'));
  t(/"seriesLength":7/.test(st7 || ''), 'nombre libre 7 enregistré', st7 || '');

  // 7. Accès depuis le chapitre 01
  await open('#/ch/01-nombres-reels-intervalles');
  await p.waitForSelector('.practice-cta');
  await p.click('.practice-cta a');
  await p.waitForSelector('.ex-types');
  t(await p.evaluate(() => document.querySelectorAll('.ex-types li').length === 6), 'hub d’entraînement : 6 types du chapitre 01');

  const keys = await p.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)]);
  t(keys.every((k) => k.startsWith('compendium-seconde.')), 'clés de stockage toujours préfixées', keys.join(','));
  t(errors.length === 0, 'aucune erreur dans la console', errors.slice(0, 5).join(' | '));
} catch (e) {
  t(false, 'exception', String(e && (e as Error).stack || e));
} finally {
  await browser.close();
  srv?.close();
}
console.log(`\n${n - fails}/${n} tests e2e exercices OK`);
process.exit(fails ? 1 : 0);
