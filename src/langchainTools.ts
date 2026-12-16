/**
 * PaperTrail HQ x402 Tool Wrappers for LangChain (TypeScript/JavaScript)
 * Real-time prediction market arbitrage and weather consensus data feeds on Base.
 */

import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

const GATEWAY_BASE = "https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73";

/**
 * Tool: Polymarket UMA Oracle & Post-Settlement Arb Sniper ($0.005 USDC)
 */
export const oracleArbSniperTool = new DynamicStructuredTool({
  name: "papertrail_oracle_arb_sniper",
  description: "Queries live post-settlement gaps and UMA dispute window arbitrage opportunities on Polymarket via x402 on Base ($0.005 USDC).",
  schema: z.object({
    category: z.enum(["sports", "macro", "all"]).optional().default("all").describe("Category filter for active settlement opportunities")
  }),
  func: async ({ category }) => {
    try {
      const url = new URL(`${GATEWAY_BASE}/polymarket-oracle-arb-sniper`);
      if (category && category !== "all") url.searchParams.set("category", category);

      const res = await fetch(url.toString(), {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return JSON.stringify({ error: `Failed to query Oracle Arb Sniper: ${err.message}` });
    }
  }
});

/**
 * Tool: Numerical Weather Consensus Engine ($0.005 USDC)
 */
export const weatherConsensusTool = new DynamicStructuredTool({
  name: "papertrail_weather_consensus",
  description: "Queries ECMWF and GFS numerical weather prediction ensemble vs Polymarket ASOS temperature brackets for high-certainty NO yields ($0.005 USDC).",
  schema: z.object({
    city: z.enum(["seoul", "madrid", "london", "nyc", "all"]).optional().default("all").describe("Target city for calibrated temperature forecast")
  }),
  func: async ({ city }) => {
    try {
      const url = new URL(`${GATEWAY_BASE}/polymarket-weather-consensus`);
      if (city && city !== "all") url.searchParams.set("city", city);

      const res = await fetch(url.toString(), {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return JSON.stringify({ error: `Failed to query Weather Consensus: ${err.message}` });
    }
  }
});

/**
 * Tool: Official Breaking Resolution & Lead-Lock Feed ($0.002 USDC)
 */
export const breakingResolutionTool = new DynamicStructuredTool({
  name: "papertrail_breaking_resolution",
  description: "Queries breaking verified resolutions (AP, NOAA, BLS consensus) and sports lead-locks (min 80+, >=2 lead) for discount settlement harvesting ($0.002 USDC).",
  schema: z.object({}),
  func: async () => {
    try {
      const res = await fetch(`${GATEWAY_BASE}/polymarket-breaking-resolution-feed`, {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return JSON.stringify({ error: `Failed to query Breaking Resolution: ${err.message}` });
    }
  }
});

/**
 * Tool: Base L2 Gas & Priority Fee Sentinel ($0.001 USDC)
 */
export const baseGasOracleTool = new DynamicStructuredTool({
  name: "papertrail_base_gas_oracle",
  description: "Sub-millisecond Base L2 base fee, blob space, and priority fee execution guidance ($0.001 USDC).",
  schema: z.object({}),
  func: async () => {
    try {
      const res = await fetch(`${GATEWAY_BASE}/base-gas-oracle`, {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return JSON.stringify({ error: `Failed to query Base Gas Oracle: ${err.message}` });
    }
  }
});

export const papertrailLangChainTools = [
  oracleArbSniperTool,
  weatherConsensusTool,
  breakingResolutionTool,
  baseGasOracleTool
];
