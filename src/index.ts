/**
 * highcharts-fills — main entry point.
 *
 * @example
 * import { lines, dots, crosshatch, shapes, registerFills } from 'highcharts-fills';
 * registerFills({ ...lines, ...dots }, Highcharts);
 *
 * // Use a fill directly as a series color:
 * series: [{ type: 'column', color: lines.diagonal('#3366CC') }]
 */
export { lines } from './lines.js';
export { dots } from './dots.js';
export { crosshatch } from './crosshatch.js';
export { shapes } from './shapes.js';
export { registerFills } from './register.js';
export type {
  FillFn,
  FillMap,
  PatternColor,
  Pattern,
  PatternPath,
  RegisterFillOptions,
  HighchartsInstance,
} from './register.js';
