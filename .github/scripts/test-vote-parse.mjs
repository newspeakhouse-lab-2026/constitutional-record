/* Tests the dashboard's vote reader against the same worked cases as the Python
   tally, so the page and the Record cannot disagree about what a file says.
 *
 * The page deliberately computes no arithmetic: a vote file states its own
 * threshold, written out when the vote opened and frozen with the roll (§2), so
 * the page reads that number and counts rows. This test therefore checks
 * counting and reading, not thresholds — those are tested in test-tally.py.
 *
 * voteOf is read out of docs/record.js rather than copied, so the page and the
 * counter cannot drift. A failure here means the page would misreport a live
 * vote.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(HERE, '..', '..', 'docs', 'record.js'), 'utf8');

const m = html.match(/\/\* ---8<---[\s\S]*?--->8--- end[^\n]*\n/);
if (!m) {
  console.error('could not find the ---8<--- region in docs/record.js. If it moved, point this at its new home.');
  process.exit(1);
}
const { POS, requiredFor, voteOf } = new Function(m[0] + '\nreturn {POS, requiredFor, voteOf};')();

const corpus = JSON.parse(readFileSync(join(HERE, 'vote-cases.json'), 'utf8'));

/* Build the file a case describes. Rows are generic names: this tests counting,
   and using real member names in a fixture is how a fixture gets mistaken for a
   record. */
function fixture(c) {
  const electorate = c.roll - (c.excluded || 0);
  const rows = [];
  let i = 0;
  for (const p of POS) for (let k = 0; k < (c.counts[p] || 0); k++) rows.push(`| M${++i} | ${p} | 2026-10-07 |`);
  while (rows.length < electorate) rows.push(`| M${++i} | — | |`);
  for (let k = 0; k < (c.excluded || 0); k++) rows.push(`| R${k + 1} | excluded | |`);
  return [
    '# Vote — PR #1: fixture', '',
    '**Procedure:** fixture',
    `**Carries if:** the Constitution's words — **${c.expect.required ?? 0} of ${electorate}**`,
    '**Opened:** 2026-10-06 12:00 UK (`2026-10-06T12:00:00+01:00`)',
    '**Closes:** 2026-10-13 12:00 UK (`2026-10-13T12:00:00+01:00`)',
    `**Entitled to vote:** ${electorate} members, frozen when this vote opened — \`members.md\` blob \`abc1234\``, '',
    '| Member | Position | Date |', '|---|---|---|',
    ...rows, '',
    '<!-- preference toleration abstention objection — guidance, must not be counted -->',
  ].join('\n');
}

const results = [];
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  results.push(ok);
  console.log(`  ${ok ? 'ok  ' : 'FAIL'}  ${name}`);
  if (!ok) console.log(`          got  ${JSON.stringify(got)}\n          want ${JSON.stringify(want)}`);
};

for (const c of corpus.cases) {
  const electorate = c.roll - (c.excluded || 0);
  const responders = POS.reduce((n, p) => n + (c.counts[p] || 0), 0);
  const v = voteOf(fixture(c));
  check(c.name, {
    roll: v.roll,
    counts: v.counts,
    awaiting: v.awaiting.length,
    required: v.required,
  }, {
    roll: electorate,                       // an excluded respondent is not on the roll
    counts: POS.reduce((o, p) => ({ ...o, [p]: c.counts[p] || 0 }), {}),
    awaiting: electorate - responders,
    required: c.expect.required ?? 0,
  });
}

/* The guidance comment in the template contains the four position words. A
   reader that counted them would inflate every tally on the page. */
const commented = voteOf([
  '**Carries if:** words — **8 of 2**',
  '| Member | Position | Date |', '|---|---|---|',
  '| A | preference | 2026-10-07 |', '| B | — | |',
  '<!--', '| Z | preference | 2026-10-07 |', 'preference preference preference', '-->',
].join('\n'));
check('html comments are not counted', [commented.roll, commented.counts.preference], [2, 1]);

