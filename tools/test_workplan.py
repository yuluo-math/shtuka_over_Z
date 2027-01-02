"""Check both schedules and run inventory commands against real mixed passages."""
import csv
import json
from collections import Counter
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def run(*args):
    return subprocess.check_output([sys.executable, "-B", *args], cwd=ROOT)


def test_schedules():
    coverage = json.loads((ROOT / "library/book/coverage.json").read_text())
    first = None
    for days in (14, 21):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "plan.csv"
            run("tools/workplan.py", "--days", str(days), "--csv", str(output))
            with output.open(newline="", encoding="utf-8") as f:
                rows = list(csv.DictReader(f))
        key = [tuple(r[k] for k in ("section", "subsections", "entries", "statements", "proofs", "reviews"))
               for r in rows]
        assert first is None or key == first
        first = key
        scope = Counter()
        for row in rows:
            sid = row["section"]
            a, *b = map(int, row["subsections"].split("-"))
            assert a == 1 + scope[sid]
            scope[sid] = b[0] if b else a
            d = int(row["write_day"] or 0)
            assert bool(d) == bool(int(row["outstanding"])) == bool(row["write_team"])
            assert d == 0 or 3 <= d <= days-3
            assert bool(row["review_day"]) == bool(int(row["reviews"])) == bool(row["review_team"])
            if row["review_day"]:
                assert d < int(row["review_day"]) < days
        assert scope == {k: v["subsections"] for k, v in coverage["bySection"].items() if v["subsections"]}
        print(days, "days,", len(rows), "assignments,", sum(scope.values()), "subsections,",
              sum(int(r["outstanding"]) > 0 for r in rows), "writing assignments")
    for sid in ["0.1.1", "5.1.1", "11.4.1", "14.1.3"]:
        row = next(r for r in rows if r["section"] == sid)
        program, flag, *args = row["inventory"].split()
        assert (program, flag) == ("python3", "-B")
        data = json.loads(run(*args))
        assert len(data) == int(row["entries"])
        assert sum(not d["checks"]["statement"] for d in data) == int(row["statements"])
        assert sum(not d["checks"]["independent"] for d in data) == int(row["reviews"])
        assert all(d["path"].endswith(".lean") and len(d["path"]) > 6 for d in data)
        print(sid, len(data), data[0]["tag"])


if __name__ == "__main__":
    test_schedules()
