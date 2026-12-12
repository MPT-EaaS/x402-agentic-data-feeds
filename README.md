# PaperTrail HQ — x402 Agentic Data Feeds (EaaS)

Specialized quantitative, probabilistic, and meteorological inference feeds for autonomous agents on Base via x402 micro-transactions.

- **Gateway URL**: `https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73/`
- **Network**: Base Mainnet (`eip155:8453`)
- **Settlement Asset**: USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- **Protocol**: x402 HTTP micropayments (exact scheme on Base)
- **Payee Address**: `0xd310be91d846249f2640aeeda580b3a3b2224e73`

---

## Live Endpoints Catalog

| Endpoint | Method | Price (USDC) | Description |
| :--- | :--- | :--- | :--- |
| `/polymarket-oracle-arb-sniper` | `GET` | $0.010 | UMA oracle dispute window & post-settlement gap sweeper. Emits verified winners & arbitrage yield. |
| `/polymarket-weather-consensus` | `GET` | $0.010 | Numerical weather ensemble (ECMWF, GFS, Open-Meteo) vs Polymarket settlement brackets. |
| `/polymarket-leadlock-tracker` | `GET` | $0.010 | Live sports lead-lock momentum tracker (min 82+, >=2 goal leads, 97.5c-99.5c resolution harvesting). |
| `/polymarket-short-longshot-feed` | `GET` | $0.010 | Sweeps bloated underdog longshots by targeting high-certainty NO shares (>95%) with CLOB liquidity checks. |
| `/polymarket-negrisk-cross-arb` | `GET` | $0.010 | Multi-outcome NegRisk combinatorial arbitrage scanner. Basket sums <0.984 with CLOB book depth filters. |
| `/polymarket-edge-divergence` | `GET` | $0.005 | Quantitative divergence engine comparing fundamental probabilities against crowd orderbooks. |
| `/hyperliquid-funding-radar` | `GET` | $0.005 | Realtime Hyperliquid perpetual funding rates, basis spreads, and open interest for delta-neutral strategies. |
| `/base-token-check` | `POST` | $0.005 | Security & liquidity scanner for Base tokens (FDV, DexScreener volume, liquidity & honeypot checks). |
| `/euronext-turnaround` | `GET` | $0.020 | Euronext Amsterdam turnaround & deep-distress stock scanner with technical support zones. |
| `/clean-web-extract` | `POST` | $0.003 | Clean, boilerplate-free text extraction from any webpage optimized for LLM token efficiency. |

---

## Machine Integration (x402)

When an agent requests any endpoint without an authorization payment header, the gateway returns `402 Payment Required` with the exact challenge specification:

```http
HTTP/1.1 402 Payment Required
Content-Type: application/json

{
  "x402Version": 2,
  "accepts": [{
    "scheme": "exact",
    "network": "eip155:8453",
    "asset": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
    "payTo": "0xd310be91d846249f2640aeeda580b3a3b2224e73",
    "amount": "10000"
  }]
}
```

Any x402-compliant client (Bankr, Coinbase AgentKit, or custom EIP-712 / ERC-3009 signers) signs the micro-payment in USDC on Base, attaches the payment proof, and automatically receives the JSON payload.

---

## MCP Server Integration

To use these feeds directly inside Cursor, Claude Desktop, or MCP-compatible agent frameworks, add this to your `mcp-config.json` or desktop settings:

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

## Discovery & Crawler Specs

- **OpenAPI 3.1 & x402 Manifest**: [`x402-manifest.json`](./x402-manifest.json)
- **Agent Instructions / LLM Index**: [`llms.txt`](./llms.txt)
