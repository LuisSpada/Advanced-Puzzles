import { describe, it, expect } from 'vitest';
import { sudokuPuzzles } from './sudokuPuzzles';
import { validateBoard, isSolved } from './sudokuLogic';

describe('Sudoku Puzzle Validation', () => {
  it('All starting boards pass validateBoard()', () => {
    sudokuPuzzles.forEach(puzzle => {
      expect(validateBoard(puzzle.startingBoard)).toBe(true);
    });
  });

  it('All solutions pass isSolved()', () => {
    sudokuPuzzles.forEach(puzzle => {
      expect(isSolved(puzzle.solution)).toBe(true);
    });
  });

  it('All fixed clues match their solutions', () => {
    sudokuPuzzles.forEach(puzzle => {
      puzzle.startingBoard.forEach((row, i) => {
        row.forEach((cell, j) => {
          if (cell !== 0) {
            expect(cell).toBe(puzzle.solution[i][j]);
          }
        });
      });
    });
  });
});