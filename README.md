# tuni_comp_se_200_ci_assignment

[![CI](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/actions/workflows/ci.yml/badge.svg)](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/alpoaa/tuni_comp_se_200_ci_assignment/badge.svg?branch=main)](https://coveralls.io/github/alpoaa/tuni_comp_se_200_ci_assignment?branch=main)

Repository for the Tuni COMP.SE.200 Software Testing CI assignment (Group 17).
It contains unit tests for a JavaScript utility library that may be used in a food e-commerce store, a CI pipeline (GitHub Actions) and coverage reporting (Coveralls).

## Contents

- `src/` - the utility library under test (`src/.internal/` is excluded from tests and coverage)
- `tests/` - unit tests (Mocha and Chai)
- `.github/` - CI workflow and Dependabot configuration

## Requirements

- Node.js v25.9.0 and npm 11.12.1 (versions used by the team locally)

## Getting started

```bash
git clone git@github.com:alpoaa/tuni_comp_se_200_ci_assignment.git
cd tuni_comp_se_200_ci_assignment
npm ci
```

## Running the tests

```bash
npm test
```

An HTML report (`mochawesome-report/report.html`) is created with:

```bash
npm run test:report
```

## Test coverage

```bash
npm run coverage
```

`src/.internal/` is excluded from the coverage report. The HTML report is written to `coverage/index.html`.

## Continuous integration

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and on pull requests to `main`: it installs dependencies, runs the tests with coverage, uploads the coverage to Coveralls and stores the HTML reports as a build artifact. Reports are produced even when tests fail.

## Tested files

`filter`, `add`, `chunk`, `toNumber`, `get`, `isEmpty`, `clamp`, `toFinite`, `ceil`, `capitalize`

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branching, pull request and test naming rules.

## Authors

- Suvi Vehmaanperä
- Aleksi Aalto
