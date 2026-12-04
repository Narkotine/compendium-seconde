/** Générateurs du chapitre 04 — Calcul littéral. Réponses comparées comme polynômes exacts. */
import { q, texQ, eq } from '../engine/q';
import type { Rng } from '../engine/rng';
import type { ChapterPractice, ExerciseBody, Generator, Mistake } from '../engine/types';
import { P, pmul, padd, psub, pscale, texPoly, plainPoly, type Poly } from '../engine/poly';
import { linkTo, mcq, par, term } from '../gen/util';

const CH = '04-calcul-litteral';
const link = linkTo(CH);
const lin = (a: number, b: number) => P(b, a);
const L = (a: number, b: number) => texPoly(lin(a, b));
const Lp = (a: number, b: number) => plainPoly(lin(a, b));
const exprAns = (label: string, expect: Poly, form: 'dev' | 'fact', tex: string, plain: string, degs?: number[]) =>
  ({ kind: 'expr' as const, v: 'x', label, expect, form, tex, plain, degs, attempts: 2 as const });
const em = (value: Poly, msg: string): Mistake => ({ on: 'expr', value, msg });
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

// ------------------------------------------------------------------ développer
const developper: Generator = {
  id: 'c04-developper',
  title: 'Développer et réduire',
  desc: 'Développer un produit de facteurs du premier degré, avec un signe moins devant si besoin.',
  course: link('s1', '§ 1 Développer et réduire'),
  example: '(2x+3)(x-4) = 2x^2-5x-12',
  generate(rng: Rng): ExerciseBody {
    const a = rng.signed(1, 5), b = rng.signed(1, 9), c = rng.signed(1, 4), d = rng.signed(1, 9);
    const minus = rng.chance(0.5);
    const k = rng.signed(2, 6), m = rng.signed(1, 9);
    const prod = pmul(lin(a, b), lin(c, d));
    let tex: string, expect: Poly;
    const mistakes: Mistake[] = [];
    const steps: string[] = [];
    if (!minus) {
      tex = `(${L(a, b)})(${L(c, d)})`;
      expect = prod;
      steps.push(`On applique la double distributivité : chaque terme du premier facteur multiplie chaque terme du second.`);
      steps.push(`$${tex} = ${term(a * c, 2, true)}${term(a * d, 1)}${term(b * c, 1)}${term(b * d, 0)}$.`);
      steps.push(`On réduit les termes en $x$ : $${texPoly(expect)}$.`);
      mistakes.push(em(P(b * d, 0, a * c), 'Il manque les deux produits « croisés » : avec la double distributivité, on obtient quatre produits.'));
    } else {
      // k x  -  (ax+b)(cx+d)  avec un terme devant
      tex = `${texPoly(P(m, k))} - (${L(a, b)})(${L(c, d)})`;
      expect = psub(P(m, k), prod);
      steps.push(`On développe d’abord le produit : $(${L(a, b)})(${L(c, d)}) = ${texPoly(prod)}$.`);
      const ng = texPoly(prod.map((x) => q(-x.n, x.d)));
      steps.push(`Le signe moins s’applique à **tout** le produit : $${texPoly(P(m, k))} - (${texPoly(prod)}) = ${texPoly(P(m, k))}${ng.startsWith('-') ? ` - ${ng.slice(1)}` : ` + ${ng}`}$.`);
      steps.push(`On réduit : $${texPoly(expect)}$.`);
      mistakes.push(em(psub(P(m, k), [prod[0], prod[1], q(-prod[2].n, prod[2].d)]), 'Le signe « − » devant la parenthèse change le signe de **tous** les termes du produit développé, pas seulement du premier.'));
      mistakes.push(em(padd(P(m, k), prod), 'Tu as oublié le signe « − » devant le produit : une fois développé, il faut changer le signe de chaque terme.'));
    }
    return {
      title: 'Développer',
      statement: 'Développer et réduire l’expression.',
      display: `A = ${tex}`,
      answer: exprAns('$A =$', expect, 'dev', texPoly(expect), plainPoly(expect)),
      mistakes: mistakes.filter((x) => x.on === 'expr' && plainPoly(x.value) !== plainPoly(expect)),
      hint: '$(a + b)(c + d) = ac + ad + bc + bd$. Mets le produit entre parenthèses avant de soustraire, puis change tous les signes.',
      solution: steps,
      expected: `$A = ${texPoly(expect)}$`,
      key: `dev:${tex}`,
      data: { kind: 'gen', tex },
    };
  },
};

