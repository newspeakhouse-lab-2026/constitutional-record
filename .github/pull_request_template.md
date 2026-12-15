<!--
Only a merged pull request adopts anything, so this template carries everything
the Constitution requires — a pull request opened without a prior issue is
complete on its own.

Tier and Deliberation period are read automatically and turned into
labels the dashboard uses. Write bare values — "A", "5". Fill this in
rather than replacing it: comments in <!-- --> never appear in the posted body.
-->

## Proposal

<!-- Which process this takes is NOT asked for: it is read from the files you
     change. Section 2 keys it to them — "Any member may open a pull request
     against constitution.md. The same process applies to amendments to a
     protected policy." Touch constitution.md, policies/finance/policy.md or
     policies/safeguarding-and-wellbeing/policy.md and it is a constitutional
     amendment; touch any other rule or policy and it is ordinary. A workflow
     labels it either way, so a typed number cannot contradict your own diff. -->

**Tier:** <!-- Ordinary proposals only. Write just the letter: A, B or C -->

<!-- A — 48h, passes absent a stated objection
     B — a stated period under 7 days, passes absent a stated objection
     C — a 48-hour vote, on the same terms as a constitutional amendment
A proposal may enter at any tier. One stated objection moves it up a tier; it
never moves down. A constitutional amendment has no tier: §2 sets its window at
seven days, opened by one other member's endorsement. -->

**Deliberation period:** <!-- Tier B only. Write just the number of days, under 7 -->

<!-- Constitution §2 requires a Tier B proposal to run for "a stated period of less than seven
days". A period that was never stated cannot have elapsed. -->

**File(s):**
<!-- policies/{area}/policy.md · policies/{area}/rule-*.md · rules/rule-*.md ·
constitution.md · exp- prefix for a time-limited experiment -->

**Resolves:**
<!-- #N if there is an issue, otherwise "no prior issue" -->

### What this does

<!-- Plain sentences. What changes for members. -->

### Which process, and why

<!-- REQUIRED (Constitution §2). Which process this takes is read from the files
you changed, not from anything you write — but say WHY it is that one, because
the consequence of getting it wrong is severe. A rule in a protected policy area
is valid only if adopted through the constitutional process: a change made to
either protected policy the ordinary way is VOID under Section 1, not merely
irregular. Name the effect, and if the boundary is arguable, say which reading
you are applying and that the Record has not settled it. -->

### `Observed by:`

<!-- REQUIRED if this creates any enforceable duty. How would fulfilment or
breach reasonably become known, in the ordinary course? This authorises no new
surveillance and no collection that would not otherwise reasonably become
available. If it creates no duty, write: none — creates no enforceable duty. -->

### Conflicts checked

<!-- What you searched and what you found. Name anything this supersedes.
  grep -ri "{keyword}" constitution.md policies/ rules/
  gh pr list --state open ; gh issue list --state open ; git branch -a
  gh repo list newspeakhouse-lab-2026     # private repos run live systems
Write "none found" only after saying what you searched. -->

### Source of authority — constitutional amendments

<!-- What in the Charter or Constitution gives the Laboratory power here.
Name anything adjacent that Charter §8 reserves to the College: the Hall's
programme, the Access Register, the building's fabric, the College's legal,
financial and safety obligations, Fellowship admission, Faculty appointment,
the Dean's office. -->

### Does this expire?

<!-- If the instrument has an end date, declare it in one line the dashboard can read,
inside the instrument itself:

  **Ends:** 23:59 UK time, Monday 30 November 2026 (`2026-11-30T23:59:00+00:00`) — reason

Write the UTC offset explicitly: the UK is on BST from late March to late October,
so 23:59 on 4 October is +01:00 and on 30 November is +00:00. -->

### Experiment

- [ ] **This is a time-limited experiment** — filed with an `exp-` prefix

<!-- Any proposal at any layer may be an experiment. The prefix changes the
expiry, not the threshold or the process. Complete the four below only if the
box is ticked; delete them otherwise. -->

- **Hypothesis:** <!-- stated so it could turn out false -->
- **Success criteria:** <!-- and which one is decisive if they disagree -->
- **End date:** <!-- leave a monthly review before it, so the cohort extends deliberately -->
- **What operates on expiry:** <!-- REQUIRED. An experiment whose expiry breaks the instrument containing it is not an experiment, it is a dependency. -->

### Endorsements

<!-- A constitutional amendment needs ONE endorsement from another member, and
that endorsement starts the 7-day vote (§2: "once a second member has endorsed
the proposal, a vote opens and runs for 7 days"). An ordinary proposal needs
none at any tier. Endorse through the dashboard's button, not a GitHub review —
the count is taken from the endorse form's issues, which carry each endorser's
identity unforgeably. -->

---

## Checks

<!-- Only the things the sections above do not already ask for. -->

- [ ] Filed at the path its process requires, `exp-` prefixed if time-limited
- [ ] Thresholds computed from the current `members.md`, fractions rounded **up**
- [ ] Dates and arithmetic computed, not recalled — including the weekday where the text names one
- [ ] Cross-references resolve — every section cited exists
- [ ] No personal data — no contact details, nothing identifying guests or non-members
- [ ] Reasoning in a companion `rationale.md`, not in the operative text; provisional numbers marked provisional
- [ ] **Does this create, change or remove a deadline?** If so, update `docs/data.json` here. Nothing can detect a deadline newly added to the Constitution — only this question can

---

## Amendment record

<!-- You can leave this entire section alone. §1 requires a record of how every
amendment was made, its assumptions and its status; the tooling now writes all of
that for you and keeps it in `amendment-record/pr-{number}.md` on this branch:

  - Status is set for you — `live`, or `experimental` for an `exp-` instrument.
  - "How it was made" is filled when the vote closes (or, for a Tier A rule, when
    it is merged) — it is not knowable until then, so do not write it here.
  - Abstentions and objections are read from the roll.

The ONE thing worth your judgement is Assumptions, below. It is pre-filled `None`,
which is a truthful record that the rule rests on no special assumption. If it
rests on one — a price, a headcount, a role being filled, a platform still
existing — replace `None` with it. That is the line a later reader checks to see
whether the rule still fits the world it was written for. Keep the answer on the
same line as the label. -->

**Assumptions:** None

---

## Process — for the merging Record Keeper

- [ ] Deliberation period elapsed, **verified in the governance channel as well as here** — absence of objection on this pull request is not by itself proof of lazy consensus
- [ ] Endorsement obtained if this is a constitutional amendment — one other member, which is what opens the 7-day vote
- [ ] Recorded outcome matches what actually happened
- [ ] Merged by a Record Keeper — Constitution §4: *"either may merge"*, the author included

<!-- If an AI agent helped prepare this, say so and name the member responsible.
Constitution §1 requires agents on Laboratory infrastructure to be clearly
identifiable as the agent of a specific member. -->
