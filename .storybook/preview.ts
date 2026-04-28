import type { Preview } from '@storybook/react-vite';
import Highcharts from 'highcharts';
import * as patternFillModule from 'highcharts/modules/pattern-fill.js';
import { lines, dots, crosshatch, shapes, registerFills } from '../src/index.js';

// `import *` handles CJS/ESM interop more reliably than a default import.
// The init function may land on .default depending on the bundler context.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const patternFillInit = (patternFillModule as any).default ?? patternFillModule;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
if (typeof patternFillInit === 'function') patternFillInit(Highcharts as any);

// Register all fill collections on the Highcharts instance so stories can
// also reference fills via Highcharts.fills if needed.
registerFills({ ...lines, ...dots, ...crosshatch, ...shapes }, Highcharts);

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: 'todo' },
  },
};

export default preview;
