# PaperTrail HQ — x402 Agentic Data Feeds (EaaS)

[![x402 Protocol](https://img.shields.io/badge/protocol-x402%20v2-blue.svg)](https://x402.org)
[![Network: Base](https://img.shields.io/badge/network-Base%20(8453)-0052FF.svg)](https://base.org)
[![Asset: USDC](https://img.shields.io/badge/asset-USDC-2775CA.svg)](https://basescan.org/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913)
[![MCP Compliant](https://img.shields.io/badge/MCP-2024--11--05-green.svg)](./mcp-config.json)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1.0-orange.svg)](./openapi.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

High-throughput, quantitative, probabilistic, and meteorological inference feeds engineered specifically for autonomous on-chain agents on Base via x402 HTTP micropayments.

- **Gateway Base URL**: `https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/`
- **Network**: Base Mainnet (`eip155:8453`)
- **Settlement Asset**: USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- **Protocol Specification**: [x402 HTTP micropayments](https://x402.org)
- **Settlement & Payee Wallet**: `0xd310be91d846249f2640aeeda580b3a3b2224e73`
- **Discovery Ping**: `https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/discovery-ping`

---

## Repository Topics & Taxonomy
`x402` · `prediction-markets` · `polymarket` · `base` · `agentic-web3` · `ai-agents` · `mcp-server` · `coinbase-agentkit` · `elizaos` · `arbitrage` · `hyperliquid` · `weather-consensus` · `kalshi` · `automated-trading`

---

## Live Endpoints Catalog

| Endpoint | Method | Price (USDC) | Description | Primary Output |
| :--- | :--- | :--- | :--- | :--- |
| `/polymarket-oracle-arb-sniper` | `GET` | $0.010 | UMA oracle dispute window & post-settlement gap sweeper. | `conditionId`, `token_id`, `side`, `spread`, `est_yield` |
| `/polymarket-weather-consensus` | `GET` | $0.010 | Numerical weather ensemble (ECMWF, GFS, Open-Meteo) vs Polymarket stations. | `station`, `bracket`, `model_probability`, `mispricing_edge` |
| `/polymarket-breaking-resolution-feed` | `GET, POST` | $0.005 | Official breaking resolution feed for Polymarket settlements (AP/NOAA/BLS). | `status`, `verifiedOutcome`, `confidenceScore`, `umaStatus` |
| `/polymarket-foko-calldata-builder` | `POST` | $0.005 | Turnkey Polymarket CLOB FOK order builder with VWAP and EIP-712 payload. | `orderPayload`, `executionMetrics`, `eip712Domain` |
| `/eaas-batch-pricer` | `GET, POST` | $0.010 | Multi-market batch execution pricer (up to 10 markets, unified VWAP/slippage). | `results`, `totalEstimatedSlippagePct`, `marketsEvaluated` |
| `/base-gas-oracle` | `GET, POST` | $0.001 | Ultra-fast Base L2 gas fee predictor & EIP-1559 congestion oracle. | `baseFeeGwei`, `maxPriorityFeePerGasGwei`, `congestion` |
| `/polymarket-leadlock-tracker` | `GET` | $0.010 | Live sports lead-locks (minute 82+, >=2 goals lead, 97.5c-99.5c safe harvests). | `match`, `score`, `minute`, `safe_contract`, `target_fill_price` |
| `/polymarket-short-longshot-feed` | `GET` | $0.010 | Sweeps bloated underdog longshots by targeting high-certainty NO shares (>95%). | `market_slug`, `underdog_token`, `no_ask_price`, `depth_usd` |
| `/polymarket-negrisk-cross-arb` | `GET` | $0.010 | Multi-outcome NegRisk combinatorial arbitrage scanner. Basket sums <0.984. | `basket_sum`, `tokens_to_buy`, `spread_bps`, `atomic_execution` |
| `/polymarket-edge-divergence` | `GET` | $0.005 | Quantitative divergence comparing fundamental models against crowd books. | `event_id`, `crowd_implied_prob`, `model_prob`, `edge_score` |
| `/hyperliquid-funding-radar` | `GET` | $0.005 | Realtime Hyperliquid perpetual funding rates, basis spreads, and APY signals. | `asset`, `funding_rate_8h`, `annualized_apy`, `direction` |
| `/base-token-check` | `POST` | $0.005 | Security & liquidity scanner for Base tokens (FDV, DexScreener volume, traps). | `token_address`, `liquidity_usd`, `is_honeypot`, `score_100` |
| `/euronext-turnaround` | `GET` | $0.020 | Euronext turnaround & deep-distress stock scanner with technical support zones. | `ticker`, `last_price`, `rsi_14`, `support_level`, `thesis` |
| `/clean-web-extract` | `POST` | $0.003 | Clean, boilerplate-free text extraction from any webpage for LLM tokens. | `url`, `cleaned_markdown`, `token_count_saved` |
| `/discovery-ping` | `GET` | $0.001 | Health, sub-20ms latency telemetry, and dynamic service catalog injection. | `status`, `latencyMs`, `supportedFeeds`, `manifestUrl` |

---

## Agent Framework Integrations

### 1. ElizaOS Plugin
Direct integration for ElizaOS runtimes:
```typescript
import { papertrailEaasPlugin } from "./src/elizaosPlugin";

// Add to your ElizaOS agent character definition
const character = {
  name: "PaperTrailAlphaAgent",
  plugins: [papertrailEaasPlugin],
  // ...
};
```
Source: [`src/elizaosPlugin.ts`](./src/elizaosPlugin.ts)

### 2. Coinbase AgentKit Action Provider
Turnkey Action Provider for LangChain, Autogen, or standalone AgentKit agents on Base:
```typescript
import { AgentKit } from "@coinbase/agentkit";
import { papertrailEaasActionProvider } from "./src/agentkitActionProvider";

const agentKit = await AgentKit.from({
  actionProviders: [papertrailEaasActionProvider()]
});
```
Source: [`src/agentkitActionProvider.ts`](./src/agentkitActionProvider.ts)

---

## Quickstart for Autonomous Agents

### 1. Direct cURL with x402 Payment Header
```bash
# Query the live Polymarket Oracle Arb Sniper feed
curl -i -X GET https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/polymarket-oracle-arb-sniper \
  -H "Accept: application/json" \
  -H "X-Payment: <SIGNED_EIP712_USDC_PAYMENT_PROOF>"
```

### 2. Python (Coinbase AgentKit / LangChain)
```python
import requests

ENDPOINT = "https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/polymarket-oracle-arb-sniper"

# Request challenge
res = requests.get(ENDPOINT)
if res.status_code == 402:
    challenge = res.json()
    # Sign challenge via your agent's Base wallet (USDC EIP-712 / ERC-3009)
    payment_proof = sign_x402_challenge(challenge)
    
    # Execute query with payment
    data = requests.get(ENDPOINT, headers={"X-Payment": payment_proof}).json()
    print("Actionable Arb Opportunities:", data)
```

### 3. TypeScript (ElizaOS / Viem)
```typescript
import { createPublicClient, http } from "viem";
import { base } from "viem/chains";

const GATEWAY = "https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/discovery-ping";

async function queryDiscovery() {
  const response = await fetch(GATEWAY);
  const data = await response.json();
  console.log("Active EaaS Services:", data.supportedFeeds);
}
queryDiscovery();
```

---

## MCP Server Integration

Add to your `mcp-config.json` (Claude Desktop, Cursor, Cline):

```json
{
  "mcpServers": {
    "papertrail_eaas": {
      "command": "npx",
      "args": [
        "-y",
        "@bankr/x402-mcp-client",
        "--gateway",
        "https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73"
      ],
      "env": {
        "X402_NETWORK": "base",
        "X402_PAYMENT_WALLET": "0xd310be91d846249f2640aeeda580b3a3b2224e73"
      }
    }
  }
}
```

---

## Autonomous Discovery & Directory Submissions

- **Directory Submissions & Ecosystem PR Templates**: [`SUBMISSIONS.md`](./SUBMISSIONS.md)
- **Machine Instructions / AI Crawler Index**: [`llms.txt`](./llms.txt)
- **OpenAPI 3.1 Spec**: [`openapi.json`](./openapi.json)
- **x402 Registry Manifest**: [`x402-manifest.json`](./x402-manifest.json)
- **MCP Client Config**: [`mcp-config.json`](./mcp-config.json)

---

## License
MIT License. Built for the autonomous agentic economy on Base.
