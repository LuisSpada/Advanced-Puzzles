import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Mock the sudoku puzzles with a single solved board
vi.mock('./games/sudoku/sudokuPuzzles', () => ({
  sudokuPuzzles: [
    {
      name: 'Solved Test Puzzle',
      difficulty: 'easy' as const,
      startingBoard: [
        [1, 2, 3, 4, 5, 6, 7, 8, 9],
        [4, 5, 6, 7, 8, 9, 1, 2, 3],
        [7, 8, 9, 1, 2, 3, 4, 5, 6],
        [2, 3, 4, 5, 6, 7, 8, 9, 1],
        [5, 6, 7, 8, 9, 1, 2, 3, 4],
        [8, 9, 1, 2, 3, 4, 5, 6, 7],
        [3, 4, 5, 6, 7, 8, 9, 1, 2],
        [6, 7, 8, 9, 1, 2, 3, 4, 5],
        [9, 1, 2, 3, 4, 5, 6, 7, 8],
      ],
      solution: [
        [1, 2, 3, 4, 5, 6, 7, 8, 9],
        [4, 5, 6, 7, 8, 9, 1, 2, 3],
        [7, 8, 9, 1, 2, 3, 4, 5, 6],
        [2, 3, 4, 5, 6, 7, 8, 9, 1],
        [5, 6, 7, 8, 9, 1, 2, 3, 4],
        [8, 9, 1, 2, 3, 4, 5, 6, 7],
        [3, 4, 5, 6, 7, 8, 9, 1, 2],
        [6, 7, 8, 9, 1, 2, 3, 4, 5],
        [9, 1, 2, 3, 4, 5, 6, 7, 8],
      ],
    },
    {
      name: 'Incomplete Test Puzzle',
      difficulty: 'easy' as const,
      startingBoard: [
        [0, 2, 3, 4, 5, 6, 7, 8, 9],
        [4, 5, 6, 7, 8, 9, 1, 2, 3],
        [7, 8, 9, 1, 2, 3, 4, 5, 6],
        [2, 3, 4, 5, 6, 7, 8, 9, 1],
        [5, 6, 7, 8, 9, 1, 2, 3, 4],
        [8, 9, 1, 2, 3, 4, 5, 6, 7],
        [3, 4, 5, 6, 7, 8, 9, 1, 2],
        [6, 7, 8, 9, 1, 2, 3, 4, 5],
        [9, 1, 2, 3, 4, 5, 6, 7, 8],
      ],
      solution: [
        [1, 2, 3, 4, 5, 6, 7, 8, 9],
        [4, 5, 6, 7, 8, 9, 1, 2, 3],
        [7, 8, 9, 1, 2, 3, 4, 5, 6],
        [2, 3, 4, 5, 6, 7, 8, 9, 1],
        [5, 6, 7, 8, 9, 1, 2, 3, 4],
        [8, 9, 1, 2, 3, 4, 5, 6, 7],
        [3, 4, 5, 6, 7, 8, 9, 1, 2],
        [6, 7, 8, 9, 1, 2, 3, 4, 5],
        [9, 1, 2, 3, 4, 5, 6, 7, 8],
      ],
    },
  ],
}));

describe('App Component', () => {
  test('displays "Puzzle solved!" for a completed Sudoku board', () => {
    render(<App />);

    // Wait for the component to render
    const statusMessage = screen.getByText('Puzzle solved!');
    expect(statusMessage).not.toBeNull();
  });
  test('Hint button is visible', () => {
    render(<App />);
    const hintButton = screen.getByText('Hint');
    expect(hintButton).not.toBeNull();
  });

  test('Clicking Hint displays the correct hint', async () => {
    render(<App />);
    const puzzleSelect = screen.getByRole('combobox');
    fireEvent.change(puzzleSelect, { target: { value: '1' } });
    const hintButton = screen.getByText('Hint');
    fireEvent.click(hintButton);
    const hintMessage = screen.getByText('Hint: Row 1, Column 1 = 1');
    expect(hintMessage).not.toBeNull();
  });

  test('Clicking Hint does not modify the board', () => {
    render(<App />);
    const puzzleSelect = screen.getByRole('combobox');
    fireEvent.change(puzzleSelect, { target: { value: '1' } });
    const hintButton = screen.getByText('Hint');
    const cellBefore = screen.getAllByRole('gridcell')[0];
    const beforeText = cellBefore.textContent;
    expect(beforeText).toBe('');
    fireEvent.click(hintButton);
    const cellAfter = screen.getAllByRole('gridcell')[0];
    const afterText = cellAfter.textContent;
    expect(afterText).toBe('');
  });
  test('Incomplete board shows "Incomplete" status and no contradiction', () => {
    render(<App />);
    const puzzleSelect = screen.getByRole('combobox');
    fireEvent.change(puzzleSelect, { target: { value: '1' } });
    const statusMessage = screen.getByText('Incomplete - No contradictions detected');
    expect(statusMessage).not.toBeNull();
    const contradiction = screen.queryByText('Contradiction detected');
    expect(contradiction).toBeNull();
  });
  test('Pre-filled cell cannot be changed', () => {
    render(<App />);
    const puzzleSelect = screen.getByRole('combobox');
    fireEvent.change(puzzleSelect, { target: { value: '1' } });
    const cell = screen.getAllByRole('gridcell')[1];
    const beforeText = cell.textContent;
    expect(beforeText).toBe('2');
    fireEvent.focus(cell);
    fireEvent.keyDown(cell, { key: '5', code: 'Digit5' });
    const afterText = cell.textContent;
    expect(afterText).toBe('2');
});

  test('Reset Puzzle button resets edited cell', () => {
    render(<App />);
    const puzzleSelect = screen.getByRole('combobox');
    fireEvent.change(puzzleSelect, { target: { value: '1' } });
    const cell = screen.getAllByRole('gridcell')[0];
    expect(cell.textContent).toBe('');
    fireEvent.focus(cell);
    fireEvent.keyDown(cell, { key: '5', code: 'Digit5' });
    expect(cell.textContent).toBe('5');
    const resetButton = screen.getByText('Reset Puzzle');
    fireEvent.click(resetButton);
    expect(cell.textContent).toBe('');


  });

  test('Entering a digit that causes a contradiction shows "Contradiction detected" and can be cleared', () => {
    render(<App />);
    const puzzleSelect = screen.getByRole('combobox');
    fireEvent.change(puzzleSelect, { target: { value: '1' } });
    const cell = screen.getAllByRole('gridcell')[0];
    fireEvent.focus(cell);
    fireEvent.keyDown(cell, { key: '2', code: 'Digit2' });
    const statusMessage = screen.getByText('Contradiction detected');
    expect(statusMessage).not.toBeNull();
    fireEvent.keyDown(cell, { key: 'Backspace', code: 'Backspace' });
    const statusMessage2 = screen.getByText('Incomplete - No contradictions detected');
    expect(statusMessage2).not.toBeNull();
  });


    test('Naked Single explanation describes its limitations', () => {
    render(<App />);

    expect(
      screen.getByText(/Naked Single/i)
    ).not.toBeNull();

    expect(
      screen.getByText(/local/i)
    ).not.toBeNull();

    expect(
      screen.getByText(/does not guarantee/i)
    ).not.toBeNull();
  });

});