/**
 * Pages « S’entraîner » : liste des types d’un chapitre, et déroulement d’une série.
 */
import { $, esc } from '../../ui';
import { rich, tex } from './rich';
import {
  getSeriesLength, setSeriesLength, recordSeriesResult, saveSerie, loadSerie, clearSerie, getProgress,
} from '../../store';
import { generate, uniqueSeed } from '../engine/build';
import { checkAnswer, type StudentValue } from '../engine/answers';
import { seedToStr, strToSeed, randomSeed } from '../engine/rng';
import {
  startSeries, useHint, recordWrong, recordCorrect, recordMissed, acceptOffer, declineOffer, abandon,
  advance, starsFor, nextType, validateCustomLength, type SeriesState,
} from '../engine/series';
import { practiceFor, typeIds } from '../registry';
import type { Answer } from '../engine/types';

export const starStr = (n: number) =>
  `<span class="stars" data-role="series-stars" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span>`;

const attemptsOf = (a: Answer) => a.attempts ?? (a.kind === 'choice' && a.options.length <= 2 ? 1 : 2);

function serieId(slug: string, type: string, seed: number) {
  return `${slug}:${type}:${seedToStr(seed)}`;
}

export function setupHash(slug: string) {
  return `#/entrainement/${slug}`;
}
export function serieHash(slug: string, type: string, seed: number) {
  return `#/entrainement/${slug}/serie?t=${encodeURIComponent(type)}&g=${seedToStr(seed)}`;
}

export function renderPracticeHub(app: HTMLElement, slug: string, topbar: (o: { back?: boolean; title?: string; settings?: boolean }) => string, wire: () => void) {
  const ch = practiceFor(slug);
  if (!ch) {
    app.innerHTML = `${topbar({ back: true, title: 'S’entraîner' })}<main id="main" class="practice"><p>Pas encore d’exercices générés pour ce chapitre.</p><p><a href="#/ch/${slug}">Retour au cours</a></p></main>`;
    wire();
    return;
  }
  const len = getSeriesLength();
  const lenLabel = len.kind === 'adaptive' ? 'série adaptative (défaut)' : `séries de ${len.n} questions`;
  document.title = `S’entraîner · ${ch.title} · Maths Seconde`;
  app.dataset.view = `ex:${slug}`;
  app.innerHTML = `${topbar({ back: true, title: 'S’entraîner', settings: true })}
  <main id="main" class="practice">
    <header class="ch-head">
      <p class="ch-kicker"><a href="#/ch/${ch.slug}">Chapitre</a> · ${esc(ch.title)}</p>
      <h1>S’entraîner</h1>
      <p class="ch-intro">Des exercices nouveaux à chaque série, générés à partir d’une graine (l’adresse se partage). ${esc(lenLabel[0].toUpperCase() + lenLabel.slice(1))}. Tu peux changer la longueur dans les <a href="#/reglages">réglages</a>.</p>
    </header>
    <ol class="ex-types">${ch.generators.map((g) => {
      const st = getProgress(g.id);
      return `<li>
        <div class="ex-type">
          <div class="ex-type-body">
            <h2>${esc(g.title)} ${starStr(st.bestStars)}</h2>
            <p>${esc(g.desc)}</p>
            <p class="muted ex-ex">Exemple : ${tex(g.example, false)}</p>
            <p class="muted"><a class="course-link" href="${g.course.href}">${esc(g.course.label)}</a></p>
          </div>
          <a class="btn" href="${serieHash(ch.slug, g.id, randomSeed())}">Commencer une série</a>
        </div>
      </li>`;
    }).join('')}</ol>
  </main>`;
  wire();
}

