import type { FillFn } from '../../register.js';

/** Small filled circles arranged on a grid. */
export const dotsSmall: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 5 5 m -1.5 0 a 1.5 1.5 0 1 0 3 0 a 1.5 1.5 0 1 0 -3 0',
      fill: color,
      stroke: 'none',
      strokeWidth: 0,
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
