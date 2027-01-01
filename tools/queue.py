#!/usr/bin/env python3
"""List unannotated declarations in book order, without a checkout of the Lean sources.

    python3 tools/queue.py --stats
    python3 tools/queue.py --volume 2 --limit 10
    python3 tools/queue.py --section 2.2.1 --subsections 1961-1963 --json
"""

import argparse
import gzip
import json
import re
from collections import Counter
from functools import lru_cache
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT / "library"
BOOK = LIB / "book"
SITE = "https://yuluo-math.github.io/shtuka_over_Z/#"
TAG = re.compile(r"X([0-9]{6})N([0-9]{5})")


def unpack(path):
    with gzip.open(path, "rt", encoding="utf-8") as stream:
        return json.load(stream)


@lru_cache(maxsize=8)
def batch(number):
    return unpack(LIB / "modules" / f"{number}.pack")


def module(index, number):
    pack, offset = divmod(number, index["batch"])
    return batch(pack)[offset]


def read_book():
    index = json.loads((LIB / "index.json").read_text(encoding="utf-8"))
    coverage = json.loads((BOOK / "coverage.json").read_text(encoding="utf-8"))
    text = (ROOT / "edition.js").read_text(encoding="utf-8")
    edition = json.loads(text.split("=", 1)[1].strip().removesuffix(";"))
    if not index["revision"] == edition["revision"] == coverage["revision"]:
        raise ValueError("Book and declaration index refer to different revisions")
    # The note register includes short aliases as well as permanent X tags.
    annotated = {index["aliases"].get(key, key) for key in edition["notes"]}
    pending = {p.stem for p in (ROOT / "contributions").glob("X*.json")
               if TAG.fullmatch(p.stem) and p.is_file()} - annotated
    return index, coverage, edition, annotated, pending


def statistics(index, volumes, edition, pending):
    # Coverage includes supplementary E entries. Only X declarations can
    # receive proposals. A submitted proposal is still awaiting publication.
    where = unpack(BOOK / "where.pack")
    excluded = Counter()
    for number, (_, *rows) in edition["mentions"]["extras"].items():
        volume = where[int(number)][0].split(".")[0]
        excluded[volume] += sum(f"E{int(number):06d}L{line:06d}" not in edition["exampleNotes"]
                                for line, _, _ in rows)
    for tag in pending:
        number, ordinal = map(int, TAG.fullmatch(tag).groups())
        if number < len(where) and 1 <= ordinal <= len(module(index, number)[-1]):
            excluded[where[number][0].split(".")[0]] += 1
    return [dict(volume=int(v), unannotated=volumes[v]["untouched"],
                 available=volumes[v]["untouched"] - excluded[v])
            for v in sorted(volumes, key=int) if v != "0"]


def task_for(kind):
    if kind in ("lemma", "theorem"):
        return "State and prove"
    if kind == "instance":
        return "Explain and verify"
    if kind in ("alias", "abbrev"):
        return "Explain notation"
    if kind == "axiom":
        return "State assumption"
    return "Explain definition"


def selected_ranges(part, interval, extras):
    """Yield source ordinals in printed order, including unnamed instances.

    Supplemental examples have their own E tags. They occupy positions in
    the book but are not candidates for the X-tag proposal workflow.
    """
    start, end = interval
    if end > len(part["steps"]):
        raise ValueError(f"section has only {len(part['steps'])} subsections")
    for step in range(start, end + 1):
        for number, lo, hi in part["steps"][step - 1][3]:
            yield step, number, lo, hi, extras.get(str(number))


