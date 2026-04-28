/**
 * Crosshatch fill patterns: square grid and diagonal grid.
 *
 * @example
 * import { crosshatch } from 'highcharts-fills/crosshatch';
 * series: [{ type: 'column', color: crosshatch.grid('#3366CC') }]
 */
import { grid, diagonalGrid } from './fills/crosshatch/index.js';
import type { FillMap } from './register.js';

export type { FillFn, FillMap, PatternColor, Pattern, PatternPath, RegisterFillOptions, HighchartsInstance } from './register.js';
export { registerFills } from './register.js';

export const crosshatch: FillMap & {
  grid: typeof grid;
  diagonalGrid: typeof diagonalGrid;
} = { grid, diagonalGrid };
