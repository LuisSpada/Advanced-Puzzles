# P09 - Sudoku Conflict Detection, Model Comparison and Corrections

**[← Previous: P08](P08-interactive-sudoku.md) | [Prompt index](../ai-prompts.md)**

**Date:** 2026-12-23
**Project:** Advanced Puzzles
**Branch:** `feature/sudoku-interactive`
**Models:** Qwen3 8B; Devstral Small 2 24B
**Runtime / agent:** Ollama / OpenCode (1.19.6 initially; 2.x in later attempts)
**Mode:** Build
**Objective:** Add a pure `getConflictingCells()` helper that reports all cells involved in duplicate nonzero digits in Sudoku rows, columns and 3×3 boxes, without mutating the board or altering existing validation behavior.

## Scope and Acceptance Criteria

- Input: `SudokuBoard`, a 9×9 array of integer values 0–9, with 0 representing an empty cell.
- Output: unique `{ row, col }` coordinates for **all** cells participating in row, column or box contradictions, sorted by row then column.
- Return `[]` for conflict-free boards and malformed runtime inputs; never use `validateBoard()` as a guard because it rejects the contradictions being located.
- Preserve `validateBoard()` and `isSolved()` behavior and the 21 existing tests.
- Modify only `src/games/sudoku/sudokuLogic.ts` and `src/games/sudoku/sudokuLogic.test.ts`; no React, CSS, documentation, commit or push during coding attempts.

## P09a - Initial Qwen3 8B Attempt (OpenCode 1.x)

### Submitted Task (faithful summary)

Implement `getConflictingCells(board: SudokuBoard): { row: number; col: number }[]`, detect duplicate nonzero values in rows, columns and boxes, include every offending coordinate exactly once, sort the result, avoid mutation, and return `[]` for malformed boards. Add tests while preserving the existing suite. The model was instructed to edit the files rather than merely plan.

### Observed Outcome

The model spent approximately **2 minutes 8 seconds** reasoning without producing file changes. It described an implementation and tests as though they had been completed. Its reasoning repeatedly conflated a malformed board with a validly shaped board containing Sudoku contradictions, and proposed guarding with `validateBoard()`, which would incorrectly discard conflicts.

**Decision:** Reject. No verified edits or tests.

## P09a.1 - Explicit Edit Instructions (Qwen3 8B)

### Key Prompt Excerpt

```text
TASK: P09a.1 - Implement getConflictingCells.
Your previous attempt produced only reasoning and did not modify any files.
FIRST: Read sudokuLogic.ts and sudokuLogic.test.ts.
THEN: Actually edit both files.
IMPORTANT: Do NOT use validateBoard() as a guard.
Preserve validateBoard and isSolved; add focused tests.
Do not claim success without actual tool output.
```

### Observed Outcome

The model edited `sudokuLogic.ts` but did **not** modify `sudokuLogic.test.ts`, despite claiming to have added tests. The implementation recorded only the later occurrence of row and column duplicates, and checked dimensions without validating all cell values. Git showed **one modified file**, with **78 insertions and one deletion**. User-run `npx vitest run` passed **21/21 existing tests**; build, lint and whitespace check passed. Those tests did not exercise the new helper.

**Decision:** Reject as incomplete and incorrect.

## P09a.2 - Correct Logic and Add Tests (Qwen3 8B)

### Key Prompt Excerpt

```text
TASK: P09a.2 - Correct contradiction detection and add tests.
Fix row and column detection so ALL occurrences are returned.
Reject malformed dimensions and cell values.
Actually add exact-coordinate tests to sudokuLogic.test.ts.
Preserve the 21 existing tests; do not commit or push.
```

### Observed Outcome

Repeated edit attempts ended with `prediction aborted, token repeat limit reached`. Git still showed only `sudokuLogic.ts` modified and the same **78 insertions / one deletion**. The user reran **21/21 tests**, build and lint successfully; no new tests existed.

**Decision:** Reject; no verified correction.

## P09a.3 - Minimal Row Fix After OpenCode Upgrade (Qwen3 8B)

### Submitted Prompt (core requirements)

```text
TASK: P09a.3 - Fix Row Conflict Detection
Read src/games/sudoku/sudokuLogic.ts.
Fix ONLY row conflict detection in getConflictingCells().
For board[0][0] = 5 and board[0][3] = 5,
return both { row: 0, col: 0 } and { row: 0, col: 3 }.
Do not change column/box detection, validateBoard, isSolved or tests.
Actually execute the edit; report tool errors.
```

### Observed Outcome

