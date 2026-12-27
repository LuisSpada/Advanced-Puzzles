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

export function getBoardStatus(board: SudokuBoard): 'incomplete' | 'contradiction' | 'solved' {
  // Check if board is malformed or has validation errors
  if (!validateBoard(board)) {
    return 'contradiction';
  }

  // Check if board has any empty cells
  const hasEmptyCells = board.some(row => row.some(cell => cell === 0));

  if (hasEmptyCells) {
    return 'incomplete';
  }

  // Board is valid and has no empty cells - it's solved
  return 'solved';
}

export function getNakedSingleHint(board: SudokuBoard): { row: number; col: number; value: number } | null {
  // First, validate the board structure and values
  if (!board || typeof board !== 'object' || !Array.isArray(board)) {
    return null;
  }
  if (board.length !== 9 || board.some(row => !row || typeof row !== 'object' || !Array.isArray(row) || row.length !== 9)) {
    return null;
  }
  // Validate cell values
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const cell = board[row][col];
      if (typeof cell !== 'number' || !Number.isInteger(cell) || cell < 0 || cell > 9) {
        return null;
      }
    }
  }

  // Reject contradictory boards
  if (!validateBoard(board)) {
    return null;
  }
  // Iterate through the board in row-major order
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      // Skip non-empty cells
      if (board[row][col] !== 0) {
        continue;
      }

      // Find all legal candidates for this cell
      const candidates = new Set<number>();
      for (let value = 1; value <= 9; value++) {
        candidates.add(value);
      }

      // Remove candidates based on row
      for (let c = 0; c < 9; c++) {
        if (board[row][c] !== 0) {
          candidates.delete(board[row][c]);
        }
      }

      // Remove candidates based on column
      for (let r = 0; r < 9; r++) {
        if (board[r][col] !== 0) {
          candidates.delete(board[r][col]);
        }
      }

      // Remove candidates based on 3x3 box
      const boxRow = Math.floor(row / 3) * 3;
      const boxCol = Math.floor(col / 3) * 3;
      for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) {
          if (board[r][c] !== 0) {
            candidates.delete(board[r][c]);
          }
        }
      }

      // Check if exactly one candidate remains
      if (candidates.size === 1) {
        const value = Array.from(candidates)[0];
        return { row, col, value };
      }
    }
  }

  // No naked single found
  return null;
}

export function getConflictingCells(board: SudokuBoard): { row: number; col: number }[] {
  // Validate board structure and values
  if (!board || typeof board !== 'object' || !Array.isArray(board)) {
    return [];
  }
  if (board.length !== 9 || board.some(row => !row || typeof row !== 'object' || !Array.isArray(row) || row.length !== 9)) {
    return [];
  }
  // Validate cell values
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const cell = board[row][col];
      if (typeof cell !== 'number' || !Number.isInteger(cell) || cell < 0 || cell > 9) {
        return [];
      }
    }
  }

  const conflicts = new Set<string>();

  // Check rows for duplicates
  for (let row = 0; row < 9; row++) {
    const rowValues = board[row];
    const seen = new Set<number>();
    const rowDuplicates = new Set<number>();
    for (let col = 0; col < 9; col++) {
      const num = rowValues[col];
      if (num === 0) continue;
      if (seen.has(num)) {
        conflicts.add(`${row}-${col}`);
        rowDuplicates.add(num);
      } else {
        seen.add(num);
      }
    }
    // Add all positions of duplicate values in this row
    for (let col = 0; col < 9; col++) {
      const num = rowValues[col];
      if (num !== 0 && rowDuplicates.has(num)) {
        conflicts.add(`${row}-${col}`);
      }
    }
  }

  // Check columns for duplicates
  for (let col = 0; col < 9; col++) {
    const columnValues = board.map(row => row[col]);
    const seen = new Set<number>();
    const colDuplicates = new Set<number>();
    for (let row = 0; row < 9; row++) {
      const num = columnValues[row];
      if (num === 0) continue;
      if (seen.has(num)) {
        conflicts.add(`${row}-${col}`);
        colDuplicates.add(num);
      } else {
        seen.add(num);
      }
    }
    // Add all positions of duplicate values in this column
    for (let row = 0; row < 9; row++) {
      const num = columnValues[row];
      if (num !== 0 && colDuplicates.has(num)) {
        conflicts.add(`${row}-${col}`);
      }
    }
  }

  // Check 3x3 boxes for duplicates
  for (let boxRow = 0; boxRow < 9; boxRow += 3) {
    for (let boxCol = 0; boxCol < 9; boxCol += 3) {
      const boxValues = [];
      for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol;  c < boxCol + 3; c++) {
          boxValues.push(board[r][c]);
        }
      }
      const seen = new Set<number>();
      for (let i = 0; i < boxValues.length; i++) {
        const num = boxValues[i];
        if (num === 0) continue;
        if (seen.has(num)) {
          // Find all positions in the box with this value
          for (let r = boxRow; r < boxRow + 3; r++) {
            for (let c = boxCol; c < boxCol + 3; c++) {
              if (board[r][c] === num) {
                conflicts.add(`${r}-${c}`);
              }
            }
          }
        } else {
          seen.add(num);
        }
      }
    }
  }

  // Convert Set to sorted array
  return Array.from(conflicts).map(coord => {
    const [row, col] = coord.split('-').map(Number);
    return { row, col };
  }).sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row;
    return a.col - b.col;
  });
}
