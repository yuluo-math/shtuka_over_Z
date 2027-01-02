#!/usr/bin/env python3
"""Export reproducible, disjoint editorial assignments from the published book."""
import argparse
import csv
import hashlib
import json
import math
from collections import Counter
from pathlib import Path

from build_book import CHALLENGE
from queue import BOOK, LIB, ROOT, module, printed_order, read_book, unpack


def load_positions(index, edition):
    """Keep only the printed ordinal and proof requirement, never the source bodies."""
    extra = edition["mentions"]["extras"]
    definitions = {tag for tag, uid in edition["exampleNotes"].items()
                   if edition["notes"][uid][2] == "Definition"}
    placeholders = set(json.loads((LIB / "specification.json").read_text())["placeholders"])
    needs = [kind in ("lemma", "theorem", "example") for kind in index["kinds"]]
    flags, special = [], {}
    for number in range(index["last"] + 1):
        headers = module(index, number)[-1]
        flags.append(bytearray(needs[k] and (number != CHALLENGE or pos not in placeholders)
                               for pos, (_, k, _) in enumerate(headers, 1)))
        supplemental = extra.get(str(number))
        if supplemental:
            rows = []
            for pos in printed_order({}, number, headers, supplemental):
                if pos < 0:
                    line, _, kind = supplemental[-pos]
                    tag = f"E{number:06d}L{line:06d}"
                    rows.append((tag, kind in ("lemma", "theorem", "example") and tag not in definitions))
                else:
                    rows.append((f"X{number:06d}N{pos + 1:05d}", flags[number][pos]))
            special[number] = rows
    return flags, special


def packets(index, coverage, edition, size):
    flags, special = load_positions(index, edition)
    independent = json.loads((ROOT / "content/independent-reviews.json").read_text())
    fields = ["entries", "statements", "reviewed", "proofTargets", "proofTexts", "independent"]
    seen = set()
    # A source belongs to just one section. Check its printed intervals cover it once.
    cursors = Counter()
    sections = set()
    for volume in sorted(coverage["byVolume"], key=int):
        book = unpack(BOOK / f"{volume}.pack")
        for sid, part in book["sections"].items():
            if sid in sections or sid.split(".")[0] != volume:
                raise ValueError(f"Repeated or misplaced section {sid}")
            sections.add(sid)
            orders = {int(i): order for i, order in part.get("order", {}).items()}
            for number in part["files"]:
                if number in seen:
                    raise ValueError(f"Repeated source {number}")
                seen.add(number)
                if number in orders and (number in special or
                                         sorted(orders[number]) != list(range(len(flags[number])))):
                    raise ValueError(f"Invalid reading order for {number}")
            total, group, start = Counter(), Counter(), 1
            for step, (_, _, offset, spans) in enumerate(part["steps"], 1):
                if offset != total["entries"] + group["entries"]:
                    raise ValueError(f"Inconsistent position at {sid}.{step}")
                for number, lo, hi in spans:
                    if lo != cursors[number] or hi <= lo:
                        raise ValueError(f"Gap or overlap at {sid}.{step}, source {number}")
                    cursors[number] = hi
                    for i in range(lo, hi):
                        if number in special:
                            tag, target = special[number][i]
                        else:
                            j = orders[number][i] if number in orders else i
                            tag, target = f"X{number:06d}N{j+1:05d}", flags[number][j]
                        mask, note = book["reviews"].get(tag, (0, ""))
                        statement = bool(mask & 1)
                        proof = bool(target and statement and mask & 2 and note)
                        checked = bool(statement and note and (proof or not target))
                        group["entries"] += 1
                        group["statements"] += statement
                        group["proofTargets"] += target
                        group["proofTexts"] += proof
                        group["reviewed"] += checked
                        group["independent"] += tag in independent
                if group["entries"] >= size or step == len(part["steps"]):
                    interval = str(start) if start == step else f"{start}-{step}"
                    yield dict(section=sid, subsections=interval, entries=group["entries"],
                               outstanding=group["entries"]-group["reviewed"],
                               statements=group["entries"]-group["statements"],
                               proofs=group["proofTargets"]-group["proofTexts"],
                               reviews=group["entries"]-group["independent"],
                               proof_targets=group["proofTargets"])
                    total.update(group)
                    group, start = Counter(), step + 1
            expected = coverage["bySection"][sid]
            if any(total[f] != expected[f] for f in fields) or len(part["steps"]) != expected["subsections"]:
                raise ValueError(f"Rebuild the reader. Counts disagree for {sid}: {total}")
            for number in part["files"]:
                if cursors[number] != len(special.get(number, flags[number])):
                    raise ValueError(f"Incomplete source {number} in {sid}")
    if sections != coverage["bySection"].keys():
        raise ValueError("Section inventory is incomplete")


