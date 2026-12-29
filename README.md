# Shtukas over ℤ

[Table of contents](https://yuluo-math.github.io/shtuka_over_Z/) · [Shtukas over ℤ](https://yuluo-math.github.io/shtuka_over_Z/#statement) · [Seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#fields) · [G026](https://yuluo-math.github.io/shtuka_over_Z/#G026) · [Tag index](https://yuluo-math.github.io/shtuka_over_Z/#tags)

Browse 15 volumes with all 190 source divisions expanded on the homepage. Choose a volume to jump to it, or use **Collapse all** to scan the titles. [Volume XI](https://yuluo-math.github.io/shtuka_over_Z/#book-11) and [Volume XV](https://yuluo-math.github.io/shtuka_over_Z/#book-15) link to the English guide to the shtuka statements in [constantterm/gln at 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Part of the GLₙ Handbook.

Start with [the seven fields of ShtukaOf](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Statement/RepresentationHasShtuka.lean#L30-L47). Follow [Theorem D for a fixed system](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/RepresentationHasShtuka.lean#L51-L97), [the existence theorem](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/ClassicalResults/Assembly/MainTheorems/Shtukas.lean#L7-L14) and [the additional clauses of G026](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Definitions.lean#L62-L63).

This repository provides source navigation and reading notes. The links distinguish the specification in Challenge.lean from declarations in the solution. They do not certify mathematical correctness or a local Lean build.

## Reading and editing

A module opens with its mathematical text. Each entry gives its statement, definition or construction in English, then the proof when one is provided, then the folded Lean source. Long files are paginated. [A single theorem](https://yuluo-math.github.io/shtuka_over_Z/#X000000N00001) and [a chapter](https://yuluo-math.github.io/shtuka_over_Z/#m-047635) illustrate the two views.

**Expository note** identifies individually written prose. **English rendering · automatic** identifies a source-based reading generated in the browser by the scripts in `reader/`. The reader tracks section binders, displays fields and witness choices, and describes the written proof steps. It does not run Lean. Inferred types, overloaded names, tactic goals and nested terms can be misread. A placeholder in a specification has no proof. The original text remains available for comparison.

Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000/. The reader fetches gzip-compressed JSON on demand and needs an HTTP origin. No build step or package installation is required. Press `/` to search, then use the arrow keys and Enter. Direct links include `#statement`, `#frobenius`, `#theorem-d`, `#assembly` and `#G026`.

- `guide.js` contains the four chapters and the statement–proof pairs for the seven fields. A citation such as `[Theorem D](#theorem-d)` creates a backlink. A locator like `[trace bound](weights:23)` opens the pinned source.
- `catalog.js` records the source revision, 15 volumes, 190 source divisions and 45 persistent tags. Module counts measure import coverage. They carry no proof-review status.
- `app.js` renders the guide, index and local search. `art.js` draws the cover illustration. New content should preserve existing URL fragments.

- [English notes](https://yuluo-math.github.io/shtuka_over_Z/#notes) combine statements, proofs or proof outlines, citations and the source in one view. The chapter view keeps statements and arguments together. [Theorem D](https://yuluo-math.github.io/shtuka_over_Z/#X051286N00002) and [the seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#X047635N00006) are examples.
- [The concordance](https://yuluo-math.github.io/shtuka_over_Z/#concordance) maps all 3,858 comparator names to their written parent or deriving clause. The matching is lexical. No claim is made about the numbering of generated terms after elaboration.
- `#div-11.01` opens a division. `#m-047635` opens a file. `#X047635N00006` selects its sixth header. The ordinal includes unnamed instances, and `F04` denotes a field covered separately in the English notes. The shorter editorial tags remain valid. Press **/** to search topics, module paths, or the last component of a declaration name.
- `library/` includes the pinned inventory, compressed navigation data, English entries and source texts. Source links point to the upstream commit. Texts are checked against the SHA-256 inventory before display. When an excerpt is not in the local edition, the reader requests it directly from that commit on GitHub.
- The [notice](library/NOTICE.txt) and [license](library/LICENSE.txt) accompany the source material.

## Checks and updates

Use Node.js 22+ and Python 3.11+. Only the standard libraries are required.

```sh
python3 -B tools/build_notes.py
python3 -B tools/refresh.py
python3 -B tools/check_inventory.py
node check.cjs
node tools/audit_reader.cjs path/to/gln --english
```

To add English notes, edit the JSON entries in `library/notes` and the chapter titles in `content/titles.json`. `tools/build_notes.py` checks the tag, source range, allowed markup and cross-references. The note register and the HTML asset hashes are generated files. The source index can be rebuilt from the matching frozen inventory with `tools/build_index.py`. The concordance uses the upstream comparator file, Challenge file and solution checkout. See `tools/build_concordance.py --help` for the inputs. Do not treat the specification placeholders as proof terms.

GitHub Pages publishes from the root of `gh-pages`. After checking changes on `main`, fast-forward `gh-pages` to the tested commit to release the site.
