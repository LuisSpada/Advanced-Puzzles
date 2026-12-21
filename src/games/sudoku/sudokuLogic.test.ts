import { describe, test, expect } from 'vitest';
import { validateBoard, isSolved } from './sudokuLogic';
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