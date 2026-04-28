import type { FillFn } from '../../register.js';

/** Large filled circles — high density, low negative space. */
export const dotsLarge: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 7 7 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 3.5 3.5 0 1 0 -7 0',
      fill: color,
      stroke: 'none',
      strokeWidth: 0,
    },
    width: 14,
    height: 14,
    backgroundColor: background,
  },
});