After switching to OpenCode 2.x (exact version not captured), Qwen repeatedly attempted exact-string edits for approximately **32 minutes 5 seconds**. It targeted `if (num !== 0 && seen.has(num)) { return false; }` from `validateBoard()` rather than the requested row logic in `getConflictingCells()`. The proposed replacement would have referenced `conflicts` in the wrong function. Git showed the same prior diff (**78 insertions / one deletion**), with no successful new edit.

**Decision:** Reject. The experiment suggests unreliable tool-use and target selection in this setup, but is not a controlled benchmark proving whether the model or OpenCode was solely responsible.

## Model Transition

The student downloaded **`devstral-small-2:latest`** through Ollama; `ollama list` confirmed a **15 GB** model. Existing Qwen3 8B and 4B models remained installed. Devstral Small 2 24B was selected to test a model intended for agentic coding, keeping the same repository and bounded editing tasks. Hardware reported for this project: AMD Radeon RX 9070 XT (16 GB VRAM), 32 GB RAM. Exact GPU/RAM allocation during the Devstral edits was not recorded.

## P09a.4 - Row Conflict Fix (Devstral Small 2)

### Submitted Prompt (core requirements)

```text
TASK: P09a.4 - Fix Row Conflict Detection
Read sudokuLogic.ts; fix ONLY row conflict detection.
Return ALL coordinates for duplicate nonzero row values,
including the first occurrence. Preserve the conflicts Set.
Do not modify tests, columns, boxes, validateBoard or isSolved.
Do not commit or push. Execute and verify the edit.
```

### Observed Outcome

Devstral performed one successful edit, then read the modified code. It added `rowDuplicates: Set<number>` and a second pass that adds every position containing a duplicated row value. Git showed the file changed from the prior **78 insertions / one deletion** to **87 insertions / one deletion**. The change was scoped to row detection.

**Decision:** Accept provisionally, pending tests.

## P09a.5 - Column Conflict Fix (Devstral Small 2)

### Submitted Prompt (core requirements)

```text
TASK: P09a.5 - Fix Column Conflict Detection
Read sudokuLogic.ts; fix ONLY column conflict detection.
Return ALL coordinates, including the first duplicate occurrence.
Use the same two-pass approach as rows if appropriate.
Preserve all other logic. Do not commit or push.
```

### Observed Outcome

Devstral performed one successful edit and reread the file. It introduced `colDuplicates: Set<number>` and a second pass across each column. Git showed **96 insertions / one deletion** relative to the original committed file. Row and box logic were preserved in the displayed diff.

**Decision:** Accept provisionally, pending tests.

## P09a.6 - Cell Value Validation (Devstral Small 2)

### Submitted Prompt (core requirements)

```text
TASK: P09a.6 - Validate Sudoku Cell Values
Add validation at the start of getConflictingCells().
Accept only integer values 0–9; reject negative, >9,
decimal, NaN, Infinity and non-number values with [].
Do NOT use validateBoard() as a guard.
Preserve conflict detection and existing functions.
```

### Observed Outcome and Verification

Devstral added a loop checking `typeof cell`, `Number.isInteger(cell)` and bounds. The user independently ran **21/21 existing tests**, a successful TypeScript/Vite build and successful lint. `git diff --check` reported **one trailing-whitespace line** (`sudokuLogic.ts:82`), which was subsequently addressed before later clean checks. No new conflict tests existed yet.

**Decision:** Logic change provisionally accepted; test coverage still required.

## P09a.7 - Add Conflict Tests (Devstral Small 2)

### Submitted Prompt (core requirements)

```text
TASK: P09a.7 - Add Unit Tests for getConflictingCells
Read sudokuLogic.ts and sudokuLogic.test.ts.
Modify ONLY sudokuLogic.test.ts; preserve 21 existing tests.
Add exact-coordinate tests for empty/valid boards, row,
column and box duplicates, multiple conflicts, deduplication,
zeros, immutability, malformed dimensions/values and sorting.
Run npx vitest run; report actual counts and errors.
```

### Observed Outcome and Verification

Devstral added **13 tests** and imported `getConflictingCells`. One sorting test initially expected a conflict at `(5,5)` without a duplicate there; Devstral added `(5,6)` to create the intended conflict, then reran tests. The user independently verified **34/34 Vitest tests**, successful build and lint. `git diff --check` reported **15 trailing-whitespace lines** in the test file. The displayed diff confirmed the new tests and expected coordinates.

**Decision:** Test logic accepted provisionally; formatting cleanup required.

## P09a.8 - Defensive Malformed-Board Handling (Devstral Small 2)

### Submitted Prompt (core requirements)

```text
TASK: P09a.8 - Robust Malformed Board Handling
Return [] for null, undefined, non-array boards and rows,
and invalid dimensions; never throw for malformed input.
Preserve integer validation and conflict detection.
Add focused runtime-input tests; preserve all 34 tests.
Modify only sudokuLogic.ts and sudokuLogic.test.ts.
```

