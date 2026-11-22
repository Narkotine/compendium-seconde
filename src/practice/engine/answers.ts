/**
 * Vérification d’une saisie : égalité exacte, messages ciblés, saisie illisible
 * sans consommer d’essai. Les corrigés restent du ressort des générateurs.
 */
import { eq, parseQ, type Q } from './q';
import { diagnoseSet, parseSet, setEq, type RealSet } from './interval';
import type { Answer, Mistake } from './types';

export type StudentValue = { kind: 'choice'; index: number } | { kind: 'num'; raw: string } | { kind: 'interval'; raw: string };

export type CheckResult =
  | { status: 'ok' }
  | { status: 'unreadable'; msg: string }
  | { status: 'wrong'; msg?: string };

export function checkAnswer(answer: Answer, value: StudentValue, mistakes?: Mistake[]): CheckResult {
  if (answer.kind === 'choice') {
    if (value.kind !== 'choice') return { status: 'unreadable', msg: 'Choisis une des propositions.' };
    if (value.index === answer.correct) return { status: 'ok' };
    const m = mistakes?.find((x) => x.on === 'choice' && x.index === value.index);
    return { status: 'wrong', msg: m?.msg };
  }
  if (answer.kind === 'num') {
    if (value.kind !== 'num') return { status: 'unreadable', msg: 'Entre un nombre.' };
    const got = parseQ(value.raw);
    if (!got) return { status: 'unreadable', msg: 'Je n’arrive pas à lire ce nombre. Essaie un entier, un décimal (virgule) ou une fraction, par exemple 3/2 ou -1,5.' };
    if (eq(got, answer.expect)) return { status: 'ok' };
    const m = mistakes?.find((x) => x.on === 'num' && eq(x.value, got));
    if (m) return { status: 'wrong', msg: m.msg };
    if (eq(got, { n: -answer.expect.n, d: answer.expect.d } as Q) && answer.expect.n !== 0) {
      return { status: 'wrong', msg: 'Tu as trouvé l’opposé de la valeur demandée. Une distance ou une valeur absolue est toujours positive.' };
    }
    return { status: 'wrong' };
  }
  // interval
  if (value.kind !== 'interval') return { status: 'unreadable', msg: 'Entre un intervalle.' };
  const got = parseSet(value.raw);
  const diag = diagnoseSet(got, answer.expect);
  if (diag.issue?.kind === 'unreadable') return { status: 'unreadable', msg: diag.msg || 'Je n’arrive pas à lire cet intervalle.' };
  if (diag.ok || (got && setEq(got, answer.expect))) return { status: 'ok' };
  const m = got && mistakes?.find((x) => x.on === 'interval' && setEq(x.set, got));
  if (m) return { status: 'wrong', msg: m.msg };
  if (diag.msg) return { status: 'wrong', msg: diag.msg };
  return { status: 'wrong' };
}
