# Ordinary rule: recording votes

**Layer:** 2 — Ordinary resolution
**Tier:** A — 48 hours

## What this does

It says where a vote is written down, and in what form. Nothing more.

Every threshold, every position and every procedure is already in the
Constitution. **This rule adds none and changes none.** It creates no duty: a
member who states a position in the governance channel has voted, whether or not
anyone writes it into a file. The file is **evidence of a vote, not the vote
itself**.

Layer follows effect, and the effect here is clerical. This is the same ground as
`rule-drafting-tools.md`, which adopted the instrument templates by Ordinary
resolution because prompting for what Section 2 already requires creates nothing.

## Where the record of a decision lives

**`amendment-record/pr-{number}.md`, on the proposal's own branch.**

One file per proposal, holding the record Section 1 requires of every amendment —
and, where the procedure held a vote, the roll and the result as a section within
it. **Every adopted proposal has one.** Section 1 says *all* amendments, with no
exception for the ones that passed quietly, and a Tier A rule nobody objected to
has no vote and may have no objection: it gets a file holding only the amendment
record, which is correct and is not an empty file.

The directory is named for the record and not for the vote because the file
without a vote in it is the ordinary case, not the exception. A name that
promised a vote sent a reader looking for one that was never held, and put the
thing the file exists for at the bottom.

On the proposal's branch so the record merges into the Record beside the text it
adopted — and so a proposal that fails keeps its evidence on the branch, where it
remains part of the repository.

Named by pull request number because that number is immutable and is already how
proposals are referred to everywhere else.

**Not** beside the instrument under `policies/` or `rules/`, despite the name. The
dashboard and `check-record.py` read a file in those directories as an adopted
instrument; this is a record of how one was adopted, which is a different thing.
Both read `amendment-record/` as neither.

## What it looks like

A header, the amendment record, and — where the procedure voted — one table, a
result, and the objections in full, in that order. The record comes first
because it is the part every file has. The template is
`.github/instrument-templates/vote.md`.

**The headings are load-bearing and may not be demoted.** `## Objections` is
found by the workflow that writes an objection into it and by the check that
blocks a merge at Tier A and Tier B; `## Amendment record` is found by
`check-record.py`. Each is matched at exactly that level. Demoting one does not
produce an error — it produces a check that quietly stops checking.

- **Every member is listed, including those who said nothing.** Every threshold in
  the Constitution is a fraction of everyone entitled to vote, so the arithmetic
  cannot be checked unless they are all visible. Section 2 also distinguishes an abstention —
  "does not take a position" — from never answering, and a list of only those who
  answered could not show the difference.
- **Who may vote is frozen when the vote opens.** Section 1 counts "all members
  entitled to vote when the vote opens", so the file cites the `members.md`
  commit it was taken from. The freeze is then a fact anyone can check rather
  than something someone remembers.
- **`Carries if:` writes out the number.** Safe here, unlike elsewhere in the
  Record: because that list is frozen at open, the figure is a fact about this
  vote rather than a global that silently goes stale when membership changes.
- **No free-text column in the table.** A reason or a note belongs under
  *Objections*. One newline in a table cell ends the row and lets a single edit
  forge several.

## Who writes a row

The member it belongs to.

A member's AI agent may write the row that member has told it to write. Section 1
gives an agent no vote **of its own** and makes its actions the member's
responsibility, so the position is the member's either way.

**The act may be delegated; the decision may not.** A member may have their agent
record a position they have stated. A member may not ask it to decide what their
position is, and it may not offer to. Recording a stated position is
transcription; inferring one from a conversation is not, and no record can tell
the two apart afterwards. Section 1 also requires an agent working on Laboratory
infrastructure to be identifiable as that member's agent, which for a commit
means saying so in it.

A member may also submit their own position through a form and have a tool
transcribe it. That is still the member writing their row: the commit names them
as its author, names the tool as committer, and says which submission it came
from. A tool may transcribe a position; it may not decide one, and no tool can
check that — the same line the paragraph above draws for an agent.

Where a member does not or cannot use GitHub, **the Convener writes the row and
says so in the commit message.** Section 1 requires a reasonably equivalent route
for any member who cannot use the tooling, and this is it. It is never recorded
as though the member acted directly, and the Convener may not interpret,
summarise or improve a position.

## Objections are written into the file

An objection must carry a reason and a suggested route forward (Section 2). Both
go into the *Objections* section **verbatim**, and the discussion is linked.

A reason that exists only in a pull request comment is not in the Record — `git
clone` retrieves none of it, and nor does anything else that survives the
platform. The one thing Section 2 insists an objection contain must not be the
one thing kept outside the repository.

## Tier A and Tier B hold no vote

Section 2 passes a proposal at these tiers absent a stated objection. There is
nothing to count, so the file has **no table** — and no roll, because nobody is
being polled.

It exists only when somebody objects. A file asserting that nobody did would be
asserting a negative nothing can check: most deliberation runs in the governance
channel, and no file can see it.

