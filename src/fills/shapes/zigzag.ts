import type { FillFn } from '../../register.js';

/** Sharp zigzag / sawtooth pattern. */
export const zigzag: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 5 L 5 0 L 10 5 L 15 0 L 20 5',
      stroke: color,
      strokeWidth: 2,
      fill: 'none',
    },
    width: 20,
    height: 10,
    backgroundColor: background,
  },
});