export function renderSeries(app: HTMLElement, slug: string, query: URLSearchParams, topbar: (o: { back?: boolean; title?: string; settings?: boolean }) => string, wire: () => void) {
  const ch = practiceFor(slug);
  const type = query.get('t') || '';
  const seed = strToSeed(query.get('g'));
  if (!ch || !type || seed == null || !ch.generators.some((g) => g.id === type)) {
    location.hash = setupHash(slug);
    return;
  }
  const id = serieId(slug, type, seed);
  const types = typeIds(ch);
  let state: SeriesState = loadSerie<SeriesState>(id) || startAndPrepare(slug, type, types, seed);
  persist();

  const gen = (it: { type: string; seed: number }) => generate(ch, it.type, it.seed);
  let current = gen(state.items[Math.min(state.index, state.items.length - 1)] || state.items[0]);
  let feedback: { kind: 'ok' | 'wrong' | 'missed' | 'unreadable'; msg?: string } | null = null;
  let revealed = false;

  function persist() { saveSerie(id, state); }

  function startAndPrepare(slug0: string, type0: string, types0: string[], seed0: number): SeriesState {
    const s = startSeries({ slug: slug0, type: type0, types: types0, seed: seed0, length: getSeriesLength() });
    const seen = new Set<string>();
    s.items = s.items.map((it, i) => {
      const u = uniqueSeed(ch!, it.type, it.seed, seen, i);
      return { type: it.type, seed: u.seed };
    });
    return s;
  }

  function goNextType() {
    const nxt = nextType(types, type);
    if (nxt) location.hash = serieHash(slug, nxt, randomSeed());
    else location.hash = setupHash(slug);
  }

  function finishAbandoned() {
    state = abandon(state);
    persist();
    recordSeriesResult(type, 0, true);
    clearSerie(id);
    goNextType();
  }

  function finishCompleted() {
    const stars = starsFor(state);
    recordSeriesResult(type, stars, false);
    persist();
    paint();
  }

  function readInput(): StudentValue | null {
    if (current.answer.kind === 'choice') {
      const sel = $('button.choice[aria-pressed="true"]');
      if (!sel) return null;
      return { kind: 'choice', index: Number(sel.getAttribute('data-i')) };
    }
    if (current.answer.kind === 'num') {
      const raw = $<HTMLInputElement>('#ans-num')?.value ?? '';
      return { kind: 'num', raw };
    }
    return { kind: 'interval', raw: readInterval() };
  }

  function readInterval(): string {
    const empty = $<HTMLButtonElement>('[data-role="ival-empty"]');
    if (empty?.getAttribute('aria-pressed') === 'true') return '∅';
    const parts = [...app.querySelectorAll<HTMLElement>('[data-role="ival-part"]')].map((el) => {
      if (el.hidden) return null;
      const loB = el.querySelector<HTMLButtonElement>('[data-end="lo"].bracket')!;
      const hiB = el.querySelector<HTMLButtonElement>('[data-end="hi"].bracket')!;
      const lo = el.querySelector<HTMLInputElement>('[data-end="lo"].bound')!.value.trim();
      const hi = el.querySelector<HTMLInputElement>('[data-end="hi"].bound')!.value.trim();
      return `${loB.dataset.open === '0' ? ']' : '['}${lo} ; ${hi}${hiB.dataset.open === '0' ? '[' : ']'}`;
    }).filter((x): x is string => !!x && !/\[\s*;\s*[\]]/.test(x.replace(/\s/g, '').replace(/;/, ';')));
    const filled = parts.filter((p) => !/^[[\]]\s*;\s*[[\]]$/.test(p.replace(/\s/g, '')));
    return filled.join(' ∪ ');
  }

  function submit() {
    if (state.status !== 'running') return;
    const value = readInput();
    if (!value || (value.kind === 'choice' && Number.isNaN((value as { index: number }).index)) || (value.kind === 'num' && !value.raw.trim()) || (value.kind === 'interval' && !value.raw.trim())) {
      feedback = { kind: 'unreadable', msg: current.answer.kind === 'choice' ? 'Choisis une proposition.' : 'Entre une réponse avant de valider.' };
      paint();
      return;
    }
    const res = checkAnswer(current.answer, value, current.mistakes);
    if (res.status === 'unreadable') {
      feedback = { kind: 'unreadable', msg: res.msg };
      paint();
      return;
    }
    if (res.status === 'ok') {
      state = recordCorrect(state);
      persist();
      feedback = { kind: 'ok' };
      paint();
      return;
    }
    state = recordWrong(state);
    persist();
    const max = attemptsOf(current.answer);
    if (state.attemptsOnCurrent >= max) {
      state = recordMissed(state);
      persist();
      revealed = true;
      feedback = { kind: 'missed', msg: res.msg };
    } else {
      feedback = { kind: 'wrong', msg: res.msg };
    }
    paint();
  }

  function paint() {
    const g = ch!.generators.find((x) => x.id === type)!;
    const total = state.items.length;
    const qn = Math.min(state.index + 1, total);
    const done = state.status === 'completed' || state.status === 'abandoned';
    document.title = `${g.title} · S’entraîner · Maths Seconde`;
    app.dataset.view = 'serie';
    const progressLabel = state.length.kind === 'adaptive'
      ? `Question ${qn} · série adaptative${total !== 5 || state.errorCount ? ` (${total} prévues)` : ''}`
      : `Question ${qn} sur ${total}`;

    if (done) {
      const stars = starsFor(state);
      const abandoned = state.status === 'abandoned';
      const n = state.outcomes.length;
      const clean = state.outcomes.filter((o) => o === 'clean').length;
      app.innerHTML = `${topbar({ back: true, title: g.title, settings: true })}
      <main id="main" class="practice practice--serie" data-status="${state.status}">
        <header class="serie-head">
          <p class="ch-kicker"><a href="${setupHash(slug)}">S’entraîner</a> · ${esc(ch!.title)}</p>
          <h1>Série terminée</h1>
        </header>
        <section class="serie-recap" data-role="series-recap">
          ${abandoned ? `<p>Cette série a été quittée en cours : elle ne rapporte pas d’étoiles.</p>` : ''}
          <p class="recap-stars">${starStr(stars)}</p>
          ${abandoned ? '' : `<p>${stars === 3 ? 'Parfait : toutes les questions ont été réussies du premier coup, sans indice.' : stars === 2 ? 'Très bien : au moins les deux tiers ont été réussis du premier coup, sans indice.' : 'Série terminée. En t’entraînant, tu pourras viser deux ou trois étoiles.'}</p>
          <p class="muted">${clean} réussite${clean > 1 ? 's' : ''} sans indice au premier essai, sur ${n} question${n > 1 ? 's' : ''}.</p>`}
          <p class="serie-actions">
            <a class="btn" href="${serieHash(slug, type, randomSeed())}">Recommencer ce type</a>
            ${nextType(types, type) ? `<a class="btn btn--ghost" href="${serieHash(slug, nextType(types, type)!, randomSeed())}">Exercice suivant du chapitre</a>` : `<a class="btn btn--ghost" href="${setupHash(slug)}">Retour aux types</a>`}
          </p>
        </section>
      </main>`;
      wire();
      if (state.status === 'completed') clearSerie(id);
      return;
    }

    current = gen(state.items[state.index]);
    const waiting = state.status === 'answered' || state.status === 'offer' || feedback?.kind === 'ok' || feedback?.kind === 'missed';
    const showHint = state.usedHintOnCurrent || feedback?.kind === 'wrong' || feedback?.kind === 'missed';
    const showSol = revealed || feedback?.kind === 'missed';

    app.innerHTML = `${topbar({ back: true, title: g.title, settings: true })}
    <main id="main" class="practice practice--serie" data-status="${state.status}" data-type="${esc(type)}">
      <header class="serie-head">
        <p class="ch-kicker"><a href="${setupHash(slug)}">S’entraîner</a> · ${esc(ch!.title)} · ${esc(g.title)}</p>
        <p class="serie-progress" aria-live="polite">${esc(progressLabel)}</p>
        <div class="serie-bar" aria-hidden="true"><span style="width:${Math.min(100, (state.outcomes.length / Math.max(total, 1)) * 100)}%"></span></div>
      </header>
      <article class="ex-card" data-role="exercise">
        <h1 class="ex-title">${rich(current.title)}</h1>
        <div class="ex-stmt">${rich(current.statement)}</div>
        ${current.display ? `<div class="ex-display">${tex(current.display, true)}</div>` : ''}
        ${current.form ? `<p class="ex-form muted">${rich(current.form)}</p>` : ''}
        <div class="ex-input" ${waiting ? 'data-locked="1"' : ''}>${renderInput(current.answer, waiting)}</div>
        <div class="ex-feedback" aria-live="polite">${feedbackHtml()}</div>
        ${showHint ? `<aside class="ex-hint"><p class="ex-label">Indice</p><p>${rich(current.hint)}</p></aside>` : ''}
        ${showSol ? `<aside class="ex-sol"><p class="ex-label">Corrigé</p>${current.solution.map((l) => `<p>${rich(l)}</p>`).join('')}<p class="ex-expected"><strong>Réponse :</strong> ${rich(current.expected)}</p></aside>` : ''}
        ${state.status === 'offer' ? offerHtml() : ''}
        <div class="ex-main-actions">
          ${waiting || state.status === 'offer' ? '' : `<button type="button" class="btn" data-role="submit">Valider</button>
            ${state.usedHintOnCurrent || showHint ? '' : `<button type="button" class="btn btn--ghost" data-role="hint">Indice</button>`}
            ${showSol ? '' : `<button type="button" class="btn btn--ghost" data-role="reveal">Voir le corrigé</button>`}`}
          ${waiting && state.status !== 'offer' ? `<button type="button" class="btn" data-role="next-question">${state.index + 1 >= state.items.length ? 'Voir le bilan' : 'Question suivante'}</button>` : ''}
        </div>
      </article>
      <p class="ex-quit-wrap">
        <button type="button" class="btn-quit-series" data-role="quit-series">Quitter la série → exercice suivant du chapitre</button>
      </p>
    </main>`;
    wire();
    bind();
  }

  function offerHtml() {
    return `<aside class="ex-offer" data-role="series-offer">
      <p>Tu as réussi <strong>3 exercices d’affilée</strong> sans indice. Tu peux passer à la suite, ou continuer cette série si tu veux encore t’entraîner.</p>
      <p class="serie-actions">
        <button type="button" class="btn" data-role="accept-offer">Passer à la suite</button>
        <button type="button" class="btn btn--ghost" data-role="decline-offer">Continuer cette série</button>
      </p>
    </aside>`;
  }

  function feedbackHtml() {
    if (!feedback) return '';
    if (feedback.kind === 'ok') return `<p class="fb fb--ok">C’est juste.${feedback.msg ? ' ' + rich(feedback.msg) : ''}</p>`;
    if (feedback.kind === 'unreadable') return `<p class="fb fb--soft">${esc(feedback.msg || '')}</p>`;
    if (feedback.kind === 'missed') return `<p class="fb fb--miss">${feedback.msg ? rich(feedback.msg) + ' ' : ''}Voici le corrigé rédigé, avec la méthode.</p>`;
    return `<p class="fb fb--no">${feedback.msg ? rich(feedback.msg) : 'Ce n’est pas la bonne réponse. Relis l’énoncé, ou demande un indice.'}</p>`;
  }

  function bind() {
    const submitBtn = $('[data-role="submit"]');
    if (submitBtn) submitBtn.addEventListener('click', submit);
    $('[data-role="hint"]')?.addEventListener('click', () => {
      state = useHint(state);
      persist();
      paint();
    });
    $('[data-role="reveal"]')?.addEventListener('click', () => {
      state = recordMissed(state);
      persist();
      revealed = true;
      feedback = { kind: 'missed' };
      paint();
    });
    $('[data-role="next-question"]')?.addEventListener('click', () => {
      feedback = null;
      revealed = false;
      if (state.status === 'answered') state = advance(state);
      persist();
      if (state.status === 'completed') finishCompleted();
      else paint();
    });
    $('[data-role="accept-offer"]')?.addEventListener('click', () => {
      state = acceptOffer(state);
      persist();
      finishCompleted();
    });
    $('[data-role="decline-offer"]')?.addEventListener('click', () => {
      state = declineOffer(state);
      persist();
      feedback = null;
      revealed = false;
      paint();
    });
    $('[data-role="quit-series"]')?.addEventListener('click', finishAbandoned);
    bindChoices();
    bindInterval();
    const num = $<HTMLInputElement>('#ans-num');
    if (num) {
      num.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      if (!feedback) num.focus();
    }
  }

  function bindChoices() {
    app.querySelectorAll<HTMLButtonElement>('button.choice').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.closest('.ex-input')?.getAttribute('data-locked')) return;
        app.querySelectorAll('button.choice').forEach((x) => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
      });
    });
  }

  function bindInterval() {
    app.querySelectorAll<HTMLButtonElement>('.bracket').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.closest('.ex-input')?.getAttribute('data-locked')) return;
        const open = b.dataset.open === '1' ? '0' : '1';
        b.dataset.open = open;
        if (b.dataset.end === 'lo') b.textContent = open === '1' ? '[' : ']';
        else b.textContent = open === '1' ? ']' : '[';
      });
    });
    $('[data-role="ival-empty"]')?.addEventListener('click', () => {
      const b = $<HTMLButtonElement>('[data-role="ival-empty"]')!;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      app.querySelectorAll<HTMLElement>('[data-role="ival-part"]').forEach((el) => { el.hidden = on; });
      const u = $('[data-role="ival-union"]');
      if (u) (u as HTMLButtonElement).disabled = on;
    });
    $('[data-role="ival-union"]')?.addEventListener('click', () => {
      const second = $<HTMLElement>('[data-role="ival-part"][data-i="1"]');
      if (second) second.hidden = !second.hidden;
    });
    app.querySelectorAll<HTMLButtonElement>('[data-role="inf"]').forEach((b) => {
      b.addEventListener('click', () => {
        const part = b.closest('[data-role="ival-part"]')!;
        const end = b.dataset.end!;
        const input = part.querySelector<HTMLInputElement>(`.bound[data-end="${end}"]`)!;
        input.value = b.dataset.val || '';
        input.dispatchEvent(new Event('input'));
      });
    });
  }

  paint();
}

