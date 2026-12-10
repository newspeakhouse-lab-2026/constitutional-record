# 2026 Newspeak House Governance Laboratory Constitution

## Shared values

This Constitution is grounded in the following shared values:

**Participation.** We value different forms of participation. Building a system, facilitating a difficult conversation, cleaning up after an event, and showing up for a decision are all contributions to the Laboratory. Participation does not mean everyone contributing in the same way.

**Good intentions and caring communication.** We begin from the assumption that people are acting in good faith. When something feels difficult or harmful, we ask before we assume. We communicate honestly and with care, take responsibility for how we show up, apologise when needed, and make space for different ways of communicating.

**Transparency.** Decisions live in a durable, inspectable record, and the reasoning behind them is legible to every member. We default to showing our work, so no one has to rely on memory or trust alone to know how a decision was made.

These shared values guide interpretation but do not themselves create an enforceable duty or ground for sanction.

---

## 1. Rule of Recognition

### Membership

The Constitutional Record must contain members.md, the authoritative list of Laboratory members. A member may resign by written notice. A membership change takes effect when entered in members.md.

### Validity

A rule is valid if and only if it was adopted through the procedure required for its passage as laid out in this constitution, its exact adopted text appears in the Constitutional Record, and it has not expired, been repealed or been superseded. A repository edit or commit does not itself create authority. A rule in a protected policy area is valid only if it was adopted through the constitutional amendment process.

### The Constitutional Record

The Constitutional Record is a Public git repository in GitHub available https://github.com/newspeakhouse-lab-2026/constitutional-record.git . Every decision required by this Constitution to enter the Record is recorded by commit. No member may lose a right under this Constitution because they cannot use GitHub or the Laboratory's communication channel. The Record keepers must provide a reasonably equivalent route and ensure anything submitted through it is communicated and recorded as the Constitution otherwise requires. The repository is readable by all members from the last day of the Convention.

### Amendment records

All amendments to the Constitution and rules proposed by members shall be recorded with:

The date and time (captured by the commit timestamp)

Brief narrative description of how the amendment was made (by consensus or majority)

Assumptions on which the amendment is based

Status (live, experimental, or archived)

Any explanatory notes from the discussion

Any abstentions or objections, recorded in aggregate where the applicable procedure uses an anonymous or secret ballot

The repository's authoritative history may not be rewritten merely to erase an adopted decision. Errors are corrected by a new commit, and superseded material may be archived. Material may nevertheless be removed where required by law or where retaining it would disclose personal or confidential information or create a serious risk of harm. The removal and its reason must be recorded without reproducing the removed material.

### Computational tools

AI Agents operating on behalf of members on Laboratory infrastructure (e.g. communications channels, GitHub) must be clearly identifiable as AI Agents of the respective member of the Laboratory.

### Thresholds

For any threshold stated as a fraction of all members, fractions round up to the next whole member. "All members" means all members entitled to vote when the vote opens.

---

## 2. Amendment & Policy

The laboratory makes decisions in two ways. Ordinary rules and policies are made by consent through lazy consensus, and go to a majority vote only when an objection is not resolved. This Constitution and the two protected policies, the Treasury Policy and the Safety Policy, can be changed only by majority vote through the constitutional amendment process. Every other rule, policy or amendment, large or small, is made through the ordinary process. "Consent" is the agreement to proceed with a proposal in the absence of a reasoned objection — not that it is the preferred pathway or outcome for the member. Consent does not mean everyone is happy; it means no one is left unheard.

Whether a proposal is decided by consent or by vote, the positions a member of the laboratory can take are:

**Preference:** The member supports and is in favor of this outcome.

**Toleration:** The member may not be in favor of this outcome but has no reasoned objection.

**Abstention:** The member does not take a position on this outcome.

**Objection:** The member has an explicit reason to not favor or prevent this outcome on the basis of potential harm to the laboratory.

An objection is never left as a bare "no" — it is stated with its reason and offered alongside a suggested route forward, so that raising a concern moves the cohort closer to a decision rather than simply halting it. Toleration or abstention is an acceptable final position; however, in the interest of building consensus, members with "toleration" as a position are encouraged to state what would move their position to "preference" or "objection."

### Constitutional amendments

Any member may open a pull request against constitution.md. The same process applies to amendments to a protected policy. Once a second member has endorsed the proposal, a vote opens and runs for 7 days. Adoption requires a simple majority of those who vote, with a quorum of half of all members. For this purpose, "those who vote" means members choosing Preference or Objection; Toleration and Abstention count toward quorum but not toward the majority. If every member votes Preference before the 7 days are up, the amendment is adopted at that point.

