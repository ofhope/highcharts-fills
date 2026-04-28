import type { FillFn } from '../../register.js';

/** Smooth sinusoidal wave pattern. */
export const waves: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 5 C 2.5 2 5 2 5 5 C 5 8 7.5 8 10 5',
      stroke: color,
      strokeWidth: 2,
      fill: 'none',
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