// ------------------------------------------------------------------ identités remarquables
const identites: Generator = {
  id: 'c04-identites',
  title: 'Identités remarquables (développer)',
  desc: 'Développer (ax + b)², (ax − b)² ou (ax + b)(ax − b).',
  course: link('s2', '§ 2 Identités remarquables'),
  example: '(3x-2)^2 = 9x^2-12x+4',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(1, 6), b = rng.int(1, 9);
    const t = rng.pick(['plus', 'moins', 'conj'] as const);
    const ax = a === 1 ? 'x' : `${a}x`;
    let tex: string, expect: Poly, id: string, steps: string[];
    const mistakes: Mistake[] = [];
    if (t === 'plus') {
      tex = `(${ax} + ${b})^2`; expect = P(b * b, 2 * a * b, a * a); id = '(u + v)^2 = u^2 + 2uv + v^2';
      mistakes.push(em(P(b * b, 0, a * a), 'Tu as oublié le double produit $2uv$ : $(u + v)^2 \\neq u^2 + v^2$.'));
      mistakes.push(em(P(b * b, a * b, a * a), 'Le terme du milieu est le **double** produit : $2 \\times u \\times v$.'));
      if (a > 1) mistakes.push(em(P(b * b, 2 * a * b, a), `$(${a}x)^2 = ${a}^2x^2 = ${a * a}x^2$ : le coefficient aussi est élevé au carré.`));
    } else if (t === 'moins') {
      tex = `(${ax} - ${b})^2`; expect = P(b * b, -2 * a * b, a * a); id = '(u - v)^2 = u^2 - 2uv + v^2';
      mistakes.push(em(P(-b * b, 0, a * a), '$(u - v)^2 = u^2 - 2uv + v^2$ : le dernier terme $v^2$ est positif, et le double produit ne doit pas disparaître.'));
      mistakes.push(em(P(b * b, 0, a * a), 'Tu as oublié le double produit $-2uv$.'));
      mistakes.push(em(P(-b * b, -2 * a * b, a * a), 'Le carré $v^2 = ' + b * b + '$ est positif : $(u - v)^2 = u^2 - 2uv + v^2$.'));
      if (a > 1) mistakes.push(em(P(b * b, -2 * a * b, a), `$(${a}x)^2 = ${a * a}x^2$ : le coefficient aussi est élevé au carré.`));
    } else {
      tex = `(${ax} + ${b})(${ax} - ${b})`; expect = P(-b * b, 0, a * a); id = '(u + v)(u - v) = u^2 - v^2';
      mistakes.push(em(P(b * b, 0, a * a), '$(u + v)(u - v) = u^2 - v^2$ : c’est une **différence** de deux carrés.'));
      if (a > 1) mistakes.push(em(P(-b * b, 0, a), `$(${a}x)^2 = ${a * a}x^2$ : le coefficient aussi est élevé au carré.`));
    }
    steps = [
      `On reconnaît $${id}$ avec $u = ${ax}$ et $v = ${b}$.`,
      t === 'conj' ? `$${tex} = (${ax})^2 - ${b}^2 = ${texPoly(expect)}$.` : `$${tex} = (${ax})^2 ${t === 'plus' ? '+' : '-'} 2 \\times ${ax} \\times ${b} + ${b}^2 = ${texPoly(expect)}$.`,
    ];
    return {
      title: 'Identités remarquables',
      statement: 'Développer et réduire à l’aide d’une identité remarquable.',
      display: `B = ${tex}`,
      answer: exprAns('$B =$', expect, 'dev', texPoly(expect), plainPoly(expect)),
      mistakes,
      hint: `Repère $u$ et $v$, puis applique $${id}$.${a > 1 ? ` Attention : $(${ax})^2 = ${a * a}x^2$.` : ''}`,
      solution: steps,
      expected: `$B = ${texPoly(expect)}$`,
      key: `id:${tex}`,
      data: { kind: 'gen', tex },
    };
  },
};

