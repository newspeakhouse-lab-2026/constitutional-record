# Emys — data protection impact assessment

*An internal working document, not operative and not part of the proposal's operative text. It records the assessment required by UK GDPR Art 35 before processing begins, and it is the place where risks and the measures answering them are tracked.*

**Controller:** @emergentvibe (Yiannis Ravanis), personally. **Assessed:** November 2026, against the running system.

---

## 1. Why a DPIA at all

Art 35 requires one where processing is likely to result in a high risk to people's rights and freedoms. Three of the ICO's screening criteria are plainly met: this is **large-scale processing of communications data** relative to the group, it uses **innovative technology**, and it involves **systematic monitoring** of a shared space in the sense that everything posted is ingested by default.

It is a fourteen-person fellowship rather than a population, so the *scale* is small in absolute terms. The ICO's position is that where there is doubt, do the assessment. There is doubt, so this exists.

## 2. Description of the processing — Art 35(7)(a)

### What is processed

| Store | Contents | Source | Retained |
|---|---|---|---|
| **Message mirror** | Full messages from the Discord channels Emys reads, as posted — including opinions, arguments, complaints about people, and anything personal members chose to post. Text, sender, timestamp and channel only: no attachments, embeds, reactions or edit history. **Includes direct messages with Emys**, not only guild channels | Discord gateway | Until the experiment ends |
| **Community memory** | Extracted factual knowledge only — events, schedules, logistics, resources, decisions — each attributed to its source, held as vector embeddings with that attribution as metadata | Derived from the mirror, the instruments, seeded documents and topic.forum profiles | Until the experiment ends |
| **Private workspaces** | Each member's messages with Emys and their personal memory | The member, directly | Until the experiment ends |
| **Web conversation history** | Full web-interface conversations — member prompts and Emys responses — plus the interface's own account and session data | The member, directly | Until the experiment ends |
| **Conversation archives and session transcripts** | The full back-and-forth between a member and Emys, written out whenever a session is compacted, and the more detailed internal record including tool calls and their results | Emys itself | Indefinitely, until deleted |
| **Task run logs** | The result text of every scheduled task, which may contain summarised member content | Emys itself | Until the experiment ends |
| **Identity map** | Discord IDs, display names, personal channel IDs, GitHub handles | Discord and GitHub | Until the experiment ends |
| **Usage figures** | Counts of queries and distinct users, not content | Emys itself | Until the experiment ends |

### Who the data is about

Laboratory members (14), Faculty who have joined the Discord, and — unavoidably — **anyone mentioned in a channel message**, including people who are neither members nor Faculty and who have no relationship with Emys at all. The last group cannot exercise rights they do not know they have; clause 6.3 keeping personal material out of the community memory is the main thing protecting them, and it does not reach the mirror.

### Nature, scope, context, purposes

Processing is continuous from deployment until 26 March 2027. Purposes are set out in `policy.md` clauses 1.1–1.2 and in the privacy policy: findability, who-knows-what, and knowing what is happening when.

The **context** matters to the risk assessment. This is a residential fellowship where members live and work in the same building. The channels carry ordinary social life as well as work. People are not customers who can walk away: leaving the Discord means leaving the community's coordination. That raises the cost of objecting and is the main reason clause 10.4 is unconditional.

### Where it is held, who can reach it, and what leaves

Established against the running system, 17 November 2026.

- **Location.** Every store sits on a single server rented by the operator in **DigitalOcean's London region**. Nothing is held outside the United Kingdom.
- **Retention.** Nothing expires on a timer. There is no rolling window and no cleanup job — deliberately, because the search surface is the point and a window would silently remove things members expect to find. Retention ends when the experiment does and the operator deletes under clause 10.7. The conversation archives and session transcripts are the exception: they accumulate indefinitely and are removed only on request or at expiry.
- **Encryption at rest.** None at the application layer, on any store. The hosting provider encrypts its block storage beneath the operating system, which protects against a stolen disk and **not** against anyone holding server access. This is a real limitation and is recorded as such rather than dressed up.
- **Who can reach the server.** The operator alone. No other member has shell or console access. The hosting provider's own staff can reach the underlying infrastructure under their terms of service, which the operator cannot prevent — true of any rented server.
- **Logging.** No dedicated query log. Operational logs go to the server's own output and may include channel names, sender identifiers, timestamps and error context that can carry fragments of content. The session transcripts are the most detailed record of all, holding the full prompt, tool calls and results. **No logs are sent to any external service** — no telemetry, analytics or error-reporting service receives them.
- **What reaches the East London GPU Coop.** More than the member's question. Three paths carry content there: **extraction**, which sends batches of raw channel messages for facts to be drawn from them; **conversations**, which send the system prompt, the exchange so far, and whatever the agent retrieved to answer — including community memory entries and channel content; and **memory operations**, which send the text being stored or searched for indexing. Clause 8.1 permits all three, and the privacy policy says so. It is worth stating plainly: on a normal query, other members' material can travel to the coop as retrieved context.
- **Backups.** Not yet configured. The intention is a monthly whole-server snapshot, which would contain every store and the server's configuration. Retention, location and restore access are undecided; only the operator could restore one. **This is the largest unresolved item in this assessment.**
- **TLS termination.** The web interface at `2026.newspeak.house/emys` is served through the Laboratory's existing server, which terminates TLS before forwarding to the Emys server over an encrypted tunnel. **So the administrators of the Laboratory's server can see requests and responses in the clear**, and clause 3.1 and the privacy policy both say so.

## 3. Necessity and proportionality — Art 35(7)(b)

**Lawful basis: legitimate interests**, Art 6(1)(f). The three-part test:

