import type { Exercise } from '../../src/practice/engine/types';
import type { Verifier } from '../verify';

const D = (ex: Exercise) => ex.data as Record<string, any>;
const A = (ex: Exercise) => ex.answer as any;
const f = (v: { n: number; d: number }) => v.n / v.d;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7;
const ans = (ex: Exercise) => f(A(ex).expect);

export const ch13: Record<string, Verifier> = {
  'c13-proportion': (ex) => { const d = D(ex); return near(ans(ex), d.form === 'pp' ? d.p1 * d.p2 / 100 : 100 * d.nA / d.nE) ? null : 'proportion'; },
  'c13-taux': (ex) => { const d = D(ex); return near(ans(ex), 100 * (f(d.V1) - d.V0) / d.V0) ? null : 'taux'; },
  'c13-appliquer': (ex) => { const d = D(ex); return near(ans(ex), d.V0 * (1 + f(d.tp) / 100)) ? null : 'valeur finale'; },
  'c13-valeur-initiale': (ex) => { const d = D(ex); return near(ans(ex) * (1 + f(d.tp) / 100), f(d.V1)) ? null : 'valeur initiale'; },
  'c13-successives': (ex) => { const d = D(ex); return near(ans(ex), 100 * ((1 + f(d.t1) / 100) * (1 + f(d.t2) / 100) - 1)) ? null : 'global'; },
  'c13-reciproque': (ex) => { const d = D(ex); return near((1 + f(d.tp) / 100) * (1 + ans(ex) / 100), 1) ? null : 'réciproque'; },
};
