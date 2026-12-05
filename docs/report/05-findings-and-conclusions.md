# 5. Findings and conclusions

Output of GitHub Issue 8 (coverage review and quality evaluation), based on the repository state when all ten selected files had tests (203 tests). It is a draft: rewrite it in your own words before copying it to the PDF, and re-check the numbers (`npm test`, `npm run coverage`, Coveralls, the Bug issues view) just before submitting.

## 5.1 Test results summary

| Test file | Suite | Tests |
|---|---|---|
| `add.test.js` | add - Pre-planned tests (Appendix 4) | 11 |
| `add.ai.test.js` | add - AI-assisted tests | 46 |
| `filter.test.js` | filter - Pre-planned tests (Appendix 5) | 10 |
| `filter.ai.test.js` | filter - AI-assisted tests | 41 |
| `chunk.test.js` | chunk - unit tests | 10 |
| `toNumber.test.js` | toNumber - unit tests | 16 |
| `get.test.js` | get - unit tests | 9 |
| `isEmpty.test.js` | isEmpty - unit tests | 21 |
| `clamp.test.js` | clamp - unit tests | 10 |
| `toFinite.test.js` | toFinite - unit tests | 12 |
| `ceil.test.js` | ceil - unit tests | 11 |
| `capitalize.test.js` | capitalize - unit tests | 6 |
| **Total** | | **203, all passing** |

- All ten selected files have tests. No test is skipped.
- 21 of the tests are the pre-planned ones (TC-01 to TC-21), 87 are AI-assisted, and 95 are the other unit tests.
- No test uses stubs or mocks: all tests call the real functions with their real dependencies. The isolated tests with stubs, which the assignment mentions as an optional bonus, were not done.
- CI: GitHub Actions runs on every push and pull request to `main` and sends the coverage to Coveralls. TODO: check that the latest run on `main` is green and take the screenshot.

## 5.2 Bug findings

Bug reports are GitHub Issues made from the bug report template. All bugs (open and fixed) are in the shared view [Bug issues](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues/views/MDQ6VmlldzM3NjU5). The view changes over time, so the table is the state when this file was written.

| Id | File | Defect | Severity / Priority | Fix and status | Issue |
|---|---|---|---|---|---|
| BUG-1 | `src/filter.js` | Returns `[[]]` instead of `[]` when nothing matches or the input is empty, null or undefined (result array initialised as `[[]]`) | Major / P1 | Fixed in PR #21, closed | [#20](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues/20) |
| BUG-2 | `src/chunk.js` | Overwrites previously created chunks: every chunk was written to `result[0]`, and the slice end could pass the array length, which produced `undefined` values, for example `chunk(["Oatmeal", "Bread", "Milk", "Juice"], 2)` gave `[["Milk", "Juice"], undefined]` | Major / P1 | Fixed in PR #27, closed | [#26](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues/26) |
| BUG-3 | `src/clamp.js` | Wrong bound checks: values inside the range and above the upper bound were replaced with the lower bound, for example `clamp(3, -5, 5)` gave `-5` and `clamp(10, -5, 5)` gave `-5` | Major / P1 | Fixed in PR #32, closed | [#31](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues/31) |

Observation, not filed as a bug: `add` concatenates when an argument is a string (`add("5", "6")` is `"56"`, `add(4, "xyz")` is `"4xyz"`). The test plan expected `11` and `NaN`, but the library behaves like the original lodash library, so it appears to be by design. The tests for TC-07 and TC-11 follow the actual behaviour and have a "Plan deviation" comment. It is a risk for the store: a price that reaches `add` as a string is concatenated without any error (E2E-02).

Facts for the discussion:

