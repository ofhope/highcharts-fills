/**
 * Shape-based fill patterns: chevrons, waves and zigzag.
 *
 * @example
 * import { shapes } from 'highcharts-fills/shapes';
 * series: [{ type: 'column', color: shapes.chevrons('#3366CC') }]
 */
import { chevrons, waves, zigzag } from './fills/shapes/index.js';
import type { FillMap } from './register.js';

export type { FillFn, FillMap, PatternColor, Pattern, PatternPath, RegisterFillOptions, HighchartsInstance } from './register.js';
export { registerFills } from './register.js';

export const shapes: FillMap & {
  chevrons: typeof chevrons;
  waves: typeof waves;
  zigzag: typeof zigzag;
} = { chevrons, waves, zigzag };
