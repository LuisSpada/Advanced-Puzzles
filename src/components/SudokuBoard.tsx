import type { SudokuBoard as SudokuBoardData } from '../games/sudoku/sudokuTypes';
import { useState } from 'react';
import './SudokuBoard.css';

type Conflict = { row: number; col: number };

const SudokuBoard = ({ board, onCellChange, conflicts }: { board: SudokuBoardData; onCellChange: (row: number, col: number, value: number) => void; conflicts: Conflict[] }) => {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  
  return (
    <div className="sudoku-board">
      {board.flatMap((row, rowIndex) => row.map((cell, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={`sudoku-cell ${cell === 0 ? 'empty' : ''} ${selectedCell?.row === rowIndex && selectedCell?.col === colIndex ? 'selected' : ''} ${conflicts.some(c => c.row === rowIndex && c.col === colIndex) ? 'conflict' : ''}`}
            onClick={() => setSelectedCell({ row: rowIndex, col: colIndex })}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' || e.key === 'Delete') {
                onCellChange(rowIndex, colIndex, 0);
                return;
              }
              if (e.key >= '1' && e.key <= '9') {
                onCellChange(rowIndex, colIndex, parseInt(e.key, 10));
              }
            }}
            tabIndex={0}
            role="gridcell"
          >
            {cell > 0 ? cell : ''}
          </div>
      )))}
    </div>
  );
};

export default SudokuBoard;