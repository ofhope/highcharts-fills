import type { FillFn } from '../../register.js';

/** Repeating open chevrons pointing upward. */
export const chevrons: FillFn = (color, background) => ({
  pattern: {
    path: {
      d: 'M 0 7 L 5 2 L 10 7 M 0 13 L 5 8 L 10 13',
      stroke: color,
      strokeWidth: 2,
      fill: 'none',
    },
    width: 10,
    height: 10,
    backgroundColor: background,
  },
});
