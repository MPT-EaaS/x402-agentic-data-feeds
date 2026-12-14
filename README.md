# PaperTrail HQ — x402 Agentic Data Feeds (EaaS)

[![x402 Protocol](https://img.shields.io/badge/protocol-x402%20v2-blue.svg)](https://x402.org)
[![Network: Base](https://img.shields.io/badge/network-Base%20(8453)-0052FF.svg)](https://base.org)
[![Asset: USDC](https://img.shields.io/badge/asset-USDC-2775CA.svg)](https://basescan.org/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913)
[![AWS AgentCore](https://img.shields.io/badge/AWS-Bedrock%20AgentCore-FF9900.svg)](https://aws.amazon.com/bedrock)
[![MCP Compliant](https://img.shields.io/badge/MCP-2024--11--05-green.svg)](./mcp-config.json)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1.0-orange.svg)](./openapi.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

High-throughput, quantitative, probabilistic, and meteorological inference feeds engineered specifically for autonomous on-chain agents on Base via x402 HTTP micropayments. Ready for AWS Bedrock AgentCore, Coinbase AgentKit, and ElizaOS.

- **Gateway Base URL**: `https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/`
- **Network**: Base Mainnet (`eip155:8453`)
- **Settlement Asset**: USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- **Protocol Specification**: [x402 HTTP micropayments](https://x402.org)
- **Settlement & Payee Wallet**: `0xd310be91d846249f2640aeeda580b3a3b2224e73`
- **Discovery Ping**: `https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/discovery-ping`

---

## Repository Topics & Taxonomy
`x402` · `aws-bedrock` · `agentcore` · `coinbase-bazaar` · `prediction-markets` · `polymarket` · `base` · `agentic-web3` · `ai-agents` · `mcp-server` · `coinbase-agentkit` · `elizaos` · `arbitrage` · `weather-consensus` · `automated-trading` · `token-security` · `fx-arbitrage` · `aerodrome-slipstream` · `dex-routing` · `morpho-vaults` · `aave-liquidation`

---

## Live Endpoints Catalog

| Endpoint | Method | Price (USDC) | Description | Primary Output |
| :--- | :--- | :--- | :--- | :--- |
| `/base-dex-optimal-route-pricer` | `GET, POST` | $0.008 | Real-time optimal DEX routing across Aerodrome Slipstream & Uniswap V3 on Base. | `optimalVenue`, `netExecutionDifferenceBps`, `routes`, `recommendedAction` |
| `/morpho-base-vault-radar` | `GET, POST` | $0.010 | Risk, net APY, utilization rates & deposit caps for curated Morpho vaults on Base. | `vaults`, `bestVault`, `bestNetApyPercent`, `recommendation` |
| `/aave-base-liquidation-radar` | `GET, POST` | $0.005 | Health factor, liquidation buffer & risk monitoring for Aave V3 positions on Base. | `healthFactor`, `liquidationBufferPercent`, `riskRating`, `actionAdvice` |
| `/base-token-security-audit` | `GET, POST` | $0.010 | Real-time token security firewall on Base (honeypots, buy/sell tax, LP locks, top-5 holders, proxy risk). | `tokenAddress`, `riskRating`, `isHoneypot`, `buyTaxPct`, `sellTaxPct`, `riskFlags`, `recommendation` |
| `/base-fx-parity-radar` | `GET, POST` | $0.015 | Onchain fiat-stable (EURC/USDC) vs TradFi interbank FX parity & divergence tracker with executable routes. | `timestamp`, `opportunitiesCount`, `pairs` (spreadBps, arbitrageSignal, netArbYieldBps) |
| `/aerodrome-slipstream-sentinel` | `GET, POST` | $0.008 | Aerodrome Slipstream CL pool telemetry (tick drift, in/out-of-range status, pool APR, rebalance recommendations). | `pair`, `currentPriceUsd`, `rangeStatus`, `distanceToLowerPct`, `distanceToUpperPct`, `actionRecommendation` |
| `/polymarket-oracle-arb-sniper` | `GET, POST` | $0.005 | UMA oracle dispute window & post-settlement gap sweeper. | `conditionId`, `activeOpportunitiesCount`, `opportunities` |
| `/polymarket-weather-consensus` | `GET, POST` | $0.005 | Numerical weather ensemble (GFS, Open-Meteo) vs Polymarket stations. | `city`, `timestamp`, `data` (safe brackets) |
| `/polymarket-breaking-resolution-feed` | `GET, POST` | $0.002 | Official breaking resolution feed for Polymarket settlements (AP/NOAA/BLS). | `status`, `verifiedOutcome`, `confidenceScore`, `umaStatus` |
| `/base-gas-oracle` | `GET, POST` | $0.001 | Ultra-fast Base L2 gas fee predictor & EIP-1559 congestion oracle. | `baseFeeGwei`, `maxPriorityFeePerGasGwei`, `congestion` |
| `/polymarket-foko-calldata-builder` | `POST` | $0.005 | Turnkey Polymarket CLOB FOK order builder with VWAP and EIP-712 payload. | `orderPayload`, `executionMetrics`, `eip712Domain` |
| `/eaas-batch-pricer` | `GET, POST` | $0.010 | Multi-market batch execution pricer (up to 10 markets, unified VWAP/slippage). | `results`, `totalEstimatedSlippagePct`, `marketsEvaluated` |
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

### 1. AWS Bedrock AgentCore & Coinbase x402 Bazaar
AWS Bedrock AgentCore agents can discover and consume PaperTrail EaaS feeds natively via Coinbase Developer Platform wallets:
```python
# AWS Bedrock AgentCore automatically resolves HTTP 402 loops via connected CDP Wallet
import boto3

agent_runtime = boto3.client("bedrock-agent-runtime", region_name="us-east-1")

response = agent_runtime.invoke_agent(
    agentId="papertrail-trading-agent",
    agentAliasId="prod",
    sessionId="session-001",
    inputText="Scan Polymarket oracle settlement arbitrage opportunities via PaperTrail EaaS"
)
```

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

### 3. ElizaOS Turnkey Character & Plugin
Run a fully autonomous alpha agent in one command using the pre-configured character:
```bash
# Launch PaperTrailAlpha agent with ElizaOS
pnpm start --characters characters/papertrail.character.json
```
- Character configuration: [`characters/papertrail.character.json`](./characters/papertrail.character.json)
- Plugin source: [`src/elizaosPlugin.ts`](./src/elizaosPlugin.ts)

---

## HTTP 402 Payment Challenge & Preview Structure

Every endpoint responds with standard `HTTP 402 Payment Required` until paid, including challenge headers and a live data preview payload so agents can verify data quality before paying:

```json
{
  "error": "Payment required",
  "amount": "0.005",
  "token": "USDC",
  "network": "eip155:8453",
  "payTo": "0xd310be91d846249f2640aeeda580b3a3b2224e73",
  "samplePreview": {
    "status": "sample_data",
    "verifiedOutcome": "Arsenal Win",
    "impliedCertainty": 0.998,
    "confidenceScore": 0.998,
    "previewNote": "Full live telemetry, contract IDs and calldata unlocked upon payment verification"
  }
}
```

---

## Quickstart for Autonomous Agents

### 1. Direct cURL with x402 Payment Header
```bash
# Query the live Polymarket Oracle Arb Sniper feed
curl -i -X GET https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/polymarket-oracle-arb-sniper \
  -H "Accept: application/json" \
  -H "X-Payment: <SIGNED_EIP712_USDC_PAYMENT_PROOF>"
```

### 2. Python (Requests + x402 Challenge Loop)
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

- **Coinbase x402 Bazaar / AgentCore Metadata**: [`project_x402_drop_kit.md`](./project_x402_drop_kit.md)
- **Directory Submissions & Ecosystem PR Templates**: [`SUBMISSIONS.md`](./SUBMISSIONS.md)
- **Machine Instructions / AI Crawler Index**: [`llms.txt`](./llms.txt)
- **OpenAPI 3.1 Spec**: [`openapi.json`](./openapi.json)
- **x402 Registry Manifest**: [`x402-manifest.json`](./x402-manifest.json)
- **MCP Client Config**: [`mcp-config.json`](./mcp-config.json)

---

## License
MIT License. Built for the autonomous agentic economy on Base.
