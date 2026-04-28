import type { FillFn } from '../../register.js';

/** Two sets of diagonal lines crossing to form a diamond grid. */
export const diagonalGrid: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 10 L 10 0 M 0 0 L 10 10 M -1 1 L 1 -1 M 9 11 L 11 9 M -1 9 L 1 11 M 9 -1 L 11 1',
      stroke: color,
      strokeWidth: 1.5,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
