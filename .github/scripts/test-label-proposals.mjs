// Runs the label-proposals workflow's own script against a stubbed GitHub API.
//
// The workflow moved from pull_request_target to pull_request on 10 December
// 2026, so a change to it IS now exercised by the pull request that makes it —
// but only against whatever that one proposal happens to look like. These cases
// cover every route, a diff the API refuses to return, and a proposal whose
// route changes after it has already been stamped, none of which a single real
// proposal can show. The script is read out of the workflow file rather than
// copied, so the two cannot drift.
//
//   node .github/scripts/test-label-proposals.mjs

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const yml = fs.readFileSync(path.join(here, '..', 'workflows', 'label-proposals.yml'), 'utf8');

const m = yml.match(/^[ \t]*script: \|\s*\n([\s\S]*)$/m);
if (!m) { console.error('could not find the script block in label-proposals.yml'); process.exit(1); }
const lines = m[1].split('\n');
const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.length - l.trimStart().length));
const SCRIPT = lines.map(l => (l.trim() ? l.slice(indent) : '')).join('\n');

const DEFAULT_DATA = JSON.stringify({ procedures: {
  'tier-a': { days: 2 }, 'tier-b': { daysFromLabel: true }, 'tier-c': { days: 2 },
  'constitutional': { days: 7, needsApprovals: 1 },
} });

async function run({ labels = [], pr, eventName = 'pull_request', action = 'opened',
                     timeline = [], reviews = [], comments = [], dataJson = DEFAULT_DATA,
                     files = [{ filename: 'rules/rule-example.md' }], filesThrow = false }) {
  const added = [], dropped = [], posted = [], warnings = [], failed = [];
  const exists = n => { if (!labels.includes(n)) throw new Error('404'); return { data: { name: n } }; };
  const github = {
    rest: {
      issues: {
        get: async () => ({ data: { labels: labels.map(name => ({ name })) } }),
        getLabel: async ({ name }) => exists(name),
        createLabel: async () => ({}),
        addLabels: async ({ labels: l }) => { added.push(...l); return {}; },
        removeLabel: async ({ name }) => { dropped.push(name); return {}; },
        listComments: async () => ({ data: comments }),
        createComment: async ({ body }) => { posted.push(body); return {}; },
        listEventsForTimeline: 'TIMELINE',
      },
      pulls: { listReviews: 'REVIEWS', listFiles: 'FILES' },
      repos: {
        getContent: async ({ path }) => {
          if (path === 'docs/data.json') return { data: { content: Buffer.from(dataJson, 'utf8').toString('base64') } };
          throw Object.assign(new Error('404'), { status: 404 });
        },
      },
    },
    paginate: async fn => {
      if (fn === 'FILES' && filesThrow) throw Object.assign(new Error('502 Bad Gateway'), { status: 502 });
      return fn === 'TIMELINE' ? timeline : fn === 'REVIEWS' ? reviews : fn === 'FILES' ? files : [];
    },
  };
  const context = { payload: { pull_request: pr, action, repository: { default_branch: 'main' } }, repo: { owner: 'o', repo: 'r' }, eventName };
  const core = { warning: msg => warnings.push(msg), setFailed: msg => failed.push(msg) };
  await new Function('github', 'context', 'core',
    'return (async()=>{' + SCRIPT + '})()')(github, context, core);
  return { added, dropped, posted: posted.length, warnings, failed };
}

const results = [];
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  results.push(ok);
  console.log(`${ok ? '  ok  ' : '  FAIL'}  ${name}`);
  if (!ok) console.log(`        got  ${JSON.stringify(got)}\n        want ${JSON.stringify(want)}`);
};

const FILLED = [
  '## Proposal', '', '**Tier:** A', '',
  '**File(s):**', '`rules/rule-example.md`', '',
  '### Why this layer', 'Because it operates within an existing frame.', '',
].join('\n');

const base = { number: 1, draft: false, created_at: '2026-10-01T09:00:00Z' };
let r;