function renderInput(answer: Answer, locked: boolean) {
  if (answer.kind === 'choice') {
    return `<div class="choices" role="group" aria-label="Propositions">${answer.options.map((o, i) =>
      `<button type="button" class="choice" data-i="${i}" aria-pressed="false"${locked ? ' disabled' : ''}>${rich(o)}</button>`).join('')}</div>`;
  }
  if (answer.kind === 'num') {
    return `<label class="num-in">${rich(answer.label)} <input id="ans-num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" ${locked ? 'disabled' : ''} aria-label="Réponse">${answer.unit ? ` <span class="unit">${esc(answer.unit)}</span>` : ''}</label>
    <p class="muted ex-help">Entier, décimal (virgule) ou fraction, par exemple 3/2 ou -1,5.</p>`;
  }
  return intervalWidget(locked);
}

function intervalWidget(locked: boolean) {
  const part = (i: number, hidden: boolean) => `<div class="ival-part" data-role="ival-part" data-i="${i}"${hidden ? ' hidden' : ''}>
    <button type="button" class="bracket" data-end="lo" data-open="1" aria-label="Crochet gauche (fermé ou ouvert)" ${locked ? 'disabled' : ''}>[</button>
    <span class="bound-wrap">
      <input class="bound" data-end="lo" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Borne gauche" ${locked ? 'disabled' : ''} placeholder="borne">
      <button type="button" class="inf" data-role="inf" data-end="lo" data-val="-∞" ${locked ? 'disabled' : ''} aria-label="Moins l’infini">−∞</button>
    </span>
    <span class="sep" aria-hidden="true">;</span>
    <span class="bound-wrap">
      <input class="bound" data-end="hi" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Borne droite" ${locked ? 'disabled' : ''} placeholder="borne">
      <button type="button" class="inf" data-role="inf" data-end="hi" data-val="+∞" ${locked ? 'disabled' : ''} aria-label="Plus l’infini">+∞</button>
    </span>
    <button type="button" class="bracket" data-end="hi" data-open="1" aria-label="Crochet droit (fermé ou ouvert)" ${locked ? 'disabled' : ''}>]</button>
  </div>`;
  return `<div class="ival-in" data-role="interval-input">
    ${part(0, false)}
    ${part(1, true)}
    <div class="ival-tools">
      <button type="button" class="btn btn--small btn--ghost" data-role="ival-empty" aria-pressed="false" ${locked ? 'disabled' : ''}>Ensemble vide ∅</button>
      <button type="button" class="btn btn--small btn--ghost" data-role="ival-union" ${locked ? 'disabled' : ''}>Ajouter une réunion ∪</button>
    </div>
    <p class="muted ex-help">Crochets : un clic inverse ouvert / fermé. Du côté d’un infini, le crochet reste ouvert.</p>
  </div>`;
}

