---
name: review-agenda
description: Compile the agenda for a monthly review — expiring experiments, stale proposals, rules that should migrate, instruments nearing an end date. Use before a monthly review, or when a member asks what needs attention.
---

# Monthly review agenda

This compiles what belongs on a monthly review. Read the next section before using it.

## The monthly review is referenced but no longer established

The re-ratified Constitution **deleted the Monthly review subsection** — the one that said *"Each month, the Convener convenes a retrospective"* — and abolished the Convener with it. But §2 still turns on the event in two places:

- *"At monthly review, expiring experiments are evaluated."* An experiment not evaluated *"expires automatically"*, so an experiment can now lapse for want of a meeting the Constitution no longer requires anyone to call.
- The Safety Policy's conduct route draws its mediator at random from volunteers who *"volunteer at the first monthly review"*. No review, no pool.

So nobody is obliged to convene it and nobody is named to. In practice whoever is closest to the subject convenes, which is how the re-ratification expects meetings to work — the drafters' stated reason for removing the Convener was that whoever is closest to a meeting's subject should convene it. **That reasoning is not in the Record** — it was in a companion document to the re-ratified draft, so do not cite it as though a reader could follow it. And it does not reach a review of everything.

**Say this when handing over an agenda**, rather than implying a standing obligation that was repealed. It is on the open list for the next amendment.

## How to use this

It is **compilation, not judgement.** List what exists and what its own text says about itself. Do not report whether anything has passed, and never pronounce anything ready to merge — see the hard rules in `AGENTS.md`. Deliberation happens in a channel you cannot read.

Start with `date`. Several items below are relative to it.

## 1. Experiments expiring before the next review

The ones that matter most, because **they expire automatically** unless adopted or extended. §2: adoption or extension *"requires the process that would apply to the same proposal if it were not an experiment"* — so an experiment touching a protected policy needs the constitutional amendment process, and everything else needs the ordinary one.

```bash
ls policies/*/exp-* rules/exp-* 2>/dev/null
grep -rl "expires\|End date\|Ends\|success criteria" policies/ rules/ 2>/dev/null
```

For each: its end date, its stated hypothesis and success criteria, and what its own text says operates when it expires. Quote the criteria rather than assessing whether they were met — that is the cohort's call at the review.

## 2. Instruments approaching an end date

Read dates out of the text, never from memory.

The Constitution no longer expires. §5 sets a **review period from 25 March 2027 to 23:59 UK time on Wednesday 31 March 2027**, and says that if the Laboratory does not re-ratify, *"this Constitution remains in force"*. Nothing lapses for want of a vote any more, which is the opposite of the arrangement this skill was written under.

Read office terms out of `roles.md` rather than assuming. Under §4 a term runs two months from the declaration of the result, or from the close of nominations where a position was uncontested — not from a fixed calendar date. The Agent initiates the next selection; if the Agent cannot act, the Deputy Agent; if neither, any member.

Three tooling rules **expired on 30 November 2026** — see §6 below — because their `Ends:` lines were pinned to the old Constitution's expiry. PR #109 is open to adopt them again, ending with the §5 review instead. Read their `Ends:` lines rather than assuming either way.

## 3. Open proposals, and what blocks each

```bash
gh pr list --state open --json number,title,author,createdAt,reviews
gh issue list --state open --json number,title,author,createdAt
git branch -a
```

For each: which process it takes, who proposed it, when it opened, and **what is blocking it** — a missing endorsement, an unanswered objection, no text yet, or a clock that never started because nobody posted it to the governance channel.

Report blockers, not verdicts. *"Opened eleven days ago, no endorsement, so the amendment clock has not started"* is useful and true. *"Ready to merge"* is neither.

Watch for proposals carrying `layer-3` labels. That layer no longer exists; they predate the re-ratification and need re-filing or closing, which is an agenda item in itself.

## 4. Stale proposals

Open with no movement for weeks — especially any whose clock never started for want of an endorsement. These are the ones that quietly die, and the review is where they get picked up or withdrawn deliberately.

## 5. Rules that should migrate

Standalone rules in `rules/` that now belong inside a policy folder, because a policy for that area has since been adopted. See the `classify` skill.

```bash
ls rules/ ; ls policies/
```

## 6. Expired without anyone noticing

Worth its own pass, because it has already happened. Three adopted rules expired on 30 November 2026 and went unnoticed for twelve days: their `Ends:` lines were pinned to the old Constitution's expiry, and the Constitution was replaced rather than ending.

```bash
grep -rn "Ends:" rules/ policies/
```

Compare each against today. An instrument whose expiry has passed is not in force — §1 makes validity depend on it — however live it looks on the page.

## 7. Adopted since the last review

What merged, with links. Short, but it is the only place the cohort sees its own output.

---

The standing format is what went well, what could be improved, and action items. Hand whoever is convening a draft they can edit, not a finished agenda.
