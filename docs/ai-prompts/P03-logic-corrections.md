# P03 - Sudoku Logic Corrections

**[â† Previous: P02](P02-sudoku-logic.md) | [Prompt index](../ai-prompts.md)**

**Dates:** 2026-12-19 to 2026-12-21
**Model:** Qwen3 4B
**Tool:** OpenCode with Ollama
**Mode:** Build
**Objective:** Correct P02's validation defects and incorrect tests, then verify the Sudoku foundation.

## Starting Point

P02 generated `sudokuTypes.ts`, `sudokuLogic.ts`, and `sudokuLogic.test.ts`. Its test suite could not initialize because Vitest globals were not imported. Independent review also found missing numeric-range validation, invalid test fixtures and inadequate dimension tests. P02 was rejected pending correction.

## P03 - Initial Comprehensive Correction Prompt

The first prompt requested inspection and correction of the three Sudoku files, explicit Vitest imports, integer values 0â€“9 (rejecting negative values, decimals, `NaN`, and infinities), isolated row/column/box tests, four dimension cases, correct `isSolved()` behavior, input immutability, and execution of Vitest/build/lint. It prohibited unrelated edits, dependencies, commits and pushes.

**Observed AI response:** About 1m 37s of thinking, with no visible final answer or file-write operation. Subsequent Git checks showed no changes. **Decision:** Split the correction into smaller prompts.

> **Record fidelity:** This section summarizes the original long P03 prompt; the exact submitted text remains in the OpenCode session. The subprompts below reproduce the substantive instructions, with their observed outcomes.

## P03a - Restore Vitest Imports

### Prompt

```text
Fix the missing Vitest imports in:
src/games/sudoku/sudokuLogic.test.ts

Import describe, test, and expect explicitly from vitest.

Do not modify any other code or files.
Do not run tests.
Do not commit changes.

After editing, briefly confirm what you changed.
```

**AI action:** Wrote the test file with `import { describe, test, expect } from 'vitest';`.
**Verification:** Vitest executed 10 tests: **6 passed, 4 failed** (column fixture, box fixture, value 10, negative value). Build and lint passed.
**Decision:** Accept import correction; continue.

## P03b - Validate Cell Values

### Prompt

```text
TASK: Fix Sudoku cell value validation.

File: src/games/sudoku/sudokuLogic.ts

Every cell must be an integer between 0 and 9; zero is empty.
Reject negative numbers, numbers above 9, decimals, NaN and Infinity.
Preserve row, column and 3x3 validation, exported functions,
and input immutability.

Modify ONLY sudokuLogic.ts. Do not modify tests or other files,
install dependencies, commit or push. Explain the change briefly.
```

**AI action:** Added `typeof num !== 'number' || num < 0 || num > 9 || !Number.isInteger(num)` checks.
**Verification:** **8/10 tests passed**; the remaining two failures were the incorrect column and box fixtures. Build failed with **6 TypeScript errors** because the `SudokuBoard` import was removed. Lint passed.
**Decision:** Accept value check conditionally; correct the regression.

## P03b.1 - Restore Missing Type Import

### Prompt

```text
TASK: Fix a TypeScript compilation error.
File: src/games/sudoku/sudokuLogic.ts

Restore this import at the beginning of the file:
import type { SudokuBoard } from './sudokuTypes';

Modify ONLY sudokuLogic.ts. Do not change validation logic,
tests, other files, dependencies or Git history.
Only restore the import and briefly confirm.
```

**AI action:** Restored the import.
**Verification:** `npm run build` and `npm run lint` passed.
**Decision:** Accepted.

## P03c - Correct Column and Box Fixtures

### Prompt

```text
TASK: Correct two invalid Sudoku test cases.
File: src/games/sudoku/sudokuLogic.test.ts

For the column test, use a duplicate in one column across
different rows and different 3x3 boxes.
For the 3x3 box test, use a duplicate within one box but
in different rows and columns.

Keep expected results false. Modify only these two test cases.
Do not change logic, other files, dependencies or Git history.
Explain the corrected fixtures briefly.
```

**AI action:** Placed `5` at (row 0, column 0) and (row 3, column 0) for column-only conflict; placed `5` at (0,0) and (1,1) for box-only conflict.
**Verification:** **10/10 tests passed**, build passed, lint passed.
**Decision:** Accepted.

## P03d - Add Missing Edge Cases

### Prompt

