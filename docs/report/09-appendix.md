# 9. Appendix

Long lists, tables, printouts and screenshots. Refer to each appendix from the main text. Do not include source or test code files in the zip, the code is in GitHub.

## Appendix A: Test plan (part 1)

- [ ] Add the final test plan as an appendix (the PDF or its content). Source: `.assignment/test_plan.md` (not in the repository).

## Appendix B: CI pipeline and configuration

- [ ] `.github/workflows/ci.yml`
- [ ] `.mocharc.json`
- [ ] `.c8rc.json`
- [ ] `package.json` scripts
- [ ] `.github/dependabot.yml`
- [ ] Screenshot: green GitHub Actions run (workflow and test results)
- [ ] Screenshot: a failing run caused by the `filter` bug, if available
- [ ] Screenshot or link: Coveralls report and badge

## Appendix C: Test results

- [ ] Console output of `npm test` (or Mochawesome HTML screenshot)
- [ ] Coverage table from `npm run coverage` and the Coveralls per-file view
- [ ] List of test cases: pre-planned (TC-01 to TC-21), AI-assisted, others (table with file, suite, number of tests)

## Appendix D: Bug reports

Full text of every bug report, copied from GitHub Issues (or screenshots), with the link. Overview of all bugs (open and fixed): shared GitHub view [Bug issues](https://github.com/alpoaa/tuni_comp_se_200_ci_assignment/issues/views/MDQ6VmlldzM3NjU5).

- [ ] Screenshot of the Bug issues view (it changes over time, so take it just before submitting)
- [ ] BUG-1 `filter` returns `[[]]` (#20)
- [ ] BUG-2 `chunk` overwrites previously generated chunks (#26)
- [ ] BUG-3 `clamp` returns incorrect clamps (#31)
- [ ] Observation: `add` string concatenation (plan deviation, not filed as an issue)

## Appendix E: AI-assisted testing material

- [ ] Prompts (from `docs/ai-assisted-testing.md`)
- [ ] Comparison table and hand review notes
- [ ] Statement of what the AI was allowed to read

## Appendix F: Other

- [ ] Anything else referenced in the report (e.g. test plan deviations table)
