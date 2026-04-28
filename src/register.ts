/**
 * Core types and the registerFills helper.
 *
 * Fill functions are plain functions — they have no dependency on Highcharts
 * and can be called directly as a series `color`.  registerFills is an
 * optional convenience that stores a named fill map on the Highcharts
 * instance for runtime lookup.
 */

/** SVG path descriptor inside a pattern. */
export interface PatternPath {
  d: string;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
}

/** Highcharts pattern object, used as a series `color` value. */
export interface Pattern {
  path: PatternPath;
  x?: number;
  y?: number;
  width: number;
  height: number;
  /** Default foreground colour for the pattern path. */
  color?: string;
  backgroundColor?: string;
  opacity?: number;
  id?: string;
}

/** A Highcharts colour value wrapping a pattern. */
export interface PatternColor {
  pattern: Pattern;
}

/**
 * A fill factory: call with a foreground colour (and optional background)
 * to get a PatternColor ready for use as `series.color`.
 *
 * @example
 * series: [{ type: 'column', color: lines.diagonal('#3366CC') }]
 */
export type FillFn = (color: string, background?: string) => PatternColor;

/** A named collection of fill factories. */
export type FillMap = Record<string, FillFn>;

/** Options for registerFills. */
export interface RegisterFillOptions {
  /**
   * String prepended to every key before storing, e.g. `prefix: 'line'`
   * turns `'diagonal'` into `'line-diagonal'`.
   */
  prefix?: string;
}

/**
 * Minimal Highcharts surface required to store a fill registry.
 * The `fills` property is added by registerFills.
 */
export interface HighchartsInstance {
  fills?: FillMap;
}

/**
 * Store a collection of fill factories on a Highcharts instance for later
 * runtime lookup via `Highcharts.fills`.
 *
 * @example
 * import Highcharts from 'highcharts';
 * import { lines, registerFills } from 'highcharts-fills';
 *
 * registerFills(lines, Highcharts);
 *
 * // Use directly:
 * const color = lines.diagonal('#3366CC');
 * // Or via the registry:
 * const color2 = Highcharts.fills?.diagonal('#3366CC');
 */
export function registerFills(
  fills: FillMap,
  Highcharts: HighchartsInstance,
  options: RegisterFillOptions = {},
): void {
  if (!Highcharts.fills) {
    Highcharts.fills = {};
  }
  const prefix = options.prefix ? `${options.prefix}-` : '';
  for (const [key, fn] of Object.entries(fills)) {
    Highcharts.fills[`${prefix}${key}`] = fn;
  }
}
