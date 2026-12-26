#!/usr/bin/env node
import { loadKernel, priceEuropeanOption, solveImpliedVol, varianceDD106 } from './index.mjs';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('exact-quant-wasm (MIT Open-Core WASM32) — https://physmatlab.com/tools.html');
  console.log('Usage: exact-quant-wasm [--demo | --bench]');
  process.exit(0);
}

const k = await loadKernel();
const g = await priceEuropeanOption({ spot: 100, strike: 100, rate: 0.05, sigma: 0.25, tau: 1.0 });
const iv = await solveImpliedVol({ marketPrice: g.price, spot: 100, strike: 100, rate: 0.05, tau: 1.0 });
const ddVar = await varianceDD106([1e9 + 1, 1e9 + 2, 1e9 + 3]);
const fp64Var = k.fp64_naive_variance_3(1e9, 1, 2, 3);
console.log(JSON.stringify({ ok: true, greeks: g, recovered_iv: iv, dd106_variance: ddVar, fp64_naive_variance: fp64Var }, null, 2));
