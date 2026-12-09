#!/usr/bin/env node
// Puts the files the background blur needs into chat/public/vendor/mediapipe
// (not kept in git): the WebAssembly runtime from node_modules and the
// person-segmentation model, downloaded once and checked against its hash.
import { copyFileSync, existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = join(root, 'chat', 'public', 'vendor', 'mediapipe');
mkdirSync(out, { recursive: true });

for (const f of ['vision_wasm_internal.js', 'vision_wasm_internal.wasm', 'vision_wasm_nosimd_internal.js', 'vision_wasm_nosimd_internal.wasm']) {
  copyFileSync(join(root, 'node_modules', '@mediapipe', 'tasks-vision', 'wasm', f), join(out, f));
}

const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';
const MODEL_SHA256 = '191ac9529ae506ee0beefa6b2c945a172dab9d07d1e802a290a4e4038226658b';
const model = join(out, 'selfie_segmenter.tflite');
const sha = (buf) => createHash('sha256').update(buf).digest('hex');
if (!existsSync(model) || sha(readFileSync(model)) !== MODEL_SHA256) {
  const res = await fetch(MODEL_URL);
  if (!res.ok) throw new Error(`Model download failed: HTTP ${res.status}`);
  const body = Buffer.from(await res.arrayBuffer());
  if (sha(body) !== MODEL_SHA256) throw new Error('The downloaded model does not match the expected checksum.');
  writeFileSync(model, body);
}
console.log('Copied the background blur files to chat/public/vendor/mediapipe.');
