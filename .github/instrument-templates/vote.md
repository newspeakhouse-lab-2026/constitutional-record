<!--
A vote. Adopted by rules/rule-recording-votes.md.

PATH: amendment-record/pr-{number}.md, on the proposal's own branch — the same branch as the
text being decided, so the evidence merges into the Record beside it, and so a
proposal that fails keeps its vote where the branch keeps it.

NOT under policies/ or rules/. A file in those directories is read as an adopted
instrument, by the dashboard and by check-record.py. A vote is not one.

WHO OPENS IT: whoever is running the vote. Opening a vote means naming the
procedure, freezing the list of who may vote and writing out the threshold — decisions a member
makes. No tool may do it for you.

WHO WRITES A ROW: the member it belongs to. Where a member does not or cannot use
GitHub, a Record Keeper writes it and says so in the commit message (Section 1 — the Convener office was abolished at the re-ratification).
An agent may never author a position. The Constitution no longer says an agent
"holds no membership, no vote, and no standing" — that sentence was removed at
the re-ratification — but a position an agent composed is not the member's, and
no record can tell a transcribed position from an invented one afterwards.

EVERY MEMBER ENTITLED TO VOTE GETS A ROW, including those who have said nothing.
Every threshold is a fraction of that list, so the list must be visible for the
arithmetic to be checkable. Section 2 also distinguishes an abstention, which is
taking the position of not taking one, from never answering.

Then delete this comment.
-->

<!--
TIER A AND TIER B USE A SHORTER FORM. Section 2 holds no vote at those tiers: the
proposal passes absent a stated objection. So the file has no table, no roll and
no threshold, and it states no window. It exists because §1 requires a record of
every amendment — not because somebody objected. All of it is:

    # Amendment record — PR #NNN: <proposal title>

    **Procedure:** Tier A

    Section 2 passes a Tier A proposal absent a stated objection, so no vote is
    held and this file has no table.

    ## Amendment record

    **How it was made:** Lazy consensus — posted to the governance channel on
    <date>, no objection within the 48-hour window.
    **Assumptions:** <what has to stay true for this to keep making sense>
    **Status:** live
    **Notes from the discussion:** <what was argued, and what changed>
    **Abstentions or objections:** None.

    ## Objections                        <- only if somebody objected

    **<member>** — <date>

    > Reason: <verbatim>
    >
    > Route forward: <verbatim>

KEEP THE Procedure: LINE, in every form of this file. Without it tally.py cannot
tell which arithmetic applies, check-record.py stops at that parse error, and the
check that looks for the Amendment record section never runs at all.

If the proposal later reaches a tier that votes, add the table below to that same
file and update the Procedure: line. Do not clear the objections — they were
deliberation, and an escalation no more clears them than a restart does.

Everything from here down is the full form, for a tier that votes.
-->

# Amendment record — PR #NNN: <proposal title>

**Procedure:** <Tier C | Constitutional amendment | Emergency | §4 no confidence>
**Carries if:** <the Constitution's own words> — **N of 14**
**Opened:** 2026-10-06 12:00 UK (`2026-10-06T12:00:00+01:00`)
**Closes:** 2026-10-13 12:00 UK (`2026-10-13T12:00:00+01:00`)
**Entitled to vote:** 14 members, frozen when this vote opened — `members.md` blob `<sha>`

<!--
PROCEDURE — Tier A and Tier B hold no vote: they pass unless a member objects. If
you are filling this in for a Tier A or Tier B proposal, use the short form at the
top of this file, not the table below. Do NOT put the objection in a pull request
comment: `git clone` retrieves none of it, so a reason that lives only there is
not in the Record.

CARRIES IF — write the Constitution's own words, then the number for this vote.
Writing the number out is safe here and nowhere else: the list is frozen when the
vote opens and the blob it came from is cited above, so it is a fact about this
vote rather than a figure that goes stale when membership changes.

  Two rounding rules, and they differ on an even number of members:
    a named fraction rounds up            half of 14       -> ceil(7)   = 7
    a majority is MORE THAN HALF          majority of 14   -> 7 + 1     = 8
  A majority of 14 is 8, not 7. Seven of fourteen is a tie, and a tie fails.
  Every adoption threshold in the Constitution is now a majority of those
  voting, so the fraction rule reaches only the quorums. The Constitution
  states NEITHER rule: both live in tally.py and a comment in data.json.

OPENED / CLOSES — both forms, every time: the words a person reads, then the
instant a machine reads, backticked. The offset is explicit because the United
Kingdom is on British Summer Time from late March to late October, and a missing
offset is how a deadline ends up an hour out. It has happened here before.
A check warns when the words and the timestamp disagree.

ENTITLED TO VOTE — Section 1 counts "all members entitled to vote when the vote opens", so
cite the members.md blob the list was taken from (`git rev-parse HEAD:members.md`). A member who joins mid-vote
does not change the denominator.

IF THE VOTE RESTARTS — a material change restarts the deliberation period
(Section 2). Four things, in order: write the closing round's outcome into
`## Earlier rounds`; clear the Position and Date cells; add or update
`**Restarted:** <date> — <what changed>` below Entitled to vote; set the new
Opened and Closes. Then vote again.

  Never keep two tables. Every tool that writes to this file relies on there
  being exactly one, and with two, nothing can tell which round is current.
-->

| Member | Position | Date |
|---|---|---|
| <member> | — | |
| <member> | — | |
| <one row per member entitled to vote, in the order members.md lists them> | — | |