/* A free-text cell can never reach the Position column, but if the table shape
   changed, a row whose position is unrecognised must read as "not answered"
   rather than being silently bucketed as support. */
const junk = voteOf(['| Member | Position | Date |', '|---|---|---|', '| A | yes | x |', '| B | preference | x |'].join('\n'));
check('an unrecognised position is not support', [junk.counts.preference, junk.awaiting], [1, ['A']]);

/* The page computes a threshold only when opening a vote. It must agree with
   tally.py on every case that states one, including the two rounding rules —
   a majority is more than half, a named fraction rounds up. */
const thresholds = JSON.parse(readFileSync(join(HERE, '..', '..', 'docs', 'data.json'), 'utf8')).thresholds;
for (const c of corpus.cases) {
  const spec = thresholds[c.procedure];
  if (!spec || c.expect.required == null || spec.over === 'voting' || spec.over === 'others-voting') continue;
  const electorate = c.roll - (c.excluded || 0);
  check(`requiredFor ${c.name}`, requiredFor(spec, electorate), c.expect.required);
}
check('a majority of 14 is 8, not 7', requiredFor({ rule: 'majority' }, 14), 8);
check('two-thirds of 14 rounds up to 10', requiredFor({ rule: 'fraction', num: 2, den: 3 }, 14), 10);
check('two-thirds of 13 rounds up to 9', requiredFor({ rule: 'fraction', num: 2, den: 3 }, 13), 9);
check('half of 13 rounds up to 7', requiredFor({ rule: 'fraction', num: 1, den: 2 }, 13), 7);

/* Tier C states a quorum on the Carries if line, not an affirmative threshold.
   Reading it as "needed" compared preferences against a quorum on the page. */
const tierC = voteOf([
  '**Carries if:** a simple majority of those who vote, with a quorum of **7 of 14**; the majority is counted over preference and objection only, once the window has closed',
  '| Member | Position | Date |', '|---|---|---|',
  '| A | preference | x |', '| B | objection | x |', '| C | toleration | x |', '| D | — | |',
].join('\n'));
check('Tier C is read as a quorum, not a threshold', tierC.quorumOnly, true);
check('Tier C reports who has answered', [tierC.responded, tierC.roll], [3, 4]);
const layer3 = voteOf(['**Carries if:** a majority of all members — **8 of 14**',
  '| Member | Position | Date |', '|---|---|---|', '| A | preference | x |'].join('\n'));
check('a plain threshold is not read as a quorum', [layer3.quorumOnly, layer3.required], [false, 8]);

/* A material change restarts the deliberation period and clears the positions.
   Nothing read the line, so a cleared row looked like a member who had not
   answered — with no sign their earlier position had been wiped. */
const re1 = voteOf([
  '**Carries if:** a majority of all members — **8 of 14**',
  '**Restarted:** 2026-10-05 — the cadence section was materially changed',
  '| Member | Position | Date |', '|---|---|---|', '| A | — | |',
].join('\n'));
check('a restart is read off the file', re1.restarted, '2026-10-05 — the cadence section was materially changed');
const re0 = voteOf(['**Carries if:** a majority of all members — **8 of 14**',
  '| Member | Position | Date |', '|---|---|---|', '| A | — | |'].join('\n'));
check('a vote that never restarted says so', re0.restarted, '');

/* What the history section displays: the result the file states, and how many
   rounds it took. The page must never compute a verdict — §3 gives that to a
   Record Keeper — so it reads these, and nothing else. */
const done = voteOf([
  '**Carries if:** a majority of all members — **8 of 14**',
  '**Restarted:** 5 October 2026 — the cadence section was materially changed',
  '| Member | Position | Date |', '|---|---|---|', '| A | preference | 2026-10-07 |',
  '', '## Result', '', '**Carried.**', 'Affirmative 9 of 14, needed 8.', '',
  '## Earlier rounds', '',
  '**Round 1** — did not carry. Affirmative 6 of 14, needed 8. Closed 5 October 2026.',
].join('\n'));
check('the stated result is read, not computed',
  [done.result.carried, done.result.affirmative, done.result.of, done.result.needed], [true, 9, 14, 8]);
