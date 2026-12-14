# Constitutional Record — Newspeak House Governance Laboratory 2026

The authoritative record of every rule, policy and constitutional decision of the 2026 Newspeak House Governance Laboratory, a fourteen-member research programme operating under a Charter devolved from the London College of Political Technology.

**A rule is valid only if it was adopted through the procedure required for its passage as laid out in the Constitution, its exact adopted text appears here, and it has not expired, been repealed or been superseded.** A repository edit or commit does not itself create authority.

The Laboratory acts as a body only through its registered Agent. Anything else is a communication from its individual sender.

## Two processes

The Constitution re-ratified in December 2026 replaced five layers with one question: **does this change `constitution.md`, the Treasury Policy or the Safety Policy?**

| | Reaches | How it is adopted |
|---|---|---|
| **Constitutional amendment** | `constitution.md`, and the two protected policies — `policies/finance/policy.md` and `policies/safeguarding-and-wellbeing/policy.md` | A pull request; one other member endorses; a 7-day vote; a simple majority of those who vote, quorum half of all members. Adopted at once if every member prefers it |
| **Ordinary** | Every other rule and policy, large or small | Lazy consensus. **Tier A** 48 hours · **Tier B** a stated period under 7 days · **Tier C** a 48-hour vote on the amendment's terms. A stated objection moves a proposal up a tier, never down |

Only **Preference** and **Objection** count toward a majority. Toleration and Abstention count toward quorum and nothing else.

A rule in a protected area is valid **only** if adopted through the constitutional process — so a change made to either of those two policies the ordinary way is void, not merely irregular.

A time-limited experiment takes the `exp-` prefix, states a hypothesis, success criteria and an end date, and expires automatically unless adopted or extended by whichever process it would otherwise take.

> **The tooling still says "Layer".** The pull request template, the labels and the dashboard have not been reworked yet. Write `**Layer:** 4` for a constitutional amendment, `**Layer:** 2` plus a tier for anything else, and `**Layer:** 0` for a correction that creates no rule. Layer 3 no longer exists. See the `classify` skill or CONTRIBUTING.md.

## What is here

| | |
|---|---|
| `constitution.md` | The Constitution. The authority. |
| `members.md` | Authoritative membership — fourteen members. Every threshold is a fraction of this. |
| `roles.md` | Current role holders and when their terms end, maintained by the Record Keepers. |
| `policies/` | One folder per governed area: `finance`, `guest-room`, `safeguarding-and-wellbeing`. **`finance` and `safeguarding-and-wellbeing` are the protected policies** — not `guest-room`. |
| `rules/` | Standalone Ordinary Rules — eleven of them. |
| `amendment-record/` | One file per proposal, named for its pull request. How it was decided: the record §1 requires of every amendment — how it was made, the assumptions it rests on, its status, notes from the discussion, and any abstentions or objections. Where the procedure held a vote, that file also carries the roll. |
| `CONTRIBUTING.md` | **How to propose, deliberate and record a decision.** Start here. |
| `AGENTS.md` | Instructions for members' AI agents working in this repository. `CLAUDE.md` is a one-line pointer to it, so tools looking for either name find the same file. |
| `docs/` | The [dashboard](https://newspeakhouse-lab-2026.github.io/constitutional-record/) — deadlines, open proposals, what is in force, and how the Record changed. |

## Proposing something

Put the text on a branch and open a pull request — that is the proposal of record, and its template asks for everything the Constitution requires. If you want to propose something before drafting the text, open an issue first. Full walkthrough in [CONTRIBUTING.md](CONTRIBUTING.md) — no command line needed.

Deliberation happens here, in the governance channel, and in meetings. **A position may be stated anywhere** — in the channel, in person, by message — and stating it is the vote. Where a procedure votes, the positions are written into `amendment-record/pr-{number}.md` on the proposal's branch, so the evidence sits beside the text it decided. Where it does not — Tiers A and B pass absent a stated objection — the same file holds any objection raised, with the reason and route forward §2 requires. A Record Keeper merges once the process has been verified, which is a clerical act and not a second vote.

If GitHub is a barrier for you, it must not cost you a right: **the Record Keepers** provide a reasonably equivalent route, and anything submitted that way is recorded as the Constitution otherwise requires.

## Current state

- **`members.md` is the list of who may vote**, and every threshold is a fraction of it, so none is written down as a number here. `.github/scripts/tally.py` computes one and shows its working. Two rules: a named fraction rounds up, and a majority is *more than half* — so a tie fails. **The second of those appears nowhere in the Constitution**; it lives only in that script and a comment in `docs/data.json`, and now governs every vote the Laboratory takes.
- **The constitutional offices are the Agent, the Treasurer and the Record Keepers**, each with a deputy, filled under §4 for two-month terms running from the declaration of the result. `roles.md` is authoritative. The Convener was abolished at the re-ratification; convening falls to whoever is closest to a meeting's subject.
- **The Constitution no longer expires.** §5 sets a review period from 25 March 2027 to 23:59 on Wednesday 31 March 2027, in which members read it in full, propose amendments and vote on re-ratifying it. If they do not re-ratify, it remains in force.
- **Adjudication is in the Safety Policy, not the Constitution.** §4 is now Roles & Elections; the three-stage conduct route, the remedies and removal from membership are set out in `policies/safeguarding-and-wellbeing/policy.md` §5.
- **The monthly review is referenced but not established.** §2 expects experiments to be evaluated at one, and the Safety Policy draws its mediators from volunteers at one, but the clause requiring anyone to convene it was removed.

## Notes on this repository

The repository is **public**. Anything committed here — files, commit messages, pull request comments — is visible to anyone and stays in the history. Candid or sensitive discussion belongs in the governance channel. Never commit personal data.

The authoritative history may not be rewritten to erase an adopted decision; errors are corrected by a new commit and superseded material is archived rather than deleted. Material may be removed where retaining it would disclose personal or confidential information or create a serious risk of harm, with the removal and its reason recorded.

**Branch protection is configured**, and `.github/ruleset-main.json` records it: every change to `main` arrives as a pull request, the branch cannot be deleted or force-pushed, and only organisation administrators — currently the two Record Keepers — can merge, as §4 requires.

One gap remains, and it is human rather than technical. No approving review is required by the ruleset, deliberately: an ordinary proposal needs no endorsement, so demanding one would have forced a procedural click. **So nothing technically prevents a constitutional amendment merging without its endorsement**; the Record Keeper verifying the process is what prevents it. See CONTRIBUTING.md.
