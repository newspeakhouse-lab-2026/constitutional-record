---
name: classify
description: Decide which of the Constitution's two processes a proposal takes, and write the reasoning a proposal must carry. Use before drafting, and whenever a proposal's process is disputed.
---

# Classify

The re-ratified Constitution replaced five layers with **one question**:

> **Does this change `constitution.md`, the Treasury Policy or the Safety Policy?**
>
> **Yes** → the constitutional amendment process. **No** → the ordinary process.

§2 says it plainly: *"This Constitution and the two protected policies, the Treasury Policy and the Safety Policy, can be changed only by majority vote through the constitutional amendment process. Every other rule, policy or amendment, large or small, is made through the ordinary process."*

**Large or small** is doing real work in that sentence. A policy that creates an office, a rule that sets a number, and a correction to a typo in a rule all take the same route, because the only thing that changes the route is whether a protected text is being touched.

## The two processes

| | Constitutional amendment | Ordinary |
|---|---|---|
| **Reaches** | `constitution.md`, Treasury Policy, Safety Policy | everything else |
| **Starts** | a pull request; a vote opens once **one other member** endorses | a proposal at Tier A, B or C |
| **Runs** | 7 days | Tier A 48 hours · Tier B a stated period under 7 days · Tier C a 48-hour vote |
| **Carries** | a simple majority of those who vote, quorum half of all members | Tiers A and B pass absent a stated objection; Tier C votes on the amendment's terms |
| **Ends early** | if every member votes Preference before the 7 days are up | a withdrawn objection releases a Tier B proposal 24 hours later, never sooner than 48 hours after it was proposed |

Toleration and Abstention count toward quorum and not toward the majority. Only **Preference** and **Objection** are in the denominator.

## Which files are protected

§2 names "the Treasury Policy" and "the Safety Policy". **No file in the Record carries either title.** They are:

| The Constitution says | The file is |
|---|---|
| Treasury Policy | `policies/finance/policy.md` |
| Safety Policy | `policies/safeguarding-and-wellbeing/policy.md` |

This matters more than it looks. §1: *"A rule in a protected policy area is valid only if it was adopted through the constitutional amendment process."* A change made to either through the ordinary process is **void**, not merely irregular — so when a proposal is near one of those two files, settle which it is before drafting.

**An open question, which the Record has not answered:** whether "a rule in a protected policy area" reaches only those two files, or any rule about money or safety wherever it is filed. The narrow reading is the one in use. Say which reading you are applying rather than letting it pass as settled.

## What the proposal has to say

**Not the process.** It is read from the files the proposal changes, because §2 keys it to them — *"Any member may open a pull request against `constitution.md`. The same process applies to amendments to a protected policy."* A workflow reads the diff and labels the proposal `constitutional`, `tier-*` or `no-instrument`. There is no `**Layer:**` field to fill, and there was no point keeping one: nothing ever compared a typed number against the diff, so a proposal could declare Tier A over a change to the Constitution and get a 48-hour lazy-consensus window.

So the only two fields are the ones §2 genuinely leaves to the proposer:

| What it is | What you write |
|---|---|
| Changes `constitution.md` or a protected policy | Nothing. §2 sets the window itself: one endorsement, then 7 days |
| Any other rule or policy | `**Tier:** A`, `B` or `C` — and for B, `**Deliberation period:** <days>` |
| A change touching no rule and no policy | Nothing. It is labelled `no-instrument` |

**Layers are gone**, all five of them. A policy is now an ordinary proposal with a tier. Proposals opened before the re-ratification still carry `layer-*` labels; they are read and swept, never written, so one edit to such a proposal re-derives it.

**The weak spot is the last row.** The old Constitution had Layers 0 and 1 and the sentence *"Not every decision needs the Record."* The re-ratified text deletes all three, so nothing now says a correction needs no window — and nothing says it does. `no-instrument` records that fact rather than resolving it, and the dashboard says as much. **Say so in the proposal** rather than letting the label imply an authority it does not have. Measured over all 49 proposals opened to date: 22 touch no instrument, 19 an ordinary rule or policy, 8 the Constitution or a protected policy. So it is the commonest shape of proposal — 45%, not an edge case — and the Record has not settled it.

## Choosing a tier

Entirely the proposer's, with one constraint: a proposal **moves up** on a stated objection and never down.

- **Tier A** — 48 hours. The default. Lazy consensus.
- **Tier B** — a stated period under seven days, when a matter needs more scrutiny than 48 hours but not a vote. **A period never stated cannot have elapsed**, so state it.
- **Tier C** — a 48-hour vote. Where a proposal lands after an objection at Tier B, or where the proposer wants a vote from the start.

Tier C says it is held *"on the same terms as a constitutional amendment"*, and the amendment runs seven days while Tier C says 48 hours. The reading in use is that "same terms" imports the threshold, quorum and counting rule, and the duration is the 48 hours stated. That reading is not settled; name it when it matters.

## The tests that still catch a misclassification

The old questions about offices, recurring money and durable frames no longer change the process — all of it is ordinary now. Two still bite:

- **Does it touch a protected policy?** Including indirectly: a rule that sets a spending limit is about the Treasury even when it is filed in `rules/`.
- **Does it rely on authority the Charter reserves to the College?** Then it is void whichever process it takes. Check Charter §8 before classifying, not after.

## Splitting, which is still usually right

Separating a durable frame from its tunable numbers remains good practice, even though both now take the same process:

- the **frame** → `policies/{area}/policy.md`
- the **numbers** → `policies/{area}/rule-*.md` in the same folder

The reason is no longer procedural — it is that a policy hostage to its own arithmetic gets amended for reasons that have nothing to do with its design. State in the policy which invariants may only change by amending the policy itself.

## Writing the reasoning

The pull request template asks for the reasoning, not just the label. It is shorter than it used to be, because the test is shorter:

Weak: "Ordinary, because it is a day-to-day matter."

Strong: "Ordinary process, Tier A. It sets the credit amounts under the spaces policy and touches neither `constitution.md` nor a protected policy — the money it describes is a booking credit, not Laboratory funds, so the Treasury Policy is not engaged. Tier A because the frame it operates under is already adopted; one objection moves it to Tier B."

## Migration

When a policy is adopted for an area, check whether standalone rules now belong inside it:

```bash
ls rules/
grep -ril "{area keyword}" rules/
```

A rule concerning only that area moves to `policies/{area}/rule-*.md`; one crossing several areas stays in `rules/`. Migration is an ordinary proposal and should name what moved and why.