r = await run({ pr: { ...base, body: FILLED }, action: 'ready_for_review',
  timeline: [{ event: 'ready_for_review', created_at: '2026-10-03T20:15:30.000Z' }] });
check('a filled proposal marked ready is labelled, opened: from the timeline',
  r.added.sort(), ['opened:2026-10-03T20:15:30Z', 'tier-a']);

r = await run({ pr: { ...base, body: 'A proposal with no metadata at all.' } });
check('no layer -> no layer label, and exactly one comment',
  { layers: r.added.filter(x => x.startsWith('layer')), posted: r.posted }, { layers: [], posted: 1 });

r = await run({ pr: { ...base, body: 'no layer here' },
  comments: [{ body: 'earlier note <!-- label-proposals -->' }] });
check('it does not comment twice', r.posted, 0);

r = await run({ pr: { ...base, body: FILLED, draft: true } });
check('a draft gets no opened: label', r.added.filter(x => x.startsWith('opened:')), []);

r = await run({ labels: ['opened:2026-10-03T20:15:30Z', 'layer-2'],
  pr: { ...base, body: FILLED, draft: true }, action: 'converted_to_draft' });
check('returning to draft removes opened:, and sweeps the repealed layer label',
  r.dropped.sort(), ['layer-2', 'opened:2026-10-03T20:15:30Z']);

r = await run({ pr: { ...base, body: FILLED }, files: [{ filename: 'constitution.md' }] });
check('a gated tier gets its layer label but NO endorsed:/opened: — record-endorsement.yml owns those',
  { layer: r.added.filter(x => /^(layer|constitutional)/.test(x) && x !== 'constitutional'), endorsed: r.added.filter(x => x.startsWith('endorsed')),
    opened: r.added.filter(x => x.startsWith('opened:')) },
  { layer: [], endorsed: [], opened: [] });

r = await run({ pr: { ...base, body: '**Tier:** B\n**Deliberation period:** 5' } });
check('Tier B carries its stated period',
  r.added.filter(x => !x.startsWith('opened')).sort(), ['days-5', 'tier-b']);

r = await run({ labels: ['layer-3', 'tier-c', 'days-9'], action: 'edited',
  pr: { ...base, body: '**Tier:** A' } });
check('editing the body drops labels it no longer claims',
  r.dropped.sort(), ['days-9', 'layer-3', 'tier-c']);

// The regression these anchors exist for: \s spans newlines, so a field left
// blank above prose beginning with a digit was read as the answer. The pull
// request template's own wording is "2 Ordinary · 3 Policy · 4 Constitutional".
r = await run({ pr: { ...base,
  body: '**Deliberation period:**\n\n5 days is the usual choice at Tier B.\n**Tier:** B\n' } });
check('a blank period does not absorb the line beneath it',
  r.added.filter(x => x.startsWith('days-')), []);

r = await run({ pr: { ...base,
  body: '**Tier:**\n\nA — 48h, passes absent a stated objection\n' } });
check('a blank Tier does not absorb the line beneath it',
  r.added.filter(x => x.startsWith('tier-')), []);

r = await run({ pr: { ...base,
  body: 'Preamble.\n\n**Tier:** C\n**Deliberation period:** 10\n' } });
check('fields still parse when they are filled in',
  r.added.filter(x => !x.startsWith('opened')).sort(), ['days-10', 'tier-c']);

/* ---- inline guidance comments ------------------------------------------
 *
 * The pull request template puts its guidance in an HTML comment beside each
 * field. GitHub hides those when it RENDERS a description; it does not remove
 * them from the body, and this is the only reader in the repository that was
 * not stripping them. #21 was filed exactly as the template invited and got
 * "I could not read a Layer" — the parser reached "<" where it wanted a digit.
 */
r = await run({ pr: { ...base, body:
  '**Tier:** <!-- write just the letter: A, B or C --> C \n' } });
check('a value written AFTER the inline comment is read (this is #21)',
  r.added.filter(x => !x.startsWith('opened')).sort(), ['tier-c']);
check('and no prompt comment is posted', r.posted, 0);

