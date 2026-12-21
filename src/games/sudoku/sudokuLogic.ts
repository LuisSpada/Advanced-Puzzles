import type { SudokuBoard } from './sudokuTypes';

export function validateBoard(board: SudokuBoard): boolean {
  // Check dimensions
  if (board.length !== 9 || board.some(row => row.length !== 9)) {
    return false;
  }

  // Check rows
  for (let row = 0; row < 9; row++) {
    const rowValues = board[row];
    const seen = new Set<number>();
    for (const num of rowValues) {
      // Validate cell value
      if (typeof num !== 'number' || num < 0 || num > 9 || !Number.isInteger(num)) {
        return false;
      }
      if (num !== 0 && seen.has(num)) {
        return false;
      }
      if (num !== 0) {
        seen.add(num);
      }
    }
  }

  // Check columns
  for (let col = 0; col < 9; col++) {
    const columnValues = board.map(row => row[col]);
    const seen = new Set<number>();
    for (const num of columnValues) {
      // Validate cell value
      if (typeof num !== 'number' || num < 0 || num > 9 || !Number.isInteger(num)) {
        return false;
      }
      if (num !== 0 && seen.has(num)) {
        return false;
      }
      if (num !== 0) {
        seen.add(num);
      }
    }
  }

  // Check 3x3 boxes
  for (let boxRow = 0; boxRow < 9; boxRow += 3) {
    for (let boxCol = 0; boxCol < 9; boxCol += 3) {
      const boxValues = [];
      for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) {
          boxValues.push(board[r][c]);
        }
      }
      const seen = new Set<number>();
      for (const num of boxValues) {
        // Validate cell value
        if (typeof num !== 'number' || num < 0 || num > 9 || !Number.isInteger(num)) {
          return false;
        }
        if (num !== 0 && seen.has(num)) {
          return false;
        }
        if (num !== 0) {
          seen.add(num);
        }
      }
    }
  }

  return true;
}

export function isSolved(board: SudokuBoard): boolean {
  return validateBoard(board) && board.every(row => row.every(cell => cell !== 0));
}