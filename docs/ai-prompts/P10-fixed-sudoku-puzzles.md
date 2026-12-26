# P10 - Fixed Sudoku Puzzles, Selection and Reset

**[← Previous: P09b](P09b-visual-conflict-highlighting.md) | [Prompt index](../ai-prompts.md)**

**Date:** Late December 2026 (exact run dates not fully recorded)
**Project:** Advanced Puzzles
**Branch:** `feature/sudoku-fixed-puzzles`
**Model:** Devstral Small 2 24B (`devstral-small-2-16k:latest`)
**Runtime / agent:** Ollama 0.40.25 / OpenCode 2.6.7, Build
**Objective:** Meet the B09 requirement for a few fixed, playable Sudoku puzzles without introducing a generator; provide selection and reset while preserving clue protection and contradiction highlighting.

## Scope and Acceptance Criteria

- Three predefined starting boards with known solutions.
- Valid Sudoku grids; fixed clues agree with their solutions.
- Puzzle selection defaults to Easy and copies the selected starting board into React state.
- Reset restores the currently selected puzzle without mutating predefined data.
- Preserve existing input, clue protection and contradiction highlighting.
- No generator, rankings, multiplayer or new dependencies.

## Prompt Documentation Note

The prompts below are **condensed reconstructions of approximately 20 lines**, not verbatim transcripts. They preserve the principal instructions and constraints. The original OpenCode sessions should be retained or exported for academic inspection where available.

## P10a - Initial Fixed Puzzle Data Attempt

### Submitted prompt (condensed reconstruction)

```text
TASK: P10a - Implement Fixed Sudoku Puzzles
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-fixed-puzzles.
Read sudokuTypes.ts, sudokuLogic.ts and sudokuLogic.test.ts.
Create three predefined Sudoku puzzles.
Provide Easy, Medium and Hard labels.
Each puzzle has a 9x9 startingBoard and solution.
Fixed clues must match the solution.
Starting boards must pass validateBoard().
Solutions must pass isSolved().
Starting boards must remain incomplete.
Use 0 for empty cells.
Export data for future React integration.
Do not mutate predefined puzzle data.
Add tests for all three puzzles.
Do not claim uniqueness or difficulty without testing.
Modify only sudokuPuzzles.ts and sudokuPuzzles.test.ts.
Do not modify React, CSS or existing Sudoku logic.
Do not install dependencies; do not commit or push.
Execute edits, run tests/build/lint and report results.
```

### Observed outcome

Devstral read three files and created `src/games/sudoku/sudokuPuzzles.ts`, but did not create the test file. The session ran for over 12 minutes and ended with `Response still truncated after two output token limit continuations`. Git confirmed one untracked file. The Easy puzzle appeared consistent; Medium contained duplicate digits in its claimed solution and mismatched clues; Hard's claimed solution was also invalid.

**Decision:** Reject the generated dataset pending deterministic verification. Preserve the partial file and test the claims rather than trusting the model's description.

## P10a.1 - Validate AI-Generated Puzzle Data

### Submitted prompt (condensed reconstruction)

```text
TASK: P10a.1 - Create Sudoku Puzzle Validation Tests
Project: Advanced Puzzles; Build mode.
Read sudokuPuzzles.ts and sudokuLogic.ts.
Create sudokuPuzzles.test.ts.
Add exactly three Vitest tests.
Test 1: All starting boards pass validateBoard().
Test 2: All solutions pass isSolved().
Test 3: All nonzero fixed clues match solutions.
Iterate over exported sudokuPuzzles.
Use exact assertions.
Do not modify sudokuPuzzles.ts.
Do not fix invalid puzzle data yet.
Do not change Sudoku logic or existing tests.
Do not change React, CSS or documentation.
Do not install dependencies.
Do not commit or push.
Execute the file edit.
Run npx vitest run.
Report actual failing tests.
```

### Observed outcome and verification

Devstral created `sudokuPuzzles.test.ts`. The student independently ran Vitest: **41 existing tests passed; all 3 new tests failed**. Failures showed invalid starting boards, invalid solutions and a fixed clue `6` disagreeing with solution value `4`. TypeScript/Vite build and ESLint passed; `git diff --check` was clean. Since the files were untracked, `git diff --check` alone did not inspect their contents.

**Decision:** Accept the three tests as useful negative evidence. Reject the puzzle data.

## P10a.2 - Attempted AI Correction

### Submitted prompt (condensed reconstruction)

```text
TASK: P10a.2 - Correct Fixed Sudoku Puzzle Data
Project: Advanced Puzzles; Build mode.
Read sudokuPuzzles.ts and sudokuPuzzles.test.ts.
Three validation tests currently fail.
Preserve the valid Easy puzzle.
Correct Medium and Hard puzzle data.
Use known valid solutions, not invented solved grids.
Every fixed clue must match its solution.
Every starting board must be valid and incomplete.
Every solution must pass isSolved().
Keep three predefined puzzles.
Preserve the SudokuPuzzle data structure.
Do not modify the tests.
You may remove clues from a known valid solution.
Do not claim difficulty or uniqueness is proven.
Modify only sudokuPuzzles.ts.
Do not change UI, logic, tests or documentation.
Do not install dependencies; do not commit or push.
Run npx vitest run and report actual results.
```

### Observed outcome

Devstral read three files but after approximately **8 minutes 25 seconds** again ended with `Response still truncated after two output token limit continuations`. No successful correction was confirmed. The student independently reran the same **41 passed / 3 failed** tests, while build and lint remained green.

**Decision:** Stop asking the model to invent or repair Sudoku solutions through long agent turns.

