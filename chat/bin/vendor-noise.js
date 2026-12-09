#!/usr/bin/env node
// Copies the files the noise filter needs into chat/public/vendor/rnnoise
// (not kept in git): the audio worklet and the two WebAssembly builds of
// the filter (with and without SIMD), all from node_modules.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const from = join(root, 'node_modules', '@sapphi-red', 'web-noise-suppressor', 'dist');
const out = join(root, 'chat', 'public', 'vendor', 'rnnoise');
mkdirSync(out, { recursive: true });
copyFileSync(join(from, 'rnnoise', 'workletProcessor.js'), join(out, 'rnnoiseWorklet.js'));
copyFileSync(join(from, 'rnnoise.wasm'), join(out, 'rnnoise.wasm'));
copyFileSync(join(from, 'rnnoise_simd.wasm'), join(out, 'rnnoise_simd.wasm'));
console.log('Copied the noise filter files to chat/public/vendor/rnnoise.');
