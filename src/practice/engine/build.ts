/** Construit un exercice à partir d’un type et d’une graine (dédoublonnage inclus). */
import { hashSeed, makeRng } from './rng';
import type { ChapterPractice, Exercise, ExerciseBody } from './types';

export function generate(ch: ChapterPractice, type: string, seed: number): Exercise {
  const g = ch.generators.find((x) => x.id === type);
  if (!g) throw new Error(`type inconnu : ${type}`);
  const body = g.generate(makeRng(seed));
  return { ...body, chapter: ch.slug, type: g.id, seed };
}

/** Recale la graine si l’énoncé (clé) a déjà été vu, pour éviter un doublon dans la série. */
export function uniqueSeed(ch: ChapterPractice, type: string, seed: number, seen: Set<string>, tag: string | number): { seed: number; body: ExerciseBody } {
  const g = ch.generators.find((x) => x.id === type);
  if (!g) throw new Error(`type inconnu : ${type}`);
  let s = seed;
  let body = g.generate(makeRng(s));
  for (let i = 0; i < 16 && seen.has(body.key); i++) {
    s = hashSeed(seed, tag, 'r', i);
    body = g.generate(makeRng(s));
  }
  seen.add(body.key);
  return { seed: s, body };
}
