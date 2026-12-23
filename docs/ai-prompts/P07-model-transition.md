# P07 - Model Transition and Interactive Sudoku Planning

**[← Previous: P06](P06-sudoku-ui-styling.md) | [Prompt index](../ai-prompts.md) | [Next: P08 →](P08-interactive-sudoku.md)**

**Date:** 2026-12-23  
**Project:** Advanced Puzzles  
**Branch:** `feature/sudoku-interactive`  
**Model:** Qwen3 8B (transition from Qwen3 4B)  
**Runtime / agent:** Ollama / OpenCode  
**Mode:** Plan  
**Objective:** Evaluate the larger local model and propose a minimal plan for interactive Sudoku without editing files.

## Motivation for the Model Change

Qwen3 4B helped establish Sudoku validation and a static UI, but required repeated correction prompts for TypeScript imports, file-editing operations and CSS selectors. Some responses claimed changes had succeeded when the repository showed otherwise. The student chose to try Qwen3 8B rather than assume that more prompting with 4B would be productive. This is a pragmatic development decision, not proof that the larger model is generally better.

## Environment Check

The user ran `ollama ps`, reporting:

```text
NAME        SIZE    PROCESSOR   CONTEXT
qwen3:8b    11 GB   100% GPU    40960
```

This confirms that the 8B model was loaded fully on the GPU with 40,960 tokens of allocated context during that check. It does not establish speed or reliability for later tasks.

## Submitted Prompt

```text
You are assisting with Advanced Puzzles,
a university Advanced Programming project.

We are transitioning from Qwen3 4B to Qwen3 8B.

The previous model successfully implemented the
Sudoku foundation but frequently struggled with:
- Following file modification instructions.
- Correct TypeScript imports.
- CSS Grid and 3x3 box borders.
- Accurate reporting of completed changes.

Technology:
- React
- TypeScript
- Vite
- Vitest
- ESLint

Current branch:
feature/sudoku-interactive

TASK:

1. Use your tools to inspect:
   - src/App.tsx
   - src/components/SudokuBoard.tsx
   - src/games/sudoku/sudokuLogic.ts
   - src/games/sudoku/sudokuTypes.ts

2. Propose a minimal implementation plan for:
   - Selecting a Sudoku cell.
   - Entering numbers 1-9.
   - Clearing a cell.
   - Updating the displayed board.
   - Preventing accidental mutation of React state.

3. Identify which files should be modified.

4. Suggest automated tests for the interaction logic.

CONSTRAINTS:

- READ ONLY.
- Do not modify any files.
- Do not install dependencies.
- Do not run commands that modify files.
- Do not commit or push.
- Do not implement anything yet.
- Avoid unnecessary abstractions or dependencies.

OUTPUT:

Provide:
1. A concise implementation plan.
2. Files to modify.
3. Potential edge cases.
4. Suggested tests.

Do not claim to have inspected files unless
you actually used your reading tools.
```

## Observed Tool Use and AI Response

OpenCode displayed read operations for all four requested files:

```text
Read src\App.tsx
Read src\components\SudokuBoard.tsx
Read src\games\sudoku\sudokuLogic.ts
Read src\games\sudoku\sudokuTypes.ts
```

The model proposed:

- State for selected cells and values in `SudokuBoard.tsx`.
- `useState` in `App.tsx` to track the board.
- Immutable updates, validation and input checks.
- Tests simulating clicks, numeric input, clearing and immutability.
- Modifying `SudokuBoard.tsx`, `sudokuLogic.ts`, and `App.tsx`.

The model explicitly reported that it made no edits. No write operation appeared in the supplied output.

## Independent Evaluation

**Decision: Partially accept the plan; revise the architecture before implementation.**

### Accepted

- The model followed the read-only constraint and visibly read all four files.
- It identified relevant user interactions and edge cases.
- It recommended immutable state updates and interaction tests.

### Problems

1. The proposal blurred ownership of the board state by suggesting state in both `App.tsx` and `SudokuBoard.tsx`.
2. It suggested changing `sudokuLogic.ts`, even though the existing validation module was already tested and did not need React state handling.
3. It did not clearly separate fixed puzzle clues from editable cells.

### Revised Design Decision

- **`App.tsx` owns the board values** and handles immutable updates.
- **`SudokuBoard.tsx` displays the board** and sends changes through a callback. Local selection state is acceptable, but no second copy of board values.
- **`sudokuLogic.ts` remains unchanged** and framework-independent.
- Preserve the original puzzle to prevent editing pre-filled clues.

## Lessons Learned

A larger model can follow file-reading instructions correctly while still suggesting unnecessary architectural changes. Model quality must be assessed from verified behavior, not parameter count alone.

## Next Action

Use the revised architecture in [P08: Interactive Sudoku Implementation](P08-interactive-sudoku.md). Evaluate the actual edits and tests independently.

---

**[← Previous: P06](P06-sudoku-ui-styling.md) | [Back to top ↑](#p07---model-transition-and-interactive-sudoku-planning) | [Prompt index](../ai-prompts.md) | [Next: P08 →](P08-interactive-sudoku.md)**
