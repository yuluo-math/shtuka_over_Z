# Shtukas over ℤ

[Main Results](https://yuluo-math.github.io/shtuka_over_Z/) · [Volumes](https://yuluo-math.github.io/shtuka_over_Z/#volumes) · [Shtukas over ℤ](https://yuluo-math.github.io/shtuka_over_Z/#statement) · [Seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#fields) · [G026](https://yuluo-math.github.io/shtuka_over_Z/#G026) · [Full G026 guide](https://yuluo-math.github.io/shtuka_over_Z/#guide-G026)

The survey starts with [the definition of a shtuka](https://yuluo-math.github.io/shtuka_over_Z/#G026). Its seven themes connect 29 statements, followed by 16 thematic notes. Select a title to read the conclusion and the idea of the proof. Under **Where to read**, a volume and section number takes you to the surrounding chapter. A mathematical title opens the cited entry in place. Use **Full statement and proof** to inspect the hypotheses and the submitted argument.

Choose **Aa** in the header to set text size, line spacing and text width. The browser saves these choices locally when storage is available. **Restore defaults** returns to the original typography.

Expand any number of tags together. Follow a citation in the text to open it in place. The permalink returns to the expanded item. The sidebar is a single outline. Open a volume, chapter or section to see the next level without leaving your place. Choose a subsection to read it. When you move within a section, the reader keeps previously opened passages and proofs.

Browse all 15 volumes and their chapters on the homepage. Each chapter opens to show its sections. The 190 original division links still work. Choose a volume to jump to it, or use **Collapse all** to scan the titles. [Volume XI](https://yuluo-math.github.io/shtuka_over_Z/#book-11) and [Volume XV](https://yuluo-math.github.io/shtuka_over_Z/#book-15) link to the English guide to the shtuka statements in [constantterm/gln at 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Part of the GLₙ Handbook.

Start with [the definition of a shtuka](https://yuluo-math.github.io/shtuka_over_Z/#statement). The [construction and proof of Theorem D](https://yuluo-math.github.io/shtuka_over_Z/#theorem-d) use a fixed system of places. The next chapter [constructs a common system](https://yuluo-math.github.io/shtuka_over_Z/#assembly) for the arithmetic applications. The last chapter explains the [additional assertion for every base](https://yuluo-math.github.io/shtuka_over_Z/#guide-G026). Each mathematical citation expands in place and the source is available with the entry.

This repository provides source navigation and reading notes. The links distinguish the specification in Challenge.lean from declarations in the solution. The checks compare the edition with the written source. They do not run Lean or certify the proofs.

## Mathematical notation

The reader displays inline and centered mathematics with KaTeX. The **Copy LaTeX** icon beside a display copies its formula without link markup. KaTeX also supplies a MathML alternative for assistive technology. The reader leaves the Lean source and its line numbers unchanged.

Editors can write LaTeX inside `\( … \)` and `\[ … \]`, with doubled backslashes in JSON and JavaScript strings. The reader also converts existing Unicode notation and HTML subscripts and superscripts. Automatic interpretation of notation can be ambiguous, especially in dense formulas. The text, links and pinned Lean source remain available for comparison.

- `reader/tex.js` recognizes expressions and produces LaTeX. `reader/typeset.js` applies it when a passage comes into view and restores its mathematical references.
- `vendor/katex/` contains the browser bundle of KaTeX 0.19.5, its WOFF2 fonts, the matching stylesheet with legacy font references removed, and the [MIT license](vendor/katex/LICENSE.txt). Pages serves all of these assets locally.
- Run `node tools/check_math.cjs` to test the notes and guides. To include every automatic reading, run `node tools/audit_reader.cjs --linked --print --fail | node tools/check_math.cjs --automatic`.

## Reading and editing

[Volume III](https://yuluo-math.github.io/shtuka_over_Z/#vol-3) develops period rings and de Rham representations in 36 sections. The [period matrix criterion](https://yuluo-math.github.io/shtuka_over_Z/#s-3.2.21) explains how approximate eigenvectors give exact equations after completion. The [last section](https://yuluo-math.github.io/shtuka_over_Z/#s-3.2.26) applies the local obstruction to arithmetic representations. Each entry in Volumes III and XI has an English text and an internal comparison with the pinned source.

The chapter plan can specify a mathematical sequence of individual files with `inOrder`. Changes must still respect local dependencies. When a section is divided, `content/previous-steps.json` records the old bookmark, new location and first source position. The build verifies these positions and the reader updates the address without adding a history entry.

Open [Volume XI](https://yuluo-math.github.io/shtuka_over_Z/#vol-11), then [What is a shtuka over the integers?](https://yuluo-math.github.io/shtuka_over_Z/#ch-11.4) or [the two existence problems](https://yuluo-math.github.io/shtuka_over_Z/#s-11.4.4). Statements run continuously in the body of the chapter. Further subsections load as the reader approaches them. In the sidebar the chapter title itself opens the section list. The first link inside a branch opens its overview.

**Expand all proofs** and **Collapse all proofs** also set the initial state for subsequent passages. The Lean code, dependencies and backlinks have independent controls. **Lean source files** at the end of a section preserves its technical index. The source matches and editorial citations in the reference lists do not capture all inferred dependencies.

[Editorial progress](https://yuluo-math.github.io/shtuka_over_Z/#progress) separates placement in the text from completion of the mathematics. Every source entry has an address. Many passages are still automatic drafts, and individual editorial notes may be incomplete. Source comparisons are internal, AI-assisted checks. They do not certify the mathematics or a successful Lean build.

- `content/chapters.json` gives the thematic plan. It also holds the introductions to [the theory of shtukas](https://yuluo-math.github.io/shtuka_over_Z/#ch-11.4). Each heading in `content/subsections.json` is tied to the first declaration of its subsection. The build checks these addresses. Within each section supporting imports precede their uses. The ordering leaves the source ordinals unchanged. `monograph.js` and `library/book/` contain the generated directory, body ranges, reverse lookup and [per-section counts](library/book/coverage.json).
- `content/reviews.json` records the content fingerprint, completion flags (1 for a statement, 2 for a proof or verification) and the mathematical comparison for a tag. Editing the mathematical text invalidates its check. A matched declaration or a successful typesetting test earns no review credit.
- `content/independent-reviews.json` is a separate register for independent mathematical reviews. Each tag requires the matching text digest and a reference to the review. The progress table counts proofs of theorems, lemmas and examples separately from verifications of constructions. Placeholders do not enter the proof denominator.
- `tools/check_book.py` unpacks the published ranges and checks assignment, ordering, gaps, overlaps, reverse addresses, progress totals and review records. Its input includes anonymous instances, examples, irreducible definitions and the separate [specification appendix](https://yuluo-math.github.io/shtuka_over_Z/#s-0.1.1).

Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000/. The reader fetches gzip-compressed JSON on demand and needs an HTTP origin. No build step or package installation is required. Press `/` to search, then use the arrow keys and Enter. Direct links include `#statement`, `#frobenius`, `#theorem-d`, `#assembly` and `#G026`.

- `guide.js` contains the four chapters and the seven conditions in the definition. Links between chapters give backlinks in the guide. References to a mathematical tag appear under **Used by** on its entry.
- `catalog.js` records the source revision, 15 volumes, 190 source divisions and 45 persistent tags. Module counts measure import coverage. They carry no proof-review status.
- `app.js` renders the guide, index and local search. `art.js` draws the cover illustration. New content should preserve existing URL fragments.

- [English notes](https://yuluo-math.github.io/shtuka_over_Z/#notes) combine statements, proofs or proof outlines, citations and the source in one view. The chapter view keeps statements and arguments together. [Theorem D](https://yuluo-math.github.io/shtuka_over_Z/#X051286N00002) and [the seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#X047635N00006) are examples.
- [Full text](https://yuluo-math.github.io/shtuka_over_Z/#full-text) matches all words of a query in titles, statements or proofs throughout the edition. Select a volume or a part of the entry to narrow the results. The search includes automatic drafts. When a note replaces a draft, only the new wording participates. Search downloads only the postings for the required word groups and the editorial overlay.
- [Search English text](https://yuluo-math.github.io/shtuka_over_Z/#find-notes) searches the expository notes by volume, subject, statement or argument. Quotation marks keep words together. Choose **Read here** to expand a statement and proof in the results. The main search dialog also includes a **Full text** tab. The searchable pack loads on demand and keeps mathematical subscripts and superscripts.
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
python3 -B tools/build_book.py
python3 -B tools/check_book.py
python3 -B tools/refresh.py
python3 -B tools/check_inventory.py
node tools/check_pairs.cjs
node tools/reader_regression.cjs
node tools/check_mentions.cjs
node --max-old-space-size=2900 tools/build_exports.cjs --check
node tools/check_search.cjs
node check.cjs --comparisons
node tools/audit_reader.cjs --linked
```

The checks above use the committed archive. The last command renders all declarations and can take several minutes. Its broad technical-notation scan flags words such as `rw` that also occur as ordinary mathematical variable names. For a smaller sample, append `--from=47635 --until=47636`.

To refresh the automatic full-text index after changes to the English renderer or its source archive, run the following before generating the book. The engine fingerprint changes with the parser, formula, proof, English or word-tokenization code. Adding an individual note only requires rebuilding the notes and book.

```sh
node tools/audit_reader.cjs --linked --corpus --fail | node --max-old-space-size=3800 tools/build_search.cjs
```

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
