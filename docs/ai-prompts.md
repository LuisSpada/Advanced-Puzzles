# AI-Assisted Development Log

**Project:** Advanced Puzzles  
**Course:** Advanced Programming, University of Pisa  
**Academic year:** 2026/2027  
**Track:** B09 - A Puzzle That Notices Contradictions

**Navigation:** [Next: P01 →](ai-prompts/P01.md)

## Table of Contents

1. [Project Information](#project-information)
2. [Development Methodology](#development-methodology)
3. [Prompt Records](#prompt-records)
   - [P01: Initial Architecture Analysis](ai-prompts/P01.md)
   - [P02: Initial Sudoku Core Logic Implementation](ai-prompts/P02.md)
   - [P03: Sudoku Logic Corrections](ai-prompts/P03.md)
   - [P04: Independent Sudoku Foundation Review](ai-prompts/P04.md)
   - [P05: Initial Sudoku Board UI and Corrections](ai-prompts/P05.md)
   - [P06: Sudoku UI Styling and Visual Verification](ai-prompts/P06.md)
   - [P07: Model Transition and Interactive Sudoku Planning](ai-prompts/P07.md)
   - [P08: Interactive Sudoku Implementation and Corrections](ai-prompts/P08.md)
   - [P09: Sudoku Conflict Detection, Model Comparison and Corrections](ai-prompts/P09.md)
   - [P09b: Visual Sudoku Contradiction Highlighting](ai-prompts/P09B.md)
   - [P10: Fixed Sudoku Puzzles, Selection and Reset](ai-prompts/P10.md)
   - [P11: Board Status Detection and React Verification](ai-prompts/P11.md)
   - [P12: Naked Single Hint Logic, Tests and Model Comparison](ai-prompts/P12.md)
   - [P13: Naked Single Hint Explanation in the UI](ai-prompts/P13.md)
   - [P14: Final Sudoku React UI Verification and Corrections](ai-prompts/P14.md)
4. [Verification Summary](#verification-summary)
5. [Documentation Conventions](#documentation-conventions)

## Project Information

| Field | Value |
|---|---|
| Project | Advanced Puzzles |
| Course | Advanced Programming, University of Pisa |
| Academic year | 2026/2027 |
| Track | B09 - A Puzzle That Notices Contradictions |
| AI models used | Qwen3 4B (P01–P06); Qwen3 8B (P07–P09a.3); Devstral Small 2 24B (P09a.4–P12 initial attempts); GPT-OSS 20B (P12b–P14 and styling trials) |
| AI runtime | Ollama 0.40.25 confirmed during P10–P11 |
| Coding agent | OpenCode 1.19.6 initially; OpenCode 2.6.7 confirmed during P10–P11 |
| P10 local model | `devstral-small-2-16k:latest`, 16,384-token context |
| P11 local model | `devstral-small-2-32k:latest`, 32,768-token context |
| P12 local models | `devstral-small-2-32k:latest`; `gpt-oss-20b-32k:latest` (32,768-token configured context) |
| P13–P14 local model | `gpt-oss-20b-32k:latest` |
| Stack | React, TypeScript, Vite, Vitest, ESLint, React Testing Library, jsdom |

## Development Methodology

The project uses local AI models through Ollama and OpenCode. The student remains responsible for architectural decisions, verification, and acceptance of AI-generated code.

1. Define requirements and expected behavior.
2. Submit a focused prompt to the AI model.
3. Inspect generated output and actual Git changes.
4. Identify errors, omissions, and unnecessary complexity.
5. Accept, reject, or refine the solution.
6. Verify through automated tests, compilation, linting, Git checks and manual browser checks where relevant.
7. Document decisions, failures, corrections and the evidence for acceptance.

## Prompt Records

| ID | Date | Task | Decision | Record |
|---|---|---|---|---|
| P01 | 2026-12-19 | Initial architecture analysis | Partially accepted | [Read P01](ai-prompts/P01.md) |
| P02 | 2026-12-19 | Initial Sudoku logic and tests | Rejected pending corrections | [Read P02](ai-prompts/P02.md) |
| P03 | 2026-12-19 to 2026-12-21 | Correct logic and strengthen tests | Accepted after independent verification and manual intervention | [Read P03](ai-prompts/P03.md) |
| P04 | 2026-12-21 | Independent foundation review | Completed; no concrete merge-blocking defect identified | [Read P04](ai-prompts/P04.md) |
| P05 | 2026-12-23 | Initial Sudoku board UI and corrections | Functional prototype; visual refinement required | [Read P05](ai-prompts/P05.md) |
| P06 | 2026-12-23 | UI styling and visual verification | Static UI accepted after manual corrections | [Read P06](ai-prompts/P06.md) |
| P07 | 2026-12-23 | Qwen3 8B evaluation and interaction plan | Read-only review accepted; architecture revised | [Read P07](ai-prompts/P07.md) |
| P08 | 2026-12-23 | Interactive Sudoku and corrections | Basic interaction accepted after manual fix | [Read P08](ai-prompts/P08.md) |
| P09 | 2026-12-23 | Conflict-detection logic and local-model comparison | Logic accepted after tests and manual corrections; subsequently merged via PR #3 (`fd4af7e`) | [Read P09](ai-prompts/P09.md) |
| P09b | 2026-12-24 | Visual contradiction highlighting | At the milestone, merge was student-reported; Git history later confirms PR #4 (`07c88a5`) | [Read P09b](ai-prompts/P09B.md) |
| P10 | Late December 2026 | Three fixed puzzles, puzzle selector and reset | Accepted after deterministic correction, 44 tests and manual browser checks; Git history confirms PR #5 (`89d3553`) | [Read P10](ai-prompts/P10.md) |
| P11 | Late December 2026 | Incomplete, contradiction and solved status; React test | Accepted after 48 tests, build/lint checks and a manual test correction; Git history confirms PR #6 (`ab571ca`) | [Read P11](ai-prompts/P11.md) |
| P12 | Late December 2026 | Naked Single hint logic, React UI, tests and styling evaluation | P12a/b merged via PR #7 (`7454f87`); hint UI follow-up is on the current feature branch (`4a7f9a1`) | [Read P12](ai-prompts/P12.md) |
| P13 | Late December 2026 | Explain Naked Single guarantee and limitation in the UI | Focused UI edit accepted after 59/59 tests, build and lint; committed locally as `5e0cf96`, not merged into `main` | [Read P13](ai-prompts/P13.md) |
| P14 | Late December 2026 | Focused React tests and correction of AI editing failures | Accepted after manual fixes and 64/64 tests, build, lint and whitespace checks; test commit `1920301` is local and not merged into `main` | [Read P14](ai-prompts/P14.md) |

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`); **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; lint passed.
- **P03:** After AI corrections and manual test-file replacement, **21/21 tests**, build and lint passed.
- **P04:** Initial incomplete reading; follow-up read logic and tests. No concrete defect identified; tests not rerun.
- **P05:** Static board created; repeated corrections to imports, keys and CSS. Build and lint passed after P05f; visual layout unfinished.
- **P06:** CSS initially regressed 3×3 boundaries; manual Copilot-assisted corrections. Build and lint passed; mobile unverified.
- **P07:** Qwen3 8B reported at 100% GPU and 40,960 context; read four files, no visible edits; plan required correction.
- **P08:** Qwen3 8B edits left hook-import TypeScript errors despite success claims. Manual fix restored build/lint; browser checks confirmed selection, digit input, Backspace and clue protection. Automated UI tests absent at this milestone.
- **P09:** Qwen3 8B repeatedly failed to complete edits, including an approximately 32-minute attempt. Devstral implemented the pure conflict helper and tests. After manual correction of three TypeScript assertions, **41/41 Vitest**, build, lint and `git diff --check` passed. The student reported the branch merged at the milestone; Git history later confirms PR #3 (`fd4af7e`).
- **P09b:** Devstral partially edited `App.tsx` before a timeout. Ollama showed **20 GB**, **25% CPU / 75% GPU**, **65,536 context**. Work continued with a 16K-context variant. **41/41 tests**, build, lint and `git diff --check` passed; browser behavior was reported working. The student reported the merge at the milestone; Git history later confirms PR #4 (`07c88a5`).
- **P10:** Devstral initially generated invalid Medium/Hard data. **3/3 new validation tests failed** while 41 existing tests passed. Deterministic backtracking correction yielded three puzzles with unique solutions. **44/44 tests**, build, lint and whitespace checks passed. Puzzle selection and reset worked in student-reported browser checks. Automated UI tests were not yet present. The merge was not supplied in the milestone record; Git history later confirms PR #5 (`89d3553`).
- **P11:** Devstral implemented `getBoardStatus()` and three logic tests, plus a React status display. The initial long agent turn created an unintended `test_getBoardStatus.js` and ended in a truncation error; that file was subsequently removed. A 32K Devstral variant completed the focused tests. `Incomplete` and `Contradiction` were manually confirmed in the browser; `Solved` was verified by a new React test using mocked solved puzzle data. Testing Library/jsdom dependencies were installed. The first React test passed Vitest but failed TypeScript due to `toBeInTheDocument` matcher typing. After a manual assertion change, student-run **48/48 Vitest tests**, TypeScript/Vite build, ESLint and `git diff --check` all passed. No merge was verified in the P11 record; Git history later confirms PR #6 (`ab571ca`).
- **P12:** Devstral added `getNakedSingleHint()`; a manual Copilot-assisted guard prevented hints on contradictory boards. Existing **48/48 tests**, build, lint and whitespace checks passed. A Devstral test attempt timed out after approximately 36 minutes, leaving only an unused import and causing build/lint errors. GPT-OSS 20B added eight tests in 83 seconds; two initially failed because test boards were contradictory (**54/56 passed**). A follow-up correction took 36.3 seconds. Unrelated formatting changes were manually removed while retaining the tests. Student-run **56/56 tests**, build, lint and `git diff --check` passed. LF/CRLF warnings were non-fatal. P12a/P12b were committed as `b305f90` and merged via PR #7 (`7454f87`). On `feature/sudoku-hint-ui`, GPT-OSS added Hint UI but initially removed `handleReset()`, causing 55/56 tests and build failure; later restored. Three React tests were added and corrected for matcher typing, selectors, exact hint text, nonmutation and solved-board preservation. Student-run **59/59 tests**, build, lint and whitespace checks passed. Manual browser checks confirmed Hint, Reset, puzzle switching and edits. GPT-OSS styling regressions were corrected with Copilot assistance to restore readable dark UI and compact controls. Final styling passed **59/59**, build, lint and whitespace checks. The hint UI follow-up is recorded in local commit `4a7f9a1`, which is not in `main`.
- **P13:** GPT-OSS 20B added a visible Naked Single explanation near Hint in `App.tsx` and `.hint-explanation` styling in `App.css`. The text describes local constraints and states that a hint does **not** prove global solvability. Only these two files were modified. Student-run **59/59 tests**, build, lint and whitespace checks passed. A dedicated UI assertion was added later in P14. The P13 code was subsequently committed locally as `5e0cf96`; it is not in `main`.
- **P14:** Initial broad GPT-OSS attempt removed approximately 100 lines from `App.test.tsx`, leaving no collected UI tests; student restored the file and **59/59** tests passed again. Incremental attempts added an incomplete-status test (**60/60**), contradiction/correction test after fixing nested structure (**61/61**), fixed-clue protection (**62/62**), Reset after further nested-test and parse-error corrections (**63/63**), and a manually completed Naked Single explanation test (**64/64**). Several OpenCode edits falsely claimed success or introduced malformed braces; student/Copilot-assisted manual corrections were documented. Final student-run **64/64 Vitest** (52 logic, 3 puzzles, 9 React), build, lint and `git diff --check` passed. The UI tests were subsequently committed locally as `1920301`; the commit is not in `main`.

## Documentation Conventions

The assignment asks for relevant AI prompts, evidence of checking output, and what was accepted, corrected or rejected. P09–P12 and most P14 subprompt records present **condensed reconstructions** preserving key technical requirements and constraints for readability; they are **not verbatim original prompts**. P13 reproduces the submitted prompt from the recorded conversation. Preserve or export original OpenCode transcripts when available. Do not label reconstructed wording as exact historical text.

AI claims are distinguished from Git diffs, tests, build output, lint and manual browser checks. Passing logic tests does not establish UI behavior. Claims about commits and merges are recorded only when reported or verified. Milestone status describes what was known **at that stage**, not necessarily the project's final state.

---

**[Back to top ↑](#ai-assisted-development-log) | [Next: P01 →](ai-prompts/P01.md)**