**The objection still belongs in the Record, and more plainly than anywhere
else.** This is the one place a single objection is decisive — it blocks lazy
consensus and moves the proposal up a tier. The reason and the route forward
Section 2 requires are the whole content of the file.

**It states its window**, computed once from the proposal's `opened:` label and
the period Section 2 gives the tier, and written out like every other dated line
in the Record: the words, then the instant. That is the clock the dashboard
already counts down, not a new one — and writing it here puts it in the Record,
where a GitHub label is not. An objection submitted after it closes is refused,
and the refusal says so without ruling the objection out of time: Section 3
gives that to a Record Keeper.

If the proposal reaches a tier that votes, the table is added to this same file
and the `Procedure:` line is updated. The earlier objections stay: they were
deliberation, and an escalation no more clears them than a restart does.

## The result

Written into the file when the window closes, with the arithmetic shown.

Section 3 makes a Record Keeper "verify that the vote happened and that the
correct outcome is recorded". That is a comparison, so there has to be something
to compare: the stated result against the rows above it. A file holding only rows
offers nothing to verify; a file holding only a result offers no evidence.

**Tier C needs care.** Quorum counts over everyone who responded; the majority
counts over preferences and objections only. Two different denominators inside
one procedure, and the commonest way to get a tally wrong. Write both out.

Fractions **of all members** round up — Section 1 says so of thresholds stated that
way, which is what a quorum is. A majority is *more than half*, and does not: a
majority of 14 is 8, so a 7–7 split fails.

## The amendment record

Section 1 requires six things recorded for every amendment to the Constitution or
a rule: the date and time, a brief narrative of how it was made, the assumptions
it rests on, its status, explanatory notes from the discussion, and any
abstentions or objections. The commit timestamp supplies the first.

**The other five are written in the proposal's pull request description, under
`## Amendment record`, and `.github/workflows/record-amendment.yml` copies them
into this file on the proposal's branch.** They are written once, where the
proposer is already writing, and the file keeps step as the description is
edited. Asking for the same five in two places is how they went unwritten.

**They are kept in both places on purpose, and the earlier version of this rule
was wrong about why.** It said the description "is discarded" at merge. It is
not: GitHub keeps a pull request's body, and keeps an edit history for it, and
Section 1 puts the Record in a repository which on GitHub includes its pull
requests. The reasons are narrower, and they are these. `git clone` retrieves no
pull request descriptions, and a clone is the only copy of the Record that
outlives GitHub. A description can be edited in place, where this repository's
history may not be rewritten to erase an adopted decision. And Section 1 ties
the record's date to the commit timestamp, which presumes a commit. What is true
about merging is only that a merge commit carries the pull request's title and
not its body, so the merge itself does not bring the description across.

**Every adopted proposal needs one**, including those that passed quietly.
Section 1 says *all* amendments, with no exception for lazy consensus. So a Tier A
rule nobody objected to has a file here holding nothing but this section — which
is not an empty file, it is the record of how something was decided.

**The workflow transcribes and decides nothing.** The five fields are the
author's own words, the run is triggered by the author's own edit, and the commit
is authored by them. It will not overwrite a record somebody wrote into the file
by hand, and says so rather than doing it.

Of the five, **assumptions** is the one that earns its keep. The others say what
happened. Assumptions say what has to stay true for the rule to still make sense,
and six months on the question is never *what did we decide* — the text says so —
but *does this still fit*. Nothing else in the Record answers that.

## If the vote restarts

A material change restarts the deliberation period (Section 2). Write the closing
round's outcome into *Earlier rounds*, clear the positions, say in a `Restarted:`
line what changed, set the new window, and vote again.

**One table, always the current round.** Earlier rounds keep their outcome and
their reason for restarting; who held which position in one is in the file's git
history, which is the Record. This is not only tidiness: every tool that writes
to this file depends on there being exactly one table, and with two, nothing can
tell which round a row belongs to.

A restart does not clear the objections. An objection is deliberation and stands
until the member withdraws it, even where the change that caused the restart was
made to answer it.

## What this does not do

**It creates no duty.** No proposal is invalid for having no file, no member is
required to use GitHub to vote, and nothing here may block an amendment.

**It decides nothing.** Any tool that reads or writes this file reports and
transcribes. What carries is decided by the Constitution and verified by a Record
Keeper. A tool that disagrees with the Constitution is a defect in the tool.

**It is subordinate.** Where this rule and the Constitution disagree, the
Constitution is right and this rule is wrong.

## Amendment

Any part of this rule may be amended by Ordinary resolution. Changes to the
template it adopts follow the same route.

## Ends

**Ends:** 23:59 UK time, Wednesday 31 March 2027 (`2027-03-31T23:59:00+01:00`) — with the Constitution's §5 review
with this Constitution, whose votes it exists to record.

`Observed by:` A vote's existence and outcome are visible in the file and its
history. A vote held with no file recorded is visible as a merged proposal with
no `amendment-record/` entry. A row written by someone other than the member it
names is visible in `git log`, which records who made every commit — and where
a tool transcribed a submission, the commit names the member as author, the
tool as committer, and the submission it came from.
