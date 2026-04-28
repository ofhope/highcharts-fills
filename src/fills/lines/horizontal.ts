import type { FillFn } from '../../register.js';

/** Evenly-spaced horizontal lines. */
export const horizontal: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 5 L 10 5',
      stroke: color,
      strokeWidth: 2,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
