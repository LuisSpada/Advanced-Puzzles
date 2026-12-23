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
   - P09: Sudoku Conflict Detection, Model Comparison and Verification
4. [Verification Summary](#verification-summary)
5. [Documentation Conventions](#documentation-conventions)

## Project Information

| Field | Value |
|---|---|
| Project | Advanced Puzzles |
| Course | Advanced Programming, University of Pisa |
| Academic year | 2026/2027 |
| Track | B09 - A Puzzle That Notices Contradictions |
| AI models used | Qwen3 4B (P01–P06); Qwen3 8B (P07–P09a.3); Devstral Small 2 24B (P09a.4–P09a.9) |
| AI runtime | Ollama (0.40.24 reported before P09; version during P09 not independently recorded) |
| Coding agent | OpenCode 1.19.6 (earlier work and initial P09); OpenCode 2.x (later P09, exact version not recorded) |
| Stack | React, TypeScript, Vite, Vitest, ESLint |

## Development Methodology

The project uses local AI models through Ollama and OpenCode. The student remains responsible for architectural decisions, verification, and acceptance of AI-generated code.

1. Define requirements and expected behavior.
2. Submit a focused prompt to the AI model.
3. Inspect the generated output and actual Git changes.
4. Identify errors, omissions, and unnecessary complexity.
5. Accept, reject, or refine the proposed solution.
6. Verify implementations through automated tests and manual checks.
7. Document decisions, tool failures, and manual corrections.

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
| P09 | 2026-12-23 | Sudoku conflict detection, local-model comparison, tests and corrections | Pure logic milestone accepted after independent verification; UI integration pending | [Read P09](ai-prompts/P09-sudoku-conflict-detection.md) |

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`); **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; `npm run lint` completed successfully.
- **P03:** After iterative AI corrections and a final manually supplied test-file replacement, **21/21 Vitest tests passed**, `npm run build` succeeded and `npm run lint` completed without reported errors.
- **P04:** Qwen initially read only `sudokuTypes.ts`; a follow-up read `sudokuLogic.ts` and `sudokuLogic.test.ts`. No concrete correctness defect was identified. P04 did not rerun tests.
- **P05:** Qwen created a static Sudoku board but required repeated corrections to imports, keys and CSS. Build and lint passed after P05f, while visual review showed unfinished layout.
- **P06:** Qwen's CSS changes regressed 3×3 boundaries. Manual Copilot-assisted corrections produced a centered board with clear separators. Final user-run build and lint passed; mobile layout remained unverified.
- **P07:** Qwen3 8B ran at **100% GPU**, with **40,960 tokens** allocated context in the reported `ollama ps`. It read all four requested files and made no visible edits. Its plan required architectural correction.
- **P08:** Initial and corrective 8B edits left TypeScript errors, despite AI claims of success. After a manual `useState` import correction, **build and lint passed**. The user manually verified cell selection, entering `5`, Backspace clearing, and protection of pre-filled clues. The latest logic test run during P08 was **21/21 passed**, before the final manual correction; automated UI interaction tests were not reported.
- **P09:** Qwen3 8B repeatedly failed to complete a bounded `getConflictingCells()` edit, including an approximately **32-minute** attempt after the OpenCode 2.x transition. Devstral Small 2 24B then successfully edited row and column conflict logic, added value and malformed-board checks, and added tests. The user independently confirmed **41/41 Vitest tests**, a successful **TypeScript/Vite build**, **ESLint without errors**, and a clean **`git diff --check`**, after manual correction of three TypeScript assertions in malformed-row tests. Only `sudokuLogic.ts` and `sudokuLogic.test.ts` were intended to change; no P09 commit, push, merge, or UI integration has been verified.

## Documentation Conventions

Each prompt record preserves submitted prompts where available and observed AI output or clearly labeled summaries, with independent verification and decisions. AI claims are distinguished from actual tool operations, build output, tests, and manual browser checks. Passing logic tests does not verify UI interactions. No unverified commit or merge is claimed.

---

**[Back to top ↑](#ai-assisted-development-log) | [Next: P01 →](ai-prompts/P01-architecture.md)**