// ------------------------------------------------------------------ facteur commun
const factCommun: Generator = {
  id: 'c04-factoriser-commun',
  title: 'Factoriser par un facteur commun',
  desc: 'Mettre en facteur un monôme ou une parenthèse commune.',
  course: link('s3', '§ 3 Factoriser'),
  example: '(x+2)(3x-1) - (x+2)(x+5) = (x+2)(2x-6)',
  generate(rng: Rng): ExerciseBody {
    if (rng.chance(0.4)) {
      // k x (a x + b) développé : (k a) x² + (k b) x
      const k = rng.int(2, 6), a = rng.signed(1, 7), b = rng.signed(1, 9);
      if (gcd(a, b) !== 1) return factCommun.generate(rng.fork('r'));
      const expect = pmul(P(0, k), lin(a, b));
      const tex = texPoly(expect);
      const plain = `${k}x(${Lp(a, b)})`;
      return {
        title: 'Facteur commun',
        statement: 'Factoriser le plus possible (le facteur commun contient un nombre et $x$).',
        display: `C = ${tex}`,
        answer: exprAns('$C =$', expect, 'fact', `${k}x(${L(a, b)})`, plain, [1, 1]),
        mistakes: [],
        hint: `Les deux termes sont des multiples de $${k}$ et contiennent $x$ : le facteur commun est $${k}x$.`,
        solution: [
          `$${texQ(q(k * a))}x^2 = ${k}x \\times ${a === 1 ? 'x' : a === -1 ? '(-x)' : `${par(a)}x`}$ et $${texQ(q(k * b))}x = ${k}x \\times ${par(b)}$ : le facteur commun est $${k}x$.`,
          `$C = ${k}x(${L(a, b)})$.`,
          `On ne peut plus factoriser : $${a}$ et $${b}$ n’ont pas de diviseur commun autre que $1$.`,
        ],
        expected: `$C = ${k}x(${L(a, b)})$`,
        key: `fc1:${tex}`,
        data: { kind: 'gen', mode: 'mono', expect },
      };
    }
    const a = rng.int(1, 3), b = rng.signed(1, 7);
    const c = rng.signed(1, 5), d = rng.signed(1, 9), e = rng.signed(1, 5), f = rng.signed(1, 9);
    const minus = rng.chance(0.6);
    const sec = minus ? lin(c - e, d - f) : lin(c + e, d + f);
    if (sec[1] === undefined || sec.length < 2 || sec[1].n === 0) return factCommun.generate(rng.fork('z'));
    const F = L(a, b);
    const expect = pmul(lin(a, b), sec);
    const tex = `(${F})(${L(c, d)}) ${minus ? '-' : '+'} (${F})(${L(e, f)})`;
    const sTex = texPoly(sec);
    const mistakes: Mistake[] = [];
    if (minus) mistakes.push(em(pmul(lin(a, b), lin(c - e, d + f)), 'Le signe « − » s’applique à toute la seconde parenthèse : $-(ex + f) = -ex - f$.'));
    return {
      title: 'Facteur commun',
      statement: 'Factoriser l’expression.',
      display: `D = ${tex}`,
      answer: exprAns('$D =$', expect, 'fact', `(${F})(${sTex})`, `(${Lp(a, b)})(${plainPoly(sec)})`, [1, 1]),
      mistakes: mistakes.filter((x) => x.on === 'expr' && plainPoly(x.value) !== plainPoly(expect)),
      hint: `Le facteur commun est la parenthèse $(${F})$. Écris $D = (${F})[\\ldots]$ en recopiant ce qui reste, avec des crochets${minus ? ' et le signe moins devant la seconde parenthèse' : ''}.`,
      solution: [
        `Le facteur commun est $(${F})$.`,
        `$D = (${F})\\left[(${L(c, d)}) ${minus ? '-' : '+'} (${L(e, f)})\\right]$.`,
        `On réduit le crochet : $(${L(c, d)}) ${minus ? '-' : '+'} (${L(e, f)}) = ${sTex}$, d’où $D = (${F})(${sTex})$.`,
      ],
      expected: `$D = (${F})(${sTex})$`,
      key: `fc2:${tex}`,
      data: { kind: 'gen', mode: 'paren', expect, tex },
    };
  },
};

