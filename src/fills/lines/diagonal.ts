import type { FillFn } from '../../register.js';

/** Diagonal lines running from bottom-left to top-right (45°). */
export const diagonal: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 10 L 10 0 M -1 1 L 1 -1 M 9 11 L 11 9',
      stroke: color,
      strokeWidth: 2,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
