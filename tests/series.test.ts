/**
 * Tests unitaires de la logique de série (longueur, allongement, proposition, étoiles).
 */
import {
  startSeries, useHint, recordWrong, recordCorrect, recordMissed, acceptOffer, declineOffer,
  abandon, advance, starsFor, starsForOutcomes, extrasAfterError, parseLengthSetting,
  validateCustomLength, initialTarget, nextType, ADAPTIVE_BASE, ADAPTIVE_MAX, MIN_LENGTH, MAX_LENGTH,
  type SeriesState, type ItemOutcome,
} from '../src/practice/engine/series';

let fails = 0, n = 0;
const t = (ok: boolean, msg: string, extra = '') => {
  n++;
  if (!ok) fails++;
  console.log(`${ok ? '✓' : '✗'} ${msg}${!ok && extra !== '' ? ' — ' + extra : ''}`);
};
const eq = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const types = ['classer', 'ecrire-intervalle', 'appartient', 'inter-union', 'distance', 'centre-rayon'];

function start(kind: 'adaptive' | 'fixed' = 'adaptive', nQ = 5, type = 'classer'): SeriesState {
  return startSeries({
    slug: '01-nombres-reels-intervalles',
    type,
    types,
    seed: 123,
    length: kind === 'adaptive' ? { kind: 'adaptive' } : { kind: 'fixed', n: nQ },
  });
}

function play(s: SeriesState, action: 'clean' | 'solved' | 'missed' | 'hint-then-ok' | 'wrong-then-ok'): SeriesState {
  if (action === 'clean') return recordCorrect(s);
  if (action === 'hint-then-ok') return recordCorrect(useHint(s));
  if (action === 'wrong-then-ok') return recordCorrect(recordWrong(s));
  if (action === 'solved') return recordCorrect(recordWrong(s));
  return recordMissed(s);
}

function nextQ(s: SeriesState): SeriesState {
  if (s.status === 'answered') return advance(s);
  return s;
}

// ------------------------------------------------------------------ longueur
t(eq(parseLengthSetting(undefined), { kind: 'adaptive' }), 'longueur : défaut adaptatif (undefined)');
t(eq(parseLengthSetting('adaptive'), { kind: 'adaptive' }), 'longueur : « adaptive »');
t(eq(parseLengthSetting('adaptative'), { kind: 'adaptive' }), 'longueur : « adaptative » (alias)');
t(eq(parseLengthSetting(3), { kind: 'fixed', n: 3 }), 'longueur : 3');
t(eq(parseLengthSetting(5), { kind: 'fixed', n: 5 }), 'longueur : 5');
t(eq(parseLengthSetting(10), { kind: 'fixed', n: 10 }), 'longueur : 10');
t(eq(parseLengthSetting(7), { kind: 'fixed', n: 7 }), 'longueur : libre 7');
t(eq(parseLengthSetting('8'), { kind: 'fixed', n: 8 }), 'longueur : chaîne « 8 »');
t(eq(parseLengthSetting(1), { kind: 'adaptive' }), 'longueur : 1 rejeté → adaptatif');
t(eq(parseLengthSetting(21), { kind: 'adaptive' }), 'longueur : 21 rejeté → adaptatif');
t(eq(parseLengthSetting(3.5), { kind: 'adaptive' }), 'longueur : non entier rejeté');
t(validateCustomLength('6').ok === true && (validateCustomLength('6') as { n: number }).n === 6, 'saisie libre 6 acceptée');
t(validateCustomLength('1').ok === false, 'saisie libre 1 rejetée');
t(validateCustomLength('20').ok === true, 'saisie libre 20 acceptée');
t(validateCustomLength('21').ok === false, 'saisie libre 21 rejetée');
t(validateCustomLength('abc').ok === false, 'saisie libre non numérique rejetée');
t(validateCustomLength('').ok === false, 'saisie libre vide rejetée');
t(initialTarget({ kind: 'adaptive' }) === ADAPTIVE_BASE, 'cible initiale adaptative = 5');
t(start('adaptive').items.length === 5, 'série adaptative : 5 questions au départ');
t(start('fixed', 3).items.length === 3, 'série fixe : 3 questions');
t(start('fixed', 10).items.length === 10, 'série fixe : 10 questions');
t(start('fixed', 7).items.length === 7, 'série fixe : 7 questions (libre)');

