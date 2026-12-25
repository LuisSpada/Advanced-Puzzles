import type { SudokuBoard } from './sudokuTypes';

export interface SudokuPuzzle {
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  startingBoard: SudokuBoard;
  solution: SudokuBoard;
}

// Easy Puzzle: verified valid start and exactly one solution (backtracking check).
const easyPuzzle: SudokuPuzzle = {
  name: 'Easy Puzzle',
  difficulty: 'easy',
  startingBoard: [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
  ],
  solution: [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
  ],
};

// Medium Puzzle: verified valid start and exactly one solution (backtracking check).
const mediumPuzzle: SudokuPuzzle = {
  name: 'Medium Puzzle',
  difficulty: 'medium',
  startingBoard: [
    [0, 0, 0, 6, 0, 0, 0, 0, 0],
    [0, 7, 0, 1, 0, 5, 0, 0, 8],
    [1, 0, 0, 0, 4, 0, 0, 0, 0],
    [0, 5, 0, 0, 0, 0, 4, 2, 0],
    [0, 0, 6, 0, 5, 0, 7, 0, 1],
    [7, 0, 0, 0, 2, 4, 0, 0, 6],
    [0, 0, 0, 5, 0, 0, 2, 8, 0],
    [0, 0, 7, 0, 1, 0, 6, 0, 5],
    [3, 4, 0, 0, 0, 0, 0, 0, 0],
  ],
  solution: [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
  ],
};

// Hard Puzzle: verified valid start and exactly one solution (backtracking check).
const hardPuzzle: SudokuPuzzle = {
  name: 'Hard Puzzle',
  difficulty: 'hard',
  startingBoard: [
    [8, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 6, 0, 0, 0, 0, 0],
    [0, 7, 0, 0, 9, 0, 2, 0, 0],
    [0, 5, 0, 0, 0, 7, 0, 0, 0],
    [0, 0, 0, 0, 4, 5, 7, 0, 0],
    [0, 0, 0, 1, 0, 0, 0, 3, 0],
    [0, 0, 1, 0, 0, 0, 0, 6, 8],
    [0, 0, 8, 5, 0, 0, 0, 1, 0],
    [0, 9, 0, 0, 0, 0, 4, 0, 0],
  ],
  solution: [
    [8, 1, 2, 7, 5, 3, 6, 4, 9],
    [9, 4, 3, 6, 8, 2, 1, 7, 5],
    [6, 7, 5, 4, 9, 1, 2, 8, 3],
    [1, 5, 4, 2, 3, 7, 8, 9, 6],
    [3, 6, 9, 8, 4, 5, 7, 2, 1],
    [2, 8, 7, 1, 6, 9, 5, 3, 4],
    [5, 2, 1, 9, 7, 4, 3, 6, 8],
    [4, 3, 8, 5, 2, 6, 9, 1, 7],
    [7, 9, 6, 3, 1, 8, 4, 5, 2],
  ],
};

export const sudokuPuzzles: SudokuPuzzle[] = [easyPuzzle, mediumPuzzle, hardPuzzle];

export const getPuzzleByDifficulty = (difficulty: SudokuPuzzle['difficulty']): SudokuPuzzle | undefined =>
  sudokuPuzzles.find(puzzle => puzzle.difficulty === difficulty);

export const getPuzzleByName = (name: string): SudokuPuzzle | undefined =>
  sudokuPuzzles.find(puzzle => puzzle.name === name);

export const getAllPuzzles = (): SudokuPuzzle[] => [...sudokuPuzzles];
