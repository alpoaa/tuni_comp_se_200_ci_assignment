# 5. Findings and conclusions

This file is the output of GitHub Issue 8 (coverage review and quality evaluation). Numbers marked TODO depend on Issue 5 (tests for the remaining files). Update the tables when those tests are merged and re-run `npm run coverage`.

Required by the assignment: bug reports (summary here, full reports in the appendix or GitHub Issues), estimate of library quality (production ready? use with the store? is the store ready?), and estimate of test coverage (is the library fully tested? the store? is more testing needed?).

## 5.1 Test results summary

State of the repository when this file was written (check and update):

| Item | Value |
|---|---|
| Test files | add, filter, toNumber, plus AI suites for add and filter |
| Tests run | 124 (all passing) |
| CI | GitHub Actions, runs on every push and pull request to `main` |
| Tests for chunk, get, isEmpty, clamp, toFinite, ceil, capitalize | TODO (Issue 5) |

TODO: add the final numbers (tests total, passing, failing) and a screenshot of the Mochawesome report.

## 5.2 Bug findings

Bug reports are GitHub Issues made from the bug report template. Severity and priority levels are defined in the test plan.

| Id | File | Summary | Severity / Priority | Status | Issue |
|---|---|---|---|---|---|
| BUG-1 | `src/filter.js` | `filter` returns `[[]]` instead of `[]` when nothing matches, or for empty, null or undefined input (result array initialised as `[[]]`) | Major / P1 | Fixed in PR #21 (`bug/20`), retested | #20 |
| BUG-2 | `src/add.js` | `add` concatenates when an argument is a string (`add("5", "6")` is `"56"`), test plan expected `11`, and `add(4, "xyz")` is `"4xyz"`, not `NaN` | Minor / P3 | TODO (open, or closed as "works as designed") | TODO issue number |
| TODO | | Add every bug found with the tests for the remaining files | | | |

For BUG-1 the fix was a one-line change with a code comment, as the assignment requires. The assignment does not require fixing bugs, only reporting them.

TODO: in your own words, explain how the pipeline reacted (failing run with the bug, green run after the fix).

Impact on the store, from the reports:

- BUG-1 affects E2E-01 (search, filter, pagination): an empty search result would look like one empty item, so the "no results found" message could not be triggered by checking the list length.
- BUG-2 affects E2E-02 (cart): if a price or quantity reaches `add` as a string, the total is concatenated without any error. Values should be converted with `toNumber` first.

## 5.3 Coverage review

Quality gate in the test plan: at least 80 % statement coverage and 80 % branch coverage across the selected public files, `src/.internal/` excluded. Coverage is a measure of code run by the tests, not proof of correct behaviour.

Coverage when this file was written (`npm run coverage`):

| File | Statements | Branches | Tests |
|---|---|---|---|
| `add.js` | 100 % | 100 % | pre-planned + AI |
| `filter.js` | 100 % | 100 % | pre-planned + AI |
| `toNumber.js` | 100 % | 100 % | unit tests |
| `capitalize.js` | 0 % | 0 % | TODO (Issue 5) |
| `ceil.js` | 0 % | 0 % | TODO (Issue 5) |
| `chunk.js` | 0 % | 0 % | TODO (Issue 5) |
| `clamp.js` | 0 % | 0 % | TODO (Issue 5) |
| `get.js` | 0 % | 0 % | TODO (Issue 5) |
| `isEmpty.js` | 0 % | 0 % | TODO (Issue 5) |
| `toFinite.js` | 0 % | 0 % | TODO (Issue 5) |
| All selected files | 32.62 % | 82.05 % | TODO: re-run |

To answer in your own words:

- Is the 80 % gate met after Issue 5? Explain every file below 80 % and every uncovered line or branch.
- Why does 100 % coverage of `add` and `filter` not prove they are correct? (Use BUG-1: the original `filter` code was fully covered by the tests that failed, and `add` was covered while the string behaviour is questionable.)
- Was the library "fully tested"? Facts: 10 of 43 public files were selected, the rest are not tested and are not known to be correct. The selection was risk-based (impact times relevance), see the test plan.
- Which files outside the ten should be tested next? Think about the scenarios (e.g. `map`, `reduce`, `every`, `countBy`, `words`, `toString`, `isObject`).

## 5.4 Library quality and fit for the store

Selected files and the scenario they support (from the test plan):

| File | Scenario / use in the store | Finding so far |
|---|---|---|
| `filter` | E2E-01 search and filter results | BUG-1 (fixed) |
| `chunk` | E2E-01 pagination | TODO |
| `add` | E2E-02 cart total | BUG-2 (string concatenation) |
| `toNumber` | numeric input such as prices and price filters | TODO |
| `get` | reading nested product attributes | TODO |
| `isEmpty` | blank optional product fields | TODO |
| `clamp` | numeric bounds, e.g. price filter | TODO |
| `toFinite` | non-finite numeric values | TODO |
| `ceil` | upward rounding if the store requires it | TODO |
| `capitalize` | text formatting (first word upper case) | TODO |

Questions to answer in your own words:

- Is the library ready for production? Is it usable with the store? What conditions or fixes are needed? Base the answer on the bugs found, the share of the library tested, and the fact that the original developers and documentation are gone.
- The library contained a defect in `filter`, a core function for searching. What does that suggest about the untested files?
- Does the library handle the store's rules? (e.g. prices with two decimals: no function for it was selected, so the store has to validate it itself.)

## 5.5 Is the e-commerce application ready?

Facts: the front-end, REST back-end, payment service and sample data were not available. The three E2E scenarios were only planned, they were not executed. So none of the application's quality gates could be checked and nothing can be said about its production readiness from these tests.

Quality gates from the test plan (fill the status):

| Gate | Status |
|---|---|
| Entry: repository available, selected files present, Node installs, test command runs | TODO (met) |
| Exit: tests run for each selected file | TODO (after Issue 5) |
| Exit: results and defects documented | TODO |
| Exit: coverage collected with `src/.internal/` excluded | TODO (met) |
| Exit: CI run passes or remaining failures reported | TODO |
| 80 % statement and branch coverage on selected files | TODO |

## 5.6 Further testing needed

Take from the test plan section "Testing e-commerce store" and from what you learned. Examples to evaluate (keep only what you agree with):

- Integration tests between UI and REST back-end.
- The three E2E scenarios in a test environment (E2E-01, E2E-02, E2E-03).
- Missing optional product data, malformed prices, cart totals with two decimals, filter and pagination boundaries.
- Duplicate and invalid rows in file import, partial import failures.
- Payment: sandbox tests, payment errors and cancellation.
- Performance of search and pagination with large catalogues.
- Authorisation of producer functions, consistent validation in UI and back-end.
- Unit tests for the library files that were not selected.

TODO: choose and prioritise in your own words.
