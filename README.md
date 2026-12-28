# Advanced Puzzles

**Advanced Puzzles** is a small, interactive Sudoku application developed for the **Advanced Programming** course at the University of Pisa (academic year 2026/2027), track **B09: A Puzzle That Notices Contradictions**.

The goal is to demonstrate a playable logic puzzle that distinguishes valid incomplete boards, contradictions, and solved boards. Development used AI assistance with independent verification.

## Features

- Interactive 9×9 Sudoku board with keyboard entry (1–9) and Backspace/Delete clearing.
- Protection of predefined clues.
- Three fixed puzzles: Easy, Medium, and Hard.
- Puzzle selection and reset.
- Detection and highlighting of duplicate digits in rows, columns, and 3×3 boxes.
- Board status feedback: **Incomplete**, **Contradictory**, or **Solved**.
- A deterministic **Naked Single** hint that displays a cell and suggested value without automatically filling it.
- Automated Sudoku logic, puzzle-data, and React UI tests.

No generator, ranking, or multiplayer features are included.

## Hint mechanism and its guarantee

For each empty cell, the Naked Single mechanism considers digits 1–9 and eliminates values already used in the same row, column, and 3×3 box. When only one candidate remains, it can suggest that value.

**What it proves:** the suggested digit is locally forced by the current Sudoku constraints. **What it does not prove:** that the entire board has a solution or is globally solvable. A board without detected duplicates can still be unsolvable. The application does not give a hint for a contradictory board or when no Naked Single is found.

## Getting started

### Requirements

- Node.js and npm

### Install and run

```bash
git clone https://github.com/LuisSpada/Advanced-Puzzles.git
cd Advanced-Puzzles
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173/`).

### Controls

| Action | Control |
|---|---|
| Select a cell | Click the cell |
| Enter a number | Press 1–9 |
| Clear an editable cell | Backspace or Delete |
| Choose a puzzle | Puzzle selector |
| Restart the current puzzle | Reset Puzzle |
| Request a hint | Hint |

## Testing and verification

```bash
npx vitest run
npm run build
npm run lint
```

The latest student-run verification reported:

| Check | Result |
|---|---|
| Sudoku logic tests | 52 passed |
| Fixed-puzzle tests | 3 passed |
| React UI tests | 9 passed |
| **Total** | **64 passed** |
| TypeScript/Vite build | Passed |
| ESLint | Passed |

These are recorded results, not a claim that the commands have been rerun after subsequent changes.

## Project structure

```text
src/
├── components/
│   ├── SudokuBoard.tsx
│   └── SudokuBoard.css
├── games/
│   └── sudoku/
│       ├── sudokuTypes.ts
│       ├── sudokuLogic.ts
│       ├── sudokuLogic.test.ts
│       ├── sudokuPuzzles.ts
│       └── sudokuPuzzles.test.ts
├── App.tsx
├── App.test.tsx
├── App.css
└── index.css

docs/
├── ai-prompts.md
└── ai-prompts/
    ├── P01.md
    ├── ...
    ├── P08.md
    ├── P09.md
    ├── P09B.md
    ├── ...
    ├── P13.md
    └── P14.md
```

- `App.tsx` owns board state, puzzle selection, reset, status, and hint UI.
- `SudokuBoard.tsx` renders the grid and handles cell interaction.
- `sudokuLogic.ts` contains pure validation, conflict detection, board status, and Naked Single logic.
- `sudokuPuzzles.ts` defines the fixed puzzles and their solutions.
- Test files verify logic, puzzle data, and selected UI behaviors.

## AI-assisted development

AI assistance was part of the assignment. The project used local models through **Ollama** and **OpenCode**, including Qwen3 4B, Qwen3 8B, Devstral Small 2 24B, and GPT-OSS 20B.

The student checked generated work using actual file diffs, automated tests, TypeScript builds, ESLint, and manual browser testing. Suggestions were accepted, corrected, or rejected based on evidence.

The separate university submission PDF **Original AI Prompts** contains 90 original user prompts from 38 OpenCode sessions.

See **[AI-Assisted Development Log](docs/ai-prompts.md)** for prompt records and verification decisions.

## Scope and limitations

This is a small academic demonstration, not a production Sudoku platform. It deliberately omits puzzle generation, rankings, multiplayer, a full Sudoku solver, and advanced hint strategies. Contradiction detection checks local rule violations; it does not establish global solvability of an incomplete board.

## Author

**Benjamin Luis Spada**
Advanced Programming, University of Pisa
Academic year 2026/2027
