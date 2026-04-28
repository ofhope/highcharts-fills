/**
 * Dot fill patterns: small, medium and large filled circles.
 *
 * @example
 * import { dots } from 'highcharts-fills/dots';
 * series: [{ type: 'column', color: dots.dotsMedium('#3366CC') }]
 */
import { dotsSmall, dotsMedium, dotsLarge } from './fills/dots/index.js';
import type { FillMap } from './register.js';

export type { FillFn, FillMap, PatternColor, Pattern, PatternPath, RegisterFillOptions, HighchartsInstance } from './register.js';
export { registerFills } from './register.js';

export const dots: FillMap & {
  dotsSmall: typeof dotsSmall;
  dotsMedium: typeof dotsMedium;
  dotsLarge: typeof dotsLarge;
} = { dotsSmall, dotsMedium, dotsLarge };
