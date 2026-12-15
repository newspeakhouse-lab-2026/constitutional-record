/* The same threshold arithmetic exists three times in this repository:
 *
 *   .github/scripts/tally.py          required(spec, d)
 *   docs/record.js                    requiredFor(spec, d)
 *   .github/workflows/record-amendment.yml   requiredFor(spec, d)
 *
 * record-amendment.yml's copy carries a comment saying it is "ported verbatim"
 * from record.js "so the two cannot disagree about the threshold". Nothing made
 * that true — they were three hand-kept copies of a rule that decides whether a
 * vote carried, and a drift between them would show up as two parts of the
 * Record stating different outcomes for the same roll.
 *
 * This runs all three over the same grid and fails if any pair disagrees. It
 * tests agreement, not correctness: vote-cases.json pins the answers against the
 * Constitution, and this pins the implementations against each other.
 */
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');

/* Pull each JS copy out of the file it lives in, so this tests the shipped code
   and not a transcription of it. */
function lift(source, name) {
  const i = source.indexOf(`function ${name}(`);
  if (i < 0) throw new Error(`could not find ${name}() to lift`);
  let depth = 0, started = false, j = i;
  for (; j < source.length; j++) {
    if (source[j] === '{') { depth++; started = true; }
    else if (source[j] === '}') { depth--; if (started && depth === 0) { j++; break; } }
  }
  const body = source.slice(i, j);
  // the YAML copy is indented inside a `script: |` block; strip it uniformly
  const lines = body.split('\n');
  const indents = lines.slice(1).filter(l => l.trim()).map(l => l.length - l.trimStart().length);
  const cut = indents.length ? Math.min(...indents) : 0;
  const flat = [lines[0], ...lines.slice(1).map(l => (l.trim() ? l.slice(cut) : l))].join('\n');
  return new Function(`${flat}; return ${name};`)();
}

const fromRecordJs = lift(readFileSync(join(ROOT, 'docs', 'record.js'), 'utf8'), 'requiredFor');
const fromWorkflow = lift(readFileSync(join(ROOT, '.github', 'workflows', 'record-amendment.yml'), 'utf8'), 'requiredFor');

/* The grid: every shape docs/data.json uses or could use, across denominators
   that cross both rounding boundaries. 0 is included because a Tier C vote where
   nobody chose preference or objection has an empty denominator. */
const specs = [
  { rule: 'majority' },
  { rule: 'fraction', num: 1, den: 2 },
  { rule: 'fraction', num: 2, den: 3 },
  { rule: 'fraction', num: 3, den: 4 },
];
const cases = [];
for (const spec of specs) for (let d = 0; d <= 21; d++) cases.push({ spec, d });

const py = JSON.parse(execFileSync('python3', ['-c', `
import json, sys, importlib.util
spec = importlib.util.spec_from_file_location('tally', ${JSON.stringify(join(ROOT, '.github', 'scripts', 'tally.py'))})
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
cases = json.load(sys.stdin)
print(json.dumps([m.required(c['spec'], c['d']) for c in cases]))
`], { input: JSON.stringify(cases), encoding: 'utf8' }));

let bad = 0;
for (let i = 0; i < cases.length; i++) {
  const { spec, d } = cases[i];
  const a = py[i], b = fromRecordJs(spec, d), c = fromWorkflow(spec, d);
  if (!(a === b && b === c)) {
    bad++;
    const label = spec.rule === 'majority' ? 'majority' : `${spec.num}/${spec.den}`;
    console.log(`  FAIL  ${label} of ${d}: tally.py=${a} record.js=${b} record-amendment=${c}`);
  }
}
console.log(`\n${cases.length - bad}/${cases.length} agreed across tally.py, record.js and record-amendment.yml`);
process.exit(bad ? 1 : 0);
