#!/usr/bin/env python3
"""Check the 29 Results declarations against the pinned Challenge.lean offline.

    python3 -B tools/check_challenge.py [--list]

Discover the declarations in the source before looking up their tags. Compare
the written theorem headers byte for byte, including binders and result types.
This is a source and link check. It does not elaborate Lean or certify proofs.
"""
import argparse
import gzip
import json
import re
from dataclasses import dataclass

from archive import Archive, LIB

ROOT = LIB.parent
GROUPS = (("main", "Results/Main", 24), ("result", "Results/Definitions", 3),
          ("beyond", "Results/Beyond", 2))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read(file):
    path = LIB / file
    if path.suffix == ".pack":
        with gzip.open(path) as stream:
            return json.load(stream)
    return json.loads(path.read_text(encoding="utf-8"))


def register(name):
    text = (ROOT / (name + ".js")).read_text(encoding="utf-8")
    return json.loads(text.split("=", 1)[1].strip().removesuffix(";"))


@dataclass(frozen=True)
class Theorem:
    name: str
    start: int
    end: int
    signature: str
    proof: str

    def link(self, path):
        suffix = f"-L{self.end}" if self.start != self.end else ""
        return f"{path}.lean#L{self.start}{suffix}"


def results(text):
    """Scan the restricted, unindented namespace blocks in these four files."""
    lines = text.splitlines()
    groups = []
    for begin, line in enumerate(lines):
        if line != "namespace Results":
            continue
        stop = lines.index("end Results", begin + 1)
        starts = [i for i in range(begin + 1, stop) if lines[i] and not lines[i][0].isspace()]
        group = []
        for first, after in zip(starts, starts[1:] + [stop]):
            header = re.match(r"theorem (\w+) : ", lines[first])
            require(header, f"Unexpected Results declaration at line {first + 1}")
            while not lines[after - 1].strip():
                after -= 1
            raw = "\n".join(lines[first:after])
            signature, sep, proof = raw.partition(" :=")
            require(sep and proof.strip(), f"Missing body at line {first + 1}")
            group.append(Theorem(header[1], first + 1, after, signature, proof.strip()))
        groups.append(group)
    return groups