// ------------------------------------------------------------------ factoriser avec une identité
const factIdentite: Generator = {
  id: 'c04-factoriser-identite',
  title: 'Factoriser avec une identité',
  desc: 'Reconnaître u² − v² ou u² ± 2uv + v² et factoriser.',
  course: link('s3', '§ 3 Factoriser'),
  example: '9x^2 - 25 = (3x-5)(3x+5)',
  generate(rng: Rng): ExerciseBody {
    const a = rng.int(1, 7), b = rng.int(1, 9);
    const ax = a === 1 ? 'x' : `${a}x`;
    const t = rng.pick(['diff', 'diff', 'carre+', 'carre-', 'diff2'] as const);
    let expect: Poly, tex: string, ftex: string, plain: string, steps: string[];
    const mistakes: Mistake[] = [];
    if (t === 'diff') {
      expect = P(-b * b, 0, a * a); tex = texPoly(expect);
      ftex = `(${ax} - ${b})(${ax} + ${b})`; plain = `(${ax} - ${b})(${ax} + ${b})`;
      steps = [`$${tex} = (${ax})^2 - ${b}^2$ : c’est $u^2 - v^2$ avec $u = ${ax}$ et $v = ${b}$.`, `$u^2 - v^2 = (u - v)(u + v)$, donc $${tex} = ${ftex}$.`];
    } else if (t === 'diff2') {
      const c = rng.signed(1, 6);
      if (c === b || c === -b) return factIdentite.generate(rng.fork('c'));
      // (ax + c)² - b²
      expect = psub(pmul(lin(a, c), lin(a, c)), P(b * b));
      tex = `(${L(a, c)})^2 - ${b * b}`;
      ftex = `(${L(a, c - b)})(${L(a, c + b)})`; plain = `(${Lp(a, c - b)})(${Lp(a, c + b)})`;
      steps = [`$${tex} = (${L(a, c)})^2 - ${b}^2$ : c’est $u^2 - v^2$ avec $u = ${L(a, c)}$ et $v = ${b}$.`, `$(u - v)(u + v) = (${L(a, c)} - ${b})(${L(a, c)} + ${b}) = ${ftex}$.`];
      mistakes.push(em(pmul(lin(a, c - b * b), lin(a, c + b * b)), `$v^2 = ${b * b}$, donc $v = ${b}$ (et non $${b * b}$).`));
    } else {
      const s = t === 'carre+' ? 1 : -1;
      expect = P(b * b, 2 * a * b * s, a * a); tex = texPoly(expect);
      ftex = `(${ax} ${s > 0 ? '+' : '-'} ${b})^2`; plain = ftex;
      steps = [`$${a * a === 1 ? 'x^2' : `${a * a}x^2`} = (${ax})^2$ et $${b * b} = ${b}^2$ ; le terme du milieu vaut $${s > 0 ? '' : '-'}2 \\times ${ax} \\times ${b}$ : c’est $u^2 ${s > 0 ? '+' : '-'} 2uv + v^2$.`, `Donc $${tex} = ${ftex}$.`];
      mistakes.push(em(pmul(lin(a, -s * b), lin(a, -s * b)), 'Regarde le signe du terme en $x$ : il donne le signe dans la parenthèse.'));
    }
    return {
      title: 'Factoriser avec une identité',
      statement: 'Factoriser à l’aide d’une identité remarquable.',
      display: `E = ${tex}`,
      answer: exprAns('$E =$', expect, 'fact', ftex, plain, [1, 1]),
      mistakes: mistakes.filter((x) => x.on === 'expr' && plainPoly(x.value) !== plainPoly(expect)),
      hint: 'Deux carrés séparés par un moins : $u^2 - v^2 = (u - v)(u + v)$. Trois termes dont deux carrés : regarde si le troisième est le double produit $2uv$.',
      solution: steps,
      expected: `$E = ${ftex}$`,
      key: `fi:${t}:${tex}`,
      data: { kind: 'gen', tex, expect },
    };
  },
};