check('rounds are counted from Earlier rounds', done.rounds, 2);
check('each earlier round keeps its outcome', done.earlier[0].n, 1);
check('a single-round vote reports one round', re0.rounds, 1);
check('an open vote has no result yet', re0.result, null);
const failed = voteOf(['**Carries if:** two-thirds of all members — **10 of 14**',
  '| Member | Position | Date |', '|---|---|---|', '| A | preference | x |',
  '', '## Result', '', '**Did not carry.**', 'Affirmative 9 of 14, needed 10.'].join('\n'));
check('a vote that did not carry is read as such', failed.result.carried, false);

/* A Tier C result puts quorum and majority lines between the verdict and the
   affirmative count. Requiring them adjacent read a recorded result as absent. */
const tierCresult = voteOf([
  '**Carries if:** a simple majority of those who vote, with a quorum of **7 of 14**',
  '| Member | Position | Date |', '|---|---|---|', '| A | preference | x |',
  '', '## Result', '', '**Carried.**',
  'quorum 8 of 14 responded, needed 7 — met',
  'majority 6 of 7 counted (preference and objection only), needed 4',
  'Affirmative 6 of 7, needed 4.',
].join('\n'));
check('a Tier C result is read through its quorum lines',
  [tierCresult.result.carried, tierCresult.result.affirmative, tierCresult.result.needed], [true, 6, 4]);

/* A restart means a round closed, so there are at least two — even when the
   earlier one's outcome was never written down. Saying "round 1 — restarted" is
   a contradiction. */
const orphan = voteOf([
  '**Carries if:** a majority of all members — **8 of 14**',
  '**Restarted:** 5 October — the cadence changed',
  '| Member | Position | Date |', '|---|---|---|', '| A | — | |',
].join('\n'));
check('a restart implies at least two rounds', orphan.rounds, 2);

/* Tier A and Tier B hold no vote (§2), so their files have no table. voteOf
   used to return null for any table-less file, which is why the one place an
   objection is decisive was the one place the page could show nothing. Same
   cases as the Python tally, from the same file. */
function noVoteFixture(c) {
  const out = [`# Objections — PR #1: fixture`, '', `**Procedure:** ${c.procedure}`, ''];
  if (c.table) {
    out.push('| Member | Position | Date |', '|---|---|---|', '| M1 | objection | 2026-10-07 |');
    for (let i = 2; i <= 14; i++) out.push(`| M${i} | — | |`);
    out.push('');
  }
  out.push('## Objections', '');
  for (const o of c.objections) out.push(`**${o.name}** — ${o.date}`, '', '> Reason: fixture.', '>',
    '> Route forward: fixture.', '');
  /* A Notes block of the same shape, present in every fixture: counting it as
     an objection is the mistake the section bound exists to prevent. */
  out.push('## Notes', '', '**M9** — 2026-10-07', '', '> Fixture note.', '');
  return out.join('\n');
}
for (const c of (corpus.noVoteCases || [])) {
  const v = voteOf(noVoteFixture(c));
  check(`no vote: ${c.name}`,
    v === null ? 'returned null' : [v.holdsVote, v.objections.length],
    [c.expect.holdsVote, c.expect.objections]);
}

/* Who answered and how. The counts alone cannot answer "who still needs
   asking", and that is the question the row is most often opened for. */
const whoVoted = voteOf([
  '**Procedure:** Layer 3 Policy',
  '**Carries if:** a majority of all members — **2 of 3**',
  '| Member | Position | Date |', '|---|---|---|',
  '| Ada | preference | 2026-10-07 |',
  '| Blaise | objection | 2026-10-08 |',
  '| Carl | — | |',
].join('\n'));
check('every member is listed, answered or not', whoVoted.members.length, 3);
check('with the position each took',
  whoVoted.members.map(m => m.position), ['preference', 'objection', null]);
check('and the count of the unanswered still agrees', whoVoted.awaiting, ['Carl']);
check('the date each answered is kept',
  whoVoted.members[1].date, '2026-10-08');

