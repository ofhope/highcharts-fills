import type { FillFn } from '../../register.js';

/** Medium filled circles arranged on a grid. */
export const dotsMedium: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 6 6 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
      fill: color,
      stroke: 'none',
      strokeWidth: 0,
    },
    width: 12,
    height: 12,
    backgroundColor: background,
  },
});
