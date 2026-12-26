// Zero-Dependency Universal ESM Loader (Node.js · Browser · Cloudflare Workers)
// License: MIT (Open-Core Edition) | Pro Batch MCP & Commercial Packs: https://physmatlab.com/tools.html

let _cached = null;

export async function loadKernel(wasmUrlOrBytes = null) {
  if (_cached && !wasmUrlOrBytes) return _cached;
  let bytes;
  if (wasmUrlOrBytes instanceof Uint8Array || wasmUrlOrBytes instanceof ArrayBuffer) {
    bytes = wasmUrlOrBytes;
  } else if (typeof wasmUrlOrBytes === 'string' && typeof fetch === 'function') {
    const res = await fetch(wasmUrlOrBytes);
    if (!res.ok) throw new Error('WASM fetch failed: ' + res.status);
    bytes = await res.arrayBuffer();
  } else if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    const fs = await import('node:fs');
    const url = new URL('./exact_quant_wasm.wasm', import.meta.url);
    bytes = fs.readFileSync(url);
  } else {
    const res = await fetch(new URL('./exact_quant_wasm.wasm', import.meta.url));
    bytes = await res.arrayBuffer();
  }
  const mod = new WebAssembly.Module(bytes);
  const inst = new WebAssembly.Instance(mod, {});
  if (!wasmUrlOrBytes) _cached = inst.exports;
  return inst.exports;
}

export async function priceEuropeanOption({ spot, strike, rate = 0.05, sigma = 0.2, tau = 1.0, isPut = false }) {
  const k = await loadKernel();
  return {
    price: isPut ? k.bs_put_price(spot, strike, rate, sigma, tau) : k.bs_call_price(spot, strike, rate, sigma, tau),
    delta: isPut ? k.bs_put_delta(spot, strike, rate, sigma, tau) : k.bs_call_delta(spot, strike, rate, sigma, tau),
    gamma: k.bs_gamma(spot, strike, rate, sigma, tau),
    vega: k.bs_vega(spot, strike, rate, sigma, tau),
    theta: k.bs_call_theta(spot, strike, rate, sigma, tau),
    rho: k.bs_call_rho(spot, strike, rate, sigma, tau),
  };
}

export async function solveImpliedVol({ marketPrice, spot, strike, rate = 0.05, tau = 1.0, isPut = false }) {
  const k = await loadKernel();
  return k.bs_implied_vol(marketPrice, spot, strike, rate, tau, isPut ? 1.0 : 0.0);
}

export async function varianceDD106(values) {
  if (!Array.isArray(values) || values.length === 0) return 0;
  const k = await loadKernel();
  let sHi = 0.0, sLo = 0.0;
  for (let i = 0; i < values.length; i += 1) {
    const x = Number(values[i]);
    const tHi = k.dd_two_sum_hi(sHi, x);
    const tLo = k.dd_two_sum_lo(sHi, x) + sLo;
    sHi = k.dd_two_sum_hi(tHi, tLo);
    sLo = k.dd_two_sum_lo(tHi, tLo);
  }
  const n = values.length;
  const mHi = sHi / n;
  const mLo = (sLo + (sHi - mHi * n)) / n;
  let qHi = 0.0, qLo = 0.0;
  for (let i = 0; i < n; i += 1) {
    const d = (Number(values[i]) - mHi) - mLo;
    const pHi = k.dd_two_prod_hi(d, d);
    const pLo = k.dd_two_prod_lo(d, d);
    const tHi = k.dd_two_sum_hi(qHi, pHi);
    const tLo = k.dd_two_sum_lo(qHi, pHi) + qLo + pLo;
    qHi = k.dd_two_sum_hi(tHi, tLo);
    qLo = k.dd_two_sum_lo(tHi, tLo);
  }
  return (qHi + qLo) / n;
}