```text
TASK: Complete the missing Sudoku validation tests.
Modify ONLY src/games/sudoku/sudokuLogic.test.ts.

Replace the incorrect dimension test with four cases:
8 rows, 10 rows, a row with 8 cells, a row with 10 cells.
Test rejection of decimals, NaN, Infinity and -Infinity.
Test empty/invalid/incomplete/solved states.
Test that validateBoard and isSolved do not mutate input.

Preserve correct tests and logic. Do not install dependencies,
commit or push. Summarize changes and limitations honestly.
```

**AI action:** Added dimension, special-value and solved-state cases, but omitted both requested input-mutation tests. Four dimension tests shared the same name.
**Verification:** **19/19 tests passed**, build passed, lint passed.
**Decision:** Partially accepted; final two requirements remained.

## P03e - Rename Tests and Add Immutability Checks

### Initial Prompt

```text
TASK: Complete the final Sudoku test improvements.
Modify ONLY src/games/sudoku/sudokuLogic.test.ts.

Give the four dimension tests unique names:
Reject board with 8 rows; Reject board with 10 rows;
Reject row with 8 cells; Reject row with 10 cells.
Add one test each showing validateBoard() and isSolved()
do not mutate their input. Deep-copy a valid board before calling,
then compare with expect(...).toEqual(...).

Preserve all existing tests and logic. Do not install dependencies,
commit or push. Summarize changes.
```

**Observed outcome:** About 1m 53s of thinking with no visible response or edits. The attempt was later split into smaller tasks.

### P03e.1 - Repeated Rename Attempts

- A short rename prompt produced the message **â€œRenamed four dimension tests to specific names.â€** PowerShell `Select-String` found no new names.
- A second prompt produced **â€œFile saved.â€** Again, no matching names appeared in the file.
- In a fresh OpenCode session, a read-only prompt successfully invoked `Read` and located the four tests at **lines 101, 107, 113 and 129**.
- A tool-based rename then failed with **â€œmultiple matches foundâ€** because all four original names were identical.
- A follow-up requesting unique surrounding context failed with **â€œoldString not found (exact whitespace and line endings required)â€**.

**Decision:** Stop repeating ineffective prompts; use a controlled manual edit and document the intervention.

### Manual Intervention and Final Test File

An initial PowerShell regex replacement incorrectly gave all four tests the same name (`Reject board with 8 rows`). Vitest still passed **19/19**, demonstrating that passing tests did not verify descriptive names.

The final test file was supplied as a complete replacement with:

- Four distinct dimension-test names matching their actual fixtures.
- Two input-immutability tests, one for `validateBoard()` and one for `isSolved()`.
- Reusable `createEmptyBoard()` and `createSolvedBoard()` test fixtures to reduce duplication.

**Authorship note:** These final changes were manually supplied with Copilot assistance after Qwen/OpenCode editing failures; they must not be attributed to successful Qwen edits.

## Final Independent Verification

Latest user-run commands:

```powershell
npx vitest run
npm run build
npm run lint
git diff --stat
```

**Observed results:**

- **Vitest:** 1 test file passed, **21/21 tests passed**.
- **TypeScript + Vite:** Production build succeeded.
- **ESLint:** Completed without reported errors.
- **Git diff:** Only `src/games/sudoku/sudokuLogic.test.ts` and `src/games/sudoku/sudokuLogic.ts` changed in the reported diff.
- Git emitted LF/CRLF working-copy warnings; these did not prevent the checks.

## Evaluation

**Decision:** Accepted for the Sudoku validation foundation after independent testing and manual corrections. This does **not** mean the complete Sudoku game, hint mechanism, or future games are implemented.

### Lessons Learned

1. Smaller, narrowly scoped prompts were more effective than the initial large correction request.
2. An AI statement such as â€œFile savedâ€ is not evidence of a successful file operation.
3. Repeated identical text and exact-whitespace matching can make tool edits fail.
4. Fixing one defect can introduce a regression, such as removing a type import.
5. Tests must be reviewed for meaningful fixtures and names, not only pass counts.
6. Human intervention and its provenance should be recorded explicitly.

## Next Action

Preserve this documentation, inspect the final Git diff, commit the verified corrections, then perform an independent P04 review before considering a merge to `main`.

---

**[â† Previous: P02](P02-sudoku-logic.md) | [Back to top ↑](#p03---sudoku-logic-corrections) | [Prompt index](../ai-prompts.md) | [Next: P04 →](P04-foundation-review.md)**
