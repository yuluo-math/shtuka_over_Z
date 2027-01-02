# Finishing the English edition

[Read the book](https://yuluo-math.github.io/shtuka_over_Z/) · [Live coverage](https://yuluo-math.github.io/shtuka_over_Z/#progress) · [Contribution guide](README.md#contribute) · [Reader feedback](https://yuluo-math.github.io/shtuka_over_Z/#feedback)

## What would it take to finish in three weeks?

Use 21 days for planning. The 14-day option requires considerably more help. Both schedules assume that authors, independent mathematical reviewers and release maintainers are available from the start. The team numbers below are estimates of the work to divide. No team is reserved by this plan.

The [baseline at 4aabb86](https://github.com/yuluo-math/shtuka_over_Z/blob/4aabb86ec171da0e4ea6afd357e8dce07818b4df/library/book/coverage.json) covers the [locked source](library/source.lock.json), including the specification appendix.

| Editorial task | Total | Recorded | Still needed |
| --- | ---: | ---: | ---: |
| Locate each declaration in the book | 1,565,507 | 1,565,507 | 0 |
| Compare the English statement with the source | 1,565,507 | 176,728 | 1,388,779 |
| Compare a full English proof where one is required | 1,199,849 | 135,467 | 1,064,382 |
| Obtain an independent mathematical review | 1,565,507 | 0 | 1,565,507 |

Proofs belong to the corresponding entries. Adding the statement and proof counts would double-count many entries. The coverage register measures editorial records. A mathematical reviewer still has to read the arguments. A placeholder must remain identified as such even after its wording has been checked.

| Scenario | Writing days | Statements per writing day | Proofs per writing day | Review days | Entries per review day |
| --- | --- | ---: | ---: | --- | ---: |
| 21 days | 3–18 | 86,799 | 66,524 | 1–20 | 78,276 |
| 14 days | 3–11 | 154,309 | 118,265 | 1–13 | 120,424 |

These are averages rounded up. In the 21-day export the busiest days require 91,075 statements, 67,826 proofs and 81,980 independent reviews. The three peaks fall on different days. Measure staffing against the daily schedule. For example, if a tested group can complete 400 statements and 300 corresponding proofs a day, the two writing peaks would require at least 228 such groups. Substitute measured rates before recruiting. Concurrent agents sharing a single allowance count together when measuring output.

**Decision on day 2.** Run timed trials on short definitions, long proofs and already published passages. Measure accepted entries and proofs after corrections, reviewer throughput, integration time and storage growth. Count each tag once. Divide each day's demand by the measured daily capacity of one group for each task, round up and use the largest requirement for each pool. Continue with the full timetable only if confirmed capacity covers each day, including rework and publishing. If it falls short, publish the completed passages on the same timetable and report the remaining counts and revised date. Keep the full inventory open.

## Start with a usable milestone

A previous parallel run recorded 94,071 additional statement comparisons and 73,347 proof comparisons. That single observation gives a rough scale for planning. It does not predict how long a harder proof will take. At that rate the remaining writing needs about fifteen comparable runs, before independent review. A small group should first complete coherent parts of the book in this order.

| Priority | Passage | Outstanding entries | Missing proof texts | What to deliver |
| --- | --- | ---: | ---: | --- |
| 1 | Chapter 5.1 | 56,307 | 43,961 | Begin with §5.1.3. Connect the preceding Hasse–Weil argument to the next results and settle the outstanding dependencies. |
| 2 | Volume VI | 60,930 | 45,644 | Complete the text, check the chapter introductions and follow citations across volume boundaries. |
| 3 | Volume VII | 59,565 | 46,159 | Proceed when the first two groups of passages have passed the capacity check. |

Within each milestone, give priority to missing results cited in the Main Results or in Volume XI. Use the citation queue to find those results, then locate their existing assignments. A dependency takes precedence within its assignment and never acquires a second author. If a prerequisite is unresolved, identify the exact claim it affects. Keep the surrounding conditional argument explicit.

## Divide the book once

Run these commands in a clone of the same revision. The planner reads the published packs locally and writes only the requested CSV. It needs no account, network access or Lean build.

~~~sh
git rev-parse HEAD
python3 -B tools/workplan.py --days 21 --teams 20 --csv assignments-21d.csv
python3 -B tools/workplan.py --days 14 --teams 20 --csv assignments-14d.csv
python3 -B tools/test_workplan.py
~~~

The default export partitions 77,268 subsections into 6,141 assignments. Of these, 5,340 require writing or source comparison. The other 801 go directly to independent review. Each assignment covers consecutive whole subsections of a single section. The target size is 250 entries and can be changed with `--size`. A shorter group at the end of a section stays separate. The four sections without declarations (§§1.1.1, 1.6.4, 9.3.1 and 15.2.4) need a separate check of their introductions, purpose and navigation.

| Scope | Entries outstanding | Proofs missing | Assignments needing writing |
| --- | ---: | ---: | ---: |
| V | 383,003 | 297,320 | 1,474 |
| VI | 60,930 | 45,644 | 234 |
| VII | 59,565 | 46,159 | 231 |
| VIII | 242,416 | 185,186 | 930 |
| IX | 221,550 | 173,692 | 848 |
| X | 138,717 | 109,175 | 532 |
| XIV | 277,367 | 207,187 | 1,071 |
| Specification appendix | 5,231 | 19 | 20 |

Volumes I–IV, XI–XIII and XV have recorded source comparisons throughout. Include them in independent review. Start with the definition of a shtuka and its hypotheses in XI, then follow uses in the existence statements. Review the 516 specification placeholders in the appendix as statements of the challenge. Distinguish them from the submitted proofs.

1. **Coordinator.** Keep the base commit, CSV and coverage fingerprint together. Use section and subsection range as the assignment key. Filter by `write_team` and `write_day`, or by `review_team` and `review_day`. W and R denote separate pools. The same person must never sign off their own work. A blank writing day means that the passage is ready for review. Days are relative to the group's agreed start.
2. **Section editor.** Run the row's `inventory` command. Agree on notation, the theorem that motivates the passage and the earlier results needed. Split the row among contributors by exact permanent tags, keeping a shared argument together. Check open claims and pending changes before work starts. Use one tracking issue per coordinated passage with a list of tags and owners. Individual proposals follow [AGENTS.md](AGENTS.md).
3. **Author.** Open the pinned source, including implicit parameters and cited lemmas. Write the complete English argument in LaTeX. Supply the reason each lemma applies. Preserve the exact group, base field, exceptional cases and order of quantifiers. Record unresolved details. Handle published text, supplementary E tags and appendix entries through the section editor. Only available X tags enter the ordinary proposal queue.
4. **Independent reviewer.** Start with already compared material on day 1. For new text, read the merged version against the source from the next day. Check definitions, every implication, the scope of each citation and the distinction between hypotheses and proven conclusions. Return problems by tag. Record reviewer evidence against the exact text digest only after corrections. A changed passage needs fresh review.
5. **Maintainer.** Integrate approved groups together using the [build and checks](README.md#integrating-accepted-proposals). Run local checks on each group and the full suite before release. Publish progress by volume after each accepted batch. Regenerate the forecast from the new revision while preserving active owners by permanent tag. Never silently redistribute existing claims.

For example, the first assignment in §5.1.3 can be inspected together with its dependencies.

~~~sh
python3 -B tools/queue.py --section 5.1.3 --subsections 1-11 --inventory --json
python3 -B tools/queue.py --cited-by 11 --inventory --json
python3 -B tools/queue.py --cited-by 15 --inventory --json
~~~

The planner counts one unit per outstanding entry and two additional units per missing proof. It uses the same distinction between entries and proof targets to balance reviewers. These weights guide the first split only. Use the trials to reassign difficult arguments. The daily report separates statements, required proof texts and independent reviews. An assignment becomes ready for review only when the actual text is available. If a delivery slips, bring forward an already checked passage and update the forecast.

## Release checks

- **Days 1 and 2.** Freeze the assignment list, test the submission and review process, and measure the published artifact. Check the projected size after a representative batch. [GitHub Pages limits the published site to 1 GB](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). If the forecast exceeds that limit, exclude build inputs and editorial records from the published artifact and measure again. Split growing text and search data by volume for on-demand loading. Retest all permanent links and search before changing the release layout.
- **During writing.** Track changes in the [coverage file](library/book/coverage.json) against the baseline. For each section read the introduction, objective, notation, transitions and proof dependencies in sequence. Check that readers can find every mathematical entry without opening a source file. Review reader reports by tag and send corrections back through the same checks.
- **Final two review days.** Resolve outstanding corrections, repeat affected reviews and audit the 29 Main Results against the locked challenge, including repeated and composite statements. Check the proof map and the distinction between conditional results and placeholders.
- **Publication day.** Test desktop and narrow layouts, formulas, search, nested references, backlinks, feedback drafts, previous and next links and the live deployment. Keep the previous good release available if a check fails. Report incomplete volumes and unresolved mathematical issues explicitly. Claim full completion only after all required texts, independent reviews and section-level reading checks are complete.
