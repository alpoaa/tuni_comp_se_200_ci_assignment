# Contributing

## Environment

- Node.js v25.9.0 and npm 11.12.1 (versions used by the team locally)
- Install: `npm ci`
- Run tests: `npm test`
- Run coverage: `npm run coverage`

## Workflow

1. Every piece of work starts from a GitHub Issue.
2. Create a branch from an up-to-date `main`, named after the issue id:
   - Features, tests and tooling: `feat/<issue-id>`, e.g. `feat/1`
   - Bug reports and bug-related changes: `bug/<issue-id>`, e.g. `bug/10`
3. Commit and push to that branch only.
   - Every commit message starts with the branch name as a prefix, e.g. `feat/1 Fixed add.test.js to cover additions` or `bug/10 Added reproduction test for chunk`.
4. Open a pull request to `main`. The description must contain the closing keyword, e.g. `Closes #1`.
5. The other team member reviews the pull request. Merge only after approval and a passing CI run.
6. Merge with squash, so each issue becomes one commit on `main`. Start the squash commit title with the branch name too, e.g. `feat/1 Set up repository and local environment`.

## Rules

- No direct pushes to `main`. All changes go through pull requests.
- One branch and one pull request per issue.
- Do not commit secrets or tokens.
- Do not edit files in `src/` to make a test pass. If a source file is changed, add a code comment describing the change.
- `src/.internal/` is excluded from tests and coverage.

## Test conventions

- Test files are in `tests/` and named `<function>.test.js`.
- Suite names must show where the tests come from:
  - `<function> - Pre-planned tests (Appendix N)` for tests from the test plan
  - `<function> - AI-assisted tests` for AI-generated tests
  - `<function> - Additional unit tests` for all other tests
- Include the test case id (e.g. `TC-01`) in the test title for pre-planned tests.

## Branch protection (repository settings)

Settings -> Rules -> Rulesets -> New branch ruleset, target branch `main`:

- Restrict deletions
- Block force pushes
- Require a pull request before merging:
  - Required approvals: 1
  - Dismiss stale pull request approvals when new commits are pushed
  - Require approval of the most recent reviewable push
  - Require conversation resolution before merging
  - Allowed merge methods: squash
- Require status checks to pass (add the CI workflow once it exists, Issue 3)

Leave the bypass list empty so the rules also apply to the repository owner.

## Dependabot

Dependabot (`.github/dependabot.yml`) opens weekly pull requests for npm dependencies and GitHub Actions versions. Review them like any other pull request: CI must pass and the other team member approves. Dependabot branches are named `dependabot/...` and are an exception to the branch naming rule.
