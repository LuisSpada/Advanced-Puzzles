# P05 - Initial Sudoku Board UI and Corrections

**[← Previous: P04](P04-foundation-review.md) | [Prompt index](../ai-prompts.md)**

**Date:** 2026-12-23 (session date)  
**Project:** Advanced Puzzles  
**Branch:** `feature/sudoku-ui` (as specified in the prompts; no branch output included in this record)  
**Model:** Qwen3 4B  
**Runtime / agent:** Ollama / OpenCode  
**Mode:** Build  
**Objective:** Create and display the first presentational Sudoku board, then correct AI-generated implementation and styling defects.

## Starting Point

The Sudoku foundation already provided a `SudokuBoard` TypeScript type and `validateBoard()` / `isSolved()` logic, with 21 previously passing Vitest tests. The initial UI task was intentionally limited to a static board, with no input, hints, or game state.

## P05 - Create the Presentational Board

### Submitted prompt

```text
You are continuing development of Advanced Puzzles,
a university Advanced Programming project.

Technology:
- React
- TypeScript
- Vite
- Vitest
- ESLint

Current branch:
feature/sudoku-ui

The Sudoku validation foundation is already implemented
and tested.

TASK:
Create the first visual Sudoku board component.

FIRST:
Use your tools to inspect the existing project structure
and Sudoku types.

FILES YOU MAY CREATE:
1. src/components/SudokuBoard.tsx
2. src/components/SudokuBoard.css

REQUIREMENTS:

1. Create a React component that displays a 9x9 Sudoku grid.
2. Accept a SudokuBoard as a prop.
3. Display numbers 1-9 in their corresponding cells.
4. Display empty cells (0) without a number.
5. Visually separate the nine 3x3 boxes.
6. Use simple, clean, responsive CSS.
7. Keep the component presentational.
8. Do not implement user input yet.
9. Do not implement game state or hints.
10. Do not modify Sudoku validation logic.

CONSTRAINTS:

- Create ONLY the two specified files.
- Do not modify App.tsx yet.
- Do not modify existing files.
- Do not install dependencies.
- Do not introduce UI libraries.
- Do not commit or push.
- Keep the implementation minimal and readable.

IMPORTANT:
Actually use your file creation tools.
Do not claim files were created unless the tools succeeded.

After implementation:
1. List the created files.
2. Explain the component props.
3. Explain how the 3x3 box borders work.
4. Report any errors honestly.
```

### Observed output and verification

OpenCode displayed `Wrote` operations for both `SudokuBoard.css` and `SudokuBoard.tsx`. The component nested nine `.sudoku-row` elements inside a board grid configured with nine columns, used an unused `import React from 'react'`, and had no CSS import. The `nth-child` selectors operated on row wrappers rather than individual cells.

User-run results:

- `npm run build`: **failed**, TS6133 (unused `React` import).
- `npm run lint`: passed.
- `npx vitest run`: **21/21 logic tests passed**.
- `git status --short`: showed untracked `src/components/`.

**Decision:** Reject initial component pending correction. Existing logic tests did not exercise this new UI.

## P05a - Fix Component Structure and Styling

### Submitted prompt (substantive wording)

```text
TASK: Correct the Sudoku board component created in P05.
FILES: src/components/SudokuBoard.tsx and src/components/SudokuBoard.css.

Remove the unused React import. Fix the 9x9 layout (flat 81-cell
grid or correct nested rows). Correct the 3x3 box borders with thin
ordinary lines, thicker lines after rows/columns 3 and 6, and an outer
border. Import the CSS. Import the existing SudokuBoard type from
src/games/sudoku/sudokuTypes.ts instead of redefining it.

Display 1-9, leave 0 empty, stay presentational and responsive.
Modify only the two specified files; no interactivity, dependencies,
commits or pushes. Actually use editing tools and report errors.
```

### Observed output and verification

Qwen wrote a flat grid in `SudokuBoard.tsx`, but used the incorrect import `./sudokuTypes` and keys derived from row contents and cell values, which could repeat. It claimed to have fixed CSS, but the visible operation only showed the TSX file being written.

Reading both files confirmed the CSS remained unchanged. `npm run build` failed with **three TypeScript errors**: TS2307 (missing module) and two TS7006 implicit-`any` errors.

**Decision:** Partial improvement only. The claim of CSS correction was not supported by file contents.

## P05b - Correct Import, Keys, and Grid Borders

### Submitted prompt (substantive wording)

```text
TASK: Fix the existing Sudoku board component.
Read both src/components/SudokuBoard.tsx and SudokuBoard.css.

Use this type import:
import type { SudokuBoard } from '../games/sudoku/sudokuTypes';

Use unique keys based on rowIndex and colIndex:
key={`${rowIndex}-${colIndex}`}

Use a flat nine-column grid with 81 square cells, visible outer border,
thin cell lines, and thick borders after rows and columns 3 and 6.
Remove incorrect nth-child selectors. Keep the component presentational.
Modify only the two component files. No dependencies, commits or pushes.
Actually edit both files and report tool outcomes.
```

### Observed output and verification

Qwen read and wrote both files. The import path and keys were corrected. The CSS still applied `nth-child(3n)`-style selectors incorrectly for box boundaries.

- `npm run build`: passed.
- `npm run lint`: passed.
- `npx vitest run`: **21/21 passed**.
- `Get-Content` confirmed the incorrect CSS remained.

**Decision:** TypeScript/React corrections accepted; CSS rejected.

## P05c - Isolate CSS Box Borders

### Submitted prompt (substantive wording)

