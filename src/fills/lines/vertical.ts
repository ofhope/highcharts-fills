import type { FillFn } from '../../register.js';

/** Evenly-spaced vertical lines. */
export const vertical: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 5 0 L 5 10',
      stroke: color,
      strokeWidth: 2,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