/* ---- four defects the final review found in this region ------------------ */

/* Invalid Date is truthy, so `vote.closes || win.closes` picked it and the
   "window is over" test became NaN <= n. A closed vote kept a live button and
   the workflow then refused the member. */
const badDate = voteOf(['**Carries if:** a majority of all members — **8 of 14**',
  '**Closes:** Monday 6 October 2026 (`6 October 2026 at noon`)',
  '| Member | Position | Date |', '|---|---|---|', '| A | preference | x |'].join('\n'));
check('an unreadable Closes gives no date', badDate.closes, null);
check('and is reported rather than swallowed', badDate.badCloses, true);
const goodDate = voteOf(['**Carries if:** a majority of all members — **8 of 14**',
  '**Closes:** Monday 6 October 2026 (`2026-10-06T12:00:00+01:00`)',
  '| Member | Position | Date |', '|---|---|---|', '| A | preference | x |'].join('\n'));
check('a readable Closes still parses', !!goodDate.closes && !goodDate.badCloses, true);

/* An en dash is the easier Mac keystroke (alt-hyphen) and erased every
   objection, while the row's own tag still said OBJECTED. */
for (const [name, dash] of [['em dash', '\u2014'], ['en dash', '\u2013'], ['hyphen', '-']]) {
  const v = voteOf(['**Procedure:** Tier A', '', '## Objections', '',
    `**Ada Lovelace** ${dash} 2026-10-07`, '', '> Reason: x'].join('\n'));
  check(`an objection dated with an ${name} is counted`, v.objections.length, 1);
}

/* The scan ran to the end of the file, so a comparison table under ## Notes --
   which the template invites -- was counted into the roll and the affirmative
   total. */
const oneTable = ['**Carries if:** a majority of all members — **8 of 14**',
  '| Member | Position | Date |', '|---|---|---|',
  '| A | preference | x |', '| B | — | |'].join('\n');
check('one table counts one table', [voteOf(oneTable).roll, voteOf(oneTable).counts.preference], [2, 1]);
const plusNotes = voteOf(oneTable + '\n\n## Notes\n\n| x | y |\n|---|---|\n| C | preference |\n');
check('a second table under Notes is not the vote', [plusNotes.roll, plusNotes.counts.preference], [2, 1]);

/* Testing for the word "quorum" matched it inside a negation, rendering a
   Layer 3 row as Tier C and hiding the affirmative count. */
const q = c => voteOf(['**Carries if:** ' + c, '| Member | Position | Date |', '|---|---|---|',
  '| A | preference | x |'].join('\n')).quorumOnly;
check('a stated quorum figure is a quorum',
  q('a simple majority of those who vote — quorum **7 of 14**'), true);
check('so is the "quorum of" spelling', q('with a quorum of **7 of 14**'), true);
check('a NEGATED quorum is not a quorum',
  q('a majority of all members, with no quorum requirement — **8 of 14**'), false);
check('and a purely affirmative threshold is not a quorum',
  q('affirmative support from two-thirds of all members — **10 of 14**'), false);
/* The regression this loosening exists for: the vote template's own example puts
   the Constitution's words between "quorum" and the figure, so a hand-written
   file following it had its quorum read as the affirmative bar — the page told
   members 7 preferences were needed where §2 may want 4. */
check('the words the Constitution uses may sit between "quorum" and the figure',
  q('a simple majority of those who vote, with a quorum of half of all members — **7 of 14**'), true);

/* ---- voteFileFor: opening a vote must not destroy the §1 record -----------
 *
 * It sits outside the ---8<--- region, so it was untested. Since
 * record-amendment.yml began writing the record as soon as a proposer fills it
 * in, a proposal that votes usually HAS a file by the time anyone opens the
 * vote — and voteOf returns null for a file holding only that record, so the row
 * renders as "no vote yet". The old voteFileFor built the whole file and the
 * page pointed GitHub's /new/ editor at a path that already existed.
 */