def schedule(rows, teams, days):
    # Reserve two calibration days, two days for final reviews and one for publication.
    # A team is a group of contributors. Team numbers carry no claim or authorization.
    drafting = days - 5
    editors = Counter()
    reviewers = Counter()
    def weight(r):
        return r["outstanding"] + 2 * r["proofs"]
    def order(r):
        v, c, s = map(int, r["section"].split("."))
        priority = 0 if (v, c) == (5, 1) else 1 if v in (6, 7) else 2 if v else 3
        return priority, v, c, s, int(r["subsections"].split("-")[0])
    rows.sort(key=order)
    work = sum(map(weight, rows))
    done = 0
    for row in rows:
        row.update(write_day="", write_team="", review_day="", review_team="")
        if weight(row):
            day = 3 + (done * drafting // work)
            team = min(range(1, teams+1), key=lambda i: editors[day, i])
            editors[day, team] += weight(row)
            row.update(write_day=day, write_team=f"W{team:02d}")
            done += weight(row)
    # Release each batch for separate review on the day after its writing deadline.
    # Already compared passages can be read from day one.
    queue = sorted([r for r in rows if r["reviews"]], key=lambda r: (r["write_day"] or 0, order(r)))
    # Level the work over the available days without assigning an unfinished text.
    # Every prefix of review days is bounded by the work released by its last day.
    release = Counter()
    for row in queue:
        release[(row["write_day"] or 0) + 1] += row["reviews"]
    pos = 0
    available = 0
    for day in range(1, days):
        available += release[day]
        target = min((available + sum(release[d] for d in range(day+1, end+1))) / (end-day+1)
                     for end in range(day, days))
        assigned = 0
        while pos < len(queue) and assigned < target:
            row = queue[pos]
            if (row["write_day"] or 0) >= day:
                break
            team = min(range(1, teams+1), key=lambda i: reviewers[day, i])
            reviewers[day, team] += row["reviews"] + 2 * row["proof_targets"]
            row.update(review_day=day, review_team=f"R{team:02d}")
            assigned += row["reviews"]
            pos += 1
        available -= assigned
    if pos != len(queue):
        raise ValueError("Review assignments did not fit before publication")
    for row in rows:
        row["inventory"] = (f"python3 -B tools/queue.py --section {row['section']} "
                            f"--subsections {row['subsections']} --inventory --json")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--days", type=int, default=21, choices=range(14, 22))
    parser.add_argument("--teams", type=int, default=20, help="number of teams in each of two pools")
    parser.add_argument("--size", type=int, default=250, help="target entries per whole-subsection assignment")
    parser.add_argument("--csv", type=Path, help="write the full plan including the specification appendix")
    args = parser.parse_args()
    if not 1 <= args.teams <= 500 or args.size < 1:
        parser.error("Use 1–500 teams and a positive assignment size")
    index, coverage, edition, _, _ = read_book()
    rows = list(packets(index, coverage, edition, args.size))
    total = coverage["total"]
    expected = dict(entries=total["entries"], outstanding=total["outstanding"],
                    statements=total["entries"]-total["statements"],
                    proofs=total["proofTargets"]-total["proofTexts"],
                    reviews=total["entries"]-total["independent"])
    for key, n in expected.items():
        if sum(r[key] for r in rows) != n:
            raise ValueError(f"Inconsistent book total for {key}")
    schedule(rows, args.teams, args.days)
    snapshot = hashlib.sha256((BOOK / "coverage.json").read_bytes()).hexdigest()[:16]
    print(f"Coverage {snapshot} · {len(rows):,} assignments · {args.teams} writing and {args.teams} review teams")
    for key in ("entries", "outstanding", "statements", "proofs", "reviews"):
        n = sum(r[key] for r in rows)
        print(f"{key:14}{n:10,}", end="")
        if key != "entries":
            period = args.days - (1 if key == "reviews" else 5)
            print(f"  {math.ceil(n/period):,} per working day, {math.ceil(n/(period*args.teams)):,} per team on average", end="")
        print()
    print("Day    Outstanding    Proofs    Independent reviews")
    for day in range(1, args.days+1):
        batch = [r for r in rows if r["write_day"] == day]
        print(f"{day:3} {sum(r['outstanding'] for r in batch):14,} {sum(r['proofs'] for r in batch):9,} "
              f"{sum(r['reviews'] for r in rows if r['review_day'] == day):22,}")
    if args.csv:
        with args.csv.open("w", encoding="utf-8", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=["coverage", *rows[0]])
            writer.writeheader()
            writer.writerows(dict(coverage=snapshot, **row) for row in rows)


if __name__ == "__main__":
    main()
