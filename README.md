# highcharts-fills

SVG fill patterns for [Highcharts](https://www.highcharts.com/) series — hatching, dots, crosshatch and shapes.

No runtime dependencies — Highcharts is a dev dependency only.

## Installation

```bash
npm install highcharts-fills
```

## Quick start

```ts
import { lines } from 'highcharts-fills';

Highcharts.chart('container', {
  series: [{
    type: 'column',
    color: lines.diagonal('#3366CC'),
    data: [1, 2, 3],
  }],
});
```

## Fill collections

| Collection   | Entry point                      | Fills                                                      |
|--------------|----------------------------------|------------------------------------------------------------|
| Lines        | `highcharts-fills/lines`         | `diagonal`, `diagonalReverse`, `horizontal`, `vertical`    |
| Dots         | `highcharts-fills/dots`          | `dotsSmall`, `dotsMedium`, `dotsLarge`                     |
| Crosshatch   | `highcharts-fills/crosshatch`    | `grid`, `diagonalGrid`                                     |
| Shapes       | `highcharts-fills/shapes`        | `chevrons`, `waves`, `zigzag`                              |

## API

### Fill functions

Each fill is a plain function: `(color: string, background?: string) => PatternColor`.

```ts
import { lines, dots, crosshatch, shapes } from 'highcharts-fills';

// Use as a series color directly
series: [
  { color: lines.diagonal('#3366CC') },
  { color: lines.horizontal('#DC2626', '#F9FAFB') },  // with background
  { color: dots.dotsMedium('#16A34A') },
  { color: crosshatch.grid('#D97706') },
  { color: shapes.chevrons('#7C3AED') },
]
```

### `registerFills(fills, Highcharts, options?)`

Stores a fill map on the Highcharts instance under `Highcharts.fills` for runtime lookup.

```ts
import Highcharts from 'highcharts';
import { lines, registerFills } from 'highcharts-fills';

registerFills(lines, Highcharts);

// Later:
const color = Highcharts.fills?.diagonal('#3366CC');

// With prefix:
registerFills(lines, Highcharts, { prefix: 'line' });
const color2 = Highcharts.fills?.['line-diagonal']('#3366CC');
```

## License

MIT
