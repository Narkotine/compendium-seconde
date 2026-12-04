/**
 * Captures PNG des nouveaux exercices (chapitres 02 à 18), mobile et ordinateur, clair et sombre.
 *   tsx scripts/captures-exercices.mts [dossier=captures/exercices] [type…]
 * Sans liste de types : la sélection par défaut ci-dessous.
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import { serve } from './serve-dist.mjs';
import { practiceChapters } from '../src/practice/registry.ts';
import { seedToStr } from '../src/practice/engine/rng.ts';

const args = process.argv.slice(2);
const OUT = new URL(`../${args[0] && !args[0].startsWith('c') ? args.shift() : 'captures/exercices'}/`, import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const SEED = 0x2c0de;
type Shot = { type: string; vp: 'mobile' | 'ordi'; theme: 'light' | 'dark'; hint?: boolean; hub?: boolean };
const DEFAULT: Shot[] = [
  { type: 'c04-factoriser-commun', vp: 'mobile', theme: 'light' },
  { type: 'c06-decomposer', vp: 'ordi', theme: 'light' },
  { type: 'c09-lecture-image', vp: 'mobile', theme: 'dark' },
  { type: 'c11-tableau-signes', vp: 'ordi', theme: 'dark' },
  { type: 'c16-arbre', vp: 'mobile', theme: 'light' },
  { type: 'c18-ordonner', vp: 'ordi', theme: 'light', hint: true },
  { type: 'c10-sens-courbe', vp: 'mobile', theme: 'light', hub: true },
  { type: 'c14-mediane-quartiles', vp: 'ordi', theme: 'dark' },
  { type: 'c15-conditionnelle', vp: 'mobile', theme: 'dark' },
  { type: 'c17-appartenance', vp: 'mobile', theme: 'light' },
  { type: 'c18-while', vp: 'mobile', theme: 'dark' },
];
const list: Shot[] = args.length ? args.flatMap((t) => [{ type: t, vp: 'mobile' as const, theme: 'light' as const }, { type: t, vp: 'ordi' as const, theme: 'dark' as const }]) : DEFAULT;
const { srv, origin } = await serve();
const BASE = `${origin}/compendium-seconde/`;
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
for (const s of list) {
  const ch = practiceChapters.find((c) => c.generators.some((g) => g.id === s.type));
  if (!ch) { console.log('type inconnu', s.type); continue; }
  const ctx = await browser.createBrowserContext();
  const p = await ctx.newPage();
  const [w, h] = s.vp === 'mobile' ? [390, 844] : [1280, 860];
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.evaluateOnNewDocument((th) => { localStorage.setItem('compendium-seconde.settings', JSON.stringify({ theme: th, seriesLength: 'adaptive' })); }, s.theme);
  if (s.hub) {
    await p.goto(`${BASE}#/entrainement/${ch.slug}`, { waitUntil: 'networkidle0' });
    await p.waitForSelector('.ex-types');
    await p.addStyleTag({ content: '#toasts{display:none!important}' });
    await new Promise((r) => setTimeout(r, 200));
    await p.screenshot({ path: `${OUT}hub-${ch.slug.slice(0, 2)}-${s.vp}-${s.theme}.png` });
    console.log('capture', `hub-${ch.slug.slice(0, 2)}-${s.vp}-${s.theme}.png`);
  }
  await p.goto(`${BASE}#/entrainement/${ch.slug}/serie?t=${s.type}&g=${seedToStr(SEED)}`, { waitUntil: 'networkidle0' });
  await p.waitForSelector('.ex-card');
  await p.addStyleTag({ content: '#toasts{display:none!important}' });
  if (s.hint) await p.click('[data-role="hint"]');
  await p.evaluate(async () => { await document.fonts.ready; });
  await new Promise((r) => setTimeout(r, 250));
  const name = `${s.type}-${s.vp}-${s.theme}.png`;
  await p.screenshot({ path: OUT + name, fullPage: s.vp === 'mobile' });
  console.log('capture', name);
  await ctx.close();
}
await browser.close();
srv.close();
