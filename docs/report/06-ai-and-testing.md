# 6. AI and testing

Required by the assignment (this section is also the AI usage declaration for the university):

- Did you use AI as discussed in the test plan? If not, why not? Did you find other uses for AI after the implementation?
- If AI was used beyond the two required functions, describe how it was used (implementation and report), and the pros and cons. Say if your opinion changed since part 1.
- If AI was not used somewhere, reflect on the ideas from the plan: do you still agree?

Note: the feedback and learning reflection (file 07) must not use AI. Excessive AI-generated text in the report lowers the grade, so write the discussion yourselves.

## 6.1 AI usage declaration

Facts from the repository work (confirm and add anything else, such as the test plan in part 1 and any other AI tools):

- Tool: GitHub Copilot agent in VS Code (Claude Sonnet 5.5).
- Context given to the agent: the exercise definitions, the whole test plan, the plan's appendix images, the working rules and the GitHub Issues, one issue at a time.
- Used for:
  - Test environment: Mocha, c8, Mochawesome configuration and npm scripts.
  - CI workflow (`ci.yml`), Dependabot configuration, bug report template.
  - README and CONTRIBUTING files.
  - Implementation of the pre-planned tests for `add` and `filter` and checking the expected values against the source.
  - AI-assisted test suites for `add` and `filter` (separate agent runs without the test plan).
  - Drafts of the bug reports and the one-line fix for `filter` (BUG-1).
  - Boilerplate and structure for this report (`docs/report/`).
  - TODO: list other uses (Issue 5 tests, report text) and any other AI tool (e.g. ChatGPT in part 1).
- Not done with AI: TODO (e.g. the feedback and reflection section, the final text of the report).

Details of the AI-assisted test generation: [`../ai-assisted-testing.md`](../ai-assisted-testing.md).

## 6.2 Evaluation: pros and cons in this project

Questions to answer in your own words from what you experienced:

- What did the AI do well here? (e.g. fast configuration, many edge cases, found plan mistakes by checking the source)
- What went wrong or needed checking? (e.g. tests that mirror the implementation, tests of undocumented quirks, the plan's expected values for `add` were wrong and had to be checked against the code, the agent had seen the plan so the AI tests were produced in a separate run)
- Did you verify the AI's work? How? (running the tests, reading the source, temporarily re-introducing the `filter` bug to see whether the AI tests catch it)
- Risks: privacy of data given to the tool, hallucinations, over-trust, hidden work load in reviewing the output.
- Did the ideas in the plan (part 1, "AI and testing") hold? Did your opinion change? Which new uses did you find?

Draft (replace with your own text):

> TODO
