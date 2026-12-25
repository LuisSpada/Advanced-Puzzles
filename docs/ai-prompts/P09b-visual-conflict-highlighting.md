# P09b - Visual Sudoku Contradiction Highlighting

**[← Previous: P09](P09-sudoku-conflict-detection.md) | [Prompt index](../ai-prompts.md)**

**Date:** 2026-12-24
**Project:** Advanced Puzzles
**Branch:** `feature/sudoku-conflict-highlighting`
**Model:** Devstral Small 2 24B (`devstral-small-2:latest`, later `devstral-small-2-16k:latest`)
**Runtime / agent:** Ollama / OpenCode 2.x (exact OpenCode version not captured)
**Mode:** Build
**Objective:** Connect the previously tested `getConflictingCells()` helper to the React UI and visually mark contradictory cells without changing Sudoku logic.

## Scope and Design

- `App.tsx` remains the source of truth for the board.
- `getConflictingCells(board)` derives conflict coordinates; no second board state.
- `SudokuBoard.tsx` receives coordinates as a prop and adds a `conflict` class to affected cells.
- `SudokuBoard.css` provides visual feedback while preserving selection, givens and 3×3 boundaries.
- Only three UI files are in scope; no Sudoku logic, test, documentation, dependency, commit or push changes during the AI implementation.

## P09b - Initial Implementation Prompt

### Submitted prompt (condensed reconstruction, not verbatim)

The following is a **condensed, approximately 20-line reconstruction** of the initial task. It preserves the principal technical requirements and constraints but is **not** the exact original wording.

```text
TASK: P09b - Visual Sudoku Contradiction Highlighting
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-conflict-highlighting.
Read App.tsx, SudokuBoard.tsx and SudokuBoard.css.
Read sudokuLogic.ts and sudokuTypes.ts.
Use existing getConflictingCells(board: SudokuBoard).
Highlight all cells violating row, column or box rules.
Include conflicting pre-filled cells.
App.tsx must remain owner of board state.
Compute conflicts from current board, using useMemo if useful.
Pass conflict coordinates to SudokuBoard as a prop.
Do not create duplicate board state.
Update highlighting when board changes or conflicts clear.
Preserve selection, givens and keyboard input.
Keep immutable updates, grid layout and 3x3 borders.
Use readable reddish styling and distinguish selected conflicts.
Modify only App.tsx, SudokuBoard.tsx and SudokuBoard.css.
Do not change Sudoku logic, tests or documentation.
Do not add dependencies, hints or puzzle generation.
Execute edits, run build/lint and report actual outcomes.
```

## Initial AI Output and Timeout

Devstral read the five requested files, described the planned changes, and began editing `App.tsx`. OpenCode then displayed `Retry due · attempt 3 · Timed out waiting for response headers`. The model had not completed the three-file task.

The student checked the local runtime:

```text
ollama ps
NAME                       SIZE    PROCESSOR        CONTEXT
 devstral-small-2:latest   20 GB   25%/75% CPU/GPU 65536
```

The student also checked Git. `src/App.tsx` was modified (**6 insertions, 1 deletion**); `Devstral.Modelfile` was untracked. Thus the timeout did not imply zero file changes. The 20 GB memory footprint and CPU offload were plausible contributors to slow responses, **not a proven cause of the timeout**.

**Decision:** Preserve the partial edit, reduce the context setting and split the task into smaller steps.

## Runtime Adjustment: 16K Context Variant

With Copilot guidance, the student was instructed to create a local Ollama variant:

```text
FROM devstral-small-2
PARAMETER num_ctx 16384
```

The suggested commands were `ollama create devstral-small-2-16k -f Devstral.Modelfile`, then a fresh OpenCode session selecting `devstral-small-2-16k:latest`. Subsequent OpenCode output confirms that this model variant was used. A follow-up `ollama ps` measurement of its actual allocation was not supplied, so no verified 100% GPU claim is made. The untracked Modelfile was to be moved outside the repository; its final file status was not separately shown.

## P09b.1 - Verify App Conflict Integration

### Submitted prompt (condensed reconstruction, not verbatim)

```text
TASK: P09b.1 - Verify App Conflict Integration
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-conflict-highlighting.
Previous OpenCode session timed out after editing App.tsx.
Read src/App.tsx and sudokuLogic.ts first.
Inspect existing changes before making more edits.
Keep App.tsx as the owner of board state.
Compute conflicts from the current board.
Use getConflictingCells(board) from Sudoku logic.
Use useMemo with [board] if appropriate.
Pass conflict coordinates to SudokuBoard as a prop.
Do not create a second copy of board state.
Preserve immutable updates and clue protection.
Do not duplicate code already present.
Modify ONLY src/App.tsx.
Do not change SudokuBoard.tsx, CSS or tests.
Do not modify documentation or Sudoku logic.
Do not commit or push.
Report whether changes were necessary.
Report actual edits and tool errors.
```

### Observed Outcome

Devstral read relevant files and added `useMemo` to the React import, then used:

```tsx
const conflicts = useMemo(() => getConflictingCells(board), [board]);
```

It passed `conflicts={conflicts}` to `SudokuBoard`. The student-run Git diff confirmed **only `App.tsx` modified** (**5 insertions, 2 deletions**). **41/41 logic tests**, lint and `git diff --check` passed. The build failed with **TS2322** because `SudokuBoard` did not yet accept the `conflicts` prop. This was an expected intermediate integration failure, not a completed feature.

