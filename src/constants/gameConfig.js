// src/constants/gameConfig.js

// The 52 continuous track cells going clockwise around the board.
// The board is 15x15. Coordinates are [col(x), row(y)].
export const PATH = [
  [1, 6],
  [2, 6],
  [3, 6],
  [4, 6],
  [5, 6], // Red path start
  [6, 5],
  [6, 4],
  [6, 3],
  [6, 2],
  [6, 1],
  [6, 0],
  [7, 0],
  [8, 0],
  [8, 1],
  [8, 2],
  [8, 3],
  [8, 4],
  [8, 5], // Green path start is [8, 1]
  [9, 6],
  [10, 6],
  [11, 6],
  [12, 6],
  [13, 6],
  [14, 6],
  [14, 7],
  [14, 8],
  [13, 8],
  [12, 8],
  [11, 8],
  [10, 8],
  [9, 8], // Yellow path start is [13, 8]
  [8, 9],
  [8, 10],
  [8, 11],
  [8, 12],
  [8, 13],
  [8, 14],
  [7, 14],
  [6, 14],
  [6, 13],
  [6, 12],
  [6, 11],
  [6, 10],
  [6, 9], // Blue path start is [6, 13]
  [5, 8],
  [4, 8],
  [3, 8],
  [2, 8],
  [1, 8],
  [0, 8],
  [0, 7],
  [0, 6],
];

// Players setup
export const PLAYERS = ["red", "green", "yellow", "blue"];

// Start positions in the PATH array
export const START_POSITIONS = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

// Safe zones indices in the PATH
export const SAFE_ZONES = [0, 8, 13, 21, 26, 34, 39, 47];

// Home paths for each color (5 cells each) leading to center
export const HOME_PATHS = {
  red: [
    [1, 7],
    [2, 7],
    [3, 7],
    [4, 7],
    [5, 7],
  ],
  green: [
    [7, 1],
    [7, 2],
    [7, 3],
    [7, 4],
    [7, 5],
  ],
  yellow: [
    [13, 7],
    [12, 7],
    [11, 7],
    [10, 7],
    [9, 7],
  ],
  blue: [
    [7, 13],
    [7, 12],
    [7, 11],
    [7, 10],
    [7, 9],
  ],
};

// Target squares (center) for final animation
export const CENTER = {
  red: [6, 7],
  green: [7, 6],
  yellow: [8, 7],
  blue: [7, 8],
};

// Initial position of tokens inside their Home Yards
// These are rough visually centered spots in a 6x6 grid at the corners.
export const HOME_YARD_POSITIONS = {
  red: [
    [1, 1],
    [4, 1],
    [1, 4],
    [4, 4],
  ], // Top-left
  green: [
    [10, 1],
    [13, 1],
    [10, 4],
    [13, 4],
  ], // Top-right
  yellow: [
    [10, 10],
    [13, 10],
    [10, 13],
    [13, 13],
  ], // Bottom-right
  blue: [
    [1, 10],
    [4, 10],
    [1, 13],
    [4, 13],
  ], // Bottom-left
};