def proposals(index, sections, volume, section, annotated, pending, limit, interval=None,
              extras=None, inventory=False):
    result, details = [], []
    for sid, part in unpack(BOOK / f"{volume}.pack")["sections"].items():
        if section and sid != section:
            continue
        if interval:
            spans = selected_ranges(part, interval, extras)
        elif sections[sid]["untouched"]:
            spans = ((None, n, 0, None, None) for n in part["files"])
        else:
            continue
        for step, number, lo, hi, supplemental in spans:
            record = module(index, number)
            headers = record[-1]
            order = part.get("order", {}).get(str(number), range(len(headers)))
            if supplemental:
                # A negative ordinal identifies a supplementary row. It occupies
                # a book position without shifting the X ordinals that follow it.
                combined = [(line, pos) for pos, (line, _, _) in enumerate(headers)]
                combined.extend((row[0], -i) for i, row in enumerate(supplemental[1:], 1))
                order = [pos for _, pos in sorted(combined, key=lambda row: row[0])]
            for pos in order[lo:hi]:
                if pos < 0:
                    if not inventory:
                        continue
                    line, name, kind = supplemental[-pos]
                    tag = f"E{number:06d}L{line:06d}"
                else:
                    tag = f"X{number:06d}N{pos + 1:05d}"
                    line, code, name = headers[pos]
                    kind = index["kinds"][code]
                if not inventory and (tag in annotated or tag in pending):
                    continue
                item = dict(tag=tag, type=kind, name=name or f"(anonymous {kind})",
                            section=sid, path=record[0] + ".lean", line=line,
                            url=SITE + tag, task=task_for(kind))
                if inventory:
                    if tag in annotated:
                        item["task"] = "Published"
                    elif tag in pending:
                        item["task"] = "Local proposal"
                    elif pos < 0:
                        item["task"] = "Editorial work"
                    else:
                        item["task"] = "Available"
                if step is not None:
                    item["subsection"] = step
                    result.append(item)
                    if limit and len(result) == limit:
                        return result
                    continue
                # Save instances and implementation details for when the
                # requested scope has too few definitions and arguments.
                leaf = name.rsplit(".", 1)[-1]
                if kind in ("instance", "alias", "abbrev") or leaf.startswith(
                        ("aux_", "private", "match_", "proof_")):
                    if len(details) < limit:
                        details.append(item)
                else:
                    result.append(item)
                    if len(result) == limit:
                        return result
    if interval:
        return result
    return result + details[:limit - len(result)]


def table(headings, rows):
    lines = [headings] + [tuple(map(str, row)) for row in rows]
    widths = [max(map(len, column)) for column in zip(*lines)]
    for row in lines:
        print("  ".join(cell.ljust(width) for cell, width in zip(row, widths)).rstrip())


def main():
    parser = argparse.ArgumentParser(
        description="Find contributions in volume 11, or the first open volume if 11 is complete.",
        epilog="Read a task's pinned source with node tools/contribute.cjs show TAG.")
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument("--volume", type=int, help="restrict to a volume, e.g. 2")
    scope.add_argument("--section", help="restrict to a book section, e.g. 2.1.1")
    scope.add_argument("--stats", action="store_true",
                       help="count unannotated entries and X tags without proposals in each volume")
    parser.add_argument("--subsections", metavar="N[-M]",
                        help="with --section, select whole numbered subsections in reading order")
    parser.add_argument("--inventory", action="store_true",
                        help="list all entries in --subsections, including published and E tags")
    parser.add_argument("--limit", type=int, help="maximum tasks (default 10, or all with --subsections)")
    parser.add_argument("--json", action="store_true", help="print a JSON array")
    args = parser.parse_args()
    if args.inventory and (not args.subsections or args.limit is not None):
        parser.error("--inventory requires a complete --subsections range without --limit")
    interval = None
    if args.subsections is not None:
        match = re.fullmatch(r"([1-9]\d*)(?:-([1-9]\d*))?", args.subsections)
        if not args.section or not match:
            parser.error("--subsections needs --section and a positive number or range")
        interval = int(match[1]), int(match[2] or match[1])
        if interval[1] < interval[0]:
            parser.error("the last subsection cannot precede the first")
    elif args.limit is None:
        args.limit = 10
    if args.limit is not None and args.limit < 1:
        parser.error("--limit must be positive")
    index, coverage, edition, annotated, pending = read_book()
    volumes, sections = coverage["byVolume"], coverage["bySection"]
    if args.stats:
        rows = statistics(index, volumes, edition, pending)
        headings = ("Volume", "Unannotated", "Available X tags")
        cells = (row.values() for row in rows)
    else:
        if args.section is not None:
            if args.section not in sections or args.section.startswith("0."):
                parser.error("unknown book section (use a number such as 2.1.1)")
            volume = args.section.split(".")[0]
        elif args.volume is not None:
            volume = str(args.volume)
            if volume not in volumes or volume == "0":
                parser.error("unknown volume (use a number from 1 to 15)")
        else:
            counts = statistics(index, volumes, edition, pending)
            open_volumes = [str(r["volume"]) for r in counts if r["available"]]
            volume = "11" if "11" in open_volumes or not open_volumes else open_volumes[0]
        try:
            if args.inventory:
                annotated.update(edition["exampleNotes"])
            rows = proposals(index, sections, volume, args.section, annotated, pending, args.limit,
                             interval, edition["mentions"]["extras"], args.inventory)
        except ValueError as exc:
            parser.error(str(exc))
        headings = ("Section", "Tag", "Type", "Name", "Task", "Source", "Link")
        cells = ((r["section"] + (f'.{r["subsection"]}' if interval else ""), r["tag"], r["type"], r["name"], r["task"],
                  f'{r["path"]}:{r["line"]}', r["url"]) for r in rows)
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
    elif rows:
        table(headings, cells)
    else:
        print("No available X tags in this selection. Use --stats to find open volumes.")


if __name__ == "__main__":
    main()
