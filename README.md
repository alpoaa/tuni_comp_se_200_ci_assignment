# tuni_comp_se_200_ci_assignment

<!-- TODO (Issue 3): add the GitHub Actions and Coveralls badges here -->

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

## Test coverage

```bash
npm run coverage
```

`src/.internal/` is excluded from the coverage report.

## Tested files

`filter`, `add`, `chunk`, `toNumber`, `get`, `isEmpty`, `clamp`, `toFinite`, `ceil`, `capitalize`

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branching, pull request and test naming rules.

## Authors

- Suvi Vehmaanperä
- Aleksi Aalto
