# Shtukas over ℤ

[Main Results](https://yuluo-math.github.io/shtuka_over_Z/) · [Volumes](https://yuluo-math.github.io/shtuka_over_Z/#volumes) · [Shtukas over ℤ](https://yuluo-math.github.io/shtuka_over_Z/#statement) · [Seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#fields) · [G026](https://yuluo-math.github.io/shtuka_over_Z/#G026) · [Full G026 guide](https://yuluo-math.github.io/shtuka_over_Z/#guide-G026)

The homepage opens with 29 main statements and 16 thematic notes. Expand any number of tags together. Follow a citation in the text to open it in place. The permalink returns to the expanded item. The sidebar separates volume links from the buttons that reveal their divisions. **This page** lists local entries while reading a chapter.

Browse 15 volumes with all 190 source divisions expanded on the homepage. Choose a volume to jump to it, or use **Collapse all** to scan the titles. [Volume XI](https://yuluo-math.github.io/shtuka_over_Z/#book-11) and [Volume XV](https://yuluo-math.github.io/shtuka_over_Z/#book-15) link to the English guide to the shtuka statements in [constantterm/gln at 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Part of the GLₙ Handbook.

Start with [the seven fields of ShtukaOf](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Statement/RepresentationHasShtuka.lean#L30-L47). Follow [Theorem D for a fixed system](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/RepresentationHasShtuka.lean#L51-L97), [the existence theorem](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/ClassicalResults/Assembly/MainTheorems/Shtukas.lean#L7-L14) and [the additional clauses of G026](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Definitions.lean#L62-L63).

This repository provides source navigation and reading notes. The links distinguish the specification in Challenge.lean from declarations in the solution. The checks compare the edition with the written source. They do not run Lean or certify the proofs.

## Mathematical notation

The reader displays inline and centered mathematics with KaTeX. **Copy LaTeX** below a display copies its formula without link markup. KaTeX also supplies a MathML alternative for assistive technology. The reader leaves the Lean source and its line numbers unchanged.

Editors can write LaTeX inside `\( … \)` and `\[ … \]`, with doubled backslashes in JSON and JavaScript strings. The reader also converts existing Unicode notation and HTML subscripts and superscripts. Automatic interpretation of notation can be ambiguous, especially in dense formulas. The text, links and pinned Lean source remain available for comparison.

- `reader/tex.js` recognizes expressions and produces LaTeX. `reader/typeset.js` applies it when a passage comes into view and restores its mathematical references.
- `vendor/katex/` contains the browser bundle of KaTeX 0.19.5, its WOFF2 fonts, the matching stylesheet with legacy font references removed, and the [MIT license](vendor/katex/LICENSE.txt). Pages serves all of these assets locally.
- Run `node tools/check_math.cjs` to test the notes and guides. To include every automatic reading, run `node tools/audit_reader.cjs --linked --print --fail | node tools/check_math.cjs --automatic`.

## Reading and editing

A module opens with its mathematical text. Each entry gives its statement, definition or construction in English, then the proof when one is provided, then the folded Lean source. Long files are paginated. [A single theorem](https://yuluo-math.github.io/shtuka_over_Z/#X000000N00001) and [a chapter](https://yuluo-math.github.io/shtuka_over_Z/#m-047635) illustrate the two views.

Every division opens with a subject introduction. In 176 divisions a selected statement and proof appear above the module index, with the Lean source folded. Ten more divisions illustrate a definition, notation or construction. Four have no independent declaration. The module count at the top of each page jumps to its file search. The selections in `content/selections.json` refer directly to notes in the same division.

**Expository note** identifies individually written prose. **English rendering · automatic** identifies a source-based reading generated in the browser by the scripts in `reader/`. The reader tracks section binders, displays fields and witness choices, and describes the written proof steps. It does not run Lean. Inferred types, overloaded names, tactic goals and nested terms can be misread. A placeholder in a specification has no proof. Each of the 5,231 specifications links to its solution counterpart. There are 558 dedicated notes and 4,673 shared with matching declarations in the solution. The 516 placeholder entries show the submitted argument separately. The original text remains available for comparison.

Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000/. The reader fetches gzip-compressed JSON on demand and needs an HTTP origin. No build step or package installation is required. Press `/` to search, then use the arrow keys and Enter. Direct links include `#statement`, `#frobenius`, `#theorem-d`, `#assembly` and `#G026`.

- `guide.js` contains the four chapters and the statement–proof pairs for the seven fields. A citation such as `[Theorem D](#theorem-d)` creates a backlink. A locator like `[trace bound](weights:23)` opens the pinned source.
- `catalog.js` records the source revision, 15 volumes, 190 source divisions and 45 persistent tags. Module counts measure import coverage. They carry no proof-review status.
- `app.js` renders the guide, index and local search. `art.js` draws the cover illustration. New content should preserve existing URL fragments.

- [English notes](https://yuluo-math.github.io/shtuka_over_Z/#notes) combine statements, proofs or proof outlines, citations and the source in one view. The chapter view keeps statements and arguments together. [Theorem D](https://yuluo-math.github.io/shtuka_over_Z/#X051286N00002) and [the seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#X047635N00006) are examples.
- [Search English text](https://yuluo-math.github.io/shtuka_over_Z/#find-notes) searches the expository notes by volume, subject, statement or argument. Quotation marks keep words together. Choose **Read here** to expand a statement and proof in the results. The main search dialog also includes an **English text** tab. The searchable pack loads on demand and keeps mathematical subscripts and superscripts.
- [The Challenge index](https://yuluo-math.github.io/shtuka_over_Z/#challenge) searches the English notes, proof text, names and tags of all 5,231 written entries. It can restrict results to a solution volume, the 29 main results, the other 400 submitted proofs or the 87 instance constructions. These 516 submitted arguments appear after the original placeholder status and before the source. The two source panels on comparison pages follow both English readings.
- [The concordance](https://yuluo-math.github.io/shtuka_over_Z/#concordance) maps all 3,858 comparator names to their written parent or deriving clause. A [comparison page](https://yuluo-math.github.io/shtuka_over_Z/#c-26) shows both the specification and the submitted argument, each with its source folded. All 5,231 written declarations in the specification have individual counterparts. Matching uses qualified names or the namespace, binders and result type of an anonymous instance. This lexical comparison cannot certify generated terms or definitional equality. The solution sections for [loCP](https://yuluo-math.github.io/shtuka_over_Z/#X076747N00001) and [dCP](https://yuluo-math.github.io/shtuka_over_Z/#X076747N00002) include an extra `[Rank]` variable.
- `#div-11.01` opens a division. `#m-047635` opens a file. `#X047635N00006` selects its sixth header. The ordinal includes unnamed instances, and `F04` denotes a field covered separately in the English notes. A supplemental ID such as `#E000277L000105` uses the source line of an example or irreducible definition. The shorter editorial tags remain valid. Press **/** to search topics, module paths, or the last component of a declaration name.
- `library/` includes the pinned inventory, compressed navigation data, English entries and source texts. Source links point to the upstream commit. Texts are checked against the SHA-256 inventory before display. The complete edition carries all 129,496 solution files and the specification in 675 lossless blocks. Only the blocks for the current reading are requested.
- The English reader covers 1,560,276 written solution entries, including the 660 examples and 135 irreducible definitions added to the inventory. The specification contributes another 5,231. These counts measure source locations. They include aliases and instances.
- The name index links an entry to occurrences in its file and import closure, with return links. Expand **Names in this entry** and choose **Read here** for an English statement and, when present, an expandable argument without leaving the current proof. Mathlib references point to line numbers at the [locked revision](https://github.com/leanprover-community/mathlib4/tree/d13f23b723b8a846827a245b89c10fc7d3f11612). These are matches of written names. Overloads and inferred dependencies require separate checking.
- The [notice](library/NOTICE.txt) and [license](library/LICENSE.txt) accompany the source material.

The [Shtukas directory](https://yuluo-math.github.io/shtuka_over_Z/#shtuka-files) groups 453 files by subject, including 7,830 declarations and two additional examples. Each folder opens with a short mathematical overview. Filter by source path or note title, then open a file or go straight to the matching entry.

[Theorem D and its imports](https://yuluo-math.github.io/shtuka_over_Z/#imports-51286) and [the corresponding statement](https://yuluo-math.github.io/shtuka_over_Z/#imports-47635) have searchable lists of their source files. The lists include transitive imports. The first covers 128 modules, 4,843 declarations and one example, with individual expository notes. The second covers 90 modules and 3,204 declarations plus the same example.

The reader distinguishes a submitted argument from a placeholder in the specification. A definition may share an expository note across the two files when the parsed type, binders and body match. Counts of individually written notes exclude such duplicates. Modules which re-export existing declarations offer links to their original entries. Fields and generated names lead to the type defining them.

## Checks and updates

Use Node.js 22+ and Python 3.11+. Only the standard libraries are required.

```sh
python3 -B tools/build_notes.py
python3 -B tools/refresh.py
python3 -B tools/check_inventory.py
node tools/check_pairs.cjs
node tools/reader_regression.cjs
node tools/check_mentions.cjs
node --max-old-space-size=2900 tools/build_exports.cjs --check
node check.cjs --comparisons
node tools/audit_reader.cjs --linked
```

The checks above use the committed archive. The last command renders all declarations and can take several minutes. Its broad technical-notation scan flags words such as `rw` that also occur as ordinary mathematical variable names. For a smaller sample, append `--from=47635 --until=47636`.

To rebuild the archive and the links from source, use the exact revisions in `library/source.lock.json`. Set `GLN` and `MATHLIB` to the two checkout paths, then run the following and repeat the checks above.

```sh
python3 -B tools/pack_source.py "$GLN"
python3 -B tools/build_concordance.py --source "$GLN" --challenge "$GLN/Challenge.lean" --comparator "$GLN/comparator.json"
node tools/check_pairs.cjs --write
node --max-old-space-size=2900 tools/build_exports.cjs
node --max-old-space-size=3200 tools/build_mentions.cjs --mathlib="$MATHLIB"
node tools/check_mentions.cjs --mathlib="$MATHLIB"
```

To add English notes, edit the JSON entries in `library/notes` and the chapter titles in `content/titles.json`. File introductions are in `content/module_guides.json`. `tools/build_notes.py` checks the tag, source range, allowed markup and cross-references. The note register and the HTML asset hashes are generated files. The source index can be rebuilt from the matching frozen inventory with `tools/build_index.py`. The concordance uses the upstream comparator file, Challenge file and solution checkout. See `tools/build_concordance.py --help` for the inputs. Do not treat the specification placeholders as proof terms.

GitHub Pages publishes from the root of `gh-pages`. After checking changes on `main`, fast-forward `gh-pages` to the tested commit to release the site.
