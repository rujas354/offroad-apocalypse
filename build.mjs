// Concatenate the parts in src/ and bundle them into game.js
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
const parts = ['world', 'car', 'fx', 'input', 'sfx', 'zom', 'fx2', 'shelter', 'build', 'phys'].map(p => readFileSync(`src/${p}.part.js`, 'utf8'));
writeFileSync('src/game.js', parts.join('\n'));
await build({ entryPoints: ['src/game.js'], bundle: true, minify: true, format: 'iife', outfile: 'game.js' });
console.log('game.js built');
