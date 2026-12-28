import SudokuBoard from './components/SudokuBoard';
import './App.css';
import { useState, useMemo } from 'react';
import { getConflictingCells, getBoardStatus, getNakedSingleHint } from './games/sudoku/sudokuLogic';
import { sudokuPuzzles } from './games/sudoku/sudokuPuzzles';

function App() {
  // Default to Easy puzzle
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const currentPuzzle = sudokuPuzzles[currentPuzzleIndex];
  const [board, setBoard] = useState<number[][]>(() => {
    // Deep copy the starting board
    return currentPuzzle.startingBoard.map(row => [...row]);
  });
  const [originalPuzzle, setOriginalPuzzle] = useState<number[][]>(() => {
    // Deep copy the original clue reference
    return currentPuzzle.startingBoard.map(row => [...row]);
  });
  const [hintMessage, setHintMessage] = useState<string>('');

  // Compute conflicts using useMemo to avoid recomputing on every render
  const conflicts = useMemo(() => getConflictingCells(board), [board]);

  // Compute board status using useMemo to avoid recomputing on every render
  const status = useMemo(() => getBoardStatus(board), [board]);

  // Determine the status message to display
  const statusMessage = useMemo(() => {
    switch (status) {
      case 'incomplete':
        return 'Incomplete - No contradictions detected';
      case 'contradiction':
        return 'Contradiction detected';
      case 'solved':
        return 'Puzzle solved!';
      default:
        return '';
    }
  }, [status]);

  const handleCellChange = (row: number, col: number, value: number) => {
    // Protect pre-filled cells
    if (originalPuzzle[row][col] !== 0) return;

    // Create immutable update
    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = value;
    setBoard(newBoard);
    setHintMessage('');
  };

  const handlePuzzleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newIndex = parseInt(e.target.value, 10);
    setCurrentPuzzleIndex(newIndex);

    // Load the new puzzle's starting board
    const newPuzzle = sudokuPuzzles[newIndex];
    setBoard(() => newPuzzle.startingBoard.map(row => [...row]));
    setOriginalPuzzle(() => newPuzzle.startingBoard.map(row => [...row]));
    setHintMessage('');
  };

  const handleReset = () => {
    // Reset to the current puzzle's starting board
    const currentPuzzle = sudokuPuzzles[currentPuzzleIndex];
    setBoard(() => currentPuzzle.startingBoard.map(row => [...row]));
    setHintMessage('');
  };

  const handleHint = () => {
    if (status === 'contradiction') {
      setHintMessage('Resolve contradictions before requesting a hint.');
      return;
    }
    const hint = getNakedSingleHint(board);
    if (!hint) {
      setHintMessage('No Naked Single available.');
    } else {
      const { row, col, value } = hint;
      setHintMessage(`Hint: Row ${row + 1}, Column ${col + 1} = ${value}`);
    }
  };

  return (
    <main className="app-container">
      <h1>Advanced Puzzles</h1>

      <section className="sudoku-section">
        <h2>Sudoku</h2>
        <div className="puzzle-selector">
          <label htmlFor="puzzle-select">Select Puzzle: </label>
          <select id="puzzle-select" value={currentPuzzleIndex} onChange={handlePuzzleChange}>
            {sudokuPuzzles.map((puzzle, index) => (
              <option key={index} value={index}>{puzzle.name} ({puzzle.difficulty})</option>
            ))}
          </select>
        </div>
        <div className="sudoku-controls">
          <button onClick={handleReset} className="reset-button">Reset Puzzle</button>
          <button onClick={handleHint} className="hint-button">Hint</button>
        </div>
        <div className="status-message">{statusMessage}</div>
        <div className="hint-message">{hintMessage}</div>
          <div className="hint-explanation">A Naked Single is a cell that can only contain one possible digit based on Sudoku rules. The hint uses only local constraints and does not guarantee the puzzle is solvable.</div>
        <SudokuBoard board={board} onCellChange={handleCellChange} conflicts={conflicts} />
      </section>
    </main>
  );
}

export default App;
