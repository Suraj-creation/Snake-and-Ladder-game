
import { SnakeLadderMap } from './types';

export const BOARD_SIZE = 10; // 10x10
export const TOTAL_CELLS = 100;

// Ladders (Start -> End)
export const LADDERS: SnakeLadderMap = {
  2: 38,
  7: 14,
  8: 31,
  15: 26,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  78: 98,
  87: 94
};

// Snakes (Start -> End)
export const SNAKES: SnakeLadderMap = {
  16: 6,
  46: 25,
  49: 11,
  62: 19,
  64: 60,
  74: 53,
  89: 68,
  92: 88,
  95: 75,
  99: 80
};

export const PLAYER_COLORS = [
  '#ef4444', // Red 500
  '#3b82f6', // Blue 500
];

export const DICE_ANIMATION_DURATION = 800;
export const MOVE_STEP_DURATION = 300;
export const AI_DELAY = 1000;