const SANDBOX = {
  document: {}, window: {}, localStorage: { getItem: () => null, setItem: () => {} },
  atob: x => Buffer.from(x, 'base64').toString('binary'), TextDecoder,
};
const { voteFileFor } = new Function(...Object.keys(SANDBOX),
  readFileSync(join(HERE, '..', '..', 'docs', 'record.js'), 'utf8') + '\nreturn {voteFileFor};'
)(...Object.values(SANDBOX));

const THR = { 'tier-c': { name: 'Tier C', words: 'a simple majority of those voting',
  over: 'voting', quorum: { num: 1, den: 2 } } };
const PR = { number: 18, title: 'a proposal', head: { ref: 'a-branch' } };
/* ukStamp takes a Date, which is what windowOf hands it. */
const WIN = { tier: 'c', layer: '2',
  opened: new Date('2026-05-31T10:00:00Z'), closes: new Date('2099-01-01T12:00:00Z') };
const NAMES = ['Ada Lovelace', 'Blaise Pascal'];

const fresh = voteFileFor(PR, WIN, THR, NAMES, 'abcdef1234', null);
check('with no file, a whole one is built', typeof fresh, 'string');
check('titled for the record, not for a vote',
  fresh.startsWith('# Amendment record — PR #18: a proposal'), true);
check('and it carries an Amendment record heading for the workflow to fill',
  /^## Amendment record$/m.test(fresh), true);
check('whose body is empty, so the workflow does not read it as hand-written',
  fresh.split(/^## Amendment record$/m)[1].replace(/<!--[\s\S]*?-->/g, '').split(/^## /m)[0].trim(), '');

const EXISTING = ['# Amendment record — PR #18: a proposal', '',
  '**Procedure:** Tier A', '',
  '## Amendment record', '',
  '<!-- amendment-record: copied from the pull request description -->',
  '**How it was made:** Lazy consensus — no objection within 48 hours.',
  '**Status:** live',
  '<!-- /amendment-record -->', ''].join('\n');

const spliced = voteFileFor(PR, WIN, THR, NAMES, 'abcdef1234', EXISTING);
check('with a file, the roll is spliced in rather than replacing it',
  spliced.includes('| Ada Lovelace | — | |'), true);
check('the §1 record survives verbatim',
  spliced.includes('**How it was made:** Lazy consensus — no objection within 48 hours.'), true);
check('and so do the workflow\'s anchors, so it can still update it',
  [spliced.includes('<!-- amendment-record: copied from the pull request description -->'),
   spliced.includes('<!-- /amendment-record -->')], [true, true]);
check('the Procedure line becomes the procedure that votes',
  /^\*\*Procedure:\*\* Tier C$/m.test(spliced), true);
check('and Tier A is gone, because opening a vote is when that changes',
  /^\*\*Procedure:\*\* Tier A$/m.test(spliced), false);
check('the other four header lines are added',
  ['**Carries if:**', '**Opened:**', '**Closes:**', '**Entitled to vote:**']
    .every(h => spliced.includes(h)), true);
check('Result and Objections are added once each',
  [(spliced.match(/^## Result$/gm) || []).length, (spliced.match(/^## Objections$/gm) || []).length],
  [1, 1]);
check('exactly one table, which is the roll',
  (spliced.match(/^\|---/gm) || []).length, 1);
/* voteOf and tally.py both scan for the FIRST table and read the roll out of
   it. A second one anywhere above it would be read as the roll. */
check('and the roll is still what voteOf finds',
  (voteOf(spliced).members || []).map(x => x.name || x), NAMES);

const twice = voteFileFor(PR, WIN, THR, NAMES, 'abcdef1234', spliced);
check('splicing an already-spliced file does not duplicate the roll',
  (twice.match(/^\|---/gm) || []).length, 1);
check('nor the sections',
  [(twice.match(/^## Result$/gm) || []).length, (twice.match(/^## Objections$/gm) || []).length],
  [1, 1]);

const passed = results.filter(Boolean).length;
console.log(`\n${passed}/${results.length} passed`);
process.exit(results.every(Boolean) ? 0 : 1);
