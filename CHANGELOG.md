# Changelog

## 0.1.0 (2026-12-13)

First release.

- `chains`: BNB Smart Chain, Base, Polygon, Ethereum, Arbitrum One, Avalanche C-Chain. Each has chain id, native currency, wrapped native token and explorer.
- `melegaSwapV2`: router and factory per chain, each with its verification status (`explorer-verified`, `sourcify-verified` or `onchain-confirmed`).
- `marco`: MARCO token addresses on BNB Smart Chain, Base and Polygon, plus the Solana mints.
- Minimal ABIs: `routerAbi`, `factoryAbi`, `pairAbi`, `erc20Abi`.
- Helpers: `getChainById`, `getMelegaSwapV2`, `explorerAddressUrl`.
