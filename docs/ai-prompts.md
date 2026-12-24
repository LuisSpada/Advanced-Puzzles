# AI-Assisted Development Log

**Project:** Advanced Puzzles  
**Course:** Advanced Programming, University of Pisa  
**Academic year:** 2026/2027  
**Track:** B09 - A Puzzle That Notices Contradictions

**Navigation:** [Next: P01 →](ai-prompts/P01-architecture.md)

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
4. [Verification Summary](#verification-summary)
5. [Documentation Conventions](#documentation-conventions)

## Project Information

| Field | Value |
|---|---|
| Project | Advanced Puzzles |
| Course | Advanced Programming, University of Pisa |
| Academic year | 2026/2027 |
| Track | B09 - A Puzzle That Notices Contradictions |
| AI models used | Qwen3 4B (P01–P06); Qwen3 8B (P07–P09a.3); Devstral Small 2 24B (P09a.4–P09b) |
| AI runtime | Ollama (0.40.24 previously reported; exact later version not recorded) |
| Coding agent | OpenCode 1.19.6 initially; OpenCode 2.x in later P09 work (exact version not recorded) |
| Stack | React, TypeScript, Vite, Vitest, ESLint |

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
| P01 | 2026-12-19 | Initial architecture analysis | Partially accepted | [Read P01](ai-prompts/P01-architecture.md) |
| P02 | 2026-12-19 | Initial Sudoku logic and tests | Rejected pending corrections | [Read P02](ai-prompts/P02-sudoku-logic.md) |
| P03 | 2026-12-19 to 2026-12-21 | Correct logic and strengthen tests | Accepted after independent verification and manual intervention | [Read P03](ai-prompts/P03-logic-corrections.md) |
| P04 | 2026-12-21 | Independent foundation review | Completed; no concrete merge-blocking defect identified | [Read P04](ai-prompts/P04-foundation-review.md) |
| P05 | 2026-12-23 | Initial Sudoku board UI and corrections | Functional prototype; visual refinement required | [Read P05](ai-prompts/P05-sudoku-board-ui.md) |
| P06 | 2026-12-23 | UI styling and visual verification | Static UI accepted after manual corrections | [Read P06](ai-prompts/P06-sudoku-ui-styling.md) |
| P07 | 2026-12-23 | Qwen3 8B evaluation and interaction plan | Read-only review accepted; architecture revised | [Read P07](ai-prompts/P07-model-transition.md) |
| P08 | 2026-12-23 | Interactive Sudoku and corrections | Basic interaction accepted after manual fix | [Read P08](ai-prompts/P08-interactive-sudoku.md) |
| P09 | 2026-12-23 | Conflict-detection logic and local-model comparison | Logic accepted after tests and manual corrections; later merged per student report | [Read P09](ai-prompts/P09-sudoku-conflict-detection.md) |
| P09b | 2026-12-24 | Visual contradiction highlighting | Functionally accepted after build, tests, lint and student-reported browser check; not yet committed | [Read P09b](ai-prompts/P09b-visual-conflict-highlighting.md) |

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`); **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; lint passed.
- **P03:** After AI corrections and manual test-file replacement, **21/21 tests**, build and lint passed.
- **P04:** Initial incomplete reading; follow-up read logic and tests. No concrete defect identified; tests not rerun.
- **P05:** Static board created; repeated corrections to imports, keys and CSS. Build and lint passed after P05f; visual layout unfinished.
- **P06:** CSS initially regressed 3×3 boundaries; manual Copilot-assisted corrections. Build and lint passed; mobile unverified.
- **P07:** Qwen3 8B reported at 100% GPU and 40,960 context; read four files, no visible edits; plan required correction.
- **P08:** Qwen3 8B edits left hook-import TypeScript errors despite success claims. Manual fix restored build/lint; browser checks confirmed selection, digit input, Backspace and clue protection. Automated UI tests absent.
- **P09:** Qwen3 8B repeatedly failed to complete edits, including an approximately 32-minute attempt. Devstral Small 2 24B implemented the pure conflict helper and tests. After manual correction of three TypeScript assertions, student-run **41/41 Vitest**, build, lint and `git diff --check` passed. The student subsequently reported that the branch was merged through a PR; no PR URL or merge hash was supplied.
- **P09b:** Devstral first partially edited `App.tsx` before a timeout. `ollama ps` showed **20 GB**, **25% CPU / 75% GPU**, **65,536 context**. Work continued with a locally created 16K-context variant, then `App.tsx`, `SudokuBoard.tsx` and `SudokuBoard.css` were modified. Student-run **41/41 tests**, build, lint and `git diff --check` passed; Vite started at `http://localhost:5173/`. Student reported that the browser behavior worked. No automated UI tests or P09b commit/merge have been verified.

## Documentation Conventions

The assignment asks for **relevant AI prompts**, evidence of checking output, and what was accepted, corrected or rejected. P09 and P09b present **condensed prompts of approximately 20 lines each** for readability. These are faithful reconstructions of the technical tasks, requirements and constraints, **not verbatim original prompts**. Original OpenCode transcripts should be preserved or exported when available for academic inspection. Do not label reconstructed wording as exact historical text. Each record separately documents actual edits, errors, verification and acceptance decisions.

AI claims are distinguished from Git diffs, tests, build output, lint and manual browser checks. Passing logic tests does not establish UI behavior. Commit/merge claims are only as strong as the evidence recorded.

---

**[Back to top ↑](#ai-assisted-development-log) | [Next: P01 →](ai-prompts/P01-architecture.md)**
