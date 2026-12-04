/**
 * Vérifications indépendantes : à partir des données brutes (ex.data), on recalcule
 * la réponse attendue sans passer par le générateur. Une entrée par type.
 */
import type { Exercise } from '../src/practice/engine/types';
import { ch02 } from './verify/ch02';
import { ch03 } from './verify/ch03';
import { ch04 } from './verify/ch04';
import { ch05 } from './verify/ch05';
import { ch06 } from './verify/ch06';
import { ch07 } from './verify/ch07';
import { ch08 } from './verify/ch08';
import { ch09 } from './verify/ch09';
import { ch10 } from './verify/ch10';
import { ch11 } from './verify/ch11';
import { ch12 } from './verify/ch12';
import { ch13 } from './verify/ch13';
import { ch14 } from './verify/ch14';
import { ch15 } from './verify/ch15';
import { ch16 } from './verify/ch16';
import { ch17 } from './verify/ch17';
import { ch18 } from './verify/ch18';

export type Verifier = (ex: Exercise) => string | null;
export const verifiers: Record<string, Verifier> = { ...ch02, ...ch03, ...ch04, ...ch05, ...ch06, ...ch07, ...ch08, ...ch09, ...ch10, ...ch11, ...ch12, ...ch13, ...ch14, ...ch15, ...ch16, ...ch17, ...ch18 };
