export type ChainKey = "bsc" | "base" | "polygon" | "ethereum" | "arbitrum" | "avalanche";

export interface ChainConfig {
  readonly key: ChainKey;
  readonly id: number;
  readonly name: string;
  readonly nativeCurrency: { readonly name: string; readonly symbol: string; readonly decimals: 18 };
  readonly wrappedNative: `0x${string}`;
  readonly explorer: string;
}

export const chains = {
  bsc: {
    key: "bsc",
    id: 56,
    name: "BNB Smart Chain",
    nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
    wrappedNative: "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
    explorer: "https://bscscan.com",
  },
  base: {
    key: "base",
    id: 8453,
    name: "Base",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    wrappedNative: "0x4200000000000000000000000000000000000006",
    explorer: "https://basescan.org",
  },
  polygon: {
    key: "polygon",
    id: 137,
    name: "Polygon",
    nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
    wrappedNative: "0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270",
    explorer: "https://polygonscan.com",
  },
  ethereum: {
    key: "ethereum",
    id: 1,
    name: "Ethereum",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    wrappedNative: "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2",
    explorer: "https://etherscan.io",
  },
  arbitrum: {
    key: "arbitrum",
    id: 42161,
    name: "Arbitrum One",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    wrappedNative: "0x82af49447d8a07e3bd95bd0d56f35241523fbab1",
    explorer: "https://arbiscan.io",
  },
  avalanche: {
    key: "avalanche",
    id: 43114,
    name: "Avalanche C-Chain",
    nativeCurrency: { name: "AVAX", symbol: "AVAX", decimals: 18 },
    wrappedNative: "0xb31f66aa3c1e785363f0875a1b74e27b85fd66c7",
    explorer: "https://snowtrace.io",
  },
} as const satisfies Record<ChainKey, ChainConfig>;