## Runtime Diagnosis and Focused Tool Test

OpenCode **2.6.7** and Ollama **0.40.25** were confirmed. The custom Devstral model had `PARAMETER num_ctx 16384` and temperature `0.15`; the user also set Ollama's context to 16K. `ollama ps` during a short test showed **15 GB**, **95% GPU / 5% CPU** and **16,384 context**. A short read-only prompt completed successfully in **37.5 seconds**, finding all three puzzle names and their solution fields. This established that basic read/tool use worked, but did not isolate the cause of long-response truncation.

## Deterministic Data Correction (Copilot-Assisted, Not Devstral)

The student chose to correct the data with deterministic verification rather than further long Devstral attempts. A backtracking Sudoku solver was used to search for up to two solutions per starting board, checking each full solution against Sudoku rules and fixed clues.

- **Easy:** Kept the original 30-clue board and its valid solution.
- **Medium:** Replaced invalid data with a distinct 27-clue starting board derived from the valid Easy solution, checking uniqueness after clue removal.
- **Hard:** Kept the 21-clue starting board and replaced its invalid claimed solution with the solver-derived solution.
- All three were found to have **exactly one solution** by the capped backtracking search.

**Authorship:** The corrected puzzle data were generated and verified through a Copilot-assisted deterministic procedure, not a successful Devstral edit. Difficulty labels are descriptive only; the number of clues does not establish a formal difficulty rating.

### Independent verification

After replacing `sudokuPuzzles.ts`, the student ran:

```powershell
npx vitest run
npm run build
npm run lint
git diff --check
```

Results: **44/44 tests passed**, TypeScript/Vite build passed, ESLint passed, and whitespace check produced no errors.

## P10b - Puzzle Selection in React

### Submitted prompt (condensed reconstruction)

```text
TASK: P10b - Add Sudoku Puzzle Selection
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-fixed-puzzles.
Read App.tsx, sudokuPuzzles.ts and SudokuBoard.tsx.
Allow selecting among the three predefined puzzles.
Add a selector in App.tsx.
Default to the Easy puzzle.
Load the selected startingBoard on change.
Copy rows before placing the board into state.
Update the original clue reference on switching.
Preserve immutable board updates.
Preserve fixed-clue protection.
Preserve conflict highlighting and keyboard input.
Do not mutate the predefined puzzle data.
Modify only src/App.tsx.
Do not modify components, CSS, Sudoku logic or tests.
Do not install dependencies; do not commit or push.
Execute the edit.
Run build and lint; report actual results.
```

### Observed outcome and verification

Devstral added `sudokuPuzzles` import, a selected-puzzle index, a `<select>` control, and separate copies of the current board and original clue reference. Switching puzzles updates both. Student-run Git diff showed only `App.tsx` modified in addition to the two untracked P10 files. **44/44 tests**, build, lint and `git diff --check` passed.

The student manually verified **all seven selection scenarios**: Easy on load; Medium and Hard selection; fixed-clue protection; editable cells; clearing user entries when switching; and conflict highlighting.

**Decision:** Accept P10b after code and browser checks.

## P10c - Reset Current Puzzle

### Submitted prompt (condensed reconstruction)

```text
TASK: P10c - Add Sudoku Puzzle Reset
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-fixed-puzzles.
Read App.tsx and sudokuPuzzles.ts.
Add a button labeled "Reset Puzzle".
Reset the currently selected puzzle only.
Restore its original startingBoard.
Remove all user-entered values.
Keep the selected puzzle unchanged.
Preserve pre-filled clue protection.
Preserve conflict highlighting.
Use immutable board updates.
Never mutate predefined puzzle data.
Preserve the puzzle selector.
Preserve keyboard input functionality.
Modify only src/App.tsx.
Do not modify CSS, tests or Sudoku logic.
Do not install dependencies; do not commit or push.
Execute the edit and run build/lint.
Report actual results and errors.
```

### Observed outcome and verification

Devstral added a `handleReset()` handler that copies `sudokuPuzzles[currentPuzzleIndex].startingBoard` into board state, and a Reset button in `App.tsx`. The existing selected puzzle and clue-reference state remain unchanged. Student-run **44/44 tests**, TypeScript/Vite build, ESLint and `git diff --check` all passed. The student then confirmed **Reset works in the browser**. A detailed itemized reset checklist was not separately provided.

**Decision:** Accept the P10 functional milestone. Automated React UI tests are still missing.

## Evaluation and Limitations

**Accepted:** Three verified fixed puzzle datasets, puzzle selection and reset. Existing contradiction highlighting, keyboard interaction and clue protection remain in place according to the code review and browser checks.

**Corrected:** Invalid AI-generated Medium/Hard Sudoku data were replaced through deterministic verification, not by changing tests to pass.

**Rejected:** Devstral's unsupported initial claims of valid/unique puzzle solutions and its incomplete long correction attempt.

**Still open:** Automated UI interaction tests, formal difficulty assessment, and P11 status handling for legal-incomplete / contradiction / solved. No P10 commit, push, PR or merge has been verified.

## Next Action

Review the final Git status and staged diff, add this document to the prompt index, then commit and create a PR for `feature/sudoku-fixed-puzzles` after final checks. Continue with [P11 board-state feedback](../ai-prompts.md#prompt-records) on a separate branch after merge.

---

**[← Previous: P09b](P09b-visual-conflict-highlighting.md) | [Next: P11 →](P11-board-status.md) | [Back to top ↑](#p10---fixed-sudoku-puzzles-selection-and-reset) | [Prompt index](../ai-prompts.md)**
