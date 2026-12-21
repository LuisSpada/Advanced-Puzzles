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

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`); **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; `npm run lint` completed successfully.
- **P03:** After iterative AI corrections and a final manually supplied test-file replacement, **21/21 Vitest tests passed**, `npm run build` succeeded and `npm run lint` completed without reported errors (latest user-run checks).
- **P04:** Qwen initially read only `sudokuTypes.ts` and raised a broad-type concern. A follow-up visibly read `sudokuLogic.ts` and `sudokuLogic.test.ts`; no concrete correctness defect or merge blocker was identified. **P04 did not rerun tests.** A final pre-merge verification is still required.

## Documentation Conventions

Each prompt record preserves the submitted prompt, model response or a faithful summary, independent verification, evaluation, and next action. Where outputs are summarized rather than quoted verbatim, they are labeled as summaries. Git history can preserve generated code once committed; no unverified commit, test result, or merge is claimed.

---

**[Back to top ↑](#ai-assisted-development-log) | [Next: P01 →](ai-prompts/P01-architecture.md)**