// ------------------------------------------------------------------ valeur interdite
const valeurInterdite: Generator = {
  id: 'c04-valeur-interdite',
  title: 'Valeur interdite',
  desc: 'Trouver la valeur de x pour laquelle un quotient n’est pas défini.',
  course: link('s5', '§ 5 Expressions fractionnaires ; valeurs interdites'),
  example: '\\dfrac{x+1}{2x-6} \\text{ : } x \\neq 3',
  generate(rng: Rng): ExerciseBody {
    const c = rng.signed(1, 5), x0 = rng.chance(0.7) ? q(rng.signed(1, 9)) : q(rng.signed(1, 9), 2);
    const d = q(-c * x0.n, x0.d);
    if (d.d !== 1) return valeurInterdite.generate(rng.fork('d'));
    const a = rng.signed(1, 4), b = rng.intNot(-9, 9, 0, -a * x0.n / x0.d);
    const den = texPoly(P(d, c));
    const num = texPoly(P(b, a));
    const rootNum = q(-b, a);
    const mistakes: Mistake[] = [];
    if (!eq(rootNum, x0)) mistakes.push({ on: 'num', value: rootNum, msg: 'Cette valeur annule le **numérateur** : le quotient vaut alors $0$, ce qui est permis. C’est le dénominateur qui ne doit pas s’annuler.' });
    if (!eq(q(-x0.n, x0.d), x0)) mistakes.push({ on: 'num', value: q(-x0.n, x0.d), msg: `Résous $${den} = 0$ avec soin : on isole $x$ en changeant de membre, avec le bon signe.` });
    return {
      title: 'Valeur interdite',
      statement: `Pour quelle valeur de $x$ l’expression suivante n’est-elle pas définie ?`,
      display: `F(x) = \\dfrac{${num}}{${den}}`,
      answer: { kind: 'num', label: 'Valeur interdite : $x =$', expect: x0, attempts: 2 },
      mistakes,
      hint: 'On ne peut pas diviser par $0$ : cherche la valeur de $x$ qui annule le **dénominateur**.',
      solution: [
        `L’expression n’est pas définie quand son dénominateur est nul : $${den} = 0$.`,
        `$${texQ(q(c))}x = ${texQ(q(-d.n))}$, donc $x = \\dfrac{${-d.n}}{${c}} = ${texQ(x0)}$.`,
        `La valeur interdite est $${texQ(x0)}$ ; pour tout $x \\neq ${texQ(x0)}$, $F(x)$ existe.`,
      ],
      expected: `$x = ${texQ(x0)}$`,
      key: `vi:${num}/${den}`,
      data: { kind: 'gen', c, d: d.n, x0 },
    };
  },
};