### Ordinary rules

**Lazy consensus.** Ordinary rules are made by lazy consensus: a proposal passes unless a member objects within its deliberation window. Three tiers apply:

**Tier A — 48 hours.** Any member may propose a rule by opening a GitHub issue. The proposal is visible in the governance channel on the chosen communication channel for 48 hours. Deliberation happens there and in the GitHub issue and pull request threads. If no member raises an objection within the window, it passes (lazy consensus). A single stated objection is sufficient to block lazy consensus and move the proposal to Tier B.

**Tier B — under 7 days.** Used when a Tier A proposal has drawn an objection, or when the proposer opts in directly at proposal time because the matter needs more scrutiny than 48 hours allows but does not warrant a full vote. Deliberation runs for a stated period of less than seven days. If no member raises an objection within that window, it passes (lazy consensus). A single stated objection at this tier moves the proposal to Tier C. Every objection, at either tier, must be stated with its reason and offered alongside a suggested route forward, per Section 2's consent framework.

**Withdrawn objections.** If the objection that moved a proposal to Tier B is withdrawn and no other objection is outstanding, the proposal passes 24 hours after the withdrawal, provided no new objection is raised in that time. It need not wait for the end of the Tier B period, but it may not pass sooner than 48 hours after it was first proposed.

**Tier C — vote.** Used when a proposal has drawn an objection at Tier B, or when the proposer opts in directly given the significance of the matter. The proposal goes to a 48-hour vote held on the same terms as a constitutional amendment (see "Constitutional amendments" above).

A proposal may enter at any tier the proposer chooses; it can only move upward (toward longer deliberation), never downward, once objected to. Rules are filed in the relevant policy folder, or in rules/ if no policy exists or the rule crosses multiple areas.

A material change to a proposal restarts any minimum deliberation period applicable to it. Corrections that do not change its meaning do not restart the period.

### Experiments

Any proposal may be filed as an experiment. The proposal must state a hypothesis, success criteria, and an end date. At monthly review, expiring experiments are evaluated. Adoption or extension requires the process that would apply to the same proposal if it were not an experiment; otherwise the experiment expires automatically.

### Emergency resolutions

Any member may propose with [EMERGENCY]. Requires a majority of those who vote within 12 hours, quorum of half. Expires after 7 days unless confirmed through the normal process applicable to its substance. An Emergency resolution may not amend this Constitution or a protected policy, impose a sanction, decide membership, determine an adjudication, authorise expenditure above £300, create an ongoing financial commitment, or decide a matter otherwise requiring Constitutional approval. The same Emergency resolution may not be renewed through the Emergency procedure.

## 3. Communications Infrastructure

### Purpose

Members of the laboratory shall have access to private communications that serve two distinct kinds of exchange:

a. **Informal communication** — social exchange, humor, and casual coordination among members; and

b. **Formal communication** — deliberation, voting, amendments, and other matters with binding or procedural consequences.

The constitution requires that these forms of communication be clearly distinguishable in practice, so that a member can tell at a glance whether a given exchange is informal chatter or part of a formal process.

### Platform Requirements

Whatever specific tools are adopted, the laboratory's communications infrastructure must satisfy the following requirements:

a. **Topic segmentation.** Channels shall be organized by topic and purpose, at minimum distinguishing general or social discussion, deliberation, and voting, so that members can engage with only the communications relevant to them.

b. **Multi-channel communication.** Communication shall not be consolidated into a single undifferentiated stream. Multiple channels are required to preserve the distinctions described above.

**Access.** All infrastructure shall be accessible via both mobile and desktop, so that participation is not gated by device. Where possible, communication channels shall be integrable with other technical infrastructure used by the laboratory.

**Whole-of-laboratory access.** Whatever platforms are used, all members included on the laboratory's contact list shall be joined to, have access to, and have visibility into the relevant communications infrastructure.

### Contact Directory

The constitution, or an appendix maintained alongside it, shall include a current list of contacts for the roles and individuals named elsewhere in this document, so that members can locate the relevant point of contact without having to search across multiple channels.

### Tool Selection

The specific platforms used for messaging, video calls, code hosting, document hosting, or other forms of communication are implementation details to be determined and updated by the laboratory as they see fit. Any change in tooling must continue to satisfy the Platform Requirements above.

---

## 4. Roles & Elections

### Constitutional Offices

The Laboratory's constitutional offices are the Agent, Treasurer and Record Keepers. The Agent and Treasurer shall each have a primary holder and a deputy. At least two Record Keepers shall serve at a time, designated primary and deputy, with either authorised to perform the verification and merging duties set out below.

