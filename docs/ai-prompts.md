# AI-Assisted Development Log

**Project:** Advanced Puzzles  
**Course:** Advanced Programming, University of Pisa  
**Academic year:** 2026/2027  
**Track:** B09 - A Puzzle That Notices Contradictions

## Navigation

**[Next: P01 →](ai-prompts/P01-architecture.md)**

## Table of Contents

1. [Project information](#project-information)
2. [Development methodology](#development-methodology)
3. [Prompt records](#prompt-records)
   - [P01: Initial Architecture Analysis](ai-prompts/P01-architecture.md)
   - [P02: Initial Sudoku Core Logic Implementation](ai-prompts/P02-sudoku-logic.md)
4. [Verification summary](#verification-summary)
5. [Documentation conventions](#documentation-conventions)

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

## Verification Summary

- **P01:** Read-only architecture proposal manually reviewed; no implementation requested.
- **P02:** `npx vitest run` failed during suite initialization (`describe is not defined`), so **zero individual tests ran**. `npm run build` failed with **21 TypeScript errors**; `npm run lint` completed successfully. Logic and test-case defects were also identified manually.

## Documentation Conventions

Each prompt record preserves the submitted prompt, model response or a faithful summary, independent verification, evaluation, and next action. Raw generated code is retained in the repository's Git history when committed; this documentation does not claim unverified tests passed.

---

**[Back to top ↑](#ai-assisted-development-log) | [Next: P01 →](ai-prompts/P01-architecture.md)**