**Decision:** Accept App integration provisionally; proceed to component prop support.

## P09b.2 - Add Conflict Support to SudokuBoard

### Submitted prompt (condensed reconstruction, not verbatim)

```text
TASK: P09b.2 - Add Conflict Support to SudokuBoard
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-conflict-highlighting.
Read SudokuBoard.tsx and App.tsx first.
App already passes conflicts={conflicts}.
Build fails with TS2322: missing conflicts prop.
Add conflicts: { row: number; col: number }[].
Preserve board and onCellChange props.
Check each rendered cell against conflict coordinates.
Add the 'conflict' CSS class to matching cells.
Preserve the 'selected' class independently.
Allow selected and conflict classes together.
Preserve digits 1-9, Backspace and Delete.
Preserve pre-filled clue protection.
Do not duplicate board state.
Modify ONLY src/components/SudokuBoard.tsx.
Do not modify App.tsx, CSS, logic or tests.
Do not commit or push.
Reread the component after editing.
Run build and lint; report actual errors.
```

### Observed Outcome and Verification

Devstral reported two edits, reread the component, and ran build and lint. The student independently verified that **only `App.tsx` and `SudokuBoard.tsx`** were modified, with the component diff reported as **40 lines changed (21 additions, 19 deletions)**. `npx vitest run` passed **41/41**, `npm run build` passed (`vite v8.4.4`, 20 modules transformed), lint passed and `git diff --check` produced no errors. The full component diff was not supplied in the conversation, so exact class-combination implementation details are not independently quoted here.

**Decision:** Accept component integration provisionally; CSS still required.

## P09b.3 - Style Sudoku Conflict Cells

### Submitted prompt (condensed reconstruction, not verbatim)

```text
TASK: P09b.3 - Style Sudoku Conflict Cells
Project: Advanced Puzzles; Build mode.
Branch: feature/sudoku-conflict-highlighting.
Read SudokuBoard.css and SudokuBoard.tsx.
SudokuBoard already applies the 'conflict' class.
Add visible reddish conflict highlighting.
Ensure digits remain readable.
Preserve selected-cell styling.
Show both states when selected and conflicting.
Preserve pre-filled clue appearance.
Preserve thick 3x3 box borders.
Preserve existing grid layout and dimensions.
Avoid animations.
Prefer background-color and nonintrusive outline.
Avoid overriding structural borders.
Modify ONLY src/components/SudokuBoard.css.
Do not change TSX, logic, tests or documentation.
Do not install dependencies; do not commit/push.
Read CSS after editing.
Run build and lint; report actual results.
```

### Observed Outcome and Independent Verification

Devstral reported reading two files, performing CSS edits and running commands. The user independently ran:

```powershell
git status --short
git diff --stat
npx vitest run
npm run build
npm run lint
git diff --check
npm run dev
```

Observed results:

- Git status showed exactly three modified files: `src/App.tsx`, `src/components/SudokuBoard.tsx`, `src/components/SudokuBoard.css`.
- Diff stat: `App.tsx` **7 lines changed**, `SudokuBoard.tsx` **40**, `SudokuBoard.css` **15**; **39 insertions, 23 deletions** overall.
- **Vitest: 41/41 passed**, including 20 conflict-logic tests. These are not automated React UI tests.
- **Build: passed** (`vite v8.4.4`, 20 modules transformed).
- **ESLint: passed**.
- **`git diff --check`: passed** with no output.
- **Vite dev server started** at `http://localhost:5173/`.
- The student stated **“alt funker”** after running the app. This is a positive manual browser report, but a detailed case-by-case browser checklist or screenshot was not supplied.

## Evaluation

**Decision:** Accept P09b as a **functional visual-highlighting milestone**, with the qualification that browser verification is student-reported and automated UI tests are still missing.

### Confirmed

- The UI integration compiled and passed lint.
- The pure conflict helper remained separately tested by the existing 41-test suite.
- Only the three intended UI files were modified in the reported Git status.
- The development server started and the student reported the UI working.

### Remaining Work

- Add automated React interaction tests for row, column and box highlighting, conflict removal, selected + conflict state, and given-cell protection.
- Optionally record screenshots or a precise manual test checklist for reproducibility.
- Inspect the final full UI diff before commit.
- No P09b commit, push, PR or merge has been verified.

## Model and Process Lessons

Devstral successfully completed focused App, component and CSS edits after the original multi-file attempt timed out. The initial **65,536-token** context with **25% CPU / 75% GPU** offload motivated testing a **16,384-token** variant; this is an observed workflow adjustment, not proof of causality or a measured performance improvement. Smaller prompts reduced scope and made verification easier.

All four prompts above are condensed reconstructions for readability, **not original transcripts**. The full originals should be retained or exported from OpenCode when available, particularly for the final academic submission. The technical outcomes and independent checks are recorded separately.

## Next Action

Update the prompt index, inspect the final Git diff, document any browser checks in more detail if available, then commit and create a PR for `feature/sudoku-conflict-highlighting` after review. Keep subsequent features in separate bounded tasks.

---

**[← Previous: P09](P09-sudoku-conflict-detection.md) | [Next: P10 →](P10-fixed-sudoku-puzzles.md) | [Back to top ↑](#p09b---visual-sudoku-contradiction-highlighting) | [Prompt index](../ai-prompts.md)**
