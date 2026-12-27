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
   - P01: Initial Architecture Analysis
   - P02: Initial Sudoku Core Logic Implementation
   - P03: Sudoku Logic Corrections
   - P04: Independent Sudoku Foundation Review
   - P05: Initial Sudoku Board UI and Corrections
   - P06: Sudoku UI Styling and Visual Verification
   - P07: Model Transition and Interactive Sudoku Planning
   - P08: Interactive Sudoku Implementation and Corrections
   - P09: Sudoku Conflict Detection, Model Comparison and Corrections
   - P09b: Visual Sudoku Contradiction Highlighting
   - P10: Fixed Sudoku Puzzles, Selection and Reset
   - P11: Board Status Detection and React Verification
   - [P12: Naked Single Hint Logic, Tests and Model Comparison](ai-prompts/P12.md)
4. [Verification Summary](#verification-summary)
5. [Documentation Conventions](#documentation-conventions)

## Project Information

| Field | Value |
|---|---|
| Project | Advanced Puzzles |
| Course | Advanced Programming, University of Pisa |
| Academic year | 2026/2027 |
| Track | B09 - A Puzzle That Notices Contradictions |
| AI models used | Qwen3 4B (P01–P06); Qwen3 8B (P07–P09a.3); Devstral Small 2 24B (P09a.4–P12 initial attempts); GPT-OSS 20B (P12b–P12d and UI styling trials); Microsoft Copilot (targeted corrections and styling) |
| AI runtime | Ollama 0.40.25 confirmed during P10–P11 |
| Coding agent | OpenCode 1.19.6 initially; OpenCode 2.6.7 confirmed during P10–P11 |
| P10 local model | `devstral-small-2-16k:latest`, 16,384-token context |
| P11 local model | `devstral-small-2-32k:latest`, 32,768-token context |
| P12 local models | `devstral-small-2-32k:latest`; `gpt-oss-20b-32k:latest` (32,768-token configured context) |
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
| P09 | 2026-12-23 | Conflict-detection logic and local-model comparison | Logic accepted after tests and manual corrections; merged per student report | [Read P09](ai-prompts/P09.md) |
| P09b | 2026-12-24 | Visual contradiction highlighting | Functionally accepted; merged per student report | [Read P09b](ai-prompts/P09B.md) |
| P10 | Late December 2026 | Three fixed puzzles, puzzle selector and reset | Accepted after deterministic correction, 44 tests and manual browser checks; PR status not independently verified | [Read P10](ai-prompts/P10.md) |
| P11 | Late December 2026 | Incomplete, contradiction and solved status; React test | Accepted after 48 tests, build/lint checks and a manual test correction; commit/PR pending in recorded evidence | [Read P11](ai-prompts/P11.md) |
| P12 | Late December 2026 | Naked Single hint logic, React UI, tests and styling evaluation | Hint logic, React integration and styling accepted after student verification (59/59 tests); PR pending | [Read P12](ai-prompts/P12.md) |

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`); **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; lint passed.
- **P03:** After AI corrections and manual test-file replacement, **21/21 tests**, build and lint passed.
- **P04:** Initial incomplete reading; follow-up read logic and tests. No concrete defect identified; tests not rerun.
- **P05:** Static board created; repeated corrections to imports, keys and CSS. Build and lint passed after P05f; visual layout unfinished.
- **P06:** CSS initially regressed 3×3 boundaries; manual Copilot-assisted corrections. Build and lint passed; mobile unverified.
- **P07:** Qwen3 8B reported at 100% GPU and 40,960 context; read four files, no visible edits; plan required correction.
- **P08:** Qwen3 8B edits left hook-import TypeScript errors despite success claims. Manual fix restored build/lint; browser checks confirmed selection, digit input, Backspace and clue protection. Automated UI tests absent.
- **P09:** Qwen3 8B repeatedly failed to complete edits, including an approximately 32-minute attempt. Devstral implemented the pure conflict helper and tests. After manual correction of three TypeScript assertions, **41/41 Vitest**, build, lint and `git diff --check` passed. Student reported the branch merged.
- **P09b:** Devstral partially edited `App.tsx` before a timeout. Ollama showed **20 GB**, **25% CPU / 75% GPU**, **65,536 context**. Work continued with a 16K-context variant. **41/41 tests**, build, lint and `git diff --check` passed; browser behavior was reported working. Student confirmed merge to `main`.
- **P10:** Devstral initially generated invalid Medium/Hard data. **3/3 new validation tests failed** while 41 existing tests passed. Deterministic backtracking correction yielded three puzzles with unique solutions. **44/44 tests**, build, lint and whitespace checks passed. Puzzle selection and reset worked in student-reported browser checks. Automated UI tests were not yet present. P10 merge status was not independently supplied.
- **P11:** Devstral implemented `getBoardStatus()` and three logic tests, plus a React status display. The initial long agent turn created an unintended `test_getBoardStatus.js` and ended in a truncation error; that file was subsequently removed. A 32K Devstral variant completed the focused tests. `Incomplete` and `Contradiction` were manually confirmed in the browser; `Solved` was verified by a new React test using mocked solved puzzle data. Testing Library/jsdom dependencies were installed. The first React test passed Vitest but failed TypeScript due to `toBeInTheDocument` matcher typing. After a manual assertion change, student-run **48/48 Vitest tests**, TypeScript/Vite build, ESLint and `git diff --check` all passed. No P11 commit, push or merge has been verified in the recorded evidence.
- **P12:** Devstral added `getNakedSingleHint()`; a manual Copilot-assisted guard prevented hints on contradictory boards. Existing **48/48 tests**, build, lint and whitespace checks passed. A Devstral attempt to add tests timed out after approximately 36 minutes, leaving only an unused import and causing build/lint errors. GPT-OSS 20B added eight tests in 83 seconds; two initially failed because its test boards were contradictory (**54/56 passed**). A follow-up correction took 36.3 seconds. Unrelated formatting changes were manually removed while retaining the tests. Student-run **56/56 tests**, build, lint and `git diff --check` passed. LF/CRLF conversion warnings were non-fatal. P12a/P12b were committed as `b305f90`, pushed, and subsequently reported merged by the student. On `feature/sudoku-hint-ui`, GPT-OSS implemented a Hint button but initially removed `handleReset()`, causing 55/56 tests to pass and a build failure; a later model iteration restored it. Three React tests were added; successive fixes addressed matcher typing, invalid selector lookup, exact hint assertion, nonmutation checking and preservation of the earlier solved-board test. Student-run **59/59 Vitest tests**, build, lint and `git diff --check` passed. The student manually verified Hint, Reset, puzzle switching and cell edits in the browser. GPT-OSS CSS iterations caused low contrast and layout regressions; Copilot-assisted CSS/JSX corrections restored a centered dark-gradient layout, readable numbers, compact horizontal controls and a smaller board. After final styling, student-run **59/59 tests**, build, lint and whitespace checks passed and the student reported the design looked good. The P12c/P12d branch commit and PR have not yet been verified.

## Documentation Conventions

The assignment asks for relevant AI prompts, evidence of checking output, and what was accepted, corrected or rejected. P09–P12 present **condensed reconstructions (about 20 lines)** preserving key technical requirements and constraints for readability; they are **not verbatim original prompts**. Preserve or export original OpenCode transcripts when available. Do not label reconstructed wording as exact historical text.

AI claims are distinguished from Git diffs, tests, build output, lint and manual browser checks. Passing logic tests does not establish UI behavior. Claims about commit and merge are recorded only when reported or verified.

---

**[Back to top](#ai-assisted-development-log) ↑ | [Next: P01 →](ai-prompts/P01.md)**
