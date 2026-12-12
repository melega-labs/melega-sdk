export * from "./chains.js";
export * from "./addresses.js";
export * from "./abis.js";

import { chains, type ChainKey } from "./chains.js";
import { melegaSwapV2 } from "./addresses.js";

/** Look up a chain by numeric id. */
export function getChainById(id: number) {
  return Object.values(chains).find((c) => c.id === id);
}

/** Router and factory for a chain key. */
export function getMelegaSwapV2(chain: ChainKey) {
  return melegaSwapV2[chain];
}

/** Block explorer URL for an address on a chain. */
export function explorerAddressUrl(chain: ChainKey, address: string): string {
  return `${chains[chain].explorer}/address/${address}`;
}
