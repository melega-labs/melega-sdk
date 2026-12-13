# Changelog

## Unreleased

- **Breaking:** `marco` now holds the canonical MARCO addresses: BNB Smart Chain, Base `0xa2c8…79C7` (official, pending a correct listing), Polygon, Robinhood Chain, Arc and Solana. The Base and Polygon entries previously pointed to legacy test deployments, and `marco.solana` is now a single mint instead of an array.
- Added `marcoLegacy` (deprecated): the legacy MARCO test deployments on Base and Polygon, the Solana OFT mint and the LayerZero OFT / adapter.
- Added `marcoBaseStatus` (`"official-pending-correct-listing"`).

## 0.1.0 (2026-12-13)

First release.

- `chains`: BNB Smart Chain, Base, Polygon, Ethereum, Arbitrum One, Avalanche C-Chain. Each has chain id, native currency, wrapped native token and explorer.
- `melegaSwapV2`: router and factory per chain, each with its verification status (`explorer-verified`, `sourcify-verified` or `onchain-confirmed`).
- `marco`: MARCO token addresses on BNB Smart Chain, Base and Polygon, plus the Solana mints.
- Minimal ABIs: `routerAbi`, `factoryAbi`, `pairAbi`, `erc20Abi`.
- Helpers: `getChainById`, `getMelegaSwapV2`, `explorerAddressUrl`.
