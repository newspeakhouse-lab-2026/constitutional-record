# The Constitutional Record: A GitHub Guide

## What this is

The Constitutional Record is a **public** GitHub repository. It is the single source of truth for every rule, policy, and constitutional decision the Laboratory makes. Every decision that persists is a file in the repo. Every adoption is a merge. The history is immutable — nothing is deleted, only archived.

Almost all Laboratory members have write access, which is what lets you push a branch and open a pull request. **If you find you cannot, say so in the governance channel** and it will be fixed — Section 1 says no member may lose a right because of the tooling, and not being able to open a pull request is exactly that. The repository is public, as Section 1 requires, so that the Laboratory's reasoning is legible to anyone — the College, future cohorts, and the field.

> **The repository is public. Write accordingly.** Anything you put in a file, a commit message, a pull request or a comment is visible to the world and stays in the history. Candid or sensitive discussion belongs in the governance channel, not here. Never commit personal data — contact details, third-party phone numbers, or anything identifying about guests or non-members. Refer to roles, not people.
>
> Material may be removed where retaining it would disclose personal or confidential information or create a serious risk of harm. The removal and its reason are recorded without reproducing the removed material. But the authoritative history may **not** be rewritten merely to erase an adopted decision: errors are corrected by a new commit.

## Quick reference

