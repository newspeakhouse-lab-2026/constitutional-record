#!/usr/bin/env python3
"""Recompute a vote from its own file, and show the working.

    python3 .github/scripts/tally.py amendment-record/pr-14.md

Advisory. Section 4 gives the outcome to a Record Keeper, who verifies that the
vote happened and that the correct outcome is recorded. This prints arithmetic to
verify against; it decides nothing. Where it disagrees with the Constitution, it
is wrong.

Thresholds come from docs/data.json, which carries the sentence each one was read
from. No number the Constitution states is restated here.
"""

import json
import os
import re
import sys

POSITIONS = ("preference", "toleration", "abstention", "objection")

# What a member writes in **Procedure:** -> the key in data.json's thresholds.
# Tier A and Tier B hold no vote at all: §2 passes the proposal absent a stated
# objection. Their files carry objections and no table, and that is correct, not
# a defect — so they are named here rather than inferred from a missing table.
NO_VOTE = {"tier a", "tier b"}

PROCEDURES = {
    "tier a": None, "tier b": None,          # no vote: pass absent an objection
    "tier c": "tier-c",
    "constitutional amendment": "constitutional", "constitutional": "constitutional",
    "amendment": "constitutional",
    # §5 mandates a re-ratification vote in the final week of March 2027, and says
    # it "follow[s] the constitutional amendment process in Section 2" — so it is
    # that threshold under another name, not one of its own.
    "re-ratification": "constitutional", "reratification": "constitutional",
    # The §-suffixed spellings the repository itself produces. record-amendment.yml
    # and record.js write `**Procedure:** ${spec.name}`, and data.json's `name`
    # fields are "Re-ratification (§5)" and "No confidence (§4)"; the vote template
    # offers "§4 no confidence". All three were refused as "not one the Constitution
    # names" — by the tool a Record Keeper is told to verify a vote against.
    "re-ratification (§5)": "constitutional", "re-ratification (5)": "constitutional",
    "no confidence (§4)": "recall", "no confidence (4)": "recall",
    "§4 no confidence": "recall", "no confidence": "recall",
    "emergency": "emergency",
    "recall": "recall", "no-confidence": "recall",
    # ---- names the Constitution no longer uses ---------------------------
    # Kept, and never removed. amendment-record/pr-21, pr-23 and pr-61 record
    # votes genuinely held under the previous Constitution's Layer 3 process,
    # and §1 forbids rewriting the history to erase an adopted decision. A file
    # saying "Layer 3 Policy" must still parse so the vote it records can still
    # be read; it resolves to no live threshold, so tally declines to recompute
    # it and says why, which is the honest answer rather than "a procedure the
    # Constitution does not name".
    "layer 3 policy": "layer-3", "layer 3": "layer-3", "policy": "layer-3",
    "layer 4 constitutional": "layer-4", "layer 4": "layer-4",
    "remedy": "remedy", "§4 remedy": "remedy",
    "removal": "removal", "§4 removal": "removal",
}
# Procedures that existed under the previous Constitution. Named so the tally can
# say "adopted under the previous Constitution" rather than "unrecognised".
HISTORICAL = {"layer-3", "layer-4", "remedy", "removal"}


def objections_in(text):
    """Who objected, and when. Bounded to the Objections section: ## Notes holds
    blocks of the same shape, and counting those as objections would be wrong."""
    m = re.search(r"^## Objections\s*$(.*?)(?=^## |\Z)", text, re.M | re.S)
    if not m:
        return []
    # An en dash is the easier Mac keystroke and was silently erasing objections.
    return [(n.strip(), d.strip())
            for n, d in re.findall(r"^\*\*(.+?)\*\*\s*[\u2014\u2013-]\s*(\S+)", m.group(1), re.M)]


