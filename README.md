# Shtukas over ℤ

[Home](https://yuluo-math.github.io/shtuka_over_Z/) · [Main Results](https://yuluo-math.github.io/shtuka_over_Z/#main-results) · [Map of the Main Results](https://yuluo-math.github.io/shtuka_over_Z/#proof-map) · [15 volumes](https://yuluo-math.github.io/shtuka_over_Z/#volumes) · [Definition of a shtuka](https://yuluo-math.github.io/shtuka_over_Z/#statement) · [Editorial progress](https://yuluo-math.github.io/shtuka_over_Z/#progress) · [Editorial plan](EDITORIAL_PLAN.md) · [Contribute](#contribute) · [Reader feedback](https://yuluo-math.github.io/shtuka_over_Z/#feedback)

An English mathematical reading edition of the [pinned GLₙ development](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). The aim is a self-contained book in which every definition and proof can be read before opening the underlying Lean.

**Mathematical status.** The index reports the formulations and arguments in this particular submission. A familiar name can refer to a restricted case. Specification placeholders, conditional implications, submitted proofs and independent mathematical reviews carry different meanings. Many entries still have only an automatic draft. No completeness count or automated site check certifies a proof.

[Main Results](https://yuluo-math.github.io/shtuka_over_Z/#main-results) follows the 29 final declarations in [Challenge.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37621-L37775) in source order. Filter by name, group, part title or tag. Open a result to read its **Setup** and **Theorem**. The setup introduces the objects, notation and standing assumptions. Each numbered part states the hypotheses specific to its conclusion. In longer theorems, **Browse parts** takes you directly to an assertion. The controls above the setup also lead to the proof idea, book sections and full text without leaving the page. **Compare texts** shows the specification alongside the submission. G020 repeats G003. G021 through G024 combine earlier assertions.

The [map of the Main Results](https://yuluo-math.github.io/shtuka_over_Z/#proof-map) sits above the [list of statements](https://yuluo-math.github.io/shtuka_over_Z/#challenge-statements). Follow a concept through the intermediate lemmas to one or more of the 29 results. Dotted lines introduce context. Arrows show how the argument proceeds. A purple node marks a shared result. Select any node to read its explanation, inspect its sources and follow its inputs or consequences. At a final result, open **Setup and theorem** to read the precise hypotheses and conclusions.

Choose **Collapse map** to bring the statements up to the heading. **Expand map** restores the current selection. The homepage remembers this preference in your browser. Links to the map or to a specific path always open the diagram.

Use **Trace a result** to isolate the paths leading to one theorem. For example, [G021](https://yuluo-math.github.io/shtuka_over_Z/#trace-G021) combines G006, G010 and G017. Follow G017 back to the projective retraction, then choose **Show all** to see where the same retraction enters the argument for G014. The proof of [G013](https://yuluo-math.github.io/shtuka_over_Z/#trace-G013) uses only the arithmeticity and duality comparison from G006. Its trace leaves out the statements on zeros. The old `#proof-uses` and `#proof-shared` bookmarks both open the unified diagram.

An individual proof map, such as [G026](https://yuluo-math.github.io/shtuka_over_Z/#map-G026), covers one theorem in detail. Read from top to bottom. Dashed arrows introduce concepts and hypotheses. Solid arrows mark steps used in the submitted argument. Select a node to highlight its connections, expand the corresponding theorem parts and read the cited entries in place. **Step by step** shows only the selected node, its immediate inputs and what follows from it. These editorial diagrams cover every theorem part and identify parts for which the survey supplies only context. They omit low-level Lean dependencies.

The [topic index](https://yuluo-math.github.io/shtuka_over_Z/#topics) covers individual questions and special cases, such as the [Riemann hypothesis](https://yuluo-math.github.io/shtuka_over_Z/#problem-rh), and other results in the book, such as [effective abc](https://yuluo-math.github.io/shtuka_over_Z/#problem-effective-abc). The [survey](https://yuluo-math.github.io/shtuka_over_Z/#survey) groups the same 29 statements by theme and adds 16 notes. Switching among the five homepage views preserves your open passages.

Choose a volume in the sidebar or [volume directory](https://yuluo-math.github.io/shtuka_over_Z/#volumes) to open its overview. Follow a chapter title to the chapter overview and a section title to the text. For example, start in [Volume XI](https://yuluo-math.github.io/shtuka_over_Z/#vol-11), open [Chapter 4](https://yuluo-math.github.io/shtuka_over_Z/#ch-11.4) and read [Section 4.1](https://yuluo-math.github.io/shtuka_over_Z/#s-11.4.1). Use the separate arrows and section counts to preview the outline. Mathematical citations and survey reading links open in place. **Aa** adjusts size, spacing and line width. Press **/** to search.

### Blowups and resolution in Volume II

Begin with [projective coordinates on a blowup](https://yuluo-math.github.io/shtuka_over_Z/#s-2.1.1). The next section explains how [flattening](https://yuluo-math.github.io/shtuka_over_Z/#s-2.1.2) enters [Nagata compactification](https://yuluo-math.github.io/shtuka_over_Z/#X016565N00001). [Resolution of singularities in characteristic zero](https://yuluo-math.github.io/shtuka_over_Z/#s-2.1.3) follows the argument from the Rees algebra to the choice of centres and descent. To trace the proof backwards, open the [weak theorem](https://yuluo-math.github.io/shtuka_over_Z/#X047661N00003), expand **Proof**, then follow the reference to the strong theorem and its affine case.

## Reader feedback

Use the [form at the foot of the reader](https://yuluo-math.github.io/shtuka_over_Z/#feedback) on the page you are reading. Add a tag or passage if you can. **Review on GitHub** sends the draft to GitHub in a URL. Sign in and confirm there to publish a public issue. Please leave out private information. **Copy report** keeps the report on your device. Drafts stay separate while you move between pages in the same tab and disappear on reload.

## Contribute

For coordinated work, start with the [14- and 21-day editorial plan](EDITORIAL_PLAN.md). Run `python3 -B tools/workplan.py --csv assignments.csv` to export disjoint subsection ranges, daily writing and independent review assignments, and commands for inspecting their exact tags. This produces a forecast. A coordinator still has to confirm each assignment.

Human authors and agents can take one small task at a time. Start with [AGENTS.md](AGENTS.md). The public clone includes the reader, the source archive, the current English texts, the review registers, and the tools to prepare a proposal. An agent with read access can work offline and deliver a patch. Posting a claim and submitting a pull request require a GitHub identity authorized to do so.

### 1. Find and claim a task

Use Python 3.11 or later and Node.js 22 or later. No package install, Lean checkout, private working directory or API key is needed for a writing task. A shallow clone avoids downloading historical editions.

~~~sh
git clone --depth 1 https://github.com/yuluo-math/shtuka_over_Z.git
cd shtuka_over_Z
python3 -B tools/queue.py --stats
python3 -B tools/queue.py --cited-by 15 --limit 10 --json
python3 -B tools/queue.py --limit 10
python3 -B tools/queue.py --section 5.1.1 --limit 5 --json
python3 -B tools/queue.py --section 5.1.1 --subsections 1-3 --json
python3 -B tools/queue.py --section 2.2.1 --subsections 46 --inventory
~~~

To fill gaps in a proof, use `--cited-by 15`. This ranks available X tags across the book by the number of distinct English notes in Volume XV that link to them. Use `--json` to see the citing addresses in `citedBy`. Repeated links in one note count once. For an editorial audit, add `--inventory` to include existing drafts and local proposals that still lack a recorded statement or required proof comparison. This audit covers direct references in published English notes, excluding the specification appendix. It does not traverse imports or count independent mathematical reviews.

The book check verifies the direct references in individual notes of Volumes II and XI against the source-comparison ledger. For a link to a field of a structure, it checks that the field passage exists and that the parent structure has a comparison. It does not infer a separate review of each field or a review of all references further down the chain.

For parallel work, use `--subsections N` or `--subsections N-M` with a section. The endpoints are inclusive and follow the printed subsection numbers. This mode returns every available X tag in that range in reading order, including notation and instances. Set `--limit` only when you want to truncate the list. Supplementary examples with E tags are counted in book positions and need separate editorial handling.

To reconcile a whole passage, add `--inventory`. This lists every X and E tag in reading order, even when the writing queue is empty. **Available** marks a new X proposal, **Local proposal** a draft in this checkout, **Editorial work** a supplementary entry still to write, and **Published** an existing note. Publication alone makes no claim of mathematical review. With `--json`, each subsection inventory row includes `checks` for the statement, proof, comparison note and independent review. A definition may have no proof target. Use the plan for proof totals. Section 0.1.1 is available for inventory only.

The queue lists missing individual notes in book order. It excludes existing notes and pending files in this checkout. The command supports `--volume 2` or a single section and defaults to XI when it has work, then the first volume with available tags. **The queue cannot see other forks or live reservations.**

1. Pick one declaration or a few closely related ones. Look up each exact tag in [issues](https://github.com/yuluo-math/shtuka_over_Z/issues) and [pull requests](https://github.com/yuluo-math/shtuka_over_Z/pulls), including closed work.
2. Comment **In progress** with the exact tags and contributor on the available issue, or [open a task](https://github.com/yuluo-math/shtuka_over_Z/issues/new?template=editorial-task.yml). Recheck for simultaneous claims. Coordinate overlapping work in that thread.
3. Use a branch in your fork. Keep one proposal per canonical tag so contributors can work independently within the same section. Use the issue for questions and for corrections to existing notes, anonymous examples, or tasks that need a wider change.

### 2. Read and write

The first command selects the next available tag in the local queue. Set `TAG` to the address you chose if it differs. The next command prints the exact declaration with its source URL and inferred context. Read the surrounding file as well. Check imports, section variables, quantifier order, hypotheses and the actual proof terms.

~~~sh
TAG=$(python3 -B tools/queue.py --limit 1 --json | python3 -c 'import json, sys; print(json.load(sys.stdin)[0]["tag"])')
node tools/contribute.cjs show "$TAG"
python3 -B tools/archive.py "$TAG"
node tools/contribute.cjs start "$TAG"
~~~

Edit the resulting `contributions/TAG.json`. The filename must match the tag. Each string is a paragraph. Use doubled backslashes in JSON and one display per paragraph. Link supporting declarations with `[descriptive label](TAG)`. For example, the following proposal explains the empty-set convention of [a small counting lemma](https://yuluo-math.github.io/shtuka_over_Z/#X000001N00004).

~~~json
{
  "tag": "X000001N00004",
  "title": "Nonnegativity of uniform probability",
  "statement": [
    "Let \\(\\Omega\\) be a finite set and let \\(p\\) be a predicate on it. Its [uniform probability](X000001N00001) satisfies",
    "\\[0\\leq \\operatorname{pr}(p).\\]"
  ],
  "proof": [
    "The numerator counts the elements satisfying \\(p\\). Both this count and the cardinality of \\(\\Omega\\) are nonnegative. For nonempty \\(\\Omega\\) the denominator is positive, so the quotient is nonnegative. For the empty set the convention \\(0/0=0\\) gives the same conclusion."
  ]
}
~~~

Give a precise English statement followed by a complete argument. Explain why each key result applies. For a definition, motivate the construction and explain the conditions. Use an empty proof array when no proof is applicable. Describe assumptions and unresolved steps honestly. Never supply a fictitious argument for a placeholder. See [the writing standards](AGENTS.md#read-the-source-and-write-the-proposal).

### 3. Check and submit

~~~sh
node tools/contribute.cjs check "contributions/$TAG.json"
node tools/contribute.cjs check
git diff --check
~~~

The checker verifies the pinned source digest, declaration, schema, required proof fields, citations and formula rendering. It cannot evaluate mathematical truth. Re-read every statement and proof against the source. Never run code from an untrusted proposal.

Open a PR against `main` with only the claimed JSON files. Link the issue, describe source comparisons and AI assistance, and list uncertainties using [the PR template](.github/PULL_REQUEST_TEMPLATE.md). Comment **Ready for review** with the PR link. If stopping, leave completed and remaining tags and say **Available** or **Blocked**. If you lack posting access, send the proposal files and a proposed issue description to your collaborator through your authorized channel.

### A task brief for another agent

> Read README.md and AGENTS.md. Choose one available group of at most three related tags in the requested section. Check for duplicate claims and coordinate through the issue when authorized. Read the pinned source, write textbook English with complete proofs and clickable citations, run the proposal checker, and give a tag-by-tag handoff with source lines, checks and uncertainties. Return the proposal files or an authorized pull request. Leave all review records and release branches untouched.

## Integrating accepted proposals

Maintainers should inspect the proposed JSON with the trusted tools on the target branch. Review the mathematical arguments and citations before publication. The staging command exports **all** pending JSON files from this checkout. Use a clean integration branch with just the approved batch. The export directory must be new or empty and outside the clone.

~~~sh
node tools/test_contribute.cjs
node tools/contribute.cjs check
PACK=$(mktemp -d)
node tools/contribute.cjs stage "$PACK"
python3 -B tools/build_notes.py --authors "$PACK" --archive
python3 -B tools/build_book.py
python3 -B tools/build_survey.py
python3 -B tools/build_maps.py
python3 -B tools/refresh.py
python3 -B tools/check_book.py
node tools/check_math.cjs
node check.cjs --comparisons
~~~

Inspect the resulting notes and review counts. Retire only the successfully imported proposal files in the same integration change, then run `node tools/contribute.cjs check` again. The published text now lives in `library/notes/`. Git history retains the proposal. Do not leave a file in the queue after its tag has an individual note. Rebuild shared indexes once per merged batch to minimize conflicts.

Staging awards no review credit. For a separate internal source comparison, a maintainer can supply `$PACK/community/quality/NNNNNN.json` alongside the corresponding content file, keyed by canonical tag with boolean `statement` and `proof` and a specific `review` report. Run `python3 -B tools/build_book.py --authors "$PACK"` in place of the ordinary book build. Never reuse a comparison for changed mathematical text. A stale fingerprint requires a fresh comparison or removal of the obsolete credit. Independent reviews require separate evidence in `content/independent-reviews.json`.

### Source and editing map

| Task | Files |
| --- | --- |
| Inspect the original Lean | `library/lean/*.pack`, `library/modules/*.pack`, [revision lock](library/source.lock.json) |
| Write a new entry | `contributions/XnnnnnnNnnnnn.json` from `tools/contribute.cjs start` |
| Edit the subject index and the opening guide | `problems.js`, `home.js`, `guide.js` |
| Edit the map of all 29 results | Set the columns and inputs in `results-paths.js`. Use local step IDs from `content/maps.json` and give each shared argument a source tag and supporting entries in `results-map.js`. Check direct uses against the pinned proof in `Results/Main.lean` with `python3 -B tools/check_challenge.py`. Layout rules live in `results-map.css`. |
| Edit the proof maps | Edit `content/maps.json` and regenerate `maps.js` with [build_maps.py](tools/build_maps.py). The reader and layout are in `proof-map.js` and `proof-map.css`. |
| Edit the 29 statements and 16 notes | `content/survey.json` and `content/topics.json`. Use the syntax in [build_survey.py](tools/build_survey.py) and regenerate `survey.js`. |
| Arrange a section | `content/chapters.json`, `content/subsections.json`, `content/previous-steps.json` |
| Check published text and editorial records | `library/notes/`, `content/reviews.json`, `content/independent-reviews.json` |

For a G tag in `content/survey.json`, keep the short `title` and `lead` distinct from the mathematical text. Write the common `setup` as a list of paragraphs. In `parts`, supply one object with a descriptive `title` and a list of `statement` paragraphs for each part of the theorem. Keep existential conclusions in the theorem and place assumptions that apply to just one part in that part. Use `idea` for the argument and `links` for the reading list. The parts share the original G tag. Their numbers organize the exposition and do not count as additional Challenge results.

Use `$...$` for inline formulas in the survey and `=$...$` for a separate display paragraph. Double backslashes in JSON. A citation such as `[seven conditions](47635.6)` opens the cited entry in place. The build resolves the address against the pinned archive. After editing, run `python3 -B tools/build_survey.py`, `python3 -B tools/build_maps.py` and `python3 -B tools/refresh.py` in that order.

In each map, list the nodes in dependency order. A `concept` introduces an object or assumption. A `step` explains an inference and needs at least one source. A `claim` connects the argument to the numbered theorem `parts` in the survey. Assign each part exactly once. Use `from` for the IDs of earlier nodes and `refs` for source addresses such as `51286.2`. Check each inference against the submission. Shared terminology or a common citation alone does not establish a dependency. When the survey gives no separate argument for a part, link its claim only to the relevant concepts. The reader labels that limitation explicitly.

Run `python3 -B tools/archive.py --verify` to check all 129,497 archived files. On POSIX systems, `python3 -B tools/archive.py --all --output ../lean-texts` recreates the source tree in a separate directory. This extracts Lean texts only. To compile Lean or regenerate upstream tables from scratch, use the pinned project and external inputs described below.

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
python3 -B tools/build_survey.py --check
python3 -B tools/build_maps.py --check
python3 -B tools/check_challenge.py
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

The checks above use the committed archive. Run `python3 -B tools/check_challenge.py --list` to print the correspondence between the 29 tags, theorem names and source ranges. This checks the written signatures and links without elaborating Lean. The last command renders all declarations and can take several minutes. Its broad technical-notation scan flags words such as `rw` that also occur as ordinary mathematical variable names. For a smaller sample, append `--from=47635 --until=47636`.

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

For new English notes use the [proposal workflow](#contribute). Maintainers can revise existing entries in `library/notes` and the chapter titles in `content/titles.json`. File introductions are in `content/module_guides.json`. `tools/build_notes.py` checks the tag, source range, allowed markup and cross-references. The note register and the HTML asset hashes are generated files. The source index can be rebuilt from the matching frozen inventory with `tools/build_index.py`. The concordance uses the upstream comparator file, Challenge file and solution checkout. See `tools/build_concordance.py --help` for the inputs. Do not treat the specification placeholders as proof terms.

GitHub Pages publishes from the root of `gh-pages`. After checking changes on `main`, fast-forward `gh-pages` to the tested commit to release the site.

### Optional interaction tests

The writing and static checks above use bundled dependencies. The DOM tests additionally use Node.js 22.12+ or 24+ and jsdom. Keep this optional install outside the repository.

~~~sh
DEPS=$(mktemp -d)
npm install --prefix "$DEPS" --ignore-scripts --no-audit --no-fund jsdom@27.4.0
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs --feedback
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs --topics
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs --panes
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs --targets
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs --maps
NODE_PATH="$DEPS/node_modules" node tools/test_home.cjs --typography
~~~

These tests load the actual HTML, scripts and local archive with no live site requests. They check in-place reading, section references, independent disclosures, permanent links and every named subject. The `--targets` test opens all 29 setups and theorems, follows their local controls, checks the component statements and expands the G026 proof and source. The `--maps` test checks each node in the unified diagram, the paths leading to all 29 results, shared references, direct uses and both routes back from an individual map. It follows all 29 diagrams, checks the nodes, arrows, citations and theorem parts, and exercises the step view and inline maps. A DOM test cannot assess visual layout or browser-specific font metrics.