r = await run({ pr: { ...base, body:
  '**Tier:** A <!-- A, B or C -->\n' } });
check('a value written BEFORE the comment still works',
  r.added.filter(x => !x.startsWith('opened')).sort(), ['tier-a']);

/* The one-line anchor must survive the stripping. Removing a comment must not
   let a field absorb the guidance that followed it on the NEXT line — the bug
   that once labelled a blank-Layer proposal layer-2 from "2 Ordinary · 3 Policy". */
r = await run({ pr: { ...base, body:
  '**Deliberation period:**\n<!-- days, Tier B only -->\n\n**Tier:** A\n' } });
check('a blank period still does not absorb its guidance after stripping',
  r.added.filter(x => x.startsWith('days-')), []);

/* A field whose only content is the comment is blank, not readable. */
r = await run({ pr: { ...base, body: '**Deliberation period:** <!-- 3 --> \n**Tier:** B\n' } });
check('a digit inside the comment is not the answer',
  r.added.filter(x => x.startsWith('days-')), []);

/* ---- gated tiers: this workflow stamps neither opened: nor endorsed: --------
 * A gated tier's clock starts at its Nth endorsement, and record-endorsement.yml
 * writes opened: and endorsed: then. This workflow only labels layer/tier/period
 * and never touches endorsement, so two writers can never race the same labels. */
r = await run({ pr: { ...base, body: FILLED }, action: 'ready_for_review',
  files: [{ filename: 'constitution.md' }],
  timeline: [{ event: 'ready_for_review', created_at: '2026-10-05T00:00:00Z' }] });
check('a constitutional proposal marked ready is labelled but gets NO opened: (clock starts at endorsement)',
  { route: r.added.filter(x => x === 'constitutional'), opened: r.added.filter(x => x.startsWith('opened:')) },
  { route: ['constitutional'], opened: [] });

r = await run({ pr: { ...base, body: FILLED }, action: 'ready_for_review',
  files: [{ filename: 'policies/finance/policy.md' }],
  timeline: [{ event: 'ready_for_review', created_at: '2026-10-09T08:30:00Z' }] });
check('the other protected policy gets NO opened: either', r.added.filter(x => x.startsWith('opened:')), []);

r = await run({ pr: { ...base, body: FILLED }, action: 'edited',
  files: [{ filename: 'constitution.md' }] });
check('a gated tier edited stamps NO opened: and NO endorsed: (record-endorsement owns them)',
  { opened: r.added.filter(x => x.startsWith('opened:')), endorsed: r.added.filter(x => x.startsWith('endorsed')) },
  { opened: [], endorsed: [] });


/* ---- the route comes from the diff, not from what the proposer typed ------
   §2 keys the process to the file changed: "Any member may open a pull request
   against constitution.md. The same process applies to amendments to a
   protected policy." So a typed number cannot override the diff — before this,
   a constitutional amendment labelled **Layer:** 2 got a 48-hour lazy-consensus
   window with nobody voting, and the only thing standing in its way was a
   Record Keeper noticing. */
r = await run({ pr: { ...base, body: FILLED }, files: [{ filename: 'constitution.md' }] });
check('a change to constitution.md is constitutional however the body is labelled',
  r.added.filter(x => x === 'constitutional' || /^layer-/.test(x)), ['constitutional']);

r = await run({ pr: { ...base, body: FILLED },
  files: [{ filename: 'policies/safeguarding-and-wellbeing/policy.md' }] });
check('so is a change to a protected policy',
  r.added.filter(x => x === 'constitutional' || /^layer-/.test(x)), ['constitutional']);

r = await run({ pr: { ...base, body: FILLED }, files: [{ filename: 'policies/guest-room/policy.md' }] });
check('an unprotected policy is ordinary, and keeps its tier',
  r.added.filter(x => x === 'constitutional' || /^tier-/.test(x)), ['tier-a']);

r = await run({ pr: { ...base, body: FILLED },
  files: [{ filename: 'docs/record.js' }, { filename: 'AGENTS.md' }] });
