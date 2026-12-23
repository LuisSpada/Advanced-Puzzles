import type { SudokuBoard as SudokuBoardData } from '../games/sudoku/sudokuTypes';
import './SudokuBoard.css';

const SudokuBoard = ({ board }: { board: SudokuBoardData }) => {
  return (
    <div className="sudoku-board">
      {board.flatMap((row, rowIndex) => row.map((cell, colIndex) => (
        <div
          key={`${rowIndex}-${colIndex}`}
          className={`sudoku-cell ${cell === 0 ? 'empty' : ''}`}
        >
          {cell > 0 ? cell : ''}
        </div>
      )))}
    </div>
  );
};

export default SudokuBoard;