def ceil_div(a, b):
    return -(-a // b)


def required(spec, d):
    """Two rules, and they differ on an even denominator.

    A majority is MORE THAN HALF, so a majority of 14 is 8 and a 7-7 split
    fails. A named fraction rounds up, so two-thirds of 14 is 10. Using ceil
    for a majority is the bug that carries a tied vote.
    """
    rule = spec.get("rule")
    if rule == "majority":
        return d // 2 + 1
    if rule == "fraction":
        return ceil_div(d * spec["num"], spec["den"])
    return None


def tally(procedure, roll, counts, thresholds, excluded=0, no_vote=False, objections=()):
    if no_vote:
        # Distinct from "no threshold recorded", which says something is missing.
        # Nothing is missing: §2 holds no vote at these tiers.
        return {"procedure": procedure, "electorate": roll, "counts": dict.fromkeys(POSITIONS, 0),
                "responders": 0, "nonResponse": 0, "verdict": "no-vote",
                "objections": list(objections), "source": "\u00a72",
                "note": ("no vote is held at this tier: \u00a72 passes the proposal absent a stated "
                         "objection, and a single stated one moves it up a tier")}
    spec = thresholds.get(procedure)
    electorate = roll - excluded
    got = {p: int(counts.get(p, 0)) for p in POSITIONS}
    responders = sum(got.values())

    out = {
        "procedure": procedure,
        "electorate": electorate,
        "counts": got,
        "responders": responders,
        "nonResponse": electorate - responders,
        "source": (spec or {}).get("source"),
    }

    if spec is None:
        out["verdict"] = "none"
        out["note"] = (
            "this procedure belongs to the Constitution replaced on 10 December 2026, "
            "so no live threshold applies and the result cannot be recomputed. The vote "
            "it records was held under the rules of the day; §1 keeps that history."
            if procedure in HISTORICAL else
            "no threshold recorded for this procedure")
        return out

    # The Constitution does not settle these, and guessing a number would set a
    # threshold, which Section 2 reserves to the constitutional amendment process.
    if spec.get("verdict") == "none" or spec.get("rule") in ("unspecified", "none"):
        out["verdict"] = "none"
        out["readings"] = {
            "preference and objection only": required({"rule": "majority"}, got["preference"] + got["objection"]),
            "everyone who responded": required({"rule": "majority"}, responders),
        }
        out["note"] = "the Constitution does not state the denominator"
        return out

    quorum = spec.get("quorum")
    if quorum:
        # Over whichever roll the quorum itself names. §4 No Confidence asks for
        # "a quorum of half of all members" with no exclusion, so an excluded row
        # must not shrink the bar — at 14 members that is invisible, and at 15 it
        # would let a vote carry on a quorum of 7 where §4 wants 8. A quorum that
        # names all-others (the Safety Policy's remedy) still gets the reduced one.
        q_over = quorum.get("over", "all")
        out["quorumRequired"] = required(quorum, electorate if q_over == "all-others" else roll)
        out["quorumMet"] = responders >= out["quorumRequired"]

    over = spec.get("over")
    d = got["preference"] + got["objection"] if over in ("voting", "others-voting") else electorate
    out["denominator"] = d
    out["over"] = over

    if d == 0:
        out["required"] = None
        out["carried"] = False
        out["note"] = "nobody chose preference or objection, and a majority of nobody is not a majority"
        return out

    out["required"] = required(spec, d)
    out["carried"] = out.get("quorumMet", True) and got["preference"] >= out["required"]
    return out


def parse(text):
    """Read a vote file: its procedure, who was entitled to vote, and the positions."""
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)

    m = re.search(r"^\*\*Procedure:\*\*[^\S\n]*(.+)$", text, re.M)
    if not m:
        return None, "no **Procedure:** line, so the arithmetic to apply is unknown"
    raw = m.group(1).strip().strip("*").strip()
    key = PROCEDURES.get(raw.lower().replace("—", "-").strip())
    if key is None and raw.lower() not in PROCEDURES:
        return None, f'procedure "{raw}" is not one the Constitution names'

    rows, counts, excluded, bad = [], {p: 0 for p in POSITIONS}, 0, []
    # ONE table, the first. The scan used to run to the end of the file, so a
    # comparison table pasted under ## Notes -- which the template invites -- was
    # counted into the roll and the affirmative total.
    started = False
    for line in text.split("\n"):
        if not line.lstrip().startswith("|"):
            if started:
                break
            continue
        started = True
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 2 or re.fullmatch(r"[:\-\s]+", cells[0] or "-"):
            continue
        if cells[0].lower() == "member":
            continue
        name, pos = cells[0], cells[1].lower().strip("`")
        rows.append(name)
        if pos == "excluded":
            excluded += 1
        elif pos in POSITIONS:
            counts[pos] += 1
        elif pos not in ("", "—", "-"):
            bad.append((name, cells[1]))

    if bad:
        listed = "; ".join(f'{n} reads "{p}"' for n, p in bad[:3])
        return None, f"unrecognised position — {listed}. Use one of: {', '.join(POSITIONS)}, or — for no answer"
    if len(rows) != len(set(rows)):
        dupes = sorted({n for n in rows if rows.count(n) > 1})
        return None, f"duplicated row(s) for {', '.join(dupes)}, so the denominator is ambiguous"
    holds_vote = raw.lower() not in NO_VOTE
    objections = objections_in(text)
    if not holds_vote:
        # The reverse of the usual complaint: a table here means the Procedure
        # line was never updated when a vote was opened, which would hand every
        # reader the wrong arithmetic.
        if rows:
            return None, (f'**Procedure:** says "{raw}", which holds no vote, but the file has a table. '
                          "If a vote was opened, the Procedure line has to say which one.")
        return {"procedure": key, "roll": 0, "counts": counts, "excluded": 0,
                "holdsVote": False, "objections": objections,
                "restarted": None, "earlier": []}, None
    if not rows:
        return None, "no table rows, so there is nobody to count"

    restarted = re.search(r"^\*\*Restarted:\*\*[^\S\n]*(.+)$", text, re.M)
    earlier = re.findall(r"^\*\*Round\s+(\d+)\*\*\s*[—-]\s*(.+)$", text, re.M)
    stated = re.search(r"^\*\*Entitled to vote:\*\*[^\S\n]*(\d+)", text, re.M)
    if stated and int(stated.group(1)) != len(rows):
        return None, f"**Entitled to vote:** says {stated.group(1)} members but the table has {len(rows)} rows"

    return {"procedure": key, "roll": len(rows), "counts": counts, "excluded": excluded,
            "holdsVote": True, "objections": objections,
            "restarted": restarted.group(1).strip() if restarted else None,
            "earlier": earlier}, None