// ------------------------------------------------------------------ isoler une variable
type Formula = { tex: string; target: string; good: string; bad: { o: string; msg: string }[]; steps: string[]; key: string };
function formulas(rng: Rng): Formula {
  const k = rng.int(0, 6);
  const a = rng.int(2, 9), b = rng.int(2, 9), c = rng.int(10, 40);
  if (k === 0) return { tex: 'U = RI', target: 'I', good: 'I = \\dfrac{U}{R}', key: 'URI', bad: [{ o: 'I = UR', msg: 'Pour isoler $I$, on **divise** les deux membres par $R$.' }, { o: 'I = \\dfrac{R}{U}', msg: 'On divise les deux membres par $R$ : $U$ reste au numérateur.' }, { o: 'I = U - R', msg: '$R$ multiplie $I$ : on divise par $R$, on ne soustrait pas.' }], steps: ['$U = RI$, avec $R \\neq 0$.', 'On divise les deux membres par $R$ : $I = \\dfrac{U}{R}$.'] };
  if (k === 1) return { tex: 'd = vt', target: 't', good: 't = \\dfrac{d}{v}', key: 'dvt', bad: [{ o: 't = dv', msg: 'On divise par $v$, on ne multiplie pas.' }, { o: 't = \\dfrac{v}{d}', msg: 'On divise les deux membres par $v$ : $d$ reste au numérateur.' }, { o: 't = d - v', msg: '$v$ multiplie $t$ : on divise par $v$.' }], steps: ['$d = vt$, avec $v \\neq 0$.', 'On divise les deux membres par $v$ : $t = \\dfrac{d}{v}$.'] };
  if (k === 2) return { tex: 'P = 2(L + \\ell)', target: '\\ell', good: '\\ell = \\dfrac{P}{2} - L', key: 'per', bad: [{ o: '\\ell = P - 2L', msg: 'On divise d’abord **tout** le membre par $2$ : $\\dfrac{P}{2} = L + \\ell$.' }, { o: '\\ell = \\dfrac{P - L}{2}', msg: 'Le $2$ multiplie toute la parenthèse : divise par $2$ avant de soustraire $L$.' }, { o: '\\ell = 2P - L', msg: 'Pour annuler « × 2 », on divise par $2$.' }], steps: ['On divise les deux membres par $2$ : $\\dfrac{P}{2} = L + \\ell$.', 'On soustrait $L$ : $\\ell = \\dfrac{P}{2} - L$.'] };
  if (k === 3) return { tex: 'V = \\pi r^2 h', target: 'h', good: 'h = \\dfrac{V}{\\pi r^2}', key: 'cyl', bad: [{ o: 'h = V - \\pi r^2', msg: '$\\pi r^2$ multiplie $h$ : on divise par $\\pi r^2$.' }, { o: 'h = \\dfrac{\\pi r^2}{V}', msg: '$V$ reste au numérateur : on divise les deux membres par $\\pi r^2$.' }, { o: 'h = \\dfrac{V}{\\pi} r^2', msg: 'On divise par $\\pi r^2$ en entier : $r^2$ va au dénominateur.' }], steps: ['$V = \\pi r^2 \\times h$ avec $r \\neq 0$.', 'On divise les deux membres par $\\pi r^2$ : $h = \\dfrac{V}{\\pi r^2}$.'] };
  if (k === 4) return { tex: 'E = \\dfrac{1}{2} m v^2', target: 'm', good: 'm = \\dfrac{2E}{v^2}', key: 'Ec', bad: [{ o: 'm = \\dfrac{E}{2v^2}', msg: 'Pour annuler « × 1/2 », on multiplie par $2$ : le $2$ va au numérateur.' }, { o: 'm = 2E - v^2', msg: '$v^2$ multiplie $m$ : on divise par $v^2$.' }, { o: 'm = \\dfrac{2v^2}{E}', msg: 'On divise par $v^2$ : $E$ reste au numérateur.' }], steps: ['On multiplie les deux membres par $2$ : $2E = m v^2$.', 'On divise par $v^2$ (non nul) : $m = \\dfrac{2E}{v^2}$.'] };
  if (k === 5) return { tex: `${a}x + ${b}y = ${c}`, target: 'y', good: `y = \\dfrac{${c} - ${a}x}{${b}}`, key: `lin${a}${b}${c}`, bad: [{ o: `y = \\dfrac{${c} + ${a}x}{${b}}`, msg: `Pour faire passer $${a}x$ de l’autre côté, on le **soustrait** des deux membres.` }, { o: `y = ${c} - ${a}x - ${b}`, msg: `$${b}$ multiplie $y$ : on divise par $${b}$, on ne soustrait pas.` }, { o: `y = \\dfrac{${c}}{${b}} - ${a}x`, msg: `On divise **tout** le membre $${c} - ${a}x$ par $${b}$.` }], steps: [`On soustrait $${a}x$ des deux membres : $${b}y = ${c} - ${a}x$.`, `On divise par $${b}$ : $y = \\dfrac{${c} - ${a}x}{${b}}$.`] };
  return { tex: `y = ${a}x - ${b}`, target: 'x', good: `x = \\dfrac{y + ${b}}{${a}}`, key: `aff${a}${b}`, bad: [{ o: `x = \\dfrac{y - ${b}}{${a}}`, msg: `Pour annuler « $-${b}$ », on **ajoute** $${b}$ aux deux membres.` }, { o: `x = \\dfrac{y}{${a}} + ${b}`, msg: `On ajoute d’abord $${b}$, puis on divise **tout** par $${a}$.` }, { o: `x = ${a}y + ${b}`, msg: `$${a}$ multiplie $x$ : on divise par $${a}$.` }], steps: [`On ajoute $${b}$ aux deux membres : $y + ${b} = ${a}x$.`, `On divise par $${a}$ : $x = \\dfrac{y + ${b}}{${a}}$.`] };
}
const isoler: Generator = {
  id: 'c04-isoler',
  title: 'Isoler une variable',
  desc: 'Choisir la bonne expression d’une grandeur à partir d’une formule (physique, géométrie).',
  course: link('s6', '§ 6 Isoler une variable dans une formule'),
  example: 'U = RI \\iff I = \\dfrac{U}{R}',
  generate(rng: Rng): ExerciseBody {
    const f = formulas(rng);
    const { answer, mistakes } = mcq(rng, `$${f.good}$`, f.bad.map((b) => ({ o: `$${b.o}$`, msg: b.msg })));
    return {
      title: 'Isoler une variable',
      statement: `On a $${f.tex}$ (les grandeurs sont non nulles). Exprimer $${f.target}$ en fonction des autres grandeurs.`,
      display: f.tex,
      answer,
      mistakes,
      hint: 'On fait les mêmes opérations sur les deux membres, en « défaisant » les opérations dans l’ordre inverse : d’abord les additions et soustractions, puis les multiplications et divisions.',
      solution: [...f.steps, `Donc $${f.good}$.`],
      expected: `$${f.good}$`,
      key: `iso:${f.key}`,
      data: { kind: 'gen', key: f.key },
    };
  },
};

export const ch04: ChapterPractice = {
  slug: CH,
  title: 'Calcul littéral',
  generators: [developper, identites, factCommun, factIdentite, valeurInterdite, isoler],
};
export { pscale };
