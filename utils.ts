
import { BOARD_SIZE, TOTAL_CELLS } from './constants';
import { Coords } from './types';

/**
 * Converts a cell number (1-100) to grid coordinates (x, y)
 * Bottom-left is 1, top-left/right is 100.
 * Zig-zag pattern:
 * Row 0: 1-10 (L to R)
 * Row 1: 20-11 (R to L)
 * ...
 */
export const getCellCoords = (cellNum: number): Coords => {
  const zeroIndexed = cellNum - 1;
  const row = Math.floor(zeroIndexed / BOARD_SIZE);
  let col = zeroIndexed % BOARD_SIZE;

  // Alternate column order for zig-zag
  if (row % 2 !== 0) {
    col = (BOARD_SIZE - 1) - col;
  }

  // y: 0 is top in SVG, but row 0 is bottom.
  // So row 0 -> y: 9, row 9 -> y: 0.
  return {
    x: col,
    y: (BOARD_SIZE - 1) - row
  };
};

/**
 * Gets percentage coordinates for SVG drawing
 */
export const getCellPercentage = (cellNum: number): Coords => {
  const coords = getCellCoords(cellNum);
  const step = 100 / BOARD_SIZE;
  return {
    x: coords.x * step + step / 2,
    y: coords.y * step + step / 2
  };
};