- Three of the ten selected files (30 %) had a defect in their core logic. All three were found by the unit tests, and all three are in functions that the scenarios use directly: search results (`filter`), pagination (`chunk`) and quantity or price limits (`clamp`).
- The assignment does not require fixing bugs. The three defects were fixed in the project (PRs #21, #27, #32), each fix has a code comment saying what was changed, and the tests were run again after each fix (203 passing). The `chunk.js` fix also changed the quote style and semicolons of the whole file (formatter), so the real change is smaller than the diff.
- No defects were reported for `toNumber`, `get`, `isEmpty`, `toFinite`, `ceil` and `capitalize`.
- Behaviour that is not a defect but needs care from the callers (from the tests): `ceil(undefined)` and `ceil("price")` return `NaN`, `toNumber` returns `NaN` for invalid strings, `add` concatenates strings.

Impact on the store, from the bug reports:

- BUG-1: an empty search or filter result looks like a list with one empty item, so the "no results found" message cannot rely on the list length (E2E-01).
- BUG-2: products of earlier pages disappear and `undefined` values appear in the pages, giving missing products, empty product cards and wrong page counts (pagination in E2E-01).
- BUG-3: valid quantities are replaced with the lower limit, so cart contents and totals could be wrong (E2E-02).

How the pipeline reacted: TODO (your own words: the failing run while `filter` was defective, the runs after the fixes, screenshots in Appendix B).

## 5.3 Coverage review

Gate in the test plan: at least 80 % statement and 80 % branch coverage across the selected files, `src/.internal/` excluded.

Result of `npm run coverage` (c8, same data that is sent to Coveralls):

| Scope | Statements | Branches | Functions | Lines |
|---|---|---|---|---|
| The ten selected files (each file) | 100 % | 100 % | 100 % | 100 % |
| All public files in `src/` (measured once with a temporary c8 configuration, not in the repository) | 55.7 % (811 / 1456) | 72.92 % (132 / 181) | 50 % (20 / 40) | 55.7 % (811 / 1456) |

Review and explanation of the gaps:

- **The gate is met** for the selected files: 100 % statements and branches on every one of the ten files, and there are no uncovered lines to explain in the selected files.
- **The figure only describes the ten files.** `.c8rc.json` includes only the selected files, so Coveralls shows 100 % of those, not of the library. Counting all 43 public files gives 55.7 % statements. That figure includes library files that run only because the selected functions call them (for example `slice` and `toInteger` through `chunk`). They are executed but not tested directly. The remaining files, 33 of the 43, were left out on purpose by the risk-based prioritisation in the test plan.
- **100 % does not prove correctness.** Defects in `filter`, `chunk` and `clamp` were found because the tests checked the returned values, not because lines were left uncovered. `add` is 100 % covered while its string behaviour is a risk.
- **Pre-planned and AI-assisted suites reach the same coverage** for `add` and `filter`, so coverage does not show which approach is better.
- **Files excluded by design:** `src/.internal/`, as required by the assignment.
- TODO: add the Coveralls screenshot and check that the Coveralls percentage matches the c8 table.

Was the library "fully tested"? No. The selected ten files are fully covered and tested, but 33 of the 43 public files are not tested and are not known to be correct.

## 5.4 Library quality and fit with the scenarios

| Scenario | Selected files used | Evidence | Fit |
|---|---|---|---|
| E2E-01 search, filter and paginate | `filter`, `chunk`, `get`, `isEmpty`, `toNumber`, `clamp` | `filter` and `chunk` had defects that broke empty results and pagination. Both are fixed and covered by tests. `get`, `isEmpty`, `toNumber` and `clamp` are tested and have no open defects. | Usable after the fixes |
| E2E-02 shopping cart and order | `add`, `toNumber`, `clamp`, `ceil`, `toFinite` | `add` sums numbers correctly but concatenates strings. `clamp` had a defect that would break quantity limits, now fixed. `ceil` and `toNumber` return `NaN` for invalid input. `0.1 + 0.2` gives `0.30000000000000004`, so totals need rounding to two decimals, which no selected function does. | Usable after the fixes if the store converts and validates values before calling the library and rounds the total itself |
| E2E-03 producer file import | `isEmpty`, `toNumber`, `capitalize` | The three are tested and no defects were found. None of the selected files detects duplicate products or validates a file. | Supports field checks only, the main import logic is not in the library |

Judgement of production readiness:

- **The library is not ready for production as it was delivered.** Three of the first ten files tested contained defects in core logic. That is a high share for a library with no documentation and with the original developers gone, and it suggests that the 33 untested files may contain defects too.
- **The ten selected functions are usable with the store after the fixes.** All have tests with 100 % coverage and no open bugs. The conditions are: the fixed versions are used, inputs from forms and files are converted and validated before they reach the library (strings, `NaN`, `undefined`), and totals are rounded to two decimals by the store.
- **Other functions should not be used before they are tested.**
- Our answer to "should the library be used with the E-Commerce application?": yes, for the ten tested functions with the conditions above, and no for the rest of the library until tested.

## 5.5 Is the e-commerce application ready? (what could not be verified)

The front-end, the REST back-end, the payment service and sample data were not available, and the three E2E scenarios were planned only. No quality gate of the application could be checked. The application is therefore **not judged**: these tests give no evidence that it passes or fails.

Gates from the test plan, for the testing of the library:

| Gate | Status |
|---|---|
| Entry: repository available, selected files present, Node installs, test command runs | Met |
| Exit: tests have been run for each selected file | Met (10 of 10) |
| Exit: results and defects documented | Met (results in 5.1, bug reports and the Bug issues view in 5.2) |
| Exit: coverage collected with `src/.internal/` excluded | Met |
| Exit: CI run passes or remaining failures are reported | TODO: check the latest run on `main`. No test fails locally |
| 80 % statement and branch coverage on the selected files | Met (100 %) |

What could not be verified, and why:

- Search, filter and pagination in the UI and back-end (no application).
- Cart totals, decimal precision, checkout validation, payment errors (no application, no payment sandbox).
- Producer file import: validation, duplicates, partial failures (no application).
- Authorisation of producer functions and validation in both UI and back-end (no application).
- Non-functional properties: performance, security, usability (no application).

## 5.6 Further testing needed

In priority order, with the reason:

1. **Integration tests between the UI and the REST back-end.** Search, filter and pagination (E2E-01), cart and order (E2E-02) and import (E2E-03) cross this boundary. Check that the UI and the back-end apply the same validation.
2. **The three E2E scenarios in a test environment**, including the alternative flows: empty results, invalid order details, payment failure, invalid or duplicate import rows, partial import failure. These would show whether the fixed functions are used correctly.
3. **Data-focused tests.** Missing optional product data, malformed or string prices (the `add` observation), `NaN` results (`ceil`, `toNumber`), two-decimal rounding of totals, filter and pagination boundaries (first page, last page, one product, many products).
4. **Performance tests.** Search and pagination with large catalogues and large import files, since `filter` and `chunk` process whole result lists.
5. **Security tests.** Producer functions only for authorised producers, input validation of search terms and uploaded files, payment only in the provider's sandbox with no real card data, no secrets in the repository.
6. **More unit tests for the library.** The 33 public files that were not selected, if the store starts to use them, and isolated tests with stubs for the selected functions to separate defects of a function from defects of its dependencies.
7. **Keep the unit tests in CI.** Every change runs the 203 tests and the coverage, so regressions in the fixed functions are caught.
