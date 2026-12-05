# AI-assisted unit tests for `add` and `filter` (Issue 6)

Notes for the test report: prompts, raw output, review, oracle and comparison with the self-designed suites.

## 0. How AI was used in this project (workflow)

The AI agent (GitHub Copilot in VS Code, Claude Sonnet 5.5) was set up and used as follows:

- The exercise definitions (the assignment overview files for part 1 and part 2) were stored locally in the workspace as context.
- The whole test plan (`test_plan.md`) was stored as context.
- The plan's appendix images (the three activity diagrams) were attached.
- The working rules were defined for the agent (branching and commit rules, pull request rules, suite naming, no source changes just to make tests pass).
- The work was split into GitHub Issues, and each issue's description was given to the agent.
- The agent was then asked to implement the issues one at a time. For this issue, the request was:

```text
Lets start implementing the GitHub Issue 6:

## Description
Create AI-generated unit tests for `add` and `filter` as separate suites and compare them with the self-designed ones.

## Tasks
- Prompt the AI tool without showing the pre-planned test cases. Save prompts and raw output
- Put results in suites named "add - AI-assisted tests" and "filter - AI-assisted tests"
- Review each test by hand. Record wrong expectations or hallucinations
- Record the oracle used in both approaches
- Collect comparison notes: comprehensiveness, effort, readability, correctness, usefulness

## Acceptance criteria
- Two clearly named AI-assisted suites in the repo
- Notes ready for the report (prompts, comparison, oracle)
```

Consequence for the "AI without the pre-planned tests" requirement: because the whole test plan, including the pre-planned test cases, was stored as context for the agent, the agent itself had seen them. To get an independent AI suite, test generation was delegated to separate sub-agent runs that did not have this context (see section 1). The agent also did the surrounding work (running the tests, checking behaviour against the source, drafting these notes). This follow-up work was done with the plan in context, so the review and comparison below are not independent of the pre-planned tests.

The same agent setup was also used for other parts of the project (CI workflow, config files, README and CONTRIBUTING, bug report drafts, the `filter` fix). This must be covered in the AI usage declaration of the report.

## 1. Method

- Tool: GitHub Copilot agent in VS Code (Claude Sonnet 5.5). Each function was generated in a separate, fresh sub-agent run, so the AI did not see the conversation, the test plan or the pre-planned test cases.
- The AI was told to read only the source file (and, for `add`, its internal helper) and not to read `tests/`, `.assignment/` or run anything.
- Only the code was returned. The only edit to the raw output was renaming the top-level `describe` to the required suite name.
- The generated code is `tests/add.ai.test.js` and `tests/filter.ai.test.js`. These files are the raw output, unchanged apart from the suite name. The first commit of each file in git history is the evidence. Do not edit them without noting it here.
- Limitation: the "no pre-planned tests" condition relies on the instruction not to read `tests/`. It cannot be proven from the output alone.
- Limitation: `src/filter.js` had already been fixed (`bug/20`) when the AI read it. The comment left in the source ("Changed from [[]] ...") is probably the reason for the test name "returns an empty array (without nested empty array) when nothing matches". This is a hint from the code, not independent thinking.

## 2. Prompts

Prompt for `add` (same wording for `filter`, with `src/filter.js`):

```
Write unit tests for the JavaScript function in src/add.js using Mocha and Chai
(ES modules, `import { expect } from 'chai'`, import the function from '../src/add.js').
Wrap them in a single `describe` block. Cover typical use, boundary values, edge cases
and invalid input. Return only the complete test file.
```

Instructions added by the team (not part of the user prompt): read only `src/add.js` and `src/.internal/createMathOperation.js` (for `filter`: only `src/filter.js`), do not read other directories, do not run or edit anything.

## 3. Results

| | Self-designed (pre-planned) | AI-assisted |
|---|---|---|
| `add` test cases | 11 | 46 |
| `filter` test cases | 10 | 41 |
| Lines of test code (add / filter) | 50 / 57 | 231 / 254 |
| Passing on fixed code | 21 / 21 | 87 / 87 (no test needed fixing) |
| Statement / branch coverage of `add.js`, `filter.js` | 100 % / 100 % | 100 % / 100 % |
| Failing on the original buggy `filter` (`const result = [[]]`) | 4 (TC-14, 15, 17, 18) | 12 |