**Positions:** `preference` · `toleration` · `abstention` · `objection` · `—` not answered.

> **Only `preference` counts toward a majority.** Toleration and abstention
> reach the quorum and nothing else; never answering does neither. None of
> the three is a yes.

## Amendment record

*Section 1 requires six things recorded for every amendment to the Constitution
or a rule; the first is the commit timestamp, so five are left. Write them in the
pull request description and a workflow copies them here.*

<!--
WHY A FILE AS WELL AS THE DESCRIPTION. The pull request template asks for these
five, and a workflow copies them here. The description is not lost — GitHub keeps
it, with an edit history — but `git clone` retrieves no descriptions, so a clone
of the Record, which is the only copy that outlives GitHub, would not have them.
A description can also be edited in place, where this file's history may not be
rewritten, and §1 ties the record's date to the commit timestamp. A merge commit
carries the pull request TITLE and not its body, so the merge itself does not
bring the description across. The description is where you write it; this is
where it is kept.

EVERY ADOPTED PROPOSAL NEEDS ONE — §1 says "all amendments to the Constitution and
rules", with no exception for the ones that passed quietly. A Tier A rule adopted
by lazy consensus has no vote and may have no objection, so this file may hold
nothing but the section below. That is correct and it is not an empty file: it is
the record of how something was decided.

ASSUMPTIONS IS THE ONE THAT EARNS ITS KEEP. The others say what happened;
assumptions say what has to stay true for the rule to still make sense. In six
months the question is never "what did we decide" — the text says so — it is "does
this still fit?", and nothing else in the Record answers it.
-->

**How it was made:** <one sentence. §1's own examples: by consensus or majority,
by majority or supermajority vote. For a Tier A rule nobody objected to: "Lazy
consensus — posted to the governance channel on 4 October, no objection within the
48-hour window." Where there was a vote, the numbers.>

**Assumptions:** <what has to stay true for this to keep making sense — a price, a
headcount, a role being filled, a room existing, a platform still running.>

**Status:** <live, experimental, or archived — §1's own three words.>

**Notes from the discussion:** <what was argued, and what changed because of it.
Anything a reader would otherwise have to reconstruct from scattered comments.>

**Abstentions or objections:** <§1 asks for these "in aggregate where the
applicable procedure uses an anonymous or secret ballot" — which in this
Constitution is §4 elections and nothing else, so name people here. "None" if
there were none. The objections themselves stay in full above.>

## Result

*Written when the window closes, with the arithmetic shown.*

**<Carried | Did not carry>.**
Affirmative N of 14, needed N.
preference N · toleration N · abstention N · objection N · not answered N

<!--
SHOW THE WORKING. Section 4 makes a Record Keeper "verify that the vote happened
and that the correct outcome is recorded" — a comparison, so there has to be
something to compare. Rows alone offer nothing to verify; a result alone offers no
evidence.

TIER C HAS TWO DENOMINATORS and this is where tallies go wrong:
  quorum   counts over everyone who responded      (toleration and abstention COUNT)
  majority counts over preference and objection only
So write both lines out:
  quorum 11 of 14 responded, needed 7 — met
  majority 4 of 7 counted (preference and objection only), needed 4 — carried
A toleration helps reach quorum without diluting the majority. That is what the
word is for.

NOBODY CHOSE PREFERENCE OR OBJECTION? Then even with quorum met there is
nobody to count a majority of, so it does not carry. Say that in words.

NO VERDICT AVAILABLE for an Emergency resolution or a the §4 no-confidence vote: neither
states its denominator unambiguously. Print both readings and say the Constitution
does not settle it. Guessing a number here would set a threshold, which Section 2
reserves to the constitutional amendment process.
-->

## Objections

*Each objection's reason and route forward, in full. Section 2 requires both.*

<!--
VERBATIM, AND IN THIS FILE. A reason that exists only in a pull request comment is
not in the Record — git clone retrieves none of it. The one thing Section 2
insists an objection contain must not be the one thing kept outside the
repository.

AN OBJECTION IS NEVER DISCOUNTED for a missing part. Ask for the rest; do not
treat the concern as absent. Anyone may ask.
-->

**<member>** — <date>

> Reason: <verbatim>
>
> Route forward: <verbatim>

Discussion: <link>

## Notes

*Optional. Section 2 invites a member to say what would move their position.*

## Earlier rounds

*One line per round that closed before this one, newest first. Empty until a vote
restarts.*

**Round 1** — did not carry. Affirmative 6 of 14, needed 8. Closed 5 October 2026.
Restarted because the cadence section was materially changed.

<!--
WHY RESULTS AND NOT TABLES. A material change restarts the deliberation period
(Section 2), and the positions are cleared and taken again. Only the outcome of
the earlier round is kept here, because this file holds exactly one table and
every tool that writes to it depends on that: with two tables, nothing can be
sure which one is current, and a row could be written into a closed round.

The detail — who held which position in an earlier round — is in this file's git
history, which is the Record. `git log -p amendment-record/pr-NNN.md` shows every round in
full. What belongs here is the fact a round closed, how it closed, and why it
restarted, because a proposal that failed once and passed after amendment is a
different thing from one that passed first time, and Section 1's amendment record
asks how a decision was made.

A restart does not clear the Objections section. An objection is deliberation and
stands until withdrawn (Section 2), even where the change that triggered the
restart was made to answer it — in which case the member withdraws it and says so.
-->