/* Compares the WHOLE label set, not a filtered view. The filtered version of
   this assertion passed while the tier label was being thrown away: a proposal
   touching no instrument kept its no-instrument label and silently lost the
   **Tier:** A it had stated, which left objection-check.yml inert and
   record-amendment.yml unable to create a record file. */
check('a change touching no instrument says so, and KEEPS its tier',
  r.added.filter(x => !/^opened:/.test(x)).sort(), ['no-instrument', 'tier-a']);

r = await run({ pr: { ...base, body: FILLED },
  files: [{ filename: 'rules/rule-example.md' }, { filename: 'constitution.md' }] });
check('touching both, the more demanding route applies',
  r.added.filter(x => x === 'constitutional' || /^tier-/.test(x)), ['constitutional']);


/* Both found in the SANDBOX, not here. #24 was opened against a rule, got its
   opened: stamp, and a later commit made it touch constitution.md — it came back
   labelled `constitutional` with the ordinary stamp still on it, which would have
   dated a seven-day constitutional window from a moment that no longer meant
   anything. §2 starts that clock at the endorsement. */
r = await run({ labels: ['opened:2026-10-03T20:15:30Z', 'tier-a'], action: 'synchronize',
  pr: { ...base, body: FILLED }, files: [{ filename: 'constitution.md' }] });
check('becoming constitutional drops an opened: earned as an ordinary proposal',
  r.dropped.filter(x => x.startsWith('opened:')), ['opened:2026-10-03T20:15:30Z']);

r = await run({ labels: ['opened:2026-10-03T20:15:30Z', 'endorsed:1', 'constitutional'],
  action: 'edited', pr: { ...base, body: FILLED }, files: [{ filename: 'constitution.md' }] });
check('but an opened: that followed an endorsement is left alone',
  r.dropped.filter(x => x.startsWith('opened:')), []);

/* The whole reason the tier is suppressed on a constitutional proposal: §2
   prescribes its window, so a tier would assert a choice the proposer does not
   have. That justification reaches constitutional proposals and nothing else. */
r = await run({ pr: { ...base, body: FILLED }, files: [{ filename: 'constitution.md' }] });
check('a constitutional proposal still takes no tier', r.added.filter(x => /^(tier-|days-)/.test(x)), []);

/* rules/rule-drafting-tools.md: a change to one of the three named workflows "is
   an Ordinary resolution, however small it looks". It touches no instrument, so
   the route is no-instrument — and it still needs the tier that makes an
   objection recordable. */
r = await run({ pr: { ...base, body: FILLED },
  files: [{ filename: '.github/workflows/objection-check.yml' }] });
check('a change to a governed workflow keeps the tier an objection needs',
  r.added.filter(x => /^tier-/.test(x)), ['tier-a']);

/* Probed in the review: a simulated 502 on listFiles left the route null, which
   stamped opened: on an unendorsed constitutional amendment and dropped its
   `constitutional` label — presenting a live amendment as touching no
   instrument. It now changes nothing and fails the run instead. */
r = await run({ labels: ['constitutional'], pr: { ...base, body: FILLED }, filesThrow: true });
check('an unreadable diff changes no label and fails the run',
  { added: r.added, dropped: r.dropped, failed: r.failed.length },
  { added: [], dropped: [], failed: 1 });

/* The prompt must not assert something false about the proposal it fires on.
   Extending missingTier to the no-instrument route made it tell PR #113 — which
   changes no rule and no policy — that it "changes a rule or a policy". */
r = await run({ pr: { ...base, body: '## Proposal\n\nNo tier stated.\n' },
  files: [{ filename: 'docs/record.js' }] });
check('the missing-tier prompt matches a no-instrument route', r.posted, 1);
r = await run({ pr: { ...base, body: '## Proposal\n\nNo tier stated.\n' },
  files: [{ filename: 'rules/rule-example.md' }] });
check('and still fires on an ordinary one', r.posted, 1);

const passed = results.filter(Boolean).length;
console.log(`\n${passed}/${results.length} passed`);
process.exit(results.every(Boolean) ? 0 : 1);