**Purpose.** The Laboratory has a real and specific problem: members report being unable to find things in their own channels, missing relevant posts, and not knowing who could help. The Collaboration brief names the same cluster independently. The interest is legitimate and not speculative.

**Necessity.** Could the purpose be achieved less intrusively?
- *Better channel discipline* — would help, is a separate norms problem nobody owns, and does not address who-knows-what.
- *Discord's own search* — does not work across the surface needed, is not available to an agent via the API, and cannot answer "who knows about X".
- *A curated wiki* — re-creates the maintenance disparity that kills groupware; the people who benefit are not the people who curate.
- *Extraction without a mirror* — considered. Rejected because the search surface is the point; but **this is the most intrusive component and the one most worth revisiting** if a narrower design would do.

**Balance.** Against the interest: members did not individually agree; the mirror holds more than the community memory's limits suggest; one person holds everything and nobody can check him; and third parties mentioned in messages have no practical route to exercise rights.

In favour: nothing is published or sold; the community memory excludes the categories most likely to cause harm; removal is unconditional and immediate; the whole arrangement expires in four months; and a member's reasonable expectation is that messages posted to a shared channel are readable by the people in that channel — which clause 6.9 preserves exactly.

**Conclusion:** proportionate for a four-month experiment, with the mirror as the component carrying most of the weight and most of the risk.

## 4. Risks to individuals — Art 35(7)(c)

Assessed as risk to **people**, not to the Laboratory.

| # | Risk | Likelihood | Severity |
|---|---|---|---|
| R1 | The operator reads private workspaces or messages | Low | High |
| R2 | Emys returns material to someone who could not access its source channel | Low | High |
| R3 | Content deleted in Discord remains searchable in the mirror | Low | Medium |
| R4 | Special category data sits in the mirror | Medium | Medium–High |
| R5 | Members self-censor in their own channels | Medium | Medium |
| R6 | Server compromise exposes everything | Low | High |
| R7 | Third parties mentioned in messages cannot exercise rights | High | Low–Medium |
| R8 | The coop sees members' content despite its no-logging undertaking | Low | Medium |
| R9 | A member edits an entry about them so it misrepresents what was said | Low | Low–Medium |
| R10 | The operator leaves, or stops maintaining it, mid-experiment | Medium | Low |

**R5 is the one most often underrated.** A chilling effect does not announce itself; people simply post less, in a community whose coordination depends on posting. It is also the hardest to detect, because the evidence is an absence.

## 5. Measures — Art 35(7)(d)

| Risk | How it is reduced | Clause | Strength |
|---|---|---|---|
| R1 | The operator undertakes not to read private workspaces, messages or personal memory except to investigate a reported bug or incident. Owed to the Laboratory, enforceable by it, and surviving the policy | 10.1(b), 10.3 | **An undertaking, not a control.** No arrangement with one operator makes it otherwise |
| R2 | Emys returns to a person only material drawn from channels that person can open. Applied at retrieval, against their live Discord permissions, across both the mirror and the community memory | 6.9 | A control, and testable by any member: ask about a channel you cannot open |
| R3 | Deleting a message in Discord removes it from the mirror and removes anything derived from it in the community memory. Deleting a conversation in the web interface removes it from that member's workspace | 6.1, 10.4 | A control, and testable by any member: delete something, then ask about it |
| R3 | For everything else — community memory entries, operational artefacts — the operator removes on request within 72 hours | 10.5 | A commitment with a stated deadline |
| R4, R7 | The community memory holds attributed facts only. Opinions, arguments, complaints about people, third-party claims, and anything about health, relationships or circumstances are excluded at extraction | 6.3 | **Partial, and the limit matters.** It depends on the model following its instruction, so it is probabilistic rather than guaranteed, and it does not reach the mirror, which holds what the channel holds |
| R5 | The limits are published; any member may exclude a channel by resolution; personal feeds are read only on opt-in; new channels are not read until included; the digest is opt-in; and any member may remove their own material unconditionally | 6.2–6.4, 1.2, 10.4 | Reduces the reason to self-censor. Cannot eliminate it |
| R6 | Everything is held in the United Kingdom, nothing is sent to any service other than the named model host, and any unauthorised access or loss is reported to the Laboratory without delay | 10.1(f), 10.1(h) | **No encryption at rest at the application layer.** Storage location is controlled; confidentiality against someone holding server access is not |
| R8 | Open-weights models on a co-operative's hardware, which undertakes to keep no logs. No commercial provider receives anything | 8.1 | **Disclosed, not controlled.** The coop's undertaking cannot be verified from outside, and more than the member's question reaches it — see §2 |
| R9 | A corrected entry keeps the source it was drawn from, so a correction reads as a correction rather than replacing what was said | 10.5 | Applies when correction exists; for now corrections are made by the operator on request |
| R10 | Nothing, and nothing is proposed. The community memory is an index over channels the Laboratory keeps; if Emys ends, the index goes and the channels do not | — | Accepted |

**A phase does not begin until the measures it depends on exist** (clause 9.4).

## 6. Outcome

**Residual risk is acceptable for an experiment of this length, and no risk here is one that cannot be mitigated.** Art 36 prior consultation with the ICO is not indicated.

Two qualifications the Laboratory should adopt this knowing. The protection against the operator reading private material is an undertaking rather than a control, and no arrangement with a single operator can make it otherwise. And the backup arrangement is undecided; a whole-server snapshot would hold every store, so how it is retained and who can restore it is the one material question this assessment leaves open.

Members' views were sought through the Polis preference mapping (`preference-mapping.md`), which partly satisfies Art 35(9).

