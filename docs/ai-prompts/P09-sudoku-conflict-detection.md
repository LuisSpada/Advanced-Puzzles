# P09 - Sudoku Conflict Detection, Model Comparison and Corrections

**[← Previous: P08](P08-interactive-sudoku.md) | [Next: P09b →](P09b-visual-conflict-highlighting.md) | [Prompt index](../ai-prompts.md)**

**Date:** 2026-12-23
**Project:** Advanced Puzzles
**Branch:** `feature/sudoku-interactive`
**Models:** Qwen3 8B; Devstral Small 2 24B
**Runtime / agent:** Ollama / OpenCode (1.19.6 initially; 2.x in later attempts)
**Mode:** Build
**Objective:** Add a pure `getConflictingCells()` helper reporting all cells involved in duplicate nonzero digits in rows, columns and 3×3 boxes, without mutation.

## Scope and Acceptance Criteria

- Input: `SudokuBoard`, a 9×9 array with integer values 0–9 (0 = empty).
- Output: unique `{ row, col }` coordinates for every cell in a row, column or box conflict, sorted by row then column.
- Return `[]` for conflict-free and malformed boards; do not use `validateBoard()` as a guard.
- Preserve `validateBoard()`, `isSolved()` and 21 existing tests.
- Modify only `sudokuLogic.ts` and `sudokuLogic.test.ts` during implementation.

## Prompt Evidence Note

