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

export interface NumField {
  /** Étiquette avant la case (« $x =$ »). */
  label: Rich;
  expect: Q;
  unit?: string;
}

/**
 * Forme exigée d’une réponse numérique : any (toute écriture égale), irreducible (fraction
 * irréductible, entier ou décimal court), int (entier).
 */
export type NumForm = 'any' | 'irreducible';

export type Answer =
  | { kind: 'choice'; options: Rich[]; correct: number; attempts?: 1 | 2 }
  | { kind: 'num'; label: Rich; unit?: string; expect: Q; form?: NumForm; attempts?: 1 | 2 }
  | { kind: 'interval'; expect: RealSet; attempts?: 1 | 2 }
  /**
   * Plusieurs cases numériques. layout coords : « ( … ; … ) ». `accept` remplace l’égalité exacte
   * (vecteur directeur : tout vecteur colinéaire non nul) ; `explain` donne un message ciblé
   * pour une réponse fausse (forme non conforme, par exemple).
   */
  | { kind: 'nums'; fields: NumField[]; layout?: 'coords' | 'row'; before?: Rich; after?: Rich; accept?: (v: Q[]) => boolean; explain?: (v: Q[]) => Rich | null; attempts?: 1 | 2 }
  /** Ensemble fini de solutions (ordre indifférent, ∅ possible). */
  | { kind: 'set'; label: Rich; expect: Q[]; attempts?: 1 | 2 }
  /** Expression d’une variable, comparée exactement comme polynôme ; forme vérifiée. */
  | { kind: 'expr'; v: string; label: Rich; expect: Q[]; form: 'dev' | 'fact' | 'any'; degs?: number[]; tex: string; plain: string; attempts?: 1 | 2 }
  /** Cartes à ranger (glisser-déposer ou flèches) : `order` = indices des cartes dans le bon ordre. */
  | { kind: 'order'; items: Rich[]; order: number[]; first: string; last: string; why?: (got: number[]) => Rich | null; attempts?: 1 | 2 }
  /**
   * Grille de cases à choix (tableau de signes, de variations, vrai/faux) : chaque case prend
   * une valeur de `choices`. `expect[r][c]` = indice attendu.
   */
  | { kind: 'grid'; corner?: Rich; cols: Rich[]; rows: Rich[]; choices: string[]; expect: number[][]; rowWhy?: Rich[]; attempts?: 1 | 2 };

/** Erreur typique reconnue : la réponse donnée est exactement celle produite par l’erreur. */
export type Mistake =
  | { on: 'choice'; index: number; msg: Rich }
  | { on: 'num'; value: Q; msg: Rich }
  | { on: 'interval'; set: RealSet; msg: Rich }
  | { on: 'nums'; values: Q[]; msg: Rich }
  | { on: 'field'; field: number; value: Q; msg: Rich }
  | { on: 'set'; values: Q[]; msg: Rich }
  | { on: 'expr'; value: Q[]; msg: Rich }
  | { on: 'order'; order: number[]; msg: Rich }
  | { on: 'grid'; cells: number[][]; msg: Rich };

export interface ExerciseBody {
  title: Rich;
  statement: Rich;
  /** Formule centrée (TeX sans $). */
  display?: string;
  /** Figure SVG générée (repère, courbe, arbre…). */
  figure?: string;
  /** Programme Python affiché tel quel (pas d’exécution). */
  code?: string;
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
  | { kind: 'centre-rayon'; a: Q; r: Q; strict: boolean; interval: string }
  /** Données brutes des chapitres 02 à 18, revérifiées par tests/verify.ts. */
  | { kind: 'gen'; [k: string]: unknown };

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