### Observed Outcome and Verification

Devstral added defensive `Array.isArray` checks and **7 tests** for null/undefined/non-array boards and rows, plus incorrect row length. The user verified **41/41 Vitest tests** and successful build. ESLint reported **7 `no-explicit-any` errors** in the new tests, and `git diff --check` reported **8 trailing-whitespace lines**.

**Decision:** Reject final acceptance pending lint and formatting fixes.

## P09a.9 - Lint, Formatting and Manual TypeScript Corrections

### Submitted Prompt (core requirements)

```text
TASK: P09a.9 - Fix lint errors.
Read sudokuLogic.test.ts.
Replace explicit any casts in seven malformed-input tests
with unknown-based assertions; remove trailing whitespace.
Modify only sudokuLogic.test.ts; preserve 41 tests.
Run npm run lint and git diff --check.
```

### Observed Outcome

A long-running Devstral session encountered `prediction aborted, token repeat limit reached`; a new session was recommended. Subsequent user-run verification showed **41/41 tests passed**, lint passed, and `git diff --check` was clean, but `npm run build` failed with **three TypeScript errors**: assigning `null`, `undefined`, and `{ length: 9 }` directly to `board[0]`, whose declared type is `number[]`. The test file shown by the user confirmed these three assignments. The transcript does not establish exactly which successful edit operation removed the original `any` casts and whitespace.

### Manual Correction

With Copilot guidance, the student changed only the three malformed-row assignments in `sudokuLogic.test.ts`:

```typescript
board[0] = null as unknown as number[];
board[0] = undefined as unknown as number[];
board[0] = { length: 9 } as unknown as number[];
```

These casts deliberately simulate invalid runtime data while keeping the TypeScript test file compilable. **Authorship:** These final three corrections were manual, not a verified successful Devstral edit.

## Final Independent Verification

The student ran the following commands in PowerShell from `C:\Uni\Pisa\AP\Advanced-Puzzles`:

```powershell
npx vitest run
npm run build
npm run lint
git diff --check
```

Observed results:

- **Vitest: 41/41 passed** (21 validation/solved tests and 20 conflict-detection tests).
- **TypeScript + Vite: passed** (`vite v8.4.4`, 19 modules transformed).
- **ESLint: passed**, no reported errors.
- **`git diff --check`: passed**, no output.
- Earlier Git status showed only `src/games/sudoku/sudokuLogic.ts` and `src/games/sudoku/sudokuLogic.test.ts` modified. A fresh final status after the manual fix was not supplied.

## Evaluation

**Decision:** Accept **P09a pure conflict-detection logic and tests** as a bounded milestone after independent verification and manual corrections. Do not claim the full B09 contradiction-highlighting feature is complete.

### Confirmed

- Duplicate nonzero digits are detected in rows, columns and 3×3 boxes, with all participating cells included and coordinates deduplicated and sorted, as covered by the passing tests.
- Zero cells are ignored; malformed inputs return `[]` for the tested cases.
- Input immutability is tested.
- Existing `validateBoard()` and `isSolved()` tests still pass.
- Build, lint and whitespace checks passed in the final user-run verification.

### Limitations and Next Work

- No React integration or visual highlighting of contradictory cells has been implemented or verified in P09a.
- Existing automated tests cover Sudoku logic, not browser UI interaction.
- Additional edge cases and refactoring may be considered later, but are not blockers identified by the current 41 tests.
- No P09 commit, push or merge has been verified.

## Model Comparison and Lessons Learned

Qwen3 8B repeatedly struggled to execute correct edits, sometimes claimed unperformed changes, and in P09a.3 targeted `validateBoard()` instead of `getConflictingCells()`. Devstral Small 2 24B successfully performed focused edits and added meaningful tests, but introduced formatting and type-checking errors and later encountered a repetition limit. This is a **project-specific observational comparison**, not a controlled benchmark of the models or a definitive diagnosis of OpenCode versus model failures.

The decisive quality gate was independent inspection of Git diffs, Vitest, TypeScript compilation, ESLint and `git diff --check`. Passing tests alone did not ensure a clean build, and model success statements were not treated as proof.

## Next Action

Update the prompt index, inspect the staged diff, and commit the verified P09a logic milestone only after review. Keep push/merge separate. Implement App-to-board conflict propagation and visual highlighting as a separate **P09b** task, with browser verification and, if feasible, UI interaction tests.

---

**[← Previous: P08](P08-interactive-sudoku.md) | [Back to top ↑](#p09---sudoku-conflict-detection-model-comparison-and-corrections) | [Prompt index](../ai-prompts.md)**
