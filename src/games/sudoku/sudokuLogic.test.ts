import { describe, test, expect } from 'vitest';
import { validateBoard, isSolved, getConflictingCells, getBoardStatus, getNakedSingleHint } from './sudokuLogic';
import type { SudokuBoard } from './sudokuTypes';

const createEmptyBoard = (): SudokuBoard =>
  Array.from({ length: 9 }, () => Array(9).fill(0));

const createSolvedBoard = (): SudokuBoard => [
  [1, 2, 3, 4, 5, 6, 7, 8, 9],
  [4, 5, 6, 7, 8, 9, 1, 2, 3],
  [7, 8, 9, 1, 2, 3, 4, 5, 6],
  [2, 3, 4, 5, 6, 7, 8, 9, 1],
  [5, 6, 7, 8, 9, 1, 2, 3, 4],
  [8, 9, 1, 2, 3, 4, 5, 6, 7],
  [3, 4, 5, 6, 7, 8, 9, 1, 2],
  [6, 7, 8, 9, 1, 2, 3, 4, 5],
  [9, 1, 2, 3, 4, 5, 6, 7, 8],
];

describe('Sudoku Validation', () => {
  test('empty board is valid', () => {
    const board = createEmptyBoard();

    expect(validateBoard(board)).toBe(true);
  });

  test('valid incomplete board is valid', () => {
    const board = createEmptyBoard();
    board[0] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

    expect(validateBoard(board)).toBe(true);
  });

  test('duplicate in row returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][4] = 5;

    expect(validateBoard(board)).toBe(false);
  });

  test('duplicate in column returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[3][0] = 5;

    expect(validateBoard(board)).toBe(false);
  });

  test('duplicate in 3x3 box returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[1][1] = 5;

    expect(validateBoard(board)).toBe(false);
  });

  test('invalid number (10) returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = 10;

    expect(validateBoard(board)).toBe(false);
  });

  test('negative number returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = -1;

    expect(validateBoard(board)).toBe(false);
  });

  test('Reject board with 8 rows', () => {
    const board: SudokuBoard = Array.from(
      { length: 8 },
      () => Array(9).fill(0)
    );

    expect(validateBoard(board)).toBe(false);
  });

  test('Reject board with 10 rows', () => {
    const board: SudokuBoard = Array.from(
      { length: 10 },
      () => Array(9).fill(0)
    );

    expect(validateBoard(board)).toBe(false);
  });

  test('Reject row with 8 cells', () => {
    const board = createEmptyBoard();
    board[0] = Array(8).fill(0);

    expect(validateBoard(board)).toBe(false);
  });

  test('Reject row with 10 cells', () => {
    const board = createEmptyBoard();
    board[0] = Array(10).fill(0);

    expect(validateBoard(board)).toBe(false);
  });

  test('decimal number returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = 2.5;

    expect(validateBoard(board)).toBe(false);
  });

  test('NaN returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = NaN;

    expect(validateBoard(board)).toBe(false);
  });

  test('Infinity returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = Infinity;

    expect(validateBoard(board)).toBe(false);
  });

  test('negative Infinity returns false', () => {
    const board = createEmptyBoard();
    board[0][0] = -Infinity;

    expect(validateBoard(board)).toBe(false);
  });

  test('empty board is not solved', () => {
    const board = createEmptyBoard();

    expect(isSolved(board)).toBe(false);
  });

  test('invalid board is not solved', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][1] = 5;

    expect(isSolved(board)).toBe(false);
  });

  test('correctly solved board is valid', () => {
    const board = createSolvedBoard();

    expect(validateBoard(board)).toBe(true);
    expect(isSolved(board)).toBe(true);
  });

  test('incomplete but valid board is not solved', () => {
    const board = createSolvedBoard();
    board[0][0] = 0;

    expect(validateBoard(board)).toBe(true);
    expect(isSolved(board)).toBe(false);
  });

  test('valid incomplete board returns incomplete', () => {
    const board = createSolvedBoard();
    board[0][0] = 0;

    expect(getBoardStatus(board)).toBe('incomplete');
  });

  test('board with duplicate digits returns contradiction', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][1] = 5;

    expect(getBoardStatus(board)).toBe('contradiction');
  });

  test('valid completed board returns solved', () => {
    const board = createSolvedBoard();

    expect(getBoardStatus(board)).toBe('solved');
  });

  test('validateBoard does not mutate its input', () => {
    const board = createSolvedBoard();
    const originalBoard = board.map(row => [...row]);

    validateBoard(board);

    expect(board).toEqual(originalBoard);
  });

  test('isSolved does not mutate its input', () => {
    const board = createSolvedBoard();
    const originalBoard = board.map(row => [...row]);

    isSolved(board);

    expect(board).toEqual(originalBoard);
  });
});

