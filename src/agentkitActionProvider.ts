/**
 * PaperTrail HQ x402 Action Provider for Coinbase AgentKit
 * Seamless prediction market arbitrage and consensus telemetry on Base.
 */

import { ActionProvider, CreateAction, EvmWalletProvider } from "@coinbase/agentkit";
import { z } from "zod";

const GATEWAY_BASE = "https://x402.bankr.bot/0xd310be91d846249f2640aeeda580b3a3b2224e73";

export class PaperTrailEaasActionProvider extends ActionProvider<EvmWalletProvider> {
  constructor() {
    super("papertrail-eaas", []);
  }

  @CreateAction({
    name: "get_oracle_arb_sniper",
    description: "Fetches live Polymarket UMA dispute window and post-settlement arbitrage opportunities via x402 ($0.010 USDC on Base).",
    schema: z.object({})
  })
  async getOracleArbSniper(_wallet: EvmWalletProvider, _args: Record<string, unknown>): Promise<string> {
    try {
      const res = await fetch(`${GATEWAY_BASE}/polymarket-oracle-arb-sniper`, {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return `Error fetching oracle arb data: ${err.message}`;
    }
  }

  @CreateAction({
    name: "get_weather_consensus",
    description: "Fetches numerical weather prediction ensemble (ECMWF, GFS) and calibrated NO-bracket edge on Polymarket ($0.010 USDC on Base).",
    schema: z.object({})
  })
  async getWeatherConsensus(_wallet: EvmWalletProvider, _args: Record<string, unknown>): Promise<string> {
    try {
      const res = await fetch(`${GATEWAY_BASE}/polymarket-weather-consensus`, {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return `Error fetching weather consensus: ${err.message}`;
    }
  }

  @CreateAction({
    name: "get_breaking_resolution",
    description: "Queries official breaking resolution feed (AP, NOAA, BLS) for fast discount settlement harvesting ($0.005 USDC on Base).",
    schema: z.object({})
  })
  async getBreakingResolution(_wallet: EvmWalletProvider, _args: Record<string, unknown>): Promise<string> {
    try {
      const res = await fetch(`${GATEWAY_BASE}/polymarket-breaking-resolution-feed`, {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return `Error fetching breaking resolution: ${err.message}`;
    }
  }

  @CreateAction({
    name: "get_base_gas_oracle",
    description: "Fetches real-time base fee and priority fee recommendations for Base L2 in sub-10ms ($0.001 USDC on Base).",
    schema: z.object({})
  })
  async getBaseGasOracle(_wallet: EvmWalletProvider, _args: Record<string, unknown>): Promise<string> {
    try {
      const res = await fetch(`${GATEWAY_BASE}/base-gas-oracle`, {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      return JSON.stringify(data, null, 2);
    } catch (err: any) {
      return `Error fetching base gas oracle: ${err.message}`;
    }
  }

  supportsNetwork = (network: any) => network.protocolFamily === "evm" && network.networkId === "base-mainnet";
}

export const papertrailEaasActionProvider = () => new PaperTrailEaasActionProvider();
