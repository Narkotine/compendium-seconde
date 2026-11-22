/**
 * Captures PNG (mobile et ordinateur, clair et sombre) des séries d’exercices.
 *   tsx scripts/captures-series.mts [URL]
 */
import puppeteer, { type Page } from 'puppeteer-core';
import fs from 'node:fs';
import { serve } from './serve-dist.mjs';
import { generate, uniqueSeed } from '../src/practice/engine/build.ts';
import { startSeries } from '../src/practice/engine/series.ts';
import { typeIds, practiceFor } from '../src/practice/registry.ts';
import { seedToStr } from '../src/practice/engine/rng.ts';

const OUT = new URL('../captures/series/', import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
let BASE = process.argv[2] as string | undefined, srv: { close: () => void } | null = null;
if (!BASE) { const s = await serve(); srv = s.srv; BASE = `${s.origin}/compendium-seconde/`; }

const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const ch = practiceFor('01-nombres-reels-intervalles')!;
const types = typeIds(ch);
const SEED = 0x51e2d;

function prepare(type: string, length: { kind: 'adaptive' } | { kind: 'fixed'; n: number }) {
  const s = startSeries({ slug: ch.slug, type, types, seed: SEED, length });
  const seen = new Set<string>();
  s.items = s.items.map((it, i) => {
    const u = uniqueSeed(ch, it.type, it.seed, seen, i);
    return { type: it.type, seed: u.seed };
  });
  return s.items.map((it) => generate(ch, it.type, it.seed));
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });

async function shot(name: string, w: number, h: number, theme: 'light' | 'dark', run: (p: Page) => Promise<void>) {
  const ctx = await browser.createBrowserContext();
  const p = await ctx.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.evaluateOnNewDocument((th) => {
    localStorage.setItem('compendium-seconde.settings', JSON.stringify({ theme: th, seriesLength: 'adaptive' }));
  }, theme);
  await run(p);
  await p.evaluate(async () => { await document.fonts.ready; });
  await p.addStyleTag({ content: '#toasts{display:none!important}' });
  await new Promise((r) => setTimeout(r, 250));
  await p.screenshot({ path: `${OUT}${name}.png` });
  console.log('capture', `captures/series/${name}.png`);
  await ctx.close();
}

const serie = `#/entrainement/${ch.slug}/serie?t=classer&g=${seedToStr(SEED)}`;
const ad = prepare('classer', { kind: 'adaptive' });

async function answer(p: Page, i: number) {
  const idx = ad[i].answer.kind === 'choice' ? ad[i].answer.correct : 0;
  await p.click(`button.choice[data-i="${idx}"]`);
  await p.click('[data-role="submit"]');
  await p.waitForSelector('[data-role="next-question"], [data-role="series-offer"]');
}
async function showQuit(p: Page) {
  await p.evaluate(() => document.querySelector('.ex-quit-wrap')?.scrollIntoView({ block: 'end' }));
  await new Promise((r) => setTimeout(r, 150));
}
async function showOffer(p: Page) {
  await p.evaluate(() => document.querySelector('[data-role="series-offer"]')?.scrollIntoView({ block: 'center' }));
  await new Promise((r) => setTimeout(r, 150));
}

// Exercice en cours avec les deux boutons (mobile clair)
await shot('exercice-deux-boutons-mobile-clair', 390, 844, 'light', async (p) => {
  await p.goto(BASE + serie, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  await answer(p, 0);
  await showQuit(p);
});

// Même écran, ordinateur sombre
await shot('exercice-deux-boutons-ordinateur-sombre', 1280, 900, 'dark', async (p) => {
  await p.goto(BASE + serie, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  await answer(p, 0);
  await showQuit(p);
});

// Proposition après 3 réussites (mobile sombre)
await shot('proposition-3-reussites-mobile-sombre', 390, 844, 'dark', async (p) => {
  await p.goto(BASE + serie, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  for (let i = 0; i < 3; i++) {
    await answer(p, i);
    if (i < 2) {
      await p.click('[data-role="next-question"]');
      await p.waitForSelector('.ex-card');
    }
  }
  await p.waitForSelector('[data-role="series-offer"]');
  await showOffer(p);
});

// Proposition, ordinateur clair
await shot('proposition-3-reussites-ordinateur-clair', 1280, 900, 'light', async (p) => {
  await p.goto(BASE + serie, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  for (let i = 0; i < 3; i++) {
    await answer(p, i);
    if (i < 2) {
      await p.click('[data-role="next-question"]');
      await p.waitForSelector('.ex-card');
    }
  }
  await p.waitForSelector('[data-role="series-offer"]');
  await showOffer(p);
});

// Réglages de longueur (mobile clair + ordinateur sombre)
await shot('reglages-longueur-mobile-clair', 390, 844, 'light', async (p) => {
  await p.goto(BASE + '#/reglages', { waitUntil: 'networkidle0' });
  await p.waitForSelector('input[name="series-length"]');
});
await shot('reglages-longueur-ordinateur-sombre', 1280, 900, 'dark', async (p) => {
  await p.goto(BASE + '#/reglages', { waitUntil: 'networkidle0' });
  await p.waitForSelector('input[name="series-length"]');
});

// Fin de série avec étoiles (mobile clair, ordinateur sombre)
await shot('fin-serie-etoiles-mobile-clair', 390, 844, 'light', async (p) => {
  await p.goto(BASE + serie, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  for (let i = 0; i < 3; i++) {
    await answer(p, i);
    if (i < 2) {
      await p.click('[data-role="next-question"]');
      await p.waitForSelector('.ex-card');
    }
  }
  await p.waitForSelector('[data-role="series-offer"]');
  await p.click('[data-role="accept-offer"]');
  await p.waitForSelector('[data-role="series-recap"]');
});
await shot('fin-serie-etoiles-ordinateur-sombre', 1280, 900, 'dark', async (p) => {
  await p.goto(BASE + serie, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  for (let i = 0; i < 3; i++) {
    await answer(p, i);
    if (i < 2) {
      await p.click('[data-role="next-question"]');
      await p.waitForSelector('.ex-card');
    }
  }
  await p.waitForSelector('[data-role="series-offer"]');
  await p.click('[data-role="accept-offer"]');
  await p.waitForSelector('[data-role="series-recap"]');
});

await browser.close();
srv?.close();
