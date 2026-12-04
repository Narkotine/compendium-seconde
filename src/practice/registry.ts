import type { ChapterPractice } from './engine/types';
import { ch01 } from './ch01';
import { ch02 } from './ch02';
import { ch03 } from './ch03';

export const practiceChapters: ChapterPractice[] = [ch01, ch02, ch03];

export function practiceFor(slug: string): ChapterPractice | undefined {
  return practiceChapters.find((c) => c.slug === slug);
}

export function typeIds(ch: ChapterPractice): string[] {
  return ch.generators.map((g) => g.id);
}
