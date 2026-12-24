import SudokuBoard from './components/SudokuBoard';
import './App.css';
import { useState, useMemo } from 'react';
import { getConflictingCells } from './games/sudoku/sudokuLogic';

const exampleBoard = [
  [1, 2, 3, 4, 5, 6, 7, 8, 9],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
];

const originalPuzzle = [...exampleBoard]; // Track pre-filled cells

function App() {
  const [board, setBoard] = useState<number[][]>(exampleBoard);
  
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

  return (
    <main className="app-container">
      <h1>Advanced Puzzles</h1>
      
      <section className="sudoku-section">
        <h2>Sudoku</h2>
        <SudokuBoard board={board} onCellChange={handleCellChange} conflicts={conflicts} />
      </section>
    </main>
  );
}

export default App;