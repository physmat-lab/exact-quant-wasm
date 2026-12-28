<div align="center">

[![Zero-Import WASM](https://img.shields.io/badge/Zero--Import-7.2_KB_WASM32-0E0E0E?style=for-the-badge&logo=webassembly&logoColor=5EEAD4)](https://physmatlab.com/tools.html) [![License: MIT](https://img.shields.io/badge/License-MIT-0E0E0E?style=for-the-badge&logoColor=FAFAFA)](./LICENSE)

</div>

# ExactQuant WASM32 — Black-Scholes Greeks, Implied Vol & 106-bit Double-Double Variance

> Zero-import 7 KB WebAssembly kernel delivering analytic Black-Scholes Greeks, Newton-Raphson IV (<1 us), 8-pt Gauss-Legendre quadrature & catastrophic-cancellation-free 106-bit DD variance.

- **Binary Footprint**: `7268 bytes` · **Zero WASM Imports** (`imports === 0`) · **Zero npm Dependencies**
- **SHA-256**: `d1bb69faa17b5a8818fde752f0f1480182be184eccd26287499b5df953a9215a`
- **Live Zero-Upload Browser Sandbox**: https://physmatlab.com/tools.html
- **Remote MCP & x402 Edge Gateway**: `https://api.physmatlab.com/mcp` (tool: `compute_quant_greeks_dd`)
- **License**: MIT Open-Core Edition (`RED_OCEAN_CRUSHER`)

## Quick Start (Node.js / Browser / Cloudflare Workers)

```bash
git clone https://github.com/physmat-lab/exact-quant-wasm.git
cd exact-quant-wasm
node test.mjs
node cli.mjs
```

## Verified Benchmarks

| Metric | Measured Result |
|---|---|
| WASM Size & Imports | 7.2 KB · 0 Imports |
| DD106 Variance (1e9+[1,2,3]) | 0.666666666667 (vs FP64: 0.0) |
| Native CUDA Pro Backend | 1,485.5 Melem/s (166.5x NumPy) |

## Open-Core vs Commercial Pro

| Tier | Scope | Access |
|---|---|---|
| **Free MIT Open-Core** | MIT open-source zero-upload WASM32 + ESM + CLI for single-option & small-batch (<=10,000 legs) pricing + 1 free MCP call. | This Repo & [Browser Sandbox](https://physmatlab.com/tools.html) |
| **Commercial Pro / Enterprise** | Batch portfolio risk matrices (up to 1,000 legs/call via $9 Starter / $39mo / x402 Base USDC) + $1,500 native CUDA/AVX2 166.5x NumPy acceleration sprint. | [PhysMat Lab Pricing](https://physmatlab.com/pricing.html) · [Enterprise](https://physmatlab.com/enterprise.html) |

---

### Part of the PhysMat Lab Open-Core Ecosystem

- **Interactive Web Sandbox**: [Run Live in Zero-Upload WASM32 Browser Lab](https://physmatlab.com/tools.html)
- **Zero-Login 17-Tool MCP**: `https://api.physmatlab.com/mcp` ([Setup Guide](https://physmatlab.com/mcp.html))
- **Engineering Benchmarks & Journal**: [physmatlab.com/blog.html](https://physmatlab.com/blog.html)
- **Support & Commercial Licensing**: `hello@physmatlab.com` · `licensing@physmatlab.com`