| Action | How |
|---|---|
| Propose a new rule | The dashboard's **Start a proposal** button. It opens GitHub's editor at the right path with the right template, and committing offers to open the pull request |
| Amend an existing rule | Open file → pencil icon → **Commit changes** → new branch → **Propose changes** |
| Discuss a proposal | Comment on the pull request |
| Raise a problem you cannot draft yet | Open an issue. Issues are for discussion and adopt nothing |
| Record a vote | Your row in `amendment-record/pr-{number}.md` on the proposal's branch — step 10 |
| See what's being proposed | Open pull requests — plus the dashboard, which also lists drafts still sitting on a branch |
| See the full history of a rule | Open the file → **History** |
| See all current rules | Browse the repo on `main` |
| Check thresholds and windows | `AGENTS.md` — or ask your agent |
| See the state of the Record at a glance | [The dashboard](https://newspeakhouse-lab-2026.github.io/constitutional-record/) |
| See what is closing, and what is running | The [dashboard](https://newspeakhouse-lab-2026.github.io/constitutional-record/) |

---

## What is GitHub / git?

Git is a version control system — it tracks every change ever made to a set of files, who made it, and when. GitHub is a website that hosts git repositories and adds a web interface for collaboration.

Key concepts:

- **Repository (repo)** — a folder of files with its full history. Ours holds the constitution, rules and policies.
- **Branch** — a parallel version of the repo where you can make changes without affecting the main copy. Think of it as a draft.
- **Commit** — a saved change. Every commit has a timestamp, an author, and a description. Commits are permanent.
- **Pull request (PR)** — a proposal to merge a branch into `main`. It shows what changed and has a space for discussion, evidence, and approvals.
- **Merge** — when a pull request is accepted, the branch's changes are added to `main`. This is the moment a decision enters the record.
- **Main** — the official branch. What's on `main` is the law. Everything should reach it through a pull request.

**You do not need to install anything.** Everything in this guide can be done through GitHub's website. Members comfortable with the command line can use `git` and the GitHub CLI instead, and AI agents authorised under the Constitution's computational tools clause work the same way — see *Working with an AI agent* below, and `AGENTS.md`.

**If GitHub is a barrier, it must not cost you anything.** Section 1 provides that no member may lose a right under the Constitution because they cannot use GitHub or the Laboratory's communication channel, and **the Record Keepers** must provide a reasonably equivalent route and ensure anything submitted through it is communicated and recorded as the Constitution otherwise requires. Ask a Record Keeper. This guide exists to reduce how often that is needed, not to replace it.

## Roles

**Members** — everyone in the Laboratory. You propose rules, discuss pull requests, and vote through the process defined in the Constitution.

**Record Keepers (two people)** — the only members with merge access. They verify that the correct process was followed — that the vote happened, the outcome is recorded, and the PR text matches the decision — before merging. They are custodians, not gatekeepers: they check the process, not whether they personally agree. Having two means one being unavailable never blocks the record. **Constitution §4 says "either Record Keeper may merge a change"**, their own proposals included. If the other Record Keeper happens to be around, a second pair of eyes costs nothing — but it is not required, and it should never hold up a merge that is otherwise ready. Any member can create branches and pull requests; a Record Keeper is there to help members who'd rather not, and to perform the final merge.

Current role holders are recorded in [`roles.md`](https://github.com/newspeakhouse-lab-2026/constitutional-record/blob/main/roles.md), maintained by the Record Keepers. A role is held only if it was conferred through the procedures the Constitution sets out: a repository edit does not confer it, and neither does this guide, so if the file and the proceedings disagree the proceedings win and the file needs fixing.

**Every office is time-limited, and the current terms end at the same moment.** `roles.md` records when each term ends, and the [dashboard](https://newspeakhouse-lab-2026.github.io/constitutional-record/) counts down to it. Check who actually holds an office before relying on it — a term that has lapsed leaves the office vacant whatever the file says.

## Repository structure

```
constitution.md                      The Constitution — constitutional process
members.md                           Authoritative membership list
roles.md                             Current role holders
policies/
  {area}/
    policy.md                        The governance frame for an area
    rule-{name}.md                   Rules within that area
    exp-rule-{name}.md               A time-limited experiment
    rationale.md                     Reasoning, explicitly not operative
rules/
  rule-{name}.md                     Standalone rules, no policy area or crossing several
amendment-record/
  pr-{number}.md                     How one proposal was decided, beside the text it decided
AGENTS.md                            Instructions for members' AI agents
CLAUDE.md                            One line, pointing at AGENTS.md
CONTRIBUTING.md                      This guide
.github/
  ISSUE_TEMPLATE/                    Two forms: Record a position on a vote; Endorse a proposal
  pull_request_template.md           What every pull request is asked for
  instrument-templates/              Skeletons for a rule, a policy, an adjudication (left over), a vote
  workflows/, scripts/               Labelling, recording a vote, and the checks. The Record check warns; the test suite fails the pull request
  ruleset-main.json                  A copy of the branch protection on main
```

A policy area is a **folder**. The policy is `policy.md`; each rule in that area is its own `rule-*.md` file beside it. Both now take the ordinary process, so keeping them separate is no longer procedural — it is so that a policy is not amended for reasons that have nothing to do with its design. **The two protected policies are the exception**: `policies/finance/policy.md` and `policies/safeguarding-and-wellbeing/policy.md` change only through the constitutional process.

A rule that belongs to no policy area, or crosses several, lives in `rules/`.

Any instrument may be filed as a time-limited experiment using the `exp-` prefix, taking whichever process it would otherwise take. It must state a hypothesis, success criteria and an end date, and it expires automatically unless adopted or extended.

Put reasoning in a companion `rationale.md`, not in the instrument. Reasoning left inside an instrument becomes binding, and a future reader will cite your argument as law.

## Words used here

| | |
|---|---|
| **Instrument** | The operative text itself — a rule, a policy, a constitutional amendment, a dispute decision. The thing that becomes binding, as distinct from the *proposal* asking for it, the *discussion* around it, or the `rationale.md` beside it. The Charter uses the word in §4. |
| **Layer** | How much weight a decision carries, and therefore what procedure adopts it. Determined by actual effect, not by the proposer's label. |
| **Tier** | Ordinary proposals only: how long deliberation runs. A (48 hours), B (a stated period under seven days), C (a 48-hour vote). |
| **Lazy consensus** | Passing because nobody objected within the window, rather than by a vote. Tiers A and B only. |
| **The Record** | This repository. A rule exists only if its exact adopted text is here. |

## The process, end to end

Every amendment follows the same arc. The deliberation periods and thresholds differ by process; the steps do not.

| | Step | Who | Where |
|---|---|---|---|
| 1 | Set up, once — or not at all, if you use the website | You | Your machine |
| 2 | Decide what you are proposing, and which process it takes | You. An agent may advise; you decide | — |
| 3 | *Optional:* open an issue to discuss it first, if you have no text yet | You or your agent | GitHub |
| 4 | Draft the instrument, and a `rationale.md` beside it | Your agent drafts; you own it | Your machine or GitHub |
| 5 | Check it against what the Constitution requires | Your agent | — |
| 6 | Branch, commit, open the pull request | You or your agent | GitHub |
| 7 | Take it out of draft — it is posted to Discord automatically, and **this starts the deliberation clock** | You | GitHub, relayed |
| 8 | Deliberate | You. An agent may draft your words; it may never post a position | Channel, pull request, meetings |
| 9 | An endorsement, if it is a constitutional amendment — through the **Endorse** form (the dashboard button) | Other members, never the proposer. Never an agent | Endorse form → issue |
| 10 | Vote, and record it | Members. **Never an agent** | Stating it is the vote, wherever you state it; `amendment-record/pr-{number}.md` is the evidence |
| 11 | Write the result into `amendment-record/pr-{number}.md`, arithmetic shown | You, or a Record Keeper | The proposal's branch |
| 11a | Complete `## Amendment record` in the pull request description — a workflow commits it | You, or a Record Keeper | The description; the file follows |
| 12 | Verify the process and merge | A Record Keeper — §4: either may merge | GitHub |
| 13 | Announce the result | The merging Record Keeper | Governance channel |

A webhook posts repository events to Discord, so taking a proposal out of draft announces it without you doing anything further — that is the visibility Section 2 asks for. The relay posts a bare GitHub notification though, so saying what tier you are claiming and when the window closes still saves everyone reconstructing it later.

Three things happen on their own as you go. When you fill in the Layer, Tier and Deliberation period, a workflow turns them into **labels**; and when you take the pull request out of draft it adds an **`opened:`** label recording the moment, which is what shows that a deliberation period began. A second, **`endorsed:`**, counts endorsements made through the Endorse form. A third, **`objection`**, is added to the proposal when someone objects through the form — the dashboard reads it to know there is an objection file to show. Nobody writes any of them by hand.

And when you fill in `## Amendment record` in the description, a workflow commits it to `amendment-record/pr-{number}.md` on your branch within seconds, and keeps it in step as you edit. It copies your words and composes nothing; the commit is authored by you. It will not overwrite a record somebody wrote into that file by hand, and it says so rather than doing it.

The [dashboard](https://newspeakhouse-lab-2026.github.io/constitutional-record/) reads them, so a proposal with no `**Layer:**` digit is shown as **No layer recorded** rather than appearing to have no window running. If your proposal looks wrong there, the labels are the place to look.

### What starts the clock

It differs by process. The Constitution is explicit for two of the four rows below.

| | What starts deliberation |
|---|---|
| **Tier A** | The 48 hours **is** the period the proposal is visible in the governance channel (Constitution §2) — which the Discord relay does for you when you take it out of draft. |
| **Tier B** | The stated period. **The Constitution does not say what triggers it.** |
| **Tier C** | A 48-hour vote. §2 does not say what opens it either. |
| **Constitutional amendment** | *"Once a second member has endorsed the proposal, a vote opens and runs for 7 days."* One endorsement, through the Endorse form — the Laboratory reads "endorsed" as an endorsement through the form, since §2 names no platform. This clock runs on GitHub. |

For Tiers B and C, where the Constitution names no trigger, the safe practice is the same as Tier A: post it to the channel with the link and the tier, and say when the window closes. **But an amendment's clock runs on GitHub, not in the channel — an amendment with no endorsement has not started at all**, however long it has been open or discussed.

### Working with an AI agent

**The Constitution now says one thing about this, and it is short.** §1 *Computational tools*, in full:

> AI Agents operating on behalf of members on Laboratory infrastructure (e.g. communications channels, GitHub) must be clearly identifiable as AI Agents of the respective member of the Laboratory.

That is the whole clause. An agent you run holds no membership, no vote and no standing, and its actions are your responsibility — but understand that **the Constitution no longer says so.** The sentence that did was removed at the re-ratification, along with the requirement to document and communicate your agent to the membership. What remains is identifiability, and the plain fact that an agent is not a member.

**This is not the Agent.** The Agent is a constitutional office under Constitution §4 — a member, filled for a two-month term, through whom the Laboratory acts as a body. An agent you run is your tool, under your name, and speaks for nobody but you.

So the division is fixed:

**An agent can** read the Record, search for conflicts, classify a proposal and write the reasoning, draft an instrument and its rationale, check a draft against the Constitution's requirements, compute thresholds, create branches, commit, and open pull requests under your name. It cannot tell you whether a deliberation window has elapsed — that runs in the governance channel, which it cannot read.

**Only you can** post to the governance channel, endorse, vote, raise an objection or state a consent position, and — as a Record Keeper — verify and merge. An agent may draft any of those for you to send. It must not send them. Consent that an agent can manufacture is not consent.

#### Which model you may use

**No restriction at all, now.** Claude, GPT, a local Llama — the Constitution is indifferent. What it asks of you is identifiability, and nothing else.

This used to be the most misread passage in the document. The old §1 carried two permissions: one letting any member run an agent if it was documented and communicated, and a second letting the Laboratory augment the **Agent office** with a computational system — that one, and only that one, requiring *"open-source models with no external logging"*. People read the second as binding their own agent. It never did.

**Both are now deleted.** The re-ratification cut §1 *Computational tools* down to the single identifiability sentence. So the open-source constraint is gone, and with it the only route by which the Laboratory could have adopted an agent of its own: there is no provision to augment the office any more, by Ordinary resolution or otherwise.

If the Laboratory ever wants an agent of its own, that now needs a constitutional amendment rather than an Ordinary resolution — and the open-source and no-external-logging safeguards would have to be written back in deliberately, because nothing carries them today. Worth knowing before anyone proposes one.

#### Setting one up

```bash
gh auth login                  # the agent tool does NOT do this for you
git clone https://github.com/newspeakhouse-lab-2026/constitutional-record
cd constitutional-record       # AGENTS.md is read from here automatically
```

Without `gh` authenticated, an agent can read and draft but cannot open a pull request.

**What this repository offers an agent, and what needs which tool:**

| | |
|---|---|
| `AGENTS.md` | The instructions. Plain prose, no tool-specific commands — **any agent that reads `AGENTS.md` gets them** |
| `CLAUDE.md` | One line pointing at `AGENTS.md`, for tools that look for that name instead |
| `.claude/skills/` | `classify`, `draft-policy`, `review-agenda`. **Claude Code only** — there is no cross-tool equivalent |
| `.claude/hooks/` | Stops an agent merging or pushing to `main` **in this repository**, and steps aside elsewhere. **Claude Code only**, and it does not take effect until you trust the folder |

**Tools members are using or might:**

- **[Claude Code](https://claude.com/product/claude-code)** — terminal. Reads `AGENTS.md`, and is the only thing that runs the skills and the merge hook.
- **[Claude Cowork](https://claude.com/product/cowork)** — Anthropic's desktop application. The instructions in `AGENTS.md` apply the same way; whether the skills and hook behave identically there is untested.
- **[opencode](https://opencode.ai)** — MIT-licensed and open source, terminal and desktop, reads `AGENTS.md`, and supports many model providers rather than one. **The option that ties the Laboratory to no vendor**, which is worth something in a record meant to outlast any of us.

Nothing here mandates a tool. The Constitution's Communications Infrastructure section says platforms are "implementation details to be determined and updated by the laboratory as they see fit time" — so this is a note on what currently works, not a rule, and anyone adopting something else should say so and improve this list.

#### Declaring it — a convention now, with nowhere to record it

**The Constitution no longer requires this.** The old §1 asked that an agent be *"documented and communicated to the rest of the membership"*; that sentence went at the re-ratification, leaving only the requirement that an agent be identifiable. Declaring yours is still the right thing to do, and the Laboratory may want the duty back — but it is a convention today, not a clause. There is no register, and nothing in the Record records who is running what. Until there is — the AI policy is the obvious place to create one — the minimum that satisfies the clause is:

1. **Post once to the governance channel** saying you are running an agent and what it is. That is the communicating.
2. **Say so on every proposal it helped prepare**, naming yourself as the member responsible. That is the identifying, and it is the one thing Section 1 still requires: an agent acting on Laboratory infrastructure must be *clearly identifiable as that member's agent*.
3. **Mark its commits.** A `Co-Authored-By:` trailer naming the agent does this, and survives in the history where a pull request comment does not.

#### Three labels it must never touch

The `opened:` and `endorsed:` labels are written by a workflow. **An agent must not add, edit or remove either by hand.** The `opened:` label is the evidence that a deliberation period began, and evidence an agent can write is not evidence. If one looks wrong, it is for a member to fix.

#### When it gets something wrong

It is your proposal. The Constitution no longer says in terms that an agent's actions are the member's — that sentence went at the re-ratification — but nothing changed about who is answerable: you filed it, under your name. "The agent drafted it" is not a defence for a clause nobody checked. Read what it wrote before you file it — particularly which process it claims and why, which is the part the cohort will test first.

## Doing it

The table above is the summary. This is the detail, for the steps that have any.

### Issues are for discussion. Proposals are pull requests.

One rule, and it has no exceptions:

> **To propose anything, open a pull request. Issues are for talking.**

**An issue cannot adopt anything.** It holds discussion, not text, and §1 requires a rule's exact adopted text to appear in the Record. Only a merged pull request puts it there — so an issue is never the step that decides anything, and a proposal that started as one still has to become a pull request before it can be adopted.

Use an issue when you want to **think out loud**: something is wrong and you do not know what the rule should say, or you want to find out whether anyone else cares before you spend an evening drafting. That is a real and useful thing, and it is all an issue is for. The dashboard lists open issues under *Under discussion*, so raising one makes the question visible to everyone without committing you to a draft.

When you do have text — even rough text — go straight to a pull request. The dashboard's **Start a proposal** button opens GitHub's editor at the right path with the template already in it, and committing there offers to create the branch and open the pull request for you. No git, no terminal.

A proposal is classified by its **actual effect**, not by the label you choose. One question decides it: does it change the Constitution or a protected policy?

### Creating a branch and drafting the text

**Through the website**, with nothing installed:

1. Open the folder where your instrument belongs (e.g. `rules/`) and choose **Add file → Create new file** — or open an existing file and use the edit (pencil) icon
2. Name it in the **Name your file…** box, and write the text
3. Click **Commit changes…**, the green button at the top right
4. The dialog offers **"Create a new branch for this commit and start a pull request"**. For almost everyone that is the only option, because `main` is protected
5. A branch name appears, auto-filled as something like `yourname-patch-1`; rename it to something meaningful, e.g. `rule-quiet-hours`
6. The dialog's title and button both change to **Propose changes**. Click it

> **If you are a Record Keeper, you will also see *"Commit directly to the `main` branch"*. Never take it.** Organisation administrators bypass the branch protection, so the editor shows them an option nobody else has. It would not make your rule valid — validity comes from the procedure, not from the commit — but it puts unadopted text in the Record with no proposal, no window and no diff to object to, and somebody then has to revert it.

GitHub relabels its buttons from time to time. The shape of the flow is stable: edit a file, commit to a **new branch**, open a pull request.

**From the command line**, or through an agent:

```bash
git clone https://github.com/newspeakhouse-lab-2026/constitutional-record
cd constitutional-record
git checkout -b rule-quiet-hours
# write rules/rule-quiet-hours.md
git add rules/rule-quiet-hours.md
git commit -m "Propose ordinary rule: quiet hours"
git push -u origin rule-quiet-hours
gh pr create          # fills in the pull request template
```

For constitutional amendments, edit `constitution.md` on a new branch. **One** endorsement through the Endorse form opens the vote, which runs for seven days.

### Filling in the pull request template

The pull request is pre-filled with everything the Constitution requires: the layer **and the reasoning for it**, the tier, the `Observed by:` line if the proposal creates any duty, the conflicts you searched, the source of authority for an amendment, and the experiment fields if it is one. If you discussed it in an issue first, link it with `Resolves #N` so the discussion and the text stay connected.

You don't need everything immediately. The vote evidence is written as the vote happens. The amendment record is the one part you cannot finish at the start — *how it was made* is not known until the window has closed — so fill in what you can and come back to it; the file keeps pace with the description.

### Discussion and deliberation

The pull request is visible to all members and to the public. Discussion happens in the pull request, in the governance channel, and in meetings as needed.

For Tier A the window **is** the proposal's visibility in the governance channel (Constitution §2), which the relay takes care of when you take it out of draft. For a constitutional amendment the clock starts when one endorsement lands through the Endorse form. See *What starts the clock* above — it is not the same rule for every process. During it the proposal can be revised — the proposer or any member can push further commits to the branch. **A material change restarts any minimum deliberation period.** A correction that does not change the meaning does not.

An objection is never a bare "no": it is stated with its reason and a suggested route forward. A single stated objection moves an Ordinary proposal **up** a tier. It can never move down.

### Endorsing

**Only a constitutional amendment needs an endorsement**, and for it the endorsement **is** the starting gun — the clock does not run until it lands. §2: *"Once a second member has endorsed the proposal, a vote opens and runs for 7 days."*

That is **one** endorsement, by one member other than you. The previous Constitution asked for two endorsing reviews; the re-ratified text asks for one, so the whole gate is a single click and it is worth reading what the endorser actually said rather than counting.

An amendment's clock does not run from when it was opened. It runs from the moment another member endorses it. A proposal nobody endorses has no window running, however long it has been sitting there. An ordinary proposal — any tier — needs no endorsement at all.

**Endorsing is not supporting.** It says *this deserves to be deliberated*, not *I agree with it*. You can endorse an amendment onto the agenda and then vote against it, and that is a perfectly coherent thing to do.

This matters more than it sounds. If people treat endorsement as agreement, then anyone who opposes an amendment can stop it being deliberated at all simply by declining to review — **a veto the Constitution never granted anyone.** Opposition belongs in the vote, where it is counted and recorded.

In practice you endorse through the dashboard's **Endorse this proposal** button, which opens the *Endorse a proposal* form — the same issue-form route the Object and Vote buttons use, so it needs only read access and works whether or not you can push. A workflow records your endorsement as you, updates the count the dashboard shows, and once the required number is in it starts the clock and opens the vote. You cannot endorse your own proposal — §2 asks for *another* member — and endorsing twice counts once. Counting from these forms rather than from a GitHub "approving review" is a reading of §2, which says "endorse" / "endorsing reviews" and names no platform; it is the reading the Laboratory has taken. The count is taken from the forms themselves, which carry each endorser's identity unforgeably, never from a label anyone could set by hand. If the Laboratory means something else, say so and the tooling follows.

### Voting

Tier A and Tier B hold no vote: they pass unless someone objects — see *Objecting at Tier A or Tier B* below. Tier C, a constitutional amendment, an Emergency resolution and a no-confidence vote under §4 do vote.

A position may be stated anywhere — in the governance channel, in person, by message. **Stating it is the vote; the file is the evidence of it.** Nobody loses a vote for not using GitHub.

### Objecting at Tier A or Tier B

This is the commonest decisive act in the Constitution, and the only one that changes what happens at these tiers. **A single stated objection moves the proposal up a tier** — Tier A to Tier B, Tier B to Tier C. It never moves it down, and it never stops it outright.

**Use the form.** The dashboard's **Object to this proposal** button, or Issues → New issue → *Record a position on a vote*. Section 2 asks an objection to carry two things: the harm you foresee, and a route forward the cohort can act on. The form asks for both.

A workflow creates `amendment-record/pr-{number}.md` on the proposal's branch, writes your reason and route **word for word**, commits it as you, and labels the proposal `objection`. There is no table in that file and no row for you: no vote is held at these tiers, so there is nothing to count.

**Only an objection can be recorded here.** Preference, toleration, abstention and saying nothing are the same act at Tier A and Tier B — the proposal passes absent an objection — so the form will tell you why it cannot record any of them. To express support, say so on the proposal or in the governance channel.

**Not in a pull request comment.** `git clone` retrieves none of it, so a reason that lives only there is not in the Record — and the reason is the one thing Section 2 insists an objection contain.

### Recording a vote

For the procedures that do vote. In **`amendment-record/pr-{number}.md`, on the proposal's own branch**, so the evidence merges into the Record beside the text it adopted. Start it from `.github/instrument-templates/vote.md`; the dashboard's *Start a vote* button opens it prefilled.

One table, one row per member — **all of them, including anyone who has said nothing**, because every threshold is a fraction of everyone entitled to vote, and you cannot check the arithmetic unless you can see them all.

**Use the form.** Issues → New issue → **Record a position on a vote**, or the button on the dashboard, which fills in the pull request number. One form for all four positions; the reason and route forward an objection needs are asked of everyone and required only from an objection. A workflow writes your row as you and replies with a link to the commit, or says why it could not. It needs only read access, so it is the route that works if you cannot push.

**If it refuses you, edit the file by hand** — change your row to `preference`, `toleration`, `abstention` or `objection`, with the date. Every refusal gives you the link and the warning below. It is the route that always works, which is why it is a fallback rather than a second front door.

> **When you commit, choose "Commit directly to the `{branch}` branch".** The other option — *"Create a new branch for this commit and start a pull request"* — is the right one for a proposal and the wrong one for a vote. It puts your position on a branch of its own, where nothing reads it, and then shows you a green success page. You will believe you have voted and nothing in the Record will have changed. This is the one way to lose a vote without being told, which is why the workflow names the same radio in every message that offers a hand edit.

> **Only `preference` counts toward a majority.** Toleration and abstention reach quorum and nothing else; never answering does neither. None of the three is a yes.

**An objection goes in the file, in full** — its reason *and* a suggested route forward, both of which Section 2 requires. A reason that lives only in a pull request comment is not in the Record: `git clone` retrieves none of it. Link the discussion for context; put the operative sentences in the file.

When the window closes, write the result in with the arithmetic shown, so a Record Keeper verifying it under Section 4 has something to verify *against*. `python3 .github/scripts/tally.py amendment-record/pr-{number}.md` recomputes it and prints the working; it is advisory, and a check warns if the written result and the rows disagree.

Section 1's amendment record — how it was made, the assumptions it rests on, its status, notes from the discussion, abstentions or objections — goes in the **pull request description**, under `## Amendment record`. A workflow copies it into `amendment-record/pr-{number}.md` on this branch, so it merges along with the text it records. Fill it in once, where you were already writing; edit the description later and the file follows.

It is kept in both places on purpose. Nothing typed in a description is lost — GitHub keeps it, and keeps an edit history for it — but `git clone` retrieves no descriptions, and a clone is the only copy of the Record that outlives GitHub. A description can also be edited in place, where the file's history may not be rewritten, and Section 1 ties the record's date to a commit timestamp.

### Merging

A Record Keeper checks that the evidence is complete and matches the outcome, then merges. The proposal is now part of the official record on `main`.

There is no separate GitHub approval step — the vote already happened. The merge is a clerical act: confirming the process was followed, not casting a second vote.

**Absence of objection on a pull request is not by itself proof of lazy consensus**, because deliberation also happens in the governance channel. Verifying both is exactly what the Record Keeper's check is for.

The Record Keeper announces the result in the governance channel with a link to the merged pull request.

## What GitHub enforces, and what it cannot

`main` is protected by a repository ruleset, recorded in `.github/ruleset-main.json` so the configuration is reviewable here rather than visible only to administrators. It enforces four things:

- **Every change arrives as a pull request.** Nobody commits to `main` directly.
- **The branch cannot be deleted or force-pushed**, so the history cannot be quietly rewritten.
- **Only organisation administrators can merge** — currently the two Record Keepers, which is what Constitution §4 means by *"Only the Record Keepers shall have merge access"*.
- **Merge is the only merge method.** Squash would collapse every per-position commit on a vote into one, authored by whoever pressed the button. That authorship is half of how a vote is attributed, and `git log` on the vote file is what a Record Keeper verifies against.

> **Merging will tell you the rules block it, and offer to bypass.** That is expected, and it is not a violation. The ruleset restricts who may update `main`, and organisation administrators are the exception that makes merging possible for the Record Keepers and nobody else — so GitHub presents the permission as an override. Take the bypass. What it does not excuse is skipping the verification the bypass exists for: that the deliberation period actually ran, and that the recorded outcome matches it.

**No endorsement is required for an ordinary proposal, deliberately.** It needs none, so requiring one would have forced a procedural act on a rule that passes by nobody objecting — and the dashboard would then have counted it as an endorsement.

Three things it does **not** do, all of which are why a Record Keeper verifies rather than rubber-stamps:

**The branch ruleset cannot enforce the endorsement an amendment requires.** A constitutional amendment needs one; endorsements are recorded as issues through the Endorse form, which no *merge-button* setting can see or count. What enforces them upstream is the `record-amendment` workflow — it will not open the vote (build the roll, start the clock) until the required endorsements are in, counted from the issue trail. The merge itself is still the Record Keeper's verification, which is what their office is for.

**It cannot see the governance channel**, where most deliberation actually runs. Absence of objection on a pull request is not proof of lazy consensus.

**It does not constrain the Record Keepers themselves.** Organisation administrators bypass the ruleset — that is what makes merging possible for them and nobody else — so they can also commit straight to `main`. Nothing stops that except the person. If you are a Record Keeper, see the warning under *Starting from the dashboard*.

## Starting from the dashboard

You do not need git, a clone, or anything installed. The **Start a proposal** button on the dashboard asks what you are filing and opens GitHub's editor on a new file, already filled in:

| | | |
|---|---|---|
| An Ordinary rule | `**Layer:** 2` | `rules/rule-untitled.md` |
| A Policy | `**Layer:** 2` with a tier | `policies/{area}/policy.md` — replace `{area}`. **The button and the template still say Layer 3**, and the template still describes "one endorsement, a preference mapping, seven days, and a majority of all members" — a process the Constitution repealed. Overwrite that with `2` and a tier when you fill the form, and expect a `layer-3` label you will need corrected |
| A record of an adjudication | — | `disputes/dispute-untitled.md`. **This template is left over**: adjudication is no longer in the Constitution, and the Safety Policy §5 sets out the conduct route instead |

Amending the Constitution is the constitutional process and **edits `constitution.md` itself** rather than adding a file, so it is a link in that dialog rather than one of the choices.

**What you are filing decides the path, and the path decides the procedure.** Choose by what the instrument actually does. The question is whether it changes the Constitution or a protected policy; everything else is ordinary. Rename the file in the editor if you picked wrong; nothing is committed until you press the button.

**Then what happens.** You press *Commit changes*, and GitHub offers to **create a new branch and start a pull request**. Take it. GitHub makes the branch, commits your file to it, and takes you straight to the pull request form with this repository's template already loaded — which is the thing that asks for the `**Layer:**` digit and the reasoning, `Observed by:`, and the rest. Fill it in, open the pull request, and a workflow labels it. Nothing has been adopted at this point: the deliberation period starts when you post it in the governance channel.

**You will not be committing to `main`**, because `main` is protected and the option is not offered — unless you are a Record Keeper, in which case see the warning under *Creating a branch and drafting the text* above.

Opening the editor commits nothing, so it is safe to click through and look.

## Amending an existing rule

1. Open the file on GitHub
2. Click the pencil icon to edit
3. Make your changes on a new branch, as above
4. The pull request will show exactly what changed — additions in green, removals in red

The same deliberation and approval process applies, through whichever process governs the instrument you are changing.

## If your instrument expires

A rule or policy with an end date says so in one line, inside itself:

```
**Ends:** 23:59 UK time, Monday 30 November 2026 (`2026-11-30T23:59:00+00:00`) — when the proposal-process Policy is adopted, whichever is first
```

Written that way, the expiry appears on the dashboard. Written only in prose, it does not, and a rule that quietly stops being a rule is the kind of thing nobody notices until it matters.

**It says the instant twice on purpose.** The words are for whoever reads the rule; the timestamp in backticks is what the dashboard reads. A check compares them and tells you if they disagree — a wrong weekday, two different dates, or the wrong offset for the time of year.

**Write the UTC offset.** The United Kingdom is on British Summer Time from late March to late October, so 23:59 on 4 October is `+01:00` and on 30 November is `+00:00`. Getting this wrong puts the deadline an hour out, which has already happened once.

This covers an instrument's **own expiry**. A policy may also set recurring obligations ("a retro each term") or windows triggered by events ("within 24 hours of posting") — neither is expressible this way, and the second cannot be shown at all, because the triggering event happens somewhere the Record cannot see.

## Archiving, not deleting

Nothing is deleted from the record. To retire a rule, change its status to **archived** in the file. The file stays in the repo. The full history — adoption, amendments, archival — is preserved in the git log.

## What the Constitution requires of this repository

Section 4 provides that only the Record Keepers have merge access, and Section 1 that the authoritative history may n and that the authoritative history may not be rewritten to erase an adopted decision.

| Requirement | Status |
|---|---|
| No direct changes to `main` — everything through a pull request | **Configured** |
| No force-pushing, no deleting the branch | **Configured** |
| Only Record Keepers can merge | **Configured**, as "only organisation administrators", which is how the office is implemented |
| ~~Per-path approval requirements~~ | **No longer required.** The old §1 said branch protection "enforces approval requirements per path"; that sentence was deleted with the layer scheme, and GitHub could not have done it anyway |
| Issue forms, pull request template, instrument templates | Configured |

`.github/ruleset-main.json` records the live configuration so a change to who can merge is something members can read and object to, rather than a setting two administrators can alter silently. If the file and the live settings disagree, the settings are what is in force and the file is wrong.

**What is still carried by people, not by the branch ruleset.** The ruleset does not check that a constitutional amendment has its endorsement before the merge button works — though the `record-amendment` workflow will not open the vote without them, so the clock never starts unenforced. The merge is the Record Keeper's verification. And pushing a rule straight to `main` would not make it a rule in any case: validity comes from the procedure, and Section 1 is explicit that a repository edit or commit does not itself create authority.

> **Merge rights and the office can come apart.** Merge rights are tied to organisation administrators, because that is how the Record Keeper office is implemented. The terms end at the date `roles.md` records. If they lapse without an election, the office is vacant while the access stays with whoever happens to hold it — and the Convener fallback that used to cover unfilled roles was abolished with the office. Whoever fills these offices should make sure merge rights follow the office rather than the other way round.