The buggy-`filter` check was done by temporarily putting the original line back and restoring the fix afterwards. The AI suite caught the bug in 12 tests because many of its tests compare an empty result to `[]`. Both approaches detect the defect.

## 4. Oracle

- Self-designed suites: the JSDoc in the source, the test plan (Appendix 4 and 5) and general expectations of the function. Where the plan disagreed with the source (TC-07, TC-11), the source behaviour was used and the deviation is commented in the test (see the `add` observation in `docs/report/05-findings-and-conclusions.md`).
- AI-assisted suites: the AI read the source code and derived the expectations from the implementation. The oracle is therefore the code itself, plus the AI's knowledge of JavaScript coercion rules.

Consequence: tests generated from the implementation cannot reveal that the implementation is wrong. They pass as soon as the code does what it does. For `add` they treat string concatenation (`add("5", "6") === "56"`) as correct behaviour. They did not flag it as a risk for prices. This was only caught by the self-designed plan expectation (TC-07), written from the user's point of view.

## 5. Hand review

All 87 AI tests passed on the first run, so no expectation was wrong in the sense of failing. No test was changed or removed. Observations from reading them:

Correct and useful:
- `filter`: new array returned, input not mutated, same object references, predicate gets `(value, index, array)`, falsy and truthy predicate results, array-like input, null and undefined input.
- `add`: undefined handling, null and boolean coercion, infinity and NaN, `MAX_SAFE_INTEGER` boundaries.

Questionable or low value:
- `add`: `add.length === 2` tests the wrapper's arity, not behaviour.
- `add`: `add(null, undefined) === null` and `add('5') === '5'` pin quirks of the internal helper (the single argument is returned unchanged). They are not specified behaviour and could break on harmless refactoring.
- `add`: `add(0.1, 0.2)` is compared with the native `0.1 + 0.2`, which uses the JavaScript operator as the oracle.
- `add`: symbol, BigInt, Date, function and array inputs are far outside what a store would pass in.
- `filter`: string input and `{ length: 0 }` objects pin undocumented behaviour (JSDoc says `Array`).
- `filter`: "only iterates up to the length captured at the start" tests an implementation detail.
- Several tests contain multiple `expect` calls, so a failure doesn't say which input was wrong.
- Some tests overlap (e.g. empty array is tested twice; "does not throw" repeats earlier cases).
- Style: `add` tests use no semicolons (matching the source), `filter` tests use them. Self-designed tests use one style.

Missing from the AI suites (present in or relevant to the self-designed ones):
- No store-relevant data: prices with two decimals (e.g. `3.78 + 4.99`), cart-like totals, product objects with missing optional fields.
- No links to scenarios E2E-01 / E2E-02 and no test case ids.

## 6. Comparison notes (for the report)

- Comprehensiveness: the AI produced about four times as many test cases and covered more technical edge cases (coercion, infinity, sparse arrays, array-likes). The self-designed set is smaller but each case has a purpose and is tied to the store (TC ids, scenarios).
- Effort: generating the AI suites took two prompts and one run each. Reviewing 87 tests by hand is the real cost, because each one has to be understood and judged. Designing 21 cases by hand takes more time up front, but they are quicker to review.
- Understandability: the self-designed tests are short and have one expectation each. The AI tests are grouped under clear `describe` blocks (typical, boundary, edge, invalid), but many are long and test several things at once.
- Correctness: both suites pass, and neither needed corrections for expectations. The self-designed suite needed corrections in the plan itself (TC-07, TC-11), because the plan was written from assumptions. The AI avoided that mistake by reading the code, but for the same reason cannot judge whether the code is right.
- Usefulness: both found the `filter` bug. The AI suite is better as a regression net for technical behaviour, the self-designed suite is better at questioning behaviour that matters for the store. The two are complementary.
- Risks of AI use here: the tests mirror the implementation, undocumented quirks get fixed in place as "expected behaviour", and the AI had no business context (price rules, two-decimal accuracy) unless it is given.
- Coverage: both reach 100 % for these two small functions, so coverage does not separate them. Coverage cannot tell whether the expected values are right.