export function renderSettings(app: HTMLElement, topbar: (o: { back?: boolean; title?: string; settings?: boolean }) => string, wire: () => void) {
  const { getSeriesLength, setSeriesLength } = settingsApi();
  const cur = getSeriesLength();
  const preset = cur.kind === 'adaptive' ? 'adaptive' : cur.n === 3 || cur.n === 5 || cur.n === 10 ? String(cur.n) : 'custom';
  const customVal = cur.kind === 'fixed' && preset === 'custom' ? String(cur.n) : '';
  document.title = 'Réglages · Maths Seconde';
  app.dataset.view = 'settings';
  app.innerHTML = `${topbar({ back: true, title: 'Réglages' })}
  <main id="main" class="settings">
    <h1>Réglages</h1>
    <section class="card-block" id="longueur">
      <h2>Longueur des séries</h2>
      <p>Par défaut, la série est <strong>adaptative</strong> : après 3 réussites d’affilée sans indice, on te propose de passer à la suite. Chaque erreur allonge la série d’1 question (première erreur) ou de 2 questions (erreurs suivantes), jusqu’à 15.</p>
      <fieldset class="len-set">
        <legend class="sr-only">Longueur d’une série</legend>
        ${[['adaptive', 'Adaptative (recommandé)'], ['3', '3 questions'], ['5', '5 questions'], ['10', '10 questions'], ['custom', 'Nombre libre']].map(([v, l]) =>
          `<label class="opt"><input type="radio" name="series-length" value="${v}" ${preset === v ? 'checked' : ''}> ${l}</label>`).join('')}
        <p class="custom-len"><label for="series-custom">Nombre d’exercices (entre 2 et 20)</label>
          <input id="series-custom" type="number" min="2" max="20" step="1" inputmode="numeric" value="${esc(customVal)}" ${preset === 'custom' ? '' : 'disabled'}></p>
        <p class="len-err" data-role="len-err" hidden></p>
      </fieldset>
    </section>
    <p class="muted">Les réglages restent sur cet appareil, sous une clé préfixée <code>compendium-seconde</code>. Ils ne sont pas envoyés ailleurs.</p>
  </main>`;
  wire();
  const err = $('[data-role="len-err"]')!;
  const custom = $<HTMLInputElement>('#series-custom')!;
  const apply = () => {
    const v = $<HTMLInputElement>('input[name="series-length"]:checked')?.value;
    custom.disabled = v !== 'custom';
    if (v === 'adaptive') { setSeriesLength({ kind: 'adaptive' }); err.hidden = true; return; }
    if (v === '3' || v === '5' || v === '10') { setSeriesLength({ kind: 'fixed', n: Number(v) }); err.hidden = true; return; }
    const r = validateCustomLength(custom.value);
    if (!r.ok) { err.hidden = false; err.textContent = r.msg; return; }
    err.hidden = true;
    setSeriesLength({ kind: 'fixed', n: r.n });
  };
  app.querySelectorAll<HTMLInputElement>('input[name="series-length"]').forEach((r) => r.addEventListener('change', () => {
    if (r.value === 'custom') { custom.disabled = false; custom.focus(); if (!custom.value) return; }
    apply();
  }));
  custom.addEventListener('change', apply);
  custom.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); apply(); } });
}

function settingsApi() {
  return { getSeriesLength, setSeriesLength };
}
