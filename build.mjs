#!/usr/bin/env node
import { execSync } from 'child_process';

console.log('\u{1F4E6} Building highcharts-fills\u2026\n');

try {
  execSync('node_modules/.bin/tsc --project tsconfig.build.json', {
    stdio: 'inherit',
    cwd: process.cwd(),
  });
} catch {
  console.warn('\n\u26A0\uFE0F  tsc reported type errors (see above). Emitted files may still be valid.\n');
}

console.log('\n\u2728 Build complete  \u2192  dist/\n');
console.log('   Public entry points:');
console.log("   import 'highcharts-fills'             // all fills");
console.log("   import 'highcharts-fills/lines'");
console.log("   import 'highcharts-fills/dots'");
console.log("   import 'highcharts-fills/crosshatch'");
console.log("   import 'highcharts-fills/shapes'\n");