describe('Sudoku Conflict Detection', () => {
  test('empty board returns empty array', () => {
    const board = createEmptyBoard();

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('valid incomplete board returns empty array', () => {
    const board = createEmptyBoard();
    board[0] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('row duplicate returns both coordinates', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][3] = 5;

    expect(getConflictingCells(board)).toEqual([
      { row: 0, col: 0 },
      { row: 0, col: 3 }
    ]);
  });

  test('column duplicate returns both coordinates', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[3][0] = 5;

    expect(getConflictingCells(board)).toEqual([
      { row: 0, col: 0 },
      { row: 3, col: 0 }
    ]);
  });

  test('3x3 box duplicate returns both coordinates', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[1][1] = 5;

    expect(getConflictingCells(board)).toEqual([
      { row: 0, col: 0 },
      { row: 1, col: 1 }
    ]);
  });

  test('multiple simultaneous conflicts return all coordinates', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][3] = 5; // Row conflict
    board[1][0] = 5; // Column conflict
    board[2][2] = 5;
    board[2][3] = 5; // Box conflict

    expect(getConflictingCells(board)).toEqual([
      { row: 0, col: 0 },
      { row: 0, col: 3 },
      { row: 1, col: 0 },
      { row: 2, col: 2 },
      { row: 2, col: 3 }
    ]);
  });

  test('cell involved in multiple conflicts appears only once', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][1] = 5; // Row conflict with 0,0
    board[1][0] = 5; // Column conflict with 0,0

    expect(getConflictingCells(board)).toEqual([
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 0 }
    ]);
  });

  test('empty cells are ignored', () => {
    const board = createEmptyBoard();
    board[0][0] = 0;
    board[0][1] = 0;
    board[0][2] = 5;
    board[0][3] = 0;
    board[0][4] = 5;

    expect(getConflictingCells(board)).toEqual([
      { row: 0, col: 2 },
      { row: 0, col: 4 }
    ]);
  });

  test('input board remains unchanged', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][1] = 5;
    const originalBoard = board.map(row => [...row]);

    getConflictingCells(board);

    expect(board).toEqual(originalBoard);
  });

  test('invalid board dimensions return empty array', () => {
    const board: SudokuBoard = Array.from(
      { length: 8 },
      () => Array(9).fill(0)
    );

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('invalid cell values return empty array', () => {
    const board = createEmptyBoard();
    board[0][0] = 10;

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('NaN and Infinity return empty array', () => {
    const board = createEmptyBoard();
    board[0][0] = NaN;
    board[0][1] = Infinity;
    board[0][2] = -Infinity;

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('results are sorted by row then column', () => {
    const board = createEmptyBoard();
    board[8][8] = 5;
    board[0][0] = 5;
    board[5][5] = 5;
    board[5][6] = 5; // Add duplicate at (5,6)
    board[0][8] = 5;
    board[8][0] = 5;

    const result = getConflictingCells(board);

    expect(result).toEqual([
      { row: 0, col: 0 },
      { row: 0, col: 8 },
      { row: 5, col: 5 },
      { row: 5, col: 6 },
      { row: 8, col: 0 },
      { row: 8, col: 8 }
    ]);
  });

  test('null board returns empty array', () => {
    const board = null as unknown as SudokuBoard;

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('undefined board returns empty array', () => {
    const board = undefined as unknown as SudokuBoard;

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('non-array board returns empty array', () => {
    const board = { length: 9 } as unknown as SudokuBoard;

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('board with null row returns empty array', () => {
    const board = createEmptyBoard();
    board[0] = null as unknown as number[];


    expect(getConflictingCells(board)).toEqual([]);
  });

  test('board with undefined row returns empty array', () => {
    const board = createEmptyBoard();
    board[0] = undefined as unknown as number[];

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('board with non-array row returns empty array', () => {
    const board = createEmptyBoard();
    board[0] = { length: 9 } as unknown as number[];

    expect(getConflictingCells(board)).toEqual([]);
  });

  test('board with row of incorrect length returns empty array', () => {
    const board = createEmptyBoard() as unknown as SudokuBoard;
    board[0] = Array(8).fill(0);

    expect(getConflictingCells(board)).toEqual([]);
  });
});

describe('Sudoku Naked Single Hint', () => {
  test('valid naked single returns correct row, col, value', () => {
    const board = createSolvedBoard();
    board[0][0] = 0;
    const hint = getNakedSingleHint(board);
    expect(hint).toEqual({ row: 0, col: 0, value: 1 });
  });

  test('empty board returns null', () => {
    const board = createEmptyBoard();
    expect(getNakedSingleHint(board)).toBeNull();
  });

  test('solved board returns null', () => {
    const board = createSolvedBoard();
    expect(getNakedSingleHint(board)).toBeNull();
  });

  test('contradictory board returns null', () => {
    const board = createEmptyBoard();
    board[0][0] = 5;
    board[0][1] = 5;
    expect(getNakedSingleHint(board)).toBeNull();
  });

  test('malformed board dimensions return null', () => {
    const board: SudokuBoard = Array.from({ length: 8 }, () => Array(9).fill(0));
    expect(getNakedSingleHint(board)).toBeNull();
  });

  test('invalid cell values return null', () => {
    const board = createEmptyBoard();
    board[0][0] = 10;
    expect(getNakedSingleHint(board)).toBeNull();
  });

  test('input board is not mutated', () => {
    const board = createEmptyBoard();
    const original = board.map(row => [...row]);
    getNakedSingleHint(board);
    expect(board).toEqual(original);
  });

  test('first naked single is returned in row-major order', () => {
    const board = createSolvedBoard();
    board[0][0] = 0;
    board[1][1] = 0;
    const hint = getNakedSingleHint(board);
    expect(hint).toEqual({ row: 0, col: 0, value: 1 });
  });
});
