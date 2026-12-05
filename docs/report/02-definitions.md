# 2. Definitions, acronyms and abbreviations

Starting list, taken from the test plan and the repository. Remove terms you do not use in the final report and add any new ones.

| Term | Meaning |
|---|---|
| API | Application Programming Interface |
| CI | Continuous Integration |
| E2E | End-to-end testing |
| REST | Representational State Transfer |
| SUT | System Under Test |
| UI | User interface, the application front-end |
| Unit test | A test of one function or other small component in isolation |
| Utility library | The provided JavaScript library in the repository's `src/` directory |
| `.internal` | Hidden directory in the library (`src/.internal/`), assumed to work and excluded from tests and coverage |
| Mocha | JavaScript test framework used to run the tests |
| Chai | Assertion library used to check results |
| c8 | Tool that measures code coverage |
| lcov | Coverage report file format (`coverage/lcov.info`) sent to Coveralls |
| Coveralls | Web service that stores and shows coverage reports |
| Mochawesome | Mocha reporter that creates an HTML test report |
| GitHub Actions | GitHub's CI service, runs the workflow in `.github/workflows/ci.yml` |
| Oracle | The source of the expected result of a test (e.g. source code, JSDoc, test plan) |
| TC-nn | Test case id from the test plan (Appendix 4 and 5) |
| Severity / Priority | Impact of a defect / how soon it should be handled (levels in the test plan) |
| AI-assisted tests | Tests generated with an AI tool and kept in separate suites |

TODO: add any other terms used in the report text (e.g. quality gate, statement coverage, branch coverage).