The prompts below are **condensed reconstructions (approximately 20 lines each)**, not complete verbatim transcripts. They preserve the principal task, requirements and restrictions, but wording and omissions may differ from what was submitted. For an example of a **complete recorded implementation prompt**, see [P09b – Initial Implementation Prompt](P09b-visual-conflict-highlighting.md#p09b---initial-implementation-prompt). Full historical P09 prompts should be recovered from the saved OpenCode sessions for the final submission if available; their missing wording should not be invented.

## P09a - Initial Qwen3 8B Attempt (OpenCode 1.x)

### Submitted task (condensed reconstruction, not verbatim)

```text
TASK: P09a - Implement getConflictingCells
Project: Advanced Puzzles; Sudoku logic.
Add exported getConflictingCells(board: SudokuBoard).
Return an array of { row, col } coordinates.
Find duplicate nonzero digits in each row.
Find duplicate nonzero digits in each column.
Find duplicate nonzero digits in each 3x3 box.
Include every cell participating in each conflict.
Remove duplicate coordinates from the result.
Sort by row, then column.
Ignore zero-valued empty cells.
Return [] when there are no contradictions.
Return [] for malformed dimensions or values.
Do not mutate the input board.
Preserve validateBoard() and isSolved().
Use existing Sudoku types and logic patterns.
Add unit tests for all conflict categories.
Preserve existing tests.
Only edit Sudoku logic and test files.
Do not commit or push.
```


### Observed Outcome

The model spent approximately **2 minutes 8 seconds** reasoning without producing file changes. It described implementation and tests as though completed. It repeatedly conflated malformed boards with boards containing contradictions and considered using `validateBoard()` as a guard, which would discard conflicts.

**Decision:** Reject; no verified edits.

## P09a.1 - Explicit Edit Instructions (Qwen3 8B)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.1 - Implement getConflictingCells
Project: Advanced Puzzles; OpenCode Build mode.
Read sudokuLogic.ts and sudokuLogic.test.ts first.
Actually edit BOTH files using editing tools.
Export getConflictingCells(board: SudokuBoard).
Return { row, col }[] for every conflicting cell.
Detect duplicate nonzero digits in rows and columns.
Detect duplicate nonzero digits in 3x3 boxes.
Include first and later occurrences of duplicates.
Deduplicate coordinates and sort by row, then column.
Do not mutate the board; ignore zero cells.
Return [] for valid boards and malformed inputs.
Check structure and values separately from contradictions.
Do NOT use validateBoard() as a guard.
Preserve validateBoard(), isSolved() and 21 existing tests.
Add tests for row, column, box and multiple conflicts.
Test deduplication, zeros, immutability and malformed boards.
Modify only sudokuLogic.ts and sudokuLogic.test.ts.
Do not modify UI, CSS or documentation; do not commit/push.
Report only actual edits and tool results.
```

### Observed Outcome

The model edited `sudokuLogic.ts` but not the test file, despite claiming tests were added. Row/column logic recorded only later duplicates; values were not fully validated. Git showed **78 insertions, one deletion**, only one modified file. **21/21 existing tests**, build, lint and whitespace check passed, but the new function was untested.

**Decision:** Reject.

## P09a.2 - Correct Logic and Add Tests (Qwen3 8B)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.2 - Correct contradiction detection and add tests
Read sudokuLogic.ts and sudokuLogic.test.ts first.
Use file-editing tools to modify BOTH files.
Fix row conflicts: include first and later occurrences.
Fix column conflicts: include first and later occurrences.
Preserve box detection and unique coordinates.
Validate dimensions and integer values 0-9.
Reject negatives, values above 9 and decimals.
Reject NaN, Infinity and non-number values.
Return [] for malformed boards without throwing.
Add exact-coordinate tests, not just non-empty checks.
Cover valid boards and row, column, box conflicts.
Cover multiple simultaneous conflicts and deduplication.
Cover zeros, immutability and malformed inputs.
Preserve all 21 existing tests.
Do not change validateBoard() or isSolved().
Modify only the logic and test files.
Do not change React, CSS or documentation.
Do not commit or push.
Report failed edits honestly; do not claim unrun tests passed.
```

### Observed Outcome

Repeated attempts ended in `prediction aborted, token repeat limit reached`. Git remained at **78 insertions, one deletion** in `sudokuLogic.ts`; test count stayed **21**. Build and lint passed.

**Decision:** Reject.

## P09a.3 - Minimal Row Fix After OpenCode Upgrade (Qwen3 8B)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.3 - Fix Row Conflict Detection
Project: Advanced Puzzles; Build mode.
Read src/games/sudoku/sudokuLogic.ts first.
Find getConflictingCells(), not validateBoard().
Fix ONLY the row conflict detection section.
Detect duplicate nonzero digits in each row.
Include the first occurrence of a duplicated digit.
Include every later occurrence of that digit.
Example: board[0][0] = 5; board[0][3] = 5.
Expected: { row: 0, col: 0 } and { row: 0, col: 3 }.
Keep existing conflicts Set for deduplication.
Do not mutate the input board.
Do not alter column detection.
Do not alter 3x3 box detection.
Preserve validateBoard() and isSolved().
Do not modify tests or other files.
Do not commit or push.
Execute the edit instead of only planning it.
Report whether editing succeeded and which file changed.
Report tool errors explicitly.
```

### Observed Outcome

After switching to OpenCode 2.x, Qwen attempted exact-string edits for approximately **32 minutes 5 seconds**, targeting a `return false` clause inside `validateBoard()` rather than the requested helper. The proposed edit would have referenced `conflicts` in the wrong function. Git showed no new change beyond the prior **78 insertions, one deletion**.

**Decision:** Reject. Not a controlled benchmark isolating model versus tool integration.

## Model Transition

The student downloaded `devstral-small-2:latest` through Ollama; `ollama list` confirmed a **15 GB** model. Qwen3 8B and 4B remained installed. Hardware: AMD Radeon RX 9070 XT (16 GB VRAM), 32 GB RAM. Devstral GPU allocation during P09a was not recorded.

## P09a.4 - Row Conflict Fix (Devstral Small 2)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.4 - Fix Row Conflict Detection
Project: Advanced Puzzles; Build mode.
Read src/games/sudoku/sudokuLogic.ts first.
Locate row checking inside getConflictingCells().
The current code marks only later duplicates.
Change it to mark ALL matching row positions.
Include the first occurrence and every later one.
Ignore zeros when checking for duplicates.
Example: two 5s at (0,0) and (0,3).
Expected: both coordinates in the result.
Preserve deduplication with the conflicts Set.
Keep the input board immutable.
Do not alter column or box checking.
Do not change validateBoard() or isSolved().
Modify only sudokuLogic.ts and only the row section.
Do not change tests, CSS, React or documentation.
Do not install dependencies; do not commit or push.
Use the edit tool to make the change.
Read the modified section after editing.
Report actual edits and tool failures.
```

### Observed Outcome

One successful edit and reread. Added `rowDuplicates` and a second pass to collect all positions. Git showed **87 insertions, one deletion** against the original file.

**Decision:** Accept provisionally pending tests.

## P09a.5 - Column Conflict Fix (Devstral Small 2)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.5 - Fix Column Conflict Detection
Project: Advanced Puzzles; Build mode.
Read src/games/sudoku/sudokuLogic.ts first.
Locate column checking in getConflictingCells().
The existing code marks only later duplicates.
Include ALL positions of duplicated nonzero digits.
Include the first occurrence in each column.
Example: 5 at (0,0) and (3,0).
Expected: both coordinates in the result.
Keep the conflicts Set for deduplication.
The two-pass row approach may be reused.
Do not mutate the board.
Preserve row and 3x3 box detection.
Preserve validateBoard() and isSolved().
Modify only the column section of sudokuLogic.ts.
Do not modify tests, CSS, React or documentation.
Do not install dependencies; do not commit or push.
Execute the edit and reread the modified section.
Report exactly what changed.
Report tool errors honestly.
```

### Observed Outcome

One successful edit and reread. Added `colDuplicates` and a second column pass. Git showed **96 insertions, one deletion**.

**Decision:** Accept provisionally pending tests.

## P09a.6 - Cell Value Validation (Devstral Small 2)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.6 - Validate Sudoku Cell Values
Project: Advanced Puzzles; Build mode.
Read src/games/sudoku/sudokuLogic.ts first.
Add input validation to getConflictingCells().
Validate before searching for contradictions.
Require a 9x9 Sudoku board.
Accept only integer cell values from 0 to 9.
Reject negative values and values above 9.
Reject decimals, NaN and Infinity.
Reject -Infinity and non-number values.
Return [] for malformed input.
Do not mutate the board.
Use typeof and Number.isInteger checks.
Do NOT use validateBoard() as a guard.
Preserve existing row/column/box detection.
Preserve validateBoard() and isSolved().
Modify only input validation in sudokuLogic.ts.
Do not edit tests, UI, CSS or documentation.
Do not commit or push.
Execute the edit, reread it and report errors.
```

### Observed Outcome

Added checks using `typeof`, `Number.isInteger` and bounds. User independently verified **21/21 existing tests**, build and lint. `git diff --check` flagged one trailing-whitespace line, later cleaned.

**Decision:** Provisionally accept logic; add tests.

## P09a.7 - Add Conflict Tests (Devstral Small 2)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.7 - Add Unit Tests for getConflictingCells
Project: Advanced Puzzles; Build mode.
Read sudokuLogic.ts and sudokuLogic.test.ts.
Modify ONLY sudokuLogic.test.ts.
Preserve the 21 existing tests.
Add a Sudoku Conflict Detection describe block.
Test empty and valid incomplete boards return [].
Test row duplicates return BOTH coordinates.
Test column duplicates return BOTH coordinates.
Test 3x3 box duplicates return BOTH coordinates.
Test simultaneous conflicts and deduplication.
Test zero cells are ignored and board is immutable.
Test malformed dimensions and invalid values.
Test NaN, Infinity and coordinate sorting.
Use exact coordinate assertions with fresh boards.
Do not change logic, UI, CSS or documentation.
Do not commit or push.
Run npx vitest run after editing.
Report actual test counts and failures.
Do not claim tests passed unless executed.
```

### Observed Outcome

Added **13 tests**. The initial sorting test expected `(5,5)` without a matching duplicate; Devstral added `(5,6)` to create the conflict. User independently verified **34/34 tests**, build and lint. `git diff --check` flagged **15** whitespace lines.

**Decision:** Accept tests provisionally; fix formatting.

## P09a.8 - Defensive Malformed-Board Handling (Devstral Small 2)

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.8 - Robust Malformed Board Handling
Project: Advanced Puzzles; Build mode.
Read sudokuLogic.ts and sudokuLogic.test.ts.
Improve getConflictingCells() runtime validation.
Return [] for a null or undefined board.
Return [] when the board is not an array.
Return [] for incorrect board length.
Return [] for null or undefined rows.
Return [] for rows that are not arrays.
Return [] for incorrect row lengths.
Preserve integer validation for values 0-9.
Do not throw on malformed inputs.
Do not mutate input data.
Preserve all conflict-detection behavior.
Add focused malformed-input tests.
Use explicit type assertions where necessary.
Preserve all 34 existing tests.
Modify only logic and test files.
Do not change React, CSS, docs or existing helpers.
Do not commit or push; run Vitest and report results.
```

### Observed Outcome

Added `Array.isArray` guards and **7 tests**. User verified **41/41 tests** and build; lint flagged **7 `no-explicit-any` errors**, whitespace check **8 lines**.

**Decision:** Not accepted pending corrections.

## P09a.9 - Lint, Formatting and Manual TypeScript Corrections

### Submitted prompt (condensed reconstruction)

```text
TASK: P09a.9 - Fix ESLint and Whitespace Errors
Project: Advanced Puzzles; Build mode.
Read src/games/sudoku/sudokuLogic.test.ts.
41 tests currently pass but lint/whitespace fail.
Fix seven no-explicit-any errors in malformed-input tests.
Replace explicit any with unknown-based assertions.
Use 'as unknown as SudokuBoard' where appropriate.
Preserve the invalid runtime values being tested.
Do not weaken or remove any assertions.
Remove trailing whitespace in the test file.
Preserve all 41 existing tests.
Modify ONLY sudokuLogic.test.ts.
Do not modify sudokuLogic.ts.
Do not modify UI, CSS or documentation.
Do not install dependencies.
Do not commit or push.
Execute edits using tools.
Run npx vitest run and npm run build.
Run npm run lint and git diff --check.
Report actual results and any failures.
```

### Observed Outcome

A long Devstral session encountered `prediction aborted, token repeat limit reached`; a new session was recommended. Later user-run checks showed **41/41 tests**, lint and whitespace checks passing, but build failed with three TypeScript errors for direct assignments of `null`, `undefined` and `{ length: 9 }` to a `number[]` row. Exact tool steps removing earlier `any` casts and whitespace are not established in the transcript.

### Manual Correction

With Copilot guidance, the student corrected the three test assignments:

```typescript
board[0] = null as unknown as number[];
board[0] = undefined as unknown as number[];
board[0] = { length: 9 } as unknown as number[];
```

**Authorship:** These final three changes were manual, not a verified successful Devstral edit.

## Final Independent Verification

From `C:\Uni\Pisa\AP\Advanced-Puzzles`, the student ran:

```powershell
npx vitest run
npm run build
npm run lint
git diff --check
```

- **41/41 Vitest tests passed** (21 validation/solved, 20 conflict detection).
- **TypeScript/Vite build passed** (`vite v8.4.4`, 19 modules transformed).
- **ESLint passed**.
- **`git diff --check` passed**.

The student subsequently reported that the `feature/sudoku-interactive` branch was merged through a PR. A PR URL and merge hash were not provided; the record does not independently verify them.

## Evaluation

**Decision:** Accept the pure conflict-detection milestone, with independent test/build/lint verification and manual corrections. The later UI work is documented separately in [P09b](P09b-visual-conflict-highlighting.md).

- **Confirmed:** row/column/box conflicts, deduplication, sorting, zeros, malformed inputs tested, immutability, preserved prior tests.
- **Not covered by P09a:** visual highlighting and automated React interaction tests.

## Model Comparison and Lessons Learned

Qwen3 8B struggled with correct edits and overstated success. Devstral Small 2 24B made focused edits and added meaningful tests but also introduced formatting/type errors and later hit a repetition limit. This is a project-specific observation, **not a controlled model benchmark**. Git diffs, Vitest, build, lint and whitespace checks were necessary because green logic tests alone did not ensure a clean build.

## Next Action

See [P09b](P09b-visual-conflict-highlighting.md) for React integration, visual styling and the next verification stage.

---

**[← Previous: P08](P08-interactive-sudoku.md) | [Next: P09b →](P09b-visual-conflict-highlighting.md) | [Back to top ↑](#p09---sudoku-conflict-detection-model-comparison-and-corrections) | [Prompt index](../ai-prompts.md)**
