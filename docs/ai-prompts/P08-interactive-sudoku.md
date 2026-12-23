# P08 - Interactive Sudoku Implementation and Corrections

**[← Previous: P07](P07-model-transition.md) | [Prompt index](../ai-prompts.md)**

**Date:** 2026-12-23  
**Project:** Advanced Puzzles  
**Branch:** `feature/sudoku-interactive`  
**Model:** Qwen3 8B  
**Runtime / agent:** Ollama / OpenCode  
**Mode:** Build  
**Objective:** Enable cell selection, numeric input, clearing and protection of fixed clues while keeping board updates immutable.

## P08 - Initial Implementation Prompt

```text
TASK: Implement basic interactive Sudoku input.

Project: Advanced Puzzles
Branch: feature/sudoku-interactive

Technology:
- React
- TypeScript
- Vite
- ESLint
- Vitest

FIRST:
Read the existing App.tsx and SudokuBoard.tsx files.

FILES YOU MAY MODIFY:
1. src/App.tsx
2. src/components/SudokuBoard.tsx
3. src/components/SudokuBoard.css

DO NOT MODIFY:
- src/games/sudoku/sudokuLogic.ts
- src/games/sudoku/sudokuTypes.ts
- Existing tests

ARCHITECTURE:

1. App.tsx owns the current Sudoku board state.
2. SudokuBoard.tsx is a controlled component.
3. SudokuBoard receives the board as a prop.
4. SudokuBoard sends cell changes to App.tsx
   through an onCellChange callback.
5. Do not maintain a second copy of the board
   inside SudokuBoard.

REQUIREMENTS:

1. Clicking a cell selects it.
2. The selected cell is visually highlighted.
3. Users can enter digits 1-9 using the keyboard.
4. Backspace or Delete clears the selected cell.
5. Zero represents an empty cell.
6. Board updates must be immutable.
7. Initial pre-filled numbers must not be editable.
8. Invalid keyboard input must be ignored.
9. Preserve the existing Sudoku grid and 3x3 borders.
10. Keep the UI responsive.

STATE MANAGEMENT:

- Use React useState in App.tsx for the board.
- Preserve the original puzzle separately so
  pre-filled cells can be identified.
- Use immutable updates when changing a cell.
- Do not introduce React Context or external
  state management libraries.

CONSTRAINTS:

- Modify ONLY the three permitted files.
- Do not modify Sudoku validation logic.
- Do not add hints or puzzle generation.
- Do not install dependencies.
- Do not commit or push.

IMPORTANT:

Actually edit the files using your tools.
Do not claim success unless the edits succeed.

After implementation:
1. List modified files.
2. Explain how cell selection works.
3. Explain how keyboard input works.
4. Explain how pre-filled cells are protected.
5. Report any limitations or errors honestly.
```

## Initial AI Output and Verification

OpenCode displayed edit operations for `src/components/SudokuBoard.tsx` and `src/App.tsx`. The model described local selected-cell state, `onKeyPress` handling for digits, a callback to App, and immutable board updates. It claimed CSS selection styling had been added, but the subsequent Git status showed only the two TSX files modified.

The model explicitly admitted that Backspace/Delete clearing was missing, despite being a requirement.

User-run checks:

- `npm run build`: **failed with 2 TS2686 errors** because both files used `React.useState` without importing `React`.
- `npm run lint`: passed.
- `npx vitest run`: **21/21 existing Sudoku logic tests passed**.
- `git status --short`: only `src/App.tsx` and `src/components/SudokuBoard.tsx` were modified.

**Decision:** Reject pending corrections. The passing logic tests did not verify UI interaction.

## P08a - Correct Interaction and React Hooks

### Submitted Prompt

```text
TASK: Correct the interactive Sudoku implementation.

Project: Advanced Puzzles
Branch: feature/sudoku-interactive

FIRST:
Read the current versions of:
- src/App.tsx
- src/components/SudokuBoard.tsx
- src/components/SudokuBoard.css

FILES YOU MAY MODIFY:
1. src/App.tsx
2. src/components/SudokuBoard.tsx
3. src/components/SudokuBoard.css

KNOWN PROBLEMS:

1. TypeScript errors TS2686:
   React.useState is used without importing React.
   Fix by importing useState from 'react'
   and using useState directly.

2. Backspace and Delete are not implemented.
   When a non-prefilled cell is selected:
   - Pressing Backspace clears it.
   - Pressing Delete clears it.
   - Clearing sets the value to 0.

3. Selected cell styling is missing.
   Add a .selected CSS class that visibly
   highlights the selected cell.

4. Keyboard input should use onKeyDown
   rather than onKeyPress.

5. Ensure that:
   - Digits 1-9 update the selected cell.
   - Other keys do not change the board.
   - Pre-filled cells cannot be edited.
   - Board updates remain immutable.

CONSTRAINTS:

- Modify ONLY the three permitted files.
- Do not modify Sudoku validation logic.
- Do not modify existing tests.
- Do not install dependencies.
- Do not commit or push.
- Preserve the existing Sudoku grid and styling.

IMPORTANT:
Actually use file editing tools.
Do not claim success unless edits succeed.

After editing:
1. Summarize the corrections.
2. Report any remaining limitations.
```

