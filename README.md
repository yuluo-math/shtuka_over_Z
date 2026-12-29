# Shtukas over ℤ

[Table of contents](https://yuluo-math.github.io/shtuka_over_Z/) · [Shtukas over ℤ](https://yuluo-math.github.io/shtuka_over_Z/#statement) · [Seven conditions](https://yuluo-math.github.io/shtuka_over_Z/#fields) · [G026](https://yuluo-math.github.io/shtuka_over_Z/#G026) · [Tag index](https://yuluo-math.github.io/shtuka_over_Z/#tags)

Browse 15 volumes with all 190 source divisions expanded on the homepage. Choose a volume to jump to it, or use **Collapse all** to scan the titles. [Volume XI](https://yuluo-math.github.io/shtuka_over_Z/#book-11) and [Volume XV](https://yuluo-math.github.io/shtuka_over_Z/#book-15) link to the English guide to the shtuka statements in [constantterm/gln at 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Part of the GLₙ Handbook.

Start with [the seven fields of ShtukaOf](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Statement/RepresentationHasShtuka.lean#L30-L47). Follow [Theorem D for a fixed system](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/RepresentationHasShtuka.lean#L51-L97), [the existence theorem](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/ClassicalResults/Assembly/MainTheorems/Shtukas.lean#L7-L14) and [the additional clauses of G026](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Definitions.lean#L62-L63).

This repository provides source navigation and reading notes. The links distinguish the specification in Challenge.lean from declarations in the solution. They do not certify mathematical correctness or a local Lean build.

## Reading and editing

Open `index.html` locally, or serve this directory with `python3 -m http.server 8000`. No build step or package installation is required. Press `/` to search, then use the arrow keys and Enter. Direct links include `#statement`, `#frobenius`, `#theorem-d`, `#assembly` and `#G026`.

- `guide.js` contains the four chapters and the statement–proof pairs for the seven fields. A citation such as `[Theorem D](#theorem-d)` creates a backlink. A locator like `[trace bound](weights:23)` opens the pinned source.
- `catalog.js` records the source revision, 15 volumes, 190 source divisions and 45 persistent tags. Module counts measure import coverage. They carry no proof-review status.
- `app.js` renders the guide, index and local search. `art.js` draws the cover illustration. New content should preserve existing URL fragments.

Use `node check.cjs` to test the guide and its links. The tests require only Node.js.

GitHub Pages publishes from the root of `gh-pages`. After checking changes on `main`, fast-forward `gh-pages` to the tested commit to release the site.
