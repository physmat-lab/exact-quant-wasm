import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel, priceEuropeanOption, solveImpliedVol, varianceDD106 } from './index.mjs';

const raw = fs.readFileSync(new URL('./exact_quant_wasm.wasm', import.meta.url));
const mod = new WebAssembly.Module(raw);
assert.equal(WebAssembly.Module.imports(mod).length, 0, 'WASM must have zero imports');
const k = await loadKernel();
const opt = await priceEuropeanOption({ spot: 100, strike: 100, rate: 0.05, sigma: 0.2, tau: 1.0 });
assert.ok(Math.abs(opt.price - 10.450583) < 1e-4);
const iv = await solveImpliedVol({ marketPrice: opt.price, spot: 100, strike: 100, rate: 0.05, tau: 1.0 });
assert.ok(Math.abs(iv - 0.2) < 1e-6);
const vDD = await varianceDD106([1e9 + 1, 1e9 + 2, 1e9 + 3]);
assert.ok(Math.abs(vDD - 2 / 3) < 1e-10);
assert.equal(k.fp64_naive_variance_3(1e9, 1, 2, 3), 0);
console.log('PASS: exact_quant_wasm zero-import WASM32 tests verified');
