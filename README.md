# tuni_comp_se_200_ci_assignment

[![CI](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/actions/workflows/ci.yml/badge.svg)](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/alpoaa/tuni_comp_se_200_ci_assignment/badge.svg?branch=main)](https://coveralls.io/github/alpoaa/tuni_comp_se_200_ci_assignment?branch=main)

Repository for the Tuni COMP.SE.200 Software Testing CI assignment (Group 17).
It contains unit tests for a JavaScript utility library that may be used in a food e-commerce store, a CI pipeline (GitHub Actions) and coverage reporting (Coveralls).

## Where to find things

| What | Where |
|---|---|
| Utility library under test | [src/](src) (`src/.internal/` is excluded from tests and coverage) |
| Unit tests (Mocha and Chai) | [tests/](tests) |
| CI workflow (GitHub Actions) | [.github/workflows/ci.yml](.github/workflows/ci.yml) |
| Dependency updates (Dependabot) | [.github/dependabot.yml](.github/dependabot.yml) |
| Bug report template | [.github/ISSUE_TEMPLATE/bug_report.md](.github/ISSUE_TEMPLATE/bug_report.md) |
| Test configuration | [.mocharc.json](.mocharc.json), [.c8rc.json](.c8rc.json), [package.json](package.json) |
| Branching, commit and pull request rules, test naming | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Notes on the AI-assisted tests | [docs/ai-assisted-testing.md](docs/ai-assisted-testing.md) |
| Test report boilerplate (one file per report section) | [docs/report/](docs/report) |
| Bug reports | [Bug issues view](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues/views/MDQ6VmlldzM3NjU5) (open and fixed), all [GitHub Issues](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues) |
| Coverage report | [Coveralls](https://coveralls.io/github/alpoaa/tuni_comp_se_200_ci_assignment?branch=main) |

### Test suites

| Test file | Content |
|---|---|
| [tests/add.test.js](tests/add.test.js), [tests/filter.test.js](tests/filter.test.js) | Pre-planned tests from the test plan (Appendix 4 and 5) |
| [tests/add.ai.test.js](tests/add.ai.test.js), [tests/filter.ai.test.js](tests/filter.ai.test.js) | AI-assisted tests |
| [tests/toNumber.test.js](tests/toNumber.test.js) | Unit tests for `toNumber` |

Tested files (from the test plan): `filter`, `add`, `chunk`, `toNumber`, `get`, `isEmpty`, `clamp`, `toFinite`, `ceil`, `capitalize`.

### Test report sections

| Section | File |
|---|---|
| 1. Cover page | [docs/report/01-cover-page.md](docs/report/01-cover-page.md) |
| 2. Definitions, acronyms and abbreviations | [docs/report/02-definitions.md](docs/report/02-definitions.md) |
| 3. Introduction | [docs/report/03-introduction.md](docs/report/03-introduction.md) |
| 4. Implementation of CI pipeline and tests | [docs/report/04-implementation-ci-and-tests.md](docs/report/04-implementation-ci-and-tests.md) |
| 5. Findings and conclusions | [docs/report/05-findings-and-conclusions.md](docs/report/05-findings-and-conclusions.md) |
| 6. AI and testing | [docs/report/06-ai-and-testing.md](docs/report/06-ai-and-testing.md) |
| 7. Feedback and learning reflection | [docs/report/07-feedback-and-reflection.md](docs/report/07-feedback-and-reflection.md) |
| 8. References | [docs/report/08-references.md](docs/report/08-references.md) |
| 9. Appendix | [docs/report/09-appendix.md](docs/report/09-appendix.md) |

## Quick start

Requires Node.js v25.9.0 and npm 11.12.1 (versions used by the team locally).

```bash
git clone git@github.com:alpoaa/tuni_comp_se_200_ci_assignment.git
cd tuni_comp_se_200_ci_assignment
npm ci
npm test                # run the tests
npm run test:report     # HTML test report: mochawesome-report/report.html
npm run coverage        # coverage: coverage/index.html and coverage/lcov.info
```

GitHub Actions runs the tests and uploads the coverage to Coveralls on every push and on pull requests to `main`, see [the workflow](.github/workflows/ci.yml).

## Dependabot

Dependabot is GitHub's dependency update bot. It checks the project's dependencies on a schedule and opens a pull request when a newer version is available. It is configured in [.github/dependabot.yml](.github/dependabot.yml):

- It checks npm packages (`package.json` and `package-lock.json`) and the GitHub Actions versions used in the workflow, once a week.
- It opens at most 5 pull requests per ecosystem at a time.
- The pull requests are named `dependabot/...` and are checked by the CI workflow like any other pull request.

How to use it:

1. Open the Dependabot pull request and read the release notes (major version bumps may break things).
2. Check that the CI run is green. If the tests fail, do not merge, and leave a comment or close the pull request.
3. The other team member approves, then squash merge as usual.
4. Pull the new `main` and run `npm ci` locally.

Dependabot must be enabled in the GitHub repository settings (Settings, Advanced Security, Dependabot).

## Authors

- Suvi Vehmaanperä
- Aleksi Aalto
