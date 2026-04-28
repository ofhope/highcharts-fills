import type { FillFn } from '../../register.js';

/** Diagonal lines running from top-left to bottom-right (135°). */
export const diagonalReverse: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 0 L 10 10 M -1 9 L 1 11 M 9 -1 L 11 1',
      stroke: color,
      strokeWidth: 2,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