def how_it_was_made(r):
    """The §1 "How it was made" line, composed from the procedure and the tallied
    outcome — a fact, not a position (§1), so a Record Keeper can paste it at close
    instead of wording it by hand. Returns None when there is no fact yet to state.

    It asserts only what this script can see. For a vote that is the arithmetic.
    For lazy consensus it cannot read the governance channel, so it states the
    objections on GitHub and leaves the window-elapsed attestation to the Keeper."""
    if r.get("verdict") == "no-vote":
        obj = r.get("objections") or []
        made = ("Lazy consensus. " + (f"{len(obj)} objection(s) recorded on GitHub"
                if obj else "No objection recorded on GitHub within the window")
                + (": " + "; ".join(f"{n} ({d})" for n, d in obj) if obj else "") + ".")
        return made + (" Record Keeper: confirm the window elapsed without objection "
                       "in the governance channel before recording.")
    if r.get("verdict") == "none" or r.get("required") is None:
        return None  # no threshold resolved → no outcome to state
    c = r["counts"]
    over = "preference and objection only" if r["over"] in ("voting", "others-voting") else "all members"
    parts = [f"By vote ({r['procedure']}): {c['preference']} of {r['denominator']} "
             f"preferred ({over}), needed {r['required']}"]
    if "quorumRequired" in r:
        parts.append(f"quorum {r['responders']} of {r['electorate']}, needed {r['quorumRequired']}"
                     f" — {'met' if r['quorumMet'] else 'not met'}")
    return "; ".join(parts) + ". " + ("Carried." if r["carried"] else "Did not carry.")


def fmt(r, restarted=None, earlier=()):
    if r.get("verdict") == "no-vote":
        obj = r.get("objections") or []
        lines = [f"{r['note']}."]
        lines.append(f"  {len(obj)} objection(s) recorded"
                     + (": " + "; ".join(f"{n} ({d})" for n, d in obj) if obj else ""))
        lines.append("  NO VERDICT HERE — whether the window elapsed without objection is visible in "
                     "the governance channel, which this script cannot read.")
        lines.append("  How it was made: " + how_it_was_made(r))
        lines.append("  Advisory. \u00a73 gives the outcome to a Record Keeper.")
        return "\n".join(lines)
    rnd = f", round {len(earlier) + 1}" if earlier else ""
    lines = [f"{r['procedure']} — {r['electorate']} entitled to vote{rnd}"]
    for n, line in earlier:
        lines.append(f"  round {n} — {line}")
    if restarted:
        lines.append(f"  restarted: {restarted}. Earlier positions were cleared; the full earlier round is in this file's git history.")
    c = r["counts"]
    lines.append("  " + " · ".join(f"{p} {c[p]}" for p in POSITIONS) + f" · not answered {r['nonResponse']}")

    if r.get("verdict") == "none":
        lines.append(f"  NO VERDICT — {r['note']}")
        for how, n in (r.get("readings") or {}).items():
            lines.append(f"    reading '{how}': would need {n}")
        lines.append("  Supplying the missing number would set a threshold, and §2 reserves "
                     "that to the constitutional amendment process.")
        return "\n".join(lines)

    if "quorumRequired" in r:
        lines.append(f"  quorum {r['responders']} of {r['electorate']} responded, needed "
                     f"{r['quorumRequired']} — {'met' if r['quorumMet'] else 'NOT MET'}")
    if r.get("required") is None:
        lines.append(f"  {r['note']}")
    else:
        over = "preference and objection only" if r["over"] in ("voting", "others-voting") else "all members"
        lines.append(f"  majority {c['preference']} of {r['denominator']} ({over}), needed {r['required']}")
    lines.append("  " + ("CARRIED" if r["carried"] else "DID NOT CARRY"))
    _hm = how_it_was_made(r)
    if _hm:
        lines.append("  How it was made: " + _hm)
    lines.append("  Advisory. §4 gives the outcome to a Record Keeper.")
    return "\n".join(lines)


def main(argv):
    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, "..", "..", "docs", "data.json")) as f:
        thresholds = json.load(f).get("thresholds", {})

    if not argv:
        print(__doc__.strip())
        return 2

    rc = 0
    for path in argv:
        print(f"\n{path}")
        try:
            text = open(path).read()
        except OSError as e:
            print(f"  cannot read: {e}")
            rc = 1
            continue
        parsed, err = parse(text)
        if err:
            print(f"  REFUSED — {err}")
            rc = 1
            continue
        print(fmt(tally(parsed["procedure"], parsed["roll"], parsed["counts"],
                        thresholds, parsed["excluded"],
                        no_vote=not parsed.get("holdsVote", True),
                        objections=parsed.get("objections") or ()),
                  parsed.get("restarted"), parsed.get("earlier") or ()))
    return rc


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