def check(show):
    archive = Archive()
    index = archive.index
    aliases = index["aliases"]
    def canonical(key):
        return aliases.get(key, key)

    require({"Challenge.lean", "Results/All.lean"} <= archive.pins.keys(), "Missing source lock pins")
    paths = {path: archive.paths.index(path) for path in ("Challenge", "Results/All", *(g[1] for g in GROUPS))}
    sources = {path: archive.source(i) for path, i in paths.items()}
    challenge = results(sources["Challenge"])
    require([len(g) for g in challenge] == [size for _, _, size in GROUPS],
            "Expected 24, 3 and 2 theorems in the three Challenge Results blocks")
    imports = re.findall(r"^import (Results\.\w+)$", sources["Results/All"], re.M)
    require(imports == [path.replace("/", ".") for _, path, _ in GROUPS],
            "Unexpected Results/All.lean import order")

    catalog, edition = register("catalog"), register("edition")
    specification = read("specification.json")
    require(all(data["revision"] == archive.revision for data in (catalog, edition, specification)),
            "Conflicting source revisions")
    require(catalog["upstream"] == read("source.lock.json")["upstream"], "Incorrect catalog upstream")
    for key, path in [("challenge", "Challenge"), ("all", "Results/All"),
                      *((key, path) for key, path, _ in GROUPS)]:
        require(catalog["sources"][key] == path + ".lean", f"Incorrect catalog file for {key}")
    expected = {f"G{n:03d}" for n in range(1, 30)}
    for table in (aliases, catalog["tags"]):
        require({k for k in table if k.startswith("G")} == expected, "Expected exactly G001–G029")
    concordance = [row for row in read("concordance.pack") if row[1] == "main"]
    require(len(concordance) == len(expected), "Expected 29 main concordance targets")
    pairs, parallel = read("parallels.pack"), read("parallel-notes.pack")
    headers, notes = {}, {}
    for path, i in paths.items():
        if path == "Results/All":
            continue
        require(edition["resultFiles"][path + ".lean"] == i, f"Invalid edition file for {path}")
        batch, offset = divmod(i, index["batch"])
        headers[path] = read(f"modules/{batch}.pack")[offset][-1]
        for note in read(f"notes/{i:06d}.json"):
            key = canonical(note["id"])
            require(key not in notes, f"Duplicate note for {key}")
            notes[key] = note
    require(len(headers["Challenge"]) == len(pairs) == 5231, "Unexpected Challenge inventory")
    theorem = index["kinds"].index("theorem")

    def check_note(key, decl, path, kind):
        note = notes[key]
        name = "Results." + decl.name
        require((note["name"], note["start"], note["end"], note["kind"]) ==
                (name, decl.start, decl.end, kind), f"{key} note has incorrect source coordinates or kind")
        entry = edition["notes"][note["id"]]
        require(entry[:3] == [paths[path], note["title"], kind], f"{key} edition register mismatch")
        require(note["body"] and note["proof"], f"{key} missing statement or argument")
        return note

    names = {}
    for given, (_, path, size) in zip(challenge, GROUPS):
        [submitted] = results(sources[path])
        require(len(submitted) == len(headers[path]) == size, f"Incorrect result count for {path}")
        for j, (spec, result) in enumerate(zip(given, submitted), 1):
            n = 5203 + len(names)
            tag = f"G{len(names) + 1:03d}"
            name = "Results." + spec.name
            sid, rid = f"X{paths['Challenge']:06d}N{n:05d}", f"X{paths[path]:06d}N{j:05d}"
            links = [spec.link("Challenge"), result.link(path)]
            require(spec.name not in names and spec.signature == result.signature,
                    f"{tag} theorem mismatch at {links}")
            require(spec.proof == "sorry" and not re.search(r"\b(sorry|admit)\b", result.proof),
                    f"{tag} unexpected specification or solution proof status")
            require(headers["Challenge"][n - 1] == [spec.start, theorem, spec.name] and
                    headers[path][j - 1] == [result.start, theorem, result.name], f"{tag} incorrect index header")
            require(aliases[tag] == pairs[n - 1] == rid, f"{tag} must pair {sid} with {rid}")
            require(n in specification["placeholders"] and n not in specification["same"],
                    f"{tag} incorrectly classified in specification.json")
            require([name, "main", n, spec.start, None, [[tag, paths[path], result.start]], name] in concordance,
                    f"{tag} incorrect concordance record")
            target = catalog["tags"][tag]
            require(target["name"] == name and target["links"] == links, f"{tag} expected {name} at {links}")
            # G020–G024 use the types of earlier results in the same namespace.
            refs = [names[k] for k in re.findall(r"type_of% @(\w+)", spec.signature)]
            require(target["refs"] == refs, f"{tag} expected catalog references {refs}")
            # The overview draws an arrow for an actual invocation in the proof.
            # Check the terms independently of the references in the signature.
            direct = [names[name] for name in re.findall(r"\b\w+\b", result.proof) if name in names]
            require(direct == (["G006"] if tag == "G013" else refs),
                    f"{tag} has unexpected direct uses in the proof map: {direct}")
            if tag == "G013":
                require(result.proof.endswith("purity_and_riemann_hypothesis.2.2.2.2⟩"),
                        "G013 no longer projects the last clause of G006")
            names[spec.name] = tag

            question = check_note(sid, spec, "Challenge", "Assumption")
            answer = check_note(rid, result, path, "Theorem")
            require(question.get("placeholder") and not answer.get("placeholder"), f"{tag} wrong note status")
            # G026 is published under its full X address. Resolve both forms.
            require(rid in map(canonical, re.findall(r'href="#([^"]+)"', question["proof"])) and
                    rid in map(canonical, edition["notes"][sid][3]),
                    f"{tag} missing link from the specification to the answer")
            links_in_answer = set(map(canonical, edition["notes"][answer["id"]][3]))
            require(all(canonical(ref) in links_in_answer for ref in refs),
                    f"{tag} missing a reference to an earlier theorem")
            require([name, path + ".lean", result.start, result.end, tag] in question["sources"],
                    f"{tag} incorrect submitted source in {sid}")
            peer = parallel[str(n)]
            require(peer["mode"] == "solution" and peer["id"] == answer["id"] and
                    peer["proof"] == answer["proof"], f"{tag} stale or incorrect parallel proof")
            if show:
                print(tag, name, sid, rid, *links)
    print(f"G001–G029 match all 29 written Challenge statements at {archive.revision}.")
    print("Verified aliases, source ranges, catalog references, concordance and paired notes.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--list", action="store_true", help="print each result and both source addresses")
    try:
        check(parser.parse_args().list)
    except (KeyError, IndexError, OSError, ValueError) as error:
        raise SystemExit(f"Challenge check failed — {error}") from error
