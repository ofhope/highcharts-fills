import type { FillFn } from '../../register.js';

/** Horizontal and vertical lines forming a square grid. */
export const grid: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 5 L 10 5 M 5 0 L 5 10',
      stroke: color,
      strokeWidth: 1.5,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