// ------------------------------------------------------------------ extras
t(extrasAfterError(1) === 1, '1re erreur : +1 question');
t(extrasAfterError(2) === 2, '2e erreur : +2 questions');
t(extrasAfterError(3) === 2, '3e erreur : +2 questions');

{
  let s = start('adaptive');
  s = recordWrong(s);
  t(s.items.length === 6 && s.errorCount === 1, 'adaptatif : 1re erreur allonge à 6', `${s.items.length}/${s.errorCount}`);
  s = recordCorrect(s); // same question, already counted
  s = nextQ(s);
  s = recordWrong(s);
  t(s.items.length === 8 && s.errorCount === 2, 'adaptatif : 2e erreur allonge de 2 (→ 8)', `${s.items.length}/${s.errorCount}`);
  // même question, deuxième essai faux : pas de nouvel allongement
  const len = s.items.length;
  s = recordWrong(s);
  t(s.items.length === len && s.errorCount === 2, 'une question n’allonge qu’une fois, même après plusieurs essais');
  t(s.items.every((it) => it.type === 'classer'), 'questions ajoutées du même type');
}

{
  let s = start('adaptive');
  // remplir jusqu’au plafond
  for (let i = 0; i < 20; i++) {
    s = recordWrong(s);
    if (s.status === 'answered') s = nextQ(s);
    else s = recordMissed(s), s = nextQ(s);
    if (s.status === 'completed' || s.items.length >= ADAPTIVE_MAX) break;
  }
  t(s.items.length <= ADAPTIVE_MAX, `plafond adaptatif respecté (≤ ${ADAPTIVE_MAX})`, String(s.items.length));
}

{
  let s = start('fixed', 3);
  s = recordWrong(s);
  t(s.items.length === 3 && s.errorCount === 1, 'mode fixe : une erreur n’allonge pas la série');
}

// ------------------------------------------------------------------ indice
{
  let s = start('adaptive');
  const len = s.items.length;
  s = useHint(s);
  t(s.usedHintOnCurrent && s.items.length === len && s.errorCount === 0, 'un indice ne compte pas comme une erreur et n’allonge pas');
  s = recordCorrect(s);
  t(s.outcomes[0] === 'solved' && s.cleanStreak === 0, 'réussite après indice : pas une réussite propre, série cassée');
}

// ------------------------------------------------------------------ proposition après 3 réussites propres
{
  let s = start('adaptive');
  s = nextQ(play(s, 'clean'));
  s = nextQ(play(s, 'clean'));
  t(s.status === 'running' && s.index === 2, 'après 2 réussites propres : pas encore de proposition');
  s = play(s, 'clean');
  t(s.status === 'offer' && s.outcomes.length === 3 && s.index === 2, 'après 3 réussites propres consécutives : proposition (index inchangé)');
  const before = s.items.length;
  const acc = acceptOffer(s);
  t(acc.status === 'completed' && starsFor(acc) === 3, 'accepter la proposition termine la série avec 3 étoiles');
  t(acc.items.length === before, 'accepter ne rajoute pas de questions');
}

