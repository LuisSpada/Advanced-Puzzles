import SudokuBoard from './components/SudokuBoard';
import './App.css';
import { useState, useMemo } from 'react';
import { getConflictingCells } from './games/sudoku/sudokuLogic';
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

  // Compute conflicts using useMemo to avoid recomputing on every render
  const conflicts = useMemo(() => getConflictingCells(board), [board]);

  const handleCellChange = (row: number, col: number, value: number) => {
    // Protect pre-filled cells
    if (originalPuzzle[row][col] !== 0) return;

    // Create immutable update
    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = value;
    setBoard(newBoard);
  };

  const handlePuzzleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newIndex = parseInt(e.target.value, 10);
    setCurrentPuzzleIndex(newIndex);

    // Load the new puzzle's starting board
    const newPuzzle = sudokuPuzzles[newIndex];
    setBoard(() => newPuzzle.startingBoard.map(row => [...row]));
    setOriginalPuzzle(() => newPuzzle.startingBoard.map(row => [...row]));
  };

  const handleReset = () => {
    // Reset to the current puzzle's starting board
    const currentPuzzle = sudokuPuzzles[currentPuzzleIndex];
    setBoard(() => currentPuzzle.startingBoard.map(row => [...row]));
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
        <button onClick={handleReset} className="reset-button">Reset Puzzle</button>
        <SudokuBoard board={board} onCellChange={handleCellChange} conflicts={conflicts} />
      </section>
    </main>
  );
}

export default App;