### Selection and Terms

Each constitutional office, including each deputy position, shall be filled separately for a two-month term. Re-election is permitted.

The Agent shall initiate the selection process by announcing that nominations are open and specifying the positions to be filled. If the Agent is unable to act, the Deputy Agent shall do so. If neither is in office or able to act, any member of the cohort may initiate the process.

The announcement shall be made in a clearly signposted common communications channel that all fellows can reasonably be expected to see. This shall ordinarily be the roles channel in the Laboratory's Discord, or a reasonably equivalent channel if the Laboratory's communications arrangements change.

Nominations shall remain open for at least 48 hours. Members may put themselves forward or be nominated by another member, with the nominee's agreement.

At the close of nominations:

- Where a position has one candidate, that candidate shall be appointed without a ballot.
- Where a position has more than one candidate, an anonymous Borda count ballot shall be held. Any commonly available software supporting anonymous Borda count voting may be used. The candidate with the highest total score is elected. A tie shall be resolved by a further anonymous ballot between the tied candidates.
- Where a position has no candidates, it shall remain unfilled and the selection process may be reopened.

Each term shall run for two months from the declaration of the result or, for an uncontested position, the close of nominations.

On expiry of a term, the Agent, or the Deputy Agent if the Agent is unable to act, shall initiate the next selection process. Either may also initiate the process whenever a position is unfilled. If neither is in office or able to act, any member of the cohort may initiate it.

### Deputies

The primary holder is responsible for the duties of their office. Except where this section expressly provides otherwise, the deputy assumes those duties when the primary holder is unable to fulfil them or the office is vacant.

The specific arrangements under "Agent: Continuity" apply to the Agent's continuity.

### Role Register

All constitutional roles shall be recorded in roles.md in the Laboratory's GitHub repository. The Record Keepers shall maintain this register, identifying current role holders and whether their appointments are interim.

The register shall provide members and external observers with a record of who holds each role. Authority arises only from appointment through the legitimate procedures set out in this Constitution. A repository edit or commit does not itself appoint a role holder or create authority.

### Agent: Purpose and Duties

The Agent is a clerical officer responsible for the Laboratory's record-keeping and internal and external communications. The Agent does not direct, decide for, or represent the Laboratory and may not make binding decisions or allocate resources.

The Agent may give clarificatory responses to enquiries and petitions from non-members, copying in Laboratory members. Substantive questions shall follow the process in Section 2.

The Agent shall maintain:

- A record of recurring questions, so that patterns of concern remain visible.
- A tracker of open requests showing what was asked, what has been concluded, and what remains outstanding.

All decisions and conclusions shall be shared with the Laboratory and Newspeak House, unless anonymity has been clearly requested or there is a reasonable safeguarding concern.

### Agent: Continuity

If the Agent's office becomes vacant, the Deputy Agent shall act as Agent until the vacancy is filled. If there is no Deputy Agent, the outgoing Agent shall continue as caretaker.

If neither the Agent nor the Deputy Agent can act, the Laboratory shall act through written instructions signed by all members.

### Treasurer

The roles and responsibilities of the Treasurer are set out in the Treasury Policy.

### Record Keepers

The Laboratory's Record is maintained in its GitHub repository. Only the Record Keepers shall have merge access.

Before merging a change, a Record Keeper shall verify that the required process occurred, including any required vote, and that the recorded outcome is correct. Record Keepers are custodians of the process: their personal agreement with a decision is not a condition of recording it.

Either Record Keeper may merge a change after completing these checks. The Record Keepers shall also maintain the role register.

### No Confidence

Any member may call a no-confidence vote in the holder of any constitutional office, including the Agent, the Treasurer, the Record Keepers and their deputies. The officer is removed by a simple majority of those who vote, with a quorum of half of all members, counted as for Tier C decisions in Section 2. An election to fill the vacancy shall be held within seven days. Until the vacancy is filled, the arrangements under "Deputies" apply, and for the Agent, those under "Agent: Continuity".

---

## 5. Review

This Constitution shall be reviewed in the final week of March 2027. A formal review period runs from 25 March 2027 to 23:59 (UK time) on 31 March 2027, during which every member is invited to read the Constitution in full and propose amendments, and the Laboratory shall vote on re-ratifying it.

Re-ratification and any amendments made during the review follow the constitutional amendment process in Section 2. The review does not change how this Constitution may be amended at other times. If the Laboratory does not re-ratify it, this Constitution remains in force.