{
  let s = start('adaptive');
  for (let i = 0; i < 3; i++) s = i < 2 ? nextQ(play(s, 'clean')) : play(s, 'clean');
  s = declineOffer(s);
  t(s.status === 'running' && s.index === 3 && s.cleanStreak === 0, 'refuser la proposition : on continue, compteur remis à 0');
  s = nextQ(play(s, 'clean'));
  s = play(s, 'clean');
  t(s.status === 'answered' || s.status === 'completed', 'il faut 3 nouvelles réussites propres pour une nouvelle proposition', s.status);
  // encore une pour atteindre 3 depuis le reset (on en a 2)
  if (s.status === 'answered') s = nextQ(s);
  if (s.status === 'running') s = play(s, 'clean');
  t(s.status === 'offer' || s.index + 1 >= s.items.length, 'nouvelle proposition après 3 nouvelles réussites, sauf fin de série', s.status);
}

{
  let s = start('adaptive');
  s = nextQ(play(s, 'clean'));
  s = nextQ(play(s, 'hint-then-ok'));
  s = play(s, 'clean');
  t(s.status === 'answered' && s.cleanStreak === 1, 'un indice casse la série de 3 réussites propres');
}

{
  let s = start('adaptive');
  s = nextQ(play(s, 'clean'));
  s = nextQ(play(s, 'wrong-then-ok'));
  s = play(s, 'clean');
  t(s.status === 'answered' && s.cleanStreak === 1, 'une erreur casse la série de 3 réussites propres');
}

{
  let s = start('fixed', 5);
  s = nextQ(play(s, 'clean'));
  s = nextQ(play(s, 'clean'));
  s = play(s, 'clean');
  t(s.status === 'answered', 'mode fixe : pas de proposition après 3 réussites propres');
}

{
  // si on arrive en fin de série pile au 3e clean, pas de proposition : on termine
  let s = start('fixed', 3);
  s = nextQ(play(s, 'clean'));
  s = nextQ(play(s, 'clean'));
  s = play(s, 'clean');
  s = advance(s);
  t(s.status === 'completed' && starsFor(s) === 3, 'fin normale d’une série de 3 tout propre : 3 étoiles, pas de proposition');
}

// ------------------------------------------------------------------ étoiles
t(starsForOutcomes(['clean', 'clean', 'clean']) === 3, 'étoiles : 3/3 propres → ★★★');
t(starsForOutcomes(['clean', 'clean', 'solved']) === 2, 'étoiles : 2/3 propres, toutes réussies → ★★');
t(starsForOutcomes(['clean', 'solved', 'solved']) === 1, 'étoiles : 1/3 propres, toutes réussies → ★');
t(starsForOutcomes(['clean', 'clean', 'missed']) === 1, 'étoiles : une question révélée → ★ (série terminée)');
t(starsForOutcomes(['missed', 'missed', 'missed']) === 1, 'étoiles : série terminée sans réussite → ★');
t(starsForOutcomes([]) === 0, 'étoiles : aucune question → 0');
t(starsFor({ ...start(), status: 'running', outcomes: ['clean', 'clean'] }) === 0, 'étoiles : série en cours → 0');

{
  let s = start('fixed', 3);
  s = nextQ(play(s, 'clean'));
  s = play(s, 'clean');
  s = abandon(s);
  t(s.status === 'abandoned' && starsFor(s) === 0, 'abandon en cours : 0 étoile');
}

{
  let s = start('fixed', 3);
  s = nextQ(play(s, 'clean'));
  s = nextQ(play(s, 'clean'));
  s = play(s, 'clean');
  const almost = abandon(s); // encore 'answered', pas completed
  t(almost.status === 'abandoned' && starsFor(almost) === 0, 'abandonner après la dernière réponse, avant le bilan : 0 étoile');
  s = advance(s);
  t(s.status === 'completed' && starsFor(s) === 3, 'bilan confirmé : 3 étoiles');
  t(abandon(s).status === 'completed' && starsFor(abandon(s)) === 3, 'abandon d’une série déjà terminée : inchangé');
}

t(nextType(types, 'classer') === 'ecrire-intervalle', 'type suivant : classer → ecrire-intervalle');
t(nextType(types, 'centre-rayon') === null, 'type suivant : dernier → null');

console.log(`\n${n - fails}/${n} tests séries OK`);
if (fails) process.exit(1);
