# @melega-labs/sdk

Small, dependency-free TypeScript package with **chain configs**, **contract addresses** and **minimal ABIs** for Melega DEX (MelegaSwap V2).

Addresses come from [melega-contracts](https://github.com/melega-labs/melega-contracts). Each deployment carries its verification status (`explorer-verified` or `onchain-confirmed`). See that repository for the checks performed.

> Status: `0.1.0`. Publishing to npm is pending. Until then, install from GitHub.

## Install

```sh
# once published to npm
npm install @melega-labs/sdk

# today
npm install github:melega-labs/melega-sdk
```

## Usage

```ts
import { chains, melegaSwapV2, routerAbi, getChainById, explorerAddressUrl } from "@melega-labs/sdk";
import { createPublicClient, http } from "viem";
import { bsc } from "viem/chains";

const client = createPublicClient({ chain: bsc, transport: http() });
const { router, factory } = melegaSwapV2.bsc;

const onChainFactory = await client.readContract({ address: router, abi: routerAbi, functionName: "factory" });
console.log(onChainFactory.toLowerCase() === factory.toLowerCase()); // true

console.log(chains.bsc.id, getChainById(8453)?.name, explorerAddressUrl("bsc", router));
```

`viem` is only used in the example; the package itself has no runtime dependencies. The ABIs are compatible with viem and ethers.

## What is included

| Export | Description |
|---|---|
| `chains` | BNB Smart Chain, Base, Polygon, Ethereum, Arbitrum One, Avalanche C-Chain: id, native currency, wrapped native, explorer |
| `melegaSwapV2` | Router and factory per chain, with verification status |
| `marco` | Canonical MARCO token addresses: BNB Smart Chain, Base (official, pending a correct listing), Polygon, Robinhood Chain, Arc, Solana |
| `marcoLegacy` | **Deprecated.** Legacy MARCO test deployments, kept only to recognise and migrate away from them |
| `routerAbi`, `factoryAbi`, `pairAbi`, `erc20Abi` | Minimal Uniswap V2-style ABI fragments (the subset needed to quote, read pairs and swap) |
| `getChainById`, `getMelegaSwapV2`, `explorerAddressUrl` | Helpers |

## MARCO addresses

`marco` holds the canonical MARCO contracts. Earlier MARCO deployments were test deployments and are **legacy**: they are listed in the deprecated `marcoLegacy` export and must not be used as MARCO. The Base address in `marco` is the official MARCO contract on Base and is pending a correct listing on CoinMarketCap and CoinGecko.

```ts
import { marco, marcoLegacy } from "@melega-labs/sdk";

console.log(marco.bsc, marco.solana, marco.base);
```

## Notes

- The Arbitrum and Avalanche factories had no pairs when last checked.
- No RPC endpoints are bundled; bring your own.
- Always verify addresses on a block explorer before sending transactions.

## Releasing

Push a tag `vX.Y.Z` that matches `package.json`. The `Publish to npm` workflow builds and publishes with provenance, using the `NPM_TOKEN` repository secret.

## Development

```sh
npm install
npm run typecheck
npm run build
```

## License

[MIT](LICENSE)
