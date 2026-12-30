# AURORA I.D on Ethereum

This directory is a separate Ethereum implementation track. It does not modify or replace the existing TON Jetton contract or metadata.

## Current status

- Network target: Ethereum
- First deployment target: Sepolia testnet
- Mainnet: blocked pending test evidence, independent review, legal review and founder-controlled deployment approval
- Standard: ERC-20 (OpenZeppelin Contracts)
- Display name: AURORA I.D.
- Working ticker in this implementation: AURID (must be confirmed before deployment)
- Decimals: 9
- Maximum supply: 100,000,000 AURID
- Smallest-unit supply: 100000000000000000
- Supply model: fixed at deployment, all initial supply assigned to deployer
- Further minting: no public or administrative mint function
- Owner/admin: none
- Taxes, blacklist, pause, proxy, upgradeability and hidden fees: none
- Staking/rewards/yield: not included

## Why ERC-20 first

A Bitcoin-like independent blockchain would require a new consensus network, node operators, economic security, wallet and explorer infrastructure, monitoring, upgrades and sustained ecosystem adoption. That is a much larger and slower undertaking. An ERC-20 on Ethereum uses existing infrastructure while preserving a fixed, transparent issuance policy. It is not Bitcoin and is not a native Ethereum coin.

## Build

Requires Foundry and the pinned OpenZeppelin dependency:

```sh
forge install OpenZeppelin/openzeppelin-contracts@v5.2.0 --no-commit
forge install foundry-rs/forge-std@v1.9.6 --no-commit
forge test -vvv
forge build --sizes
```

## Important

This code is a development baseline, not an independent security audit. Do not deploy to Mainnet based solely on passing local tests. The ticker, initial allocation, token utility, public communications, legal classification, custody and distribution plan must be reviewed before any public sale or liquidity pool.

Never place seed phrases, private keys, wallet JSON files or RPC secrets in this repository or CI. Mainnet deployment must be signed by the founder in their own wallet after reviewing the exact chain, contract, constructor, gas and recipient.
