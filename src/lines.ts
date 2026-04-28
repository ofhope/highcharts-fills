/**
 * Line-based fill patterns: diagonal, diagonal-reverse, horizontal, vertical.
 *
 * @example
 * import { lines } from 'highcharts-fills/lines';
 * series: [{ type: 'column', color: lines.diagonal('#3366CC') }]
 */
import { diagonal, diagonalReverse, horizontal, vertical } from './fills/lines/index.js';
import type { FillMap } from './register.js';

export type { FillFn, FillMap, PatternColor, Pattern, PatternPath, RegisterFillOptions, HighchartsInstance } from './register.js';
export { registerFills } from './register.js';

export const lines: FillMap & {
  diagonal: typeof diagonal;
  diagonalReverse: typeof diagonalReverse;
  horizontal: typeof horizontal;
  vertical: typeof vertical;
} = { diagonal, diagonalReverse, horizontal, vertical };