```text
TASK: Fix ONLY src/components/SudokuBoard.css.
The board is a flat 9-column grid of 81 cells.
Keep square cells, thin ordinary borders and a visible outer border.
Add thick vertical lines after columns 3 and 6, and thick horizontal
lines after rows 3 and 6 (cells 19-27 and 46-54).
Remove the incorrect nth-child selectors.
Modify no other files, add no dependencies, and do not commit or push.
Actually edit the CSS and explain the selectors.
```

### Observed output and evaluation

Qwen wrote CSS using `nth-child(3n + 1)` for vertical lines and `nth-child(9n + 4)` / `nth-child(9n + 10)` for horizontal lines. These did not create full-width separators after rows 3 and 6. The explanation claimed the box borders were correct, but the selectors did not support that claim.

**Decision:** Reject CSS correction. A complete replacement CSS file was supplied manually with Copilot assistance, using column selectors `9n + 3` and `9n + 6` and ranges 19–27 and 46–54 for row separators. This manual intervention must not be attributed to Qwen.

## P05d - Render the Board in App.tsx

### Submitted prompt (substantive wording)

```text
TASK: Display the existing SudokuBoard component in Advanced Puzzles.
Read App.tsx and SudokuBoard.tsx first.
Modify ONLY src/App.tsx.
Import SudokuBoard from ./components/SudokuBoard.
Create a valid 9x9 example board using 0 for empty cells.
Show headings 'Advanced Puzzles' and 'Sudoku' and render the board.
Keep the page minimal. No interactivity, other file changes,
dependencies, commits or pushes. Actually edit and summarize.
```

### Observed output and verification

Qwen wrote `App.tsx` but retained the entire Vite starter page, added the Sudoku section at the bottom, and used a named import `{ SudokuBoard }` although the component was a default export.

- `npm run build`: **failed**, TS2614 (no named export `SudokuBoard`).
- `npm run lint`: passed.
- `npm run dev`: Vite started and served the development URL; this did not prove the page rendered correctly.

**Decision:** Reject until App cleanup and import correction.

## P05e - Remove Starter Page

### Submitted prompt (substantive wording)

```text
TASK: Replace the default Vite starter page with a minimal
Advanced Puzzles Sudoku page. Modify ONLY src/App.tsx.
Read App.tsx and SudokuBoard.tsx first.
Remove starter logos, counter, links, hero and unused imports/state.
Keep the example board. Import the default component using:
import SudokuBoard from './components/SudokuBoard';
Render 'Advanced Puzzles', 'Sudoku', and SudokuBoard.
No CSS or logic edits, dependencies, commits or pushes.
Actually edit the file and summarize.
```

### Observed output and verification

Qwen simplified `App.tsx` and used the default import, but the build still failed with **TS1485** because the component file used `SudokuBoard` as both an imported type name and a runtime component name under `verbatimModuleSyntax`. Lint passed.

**Decision:** App cleanup accepted; resolve the type-name conflict.

## P05f - Resolve Type Name Collision

### Submitted prompt (substantive wording)

```text
TASK: Fix TypeScript error TS1485 in src/components/SudokuBoard.tsx.
Alias the imported type:
import type {
  SudokuBoard as SudokuBoardData
} from '../games/sudoku/sudokuTypes';

Use SudokuBoardData for the board prop. Keep the React component named
SudokuBoard and export it as a default runtime value.
Modify ONLY SudokuBoard.tsx. Do not modify App.tsx, CSS or logic;
no dependencies, commits or pushes. Actually edit and summarize.
```

### Observed output and verification

Qwen wrote the TSX file using `SudokuBoardData` for the prop type and `export default SudokuBoard` for the component.

- `npm run build`: **passed**.
- `npm run lint`: **passed**.
- The latest explicitly reported Vitest run during P05 was **21/21 passed** (before this type-only correction).

**Decision:** Accept this TypeScript correction.

## Visual Review of the Prototype

A browser screenshot supplied after P05f showed a dark page with the headings **Advanced Puzzles** and **Sudoku**, and a visible nine-column, nine-row board with values 1–9 in the first row. The screenshot also showed the board positioned toward the left, oversized relative to the page, with uneven or low-contrast lines and substantial unused space.

**Decision:** Functional visual prototype, **not an accepted final design**. A separate P06 styling task is planned. The screenshot demonstrates rendering, not correctness of interactivity, responsiveness on mobile, or completion of the game.

## Overall Evaluation

**Status: Partially accepted; visual refinement pending.**

### Accepted

- Presentational component created and integrated into `App.tsx`.
- Flat grid with unique position-based keys.
- Correct type-only import alias and default component export.
- Build and lint passed at the latest reported verification.

### Remaining

- Improve centering, size, contrast, spacing and consistent box borders through visual QA.
- No interaction, puzzle selection, contradiction feedback or hints yet.
- No P05-specific UI test suite has been reported.
- No commit or push of P05 work is established by the available output.

## Lessons Learned

1. Tool-write confirmations do not establish visual correctness.
2. Build and lint checks catch TypeScript errors, but not CSS selector mistakes.
3. A small model can successfully generate UI files yet repeatedly miss precise layout requirements.
4. Human review and controlled manual correction remain important, especially for CSS.
5. A browser screenshot is necessary evidence for layout evaluation, but does not substitute for functional tests.

## Next Action

Proceed to **P06: Improve Sudoku UI Design**, then visually inspect the page and rerun build/lint. Document the actual outcome before committing UI work.

---

**[← Previous: P04](P04-foundation-review.md) | [Back to top ↑](#p05---initial-sudoku-board-ui-and-corrections) | [Prompt index](../ai-prompts.md) | [Next: P06 →](P06-sudoku-ui-styling.md)**
