# AURORA I.D. Jetton (experimental)
- Maximum supply: 100,000,000 AURORA I.D. (100,000,000,000,000,000 base units).
- 9 decimals must be declared in verified TEP-64 metadata before deployment.
- Treasury is immutable; initial supply belongs to its deterministic wallet.
- No mint, admin or upgrade entrypoint. Burn reduces supply.
- Build: cd ton-jetton && npm install && npm run build && npm test.
- No deploy script or mainnet authorization. Do not use real funds.
- Metadata placeholder in sandbox is not production metadata. Publish verified JSON and logo, pin content hash, and review treasury recovery before testnet.
- Independent review required: gas accounting, bounce handling, TEP-74 compatibility, storage reserves and wallet reinitialization.