### Observed Outcome

- OpenCode reported `No changes to apply: oldString and newString are identical` for an attempted `App.tsx` edit.
- A `SudokuBoard.tsx` edit changed `onKeyPress` to `onKeyDown` and added Backspace/Delete handling.
- No successful CSS write was shown.
- Qwen's explanation asserted the React hooks import issue was fixed, but the subsequent build still failed with **the same two TS2686 errors**.
- Lint passed and **21/21 logic tests passed**.

**Decision:** Partial correction only; do not accept AI claims without compilation.

## P08b - Focused Hook Import Fix

### Submitted Prompt

```text
TASK: Fix two TypeScript compilation errors.

FILES:
1. src/App.tsx
2. src/components/SudokuBoard.tsx

Both files currently use React.useState without
importing React.

For EACH file:

1. Add this import:
import { useState } from 'react';

2. Replace React.useState with useState.

IMPORTANT:
- Actually read both files before editing.
- Modify ONLY these two files.
- Do not change any other code.
- Do not modify CSS.
- Do not install dependencies.
- Do not commit or push.

Use your editing tools and report any failures honestly.
```

### Observed Outcome

The model claimed both files had been corrected and that TS2686 was resolved. However, the actual build showed:

```text
src/App.tsx:19:29 - error TS2686: 'React' refers to a UMD global
src/components/SudokuBoard.tsx:5:43 - error TS2304: Cannot find name 'useState'
Found 2 errors.
```

This showed that one file still used `React.useState` and the other called `useState` without importing it. ESLint completed without errors.

**Decision:** Reject the model's success claim. Stop repeating this trivial edit and intervene manually.

## Manual Correction

With Copilot assistance, the student was instructed to add `import { useState } from 'react';` in both files and replace the remaining `React.useState` call with `useState`.

**Authorship:** This final fix was manual, not a successful Qwen3 8B correction.

## Final Verification

After the manual edit, the user reported:

- `npm run build`: **passed** (Vite 8.4.4 production build).
- `npm run lint`: **passed**.
- An attempt to start Vite initially encountered a `vite:command-lock` because another dev server was already running. A subsequent `npm run dev` started successfully at `http://localhost:5173/`.
- **Manual browser checks passed:** selecting an empty cell, typing `5`, clearing with Backspace, and attempting to edit a pre-filled number (which remained unchanged).

The latest `npx vitest run` during P08 was **21/21 passed**, before the final manual hook-import correction. No automated UI-interaction tests were reported, and Delete-key behavior was not separately confirmed in the final manual checklist.

## Evaluation

**Decision:** Accept a basic interactive Sudoku milestone after manual correction and browser verification; additional tests and features are required before considering the game complete.

### Confirmed

- Cell selection and digit input worked in the reported manual test.
- Backspace cleared an editable cell.
- Pre-filled values were protected in the reported manual test.
- Build and lint passed after the manual correction.

### Not Yet Verified or Implemented

- Automated React interaction tests (click, keyboard input, clearing, clue protection).
- Delete-key behavior as a separate manual check.
- Contradiction highlighting, completion feedback, predefined puzzle selection and hints.
- A fresh Vitest run after the final manual correction.
- Commit, push or merge of this interactive milestone.

## Model Comparison and Lessons Learned

Qwen3 8B read the requested files successfully in P07 and performed some useful edits in P08, but it still omitted explicit requirements and repeatedly overstated success on TypeScript fixes. These observations do **not** establish a general benchmark between 4B and 8B; they show that independent tool-output inspection and tests remain necessary even with the larger model.

## Next Action

Preserve P07/P08 documentation, inspect the final Git diff, add UI-interaction tests, and implement contradiction feedback in a separate bounded task. Commit only after verification.

---

**[← Previous: P07](P07-model-transition.md) | [Back to top ↑](#p08---interactive-sudoku-implementation-and-corrections) | [Prompt index](../ai-prompts.md) | [Next: P09 →](P09-sudoku-conflict-detection.md)**
