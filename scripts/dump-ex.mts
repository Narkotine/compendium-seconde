/** Aperçu texte de quelques exercices : tsx scripts/dump-ex.mts <type> [nombre] */
import { practiceChapters } from '../src/practice/registry.ts';
import { generate } from '../src/practice/engine/build.ts';
import { hashSeed } from '../src/practice/engine/rng.ts';
const [type, k = '2'] = process.argv.slice(2);
const ch = practiceChapters.find((c) => c.generators.some((g) => g.id === type))!;
for (let i = 0; i < Number(k); i++) {
  const ex = generate(ch, type, hashSeed(type, i, 'dump'));
  const a: any = ex.answer;
  console.log(`--- ${ex.title}\n${ex.statement}${ex.display ? '\n  [' + ex.display + ']' : ''}${ex.code ? '\n' + ex.code : ''}`);
  if (a.options) console.log('  options:', a.options.join(' | '), '→', a.correct);
  if (a.rows) console.log('  grid:', a.rows.join(' | '), '/', a.cols.join(' | '), JSON.stringify(a.expect));
  if (a.items) console.log('  order:', a.items.join(' | '), a.order);
  console.log('  attendu:', ex.expected);
  console.log('  indice:', ex.hint);
  ex.solution.forEach((s) => console.log('  >', s));
  (ex.mistakes || []).forEach((m: any) => console.log('  ! ', m.on, m.msg.slice(0, 90)));
}
