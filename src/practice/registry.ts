import type { ChapterPractice } from './engine/types';
import { ch01 } from './ch01';

export const practiceChapters: ChapterPractice[] = [ch01];

export function practiceFor(slug: string): ChapterPractice | undefined {
  return practiceChapters.find((c) => c.slug === slug);
}

export function typeIds(ch: ChapterPractice): string[] {
  return ch.generators.map((g) => g.id);
}
