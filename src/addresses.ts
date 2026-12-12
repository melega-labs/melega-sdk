import type { ChainKey } from "./chains.js";

export type VerificationStatus = "explorer-verified" | "onchain-confirmed";

export interface MelegaSwapV2Deployment {
  readonly router: `0x${string}`;
  readonly factory: `0x${string}`;
  readonly status: { readonly router: VerificationStatus; readonly factory: VerificationStatus };
}

/** MelegaSwap V2 router and factory per chain. Source of truth: https://github.com/melega-labs/melega-contracts */
export const melegaSwapV2 = {
  bsc: {
    router: "0xc25033218D181b27D4a2944Fbb04FC055da4EAB3",
    factory: "0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C",
    status: { router: "onchain-confirmed", factory: "onchain-confirmed" },
  },
  base: {
    router: "0x1B30D21354a082EeBC66c4C5E56320759f7994e5",
    factory: "0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530",
    status: { router: "onchain-confirmed", factory: "onchain-confirmed" },
  },
  polygon: {
    router: "0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe",
    factory: "0x2541DBEa199a22501D75EA141627776Bd4EefC80",
    status: { router: "explorer-verified", factory: "onchain-confirmed" },
  },
  ethereum: {
    router: "0xFF8EBf8edf1C533A02d066f852788773BdCD631C",
    factory: "0x149EE9245E5eD52a89Ea777d19AD3A5D87873680",
    status: { router: "onchain-confirmed", factory: "explorer-verified" },
  },
  arbitrum: {
    router: "0x149ee9245e5ed52a89ea777d19ad3a5d87873680",
    factory: "0x816ddf4e751dfe6a5e65837f721c5fd971108ede",
    status: { router: "onchain-confirmed", factory: "onchain-confirmed" },
  },
  avalanche: {
    router: "0x5A38b0B75C2E199fD8098710594115A35ABb6c7F",
    factory: "0xFF8EBf8edf1C533A02d066f852788773BdCD631C",
    status: { router: "onchain-confirmed", factory: "onchain-confirmed" },
  },
} as const satisfies Record<ChainKey, MelegaSwapV2Deployment>;

/** MARCO token addresses (verified list: melega-contracts). */
export const marco = {
  bsc: "0x963556de0eb8138E97A85F0A86eE0acD159D210b",
  base: "0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7",
  polygon: "0xD3e28c74177B812d1543A406aD1A97ee3C398AC2",
  solana: ["AtiJdvBNZQgo2y7H35822sH39Ygnsa9rKNa6jChonm2V", "6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF"],
} as const;
