# 4. Implementation of CI pipeline and tests

Required by the assignment: document the implementation and any changes to the test plan, explain the GitHub Actions workflow and configuration, give instructions to run tests and coverage locally, and compare AI-assisted with self-designed suites.

## 4.1 Testing environment and tools

Facts (verify before submitting):

| Tool | Version | Purpose |
|---|---|---|
| Node.js | v25.9.0 locally, `node-version: 25` in CI | Runs tests (ES modules) |
| npm | 11.12.1 locally | Installs dependencies (`npm ci`) |
| Mocha | ^12.0.3 | Test framework |
| Chai | ^6.3.0 | Assertions (`expect`) |
| c8 | ^12.0.0 | Coverage |
| Mochawesome | ^8.1.1 | HTML test report |
| GitHub Actions | - | CI pipeline |
| Coveralls | - | Coverage reporting and badge |
| GitHub Issues | - | Bug tracking |
| Dependabot | - | Weekly dependency update pull requests |

TODO: explain in a sentence or two why each tool was chosen, and why tools from the test plan list that were not used (jest, jest-extended, testdouble, mocha-lcov-reporter) were left out. Mention nvm if you used it, the test plan lists it.

## 4.2 Repository structure and conventions

- Tests are in `tests/`, named `<function>.test.js`. AI-generated suites are in `<function>.ai.test.js`.
- Suite names show their origin: `<function> - Pre-planned tests (Appendix N)`, `<function> - AI-assisted tests`, and the unit tests of the remaining files.
- Work flow: one GitHub Issue per task, one branch per issue (`feat/<id>`, `bug/<id>`), pull request with `Closes #n`, review by the other member, squash merge. Direct pushes to `main` are blocked by a branch ruleset. Details: `CONTRIBUTING.md`.

TODO: describe how you split the work between the two members.

## 4.3 Configuration files

| File | What it does |
|---|---|
| `package.json` | Scripts: `npm test` (Mocha), `npm run test:report` (Mochawesome HTML), `npm run coverage` (c8 + Mocha) |
| `.mocharc.json` | Test spec: `tests/**/*.test.js` |
| `.c8rc.json` | Coverage for the ten selected files only, `src/.internal/**` excluded, `all: true` so untested files show 0 %, reporters `text`, `lcov`, `html` |
| `.github/workflows/ci.yml` | CI workflow |
| `.github/dependabot.yml` | Weekly updates for npm and GitHub Actions |
| `.github/ISSUE_TEMPLATE/bug_report.md` | Bug report template |

TODO: include the contents of the config files in the appendix (see `09-appendix.md`).

## 4.4 GitHub Actions workflow

Triggers: every push and every pull request to `main`. Job `test` on `ubuntu-latest`, steps:

1. Check out the repository (`actions/checkout`).
2. Set up Node.js 25 with npm cache (`actions/setup-node`).
3. Install dependencies with `npm ci` (exact versions from the lock file).
4. `npm run coverage`: runs all tests and measures coverage. The job fails if any test fails.
5. `npm run test:report`: creates the Mochawesome HTML report. Runs even if tests failed (`if: always()`).
6. Upload `coverage/lcov.info` to Coveralls (`coverallsapp/github-action`), authenticated with the built-in `GITHUB_TOKEN`, no secrets in the repository. Runs even if tests failed.
7. Upload `coverage/` and `mochawesome-report/` as the `test-reports` artifact. Runs even if tests failed.

Permissions are limited to `contents: read`.

TODO: write why each step exists (reasons are required by the assignment). Think about: why `npm ci` and not `npm install`, why reports are uploaded when tests fail, why the token is not stored in the repo.

Screenshots to add to the appendix:
- [ ] A green Actions run (after the `filter` fix).
- [ ] A red Actions run caused by the `filter` bug, if you have one (see the run history before PR #21).
- [ ] The Coveralls report and badge.

## 4.5 Running the tests locally

```bash
git clone git@github.com:alpoaa/tuni_comp_se_200_ci_assignment.git
cd tuni_comp_se_200_ci_assignment
npm ci
npm test                # run all tests
npm run test:report     # HTML report: mochawesome-report/report.html
npm run coverage        # coverage: console table + coverage/index.html, coverage/lcov.info
```

Single file: `npx mocha --no-config tests/add.test.js`. Only AI suites: `npx mocha --grep "AI-assisted"`.

## 4.6 Changes to the test plan

Verify each item and add others you remember:

- The plan says tests are in `test/`. The repository uses `tests/`.
- Mochawesome was added (not in the plan's tool list as a selected tool).
- Coverage is measured only for the ten selected files (`.c8rc.json`), so the figure matches the plan's 80 % goal for the selected files.
- Plan test cases TC-07 (`add("5", "6")`) and TC-11 (`add(4, "xyz")`) expected `11` and `NaN`. The library concatenates strings (`"56"`, `"4xyz"`). The implemented tests follow the actual behaviour and have a "Plan deviation" comment. See the `add` observation in `05-findings-and-conclusions.md` (section 5.2).
- The CI workflow runs on all pushes and pull requests to `main`, the plan said "pushes and pull requests".
- TODO: list other deviations (e.g. tests added for the remaining files, isolated tests with stubs, changes to the prioritised list).

## 4.7 Self-designed vs AI-assisted tests

Source notes with all details: [`../ai-assisted-testing.md`](../ai-assisted-testing.md). Summarise in your own words:

- How the pre-planned tests were designed (from the source code, JSDoc and the plan). Oracle used.
- How the AI tests were created: prompts, separate fresh agent runs, what the AI was allowed to read. Oracle used by the AI.
- Comparison: comprehensiveness, workload, understandability, usefulness, correctness. Use the table in the source notes (21 self-designed vs 87 AI tests, both 100 % coverage on `add` and `filter`, both detect the `filter` bug).
- Your own experience of the workload (time spent, difficulties). This must be your own observation.

Draft (replace with your own text):

> TODO
