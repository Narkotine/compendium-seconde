/**
 * Contrat des générateurs : on fixe d’abord la solution, puis on construit l’énoncé.
 * Le générateur ne renvoie que des données ; l’affichage, la saisie et la correction
 * sont à la charge du moteur.
 */
import type { Q } from './q';
import type { Rng } from './rng';
import type { RealSet } from './interval';

/** Texte enrichi : formules entre $…$, **gras**, sauts de ligne \n. */
export type Rich = string;

export type NumSet = 'N' | 'Z' | 'D' | 'Q' | 'R';

export type Answer =
  | { kind: 'choice'; options: Rich[]; correct: number; attempts?: 1 | 2 }
  | { kind: 'num'; label: Rich; unit?: string; expect: Q; attempts?: 1 | 2 }
  | { kind: 'interval'; expect: RealSet; attempts?: 1 | 2 };

/** Erreur typique reconnue : la réponse donnée est exactement celle produite par l’erreur. */
export type Mistake =
  | { on: 'choice'; index: number; msg: Rich }
  | { on: 'num'; value: Q; msg: Rich }
  | { on: 'interval'; set: RealSet; msg: Rich };

export interface ExerciseBody {
  title: Rich;
  statement: Rich;
  /** Formule centrée (TeX sans $). */
  display?: string;
  figure?: string;
  form?: Rich;
  answer: Answer;
  hint: Rich;
  mistakes?: Mistake[];
  /** Corrigé rédigé, une ligne par entrée, qui montre la méthode. */
  solution: Rich[];
  /** Réponse en une ligne (bilan). */
  expected: Rich;
  /** Signature de l’énoncé (doublons). */
  key: string;
  /** Données revérifiées par les tests, indépendamment du générateur. */
  data: CheckData;
}

export type CheckData =
  | { kind: 'classer'; tex: string; set: NumSet; simplified?: string }
  | { kind: 'appartient'; tex: string; interval: string; inside: boolean }
  | { kind: 'intervalle'; ineq: string; interval: string }
  | { kind: 'interunion'; op: 'cap' | 'cup'; left: string; right: string; result: string }
  | { kind: 'distance'; a: Q; b: Q; expect: Q }
  | { kind: 'abs'; value: Q; expect: Q }
  | { kind: 'centre-rayon'; a: Q; r: Q; strict: boolean; interval: string };

export interface Exercise extends ExerciseBody {
  chapter: string;
  type: string;
  seed: number;
}

export interface CourseLink {
  href: string;
  label: string;
}

export interface Generator {
  id: string;
  title: string;
  desc: string;
  course: CourseLink;
  example: string;
  generate(rng: Rng): ExerciseBody;
}

export interface ChapterPractice {
  slug: string;
  title: string;
  generators: Generator[];
}
