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
   - [P01: Initial Architecture Analysis](ai-prompts/P01-architecture.md)
   - [P02: Initial Sudoku Core Logic Implementation](ai-prompts/P02-sudoku-logic.md)
   - [P03: Sudoku Logic Corrections](ai-prompts/P03-logic-corrections.md)
   - [P04: Independent Sudoku Foundation Review](ai-prompts/P04-foundation-review.md)
   - [P05: Initial Sudoku Board UI and Corrections](ai-prompts/P05-sudoku-board-ui.md)
   - [P06: Sudoku UI Styling and Visual Verification](ai-prompts/P06-sudoku-ui-styling.md)
4. [Verification Summary](#verification-summary)
5. [Documentation Conventions](#documentation-conventions)

## Project Information

| Field | Value |
|---|---|
| Project | Advanced Puzzles |
| Course | Advanced Programming, University of Pisa |
| Academic year | 2026/2027 |
| Track | B09 - A Puzzle That Notices Contradictions |
| Primary AI model | Qwen3 4B |
| AI runtime | Ollama 0.40.24 |
| Coding agent | OpenCode 1.19.6 |
| Stack | React, TypeScript, Vite, Vitest, ESLint |

## Development Methodology

The project uses a local AI model through Ollama and OpenCode. The student remains responsible for architectural decisions, verification, and acceptance of AI-generated code.

1. Define requirements and expected behavior.
2. Submit a focused prompt to the AI model.
3. Inspect the generated output.
4. Identify errors, omissions, and unnecessary complexity.
5. Accept, reject, or refine the proposed solution.
6. Verify implementations through automated tests and manual checks.
7. Document decisions and corrections.

## Prompt Records

| ID | Date | Task | Decision | Record |
|---|---|---|---|---|
| P01 | 2026-12-19 | Initial architecture analysis | Partially accepted | [Read P01](ai-prompts/P01-architecture.md) |
| P02 | 2026-12-19 | Initial Sudoku logic and tests | Rejected pending corrections | [Read P02](ai-prompts/P02-sudoku-logic.md) |
| P03 | 2026-12-19 to 2026-12-21 | Correct logic and strengthen tests | Accepted after independent verification and manual intervention | [Read P03](ai-prompts/P03-logic-corrections.md) |
| P04 | 2026-12-21 | Independent foundation review | Completed; no concrete merge-blocking defect identified | [Read P04](ai-prompts/P04-foundation-review.md) |
| P05 | 2026-12-23 | Initial Sudoku board UI and corrections | Functional prototype; visual refinement required | [Read P05](ai-prompts/P05-sudoku-board-ui.md) |
| P06 | 2026-12-23 | UI styling and visual verification | Static UI accepted after manual corrections | [Read P06](ai-prompts/P06-sudoku-ui-styling.md) |

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`); **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; `npm run lint` completed successfully.
- **P03:** After iterative AI corrections and a final manually supplied test-file replacement, **21/21 Vitest tests passed**, `npm run build` succeeded and `npm run lint` completed without reported errors.
- **P04:** Qwen initially read only `sudokuTypes.ts` and raised a broad-type concern. A follow-up visibly read `sudokuLogic.ts` and `sudokuLogic.test.ts`; no concrete correctness defect or merge blocker was identified. **P04 did not rerun tests.** The foundation was subsequently committed and pushed; the merge status is not established by this log.
- **P05:** Qwen created a presentational Sudoku board, but multiple iterations were needed for imports, React keys, CSS borders, and integration. A manual CSS correction was supplied. The latest user-run checks after P05f showed **build and lint passing**; the latest reported Sudoku test run during P05 showed **21/21 passing**. A browser screenshot confirmed the grid rendered, but showed unfinished layout and styling. **P05 has not been committed or accepted as finished UI.**

- **P06:** Qwen updated two CSS files, but the board remained offset and the 3×3 separators regressed. Manual Copilot-assisted corrections to `App.tsx`, `App.css`, `SudokuBoard.css`, and `index.css` produced a centered board with clear box boundaries in the supplied screenshot. The final user-run **build and lint passed**; mobile layout and interactivity remain unverified.

## Documentation Conventions

Each prompt record preserves submitted prompts and observed AI output or clearly labeled summaries, along with independent verification, evaluation, and next actions. Passing logic tests does not verify visual CSS layout. Claims of edits, tests, commits, or merges are made only when supported by actual output.

---

**[Back to top ↑](#ai-assisted-development-log) | [Next: P01 →](ai-prompts/P01-architecture.md)**
