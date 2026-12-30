# AURORA I.D. — launch gates and revenue strategy

## Positioning

AURORA I.D. is a Brazilian-origin digital-asset project. The Ethereum ERC-20 is the first issuance implementation. It is not a Bitcoin fork, not a native blockchain coin and does not inherit Bitcoin's network security or monetary history.

## Technical issuance policy

- Maximum supply: 100,000,000 tokens
- Decimals: 9
- Smallest-unit maximum: 100000000000000000
- Initial issuance: 100% at deployment to the deployer wallet
- Further minting: impossible through this contract's public ABI
- No admin, proxy, mint, tax, blacklist, pause or upgrade mechanism
- Working ticker: AURID, pending confirmation before deployment

The initial allocation must not be represented as a public distribution plan. A public allocation, vesting, treasury custody and sale policy require a separate, disclosed decision and controls.

## Faster sustainable revenue path

Do not depend on token appreciation, speculative price targets or an exchange listing to finance the company. The project should first create verifiable utility and business income:
1. Offer clearly scoped software, geospatial analysis and AI services under the company, with conventional invoices and payment methods.
2. Build a public project site with technical documentation, contract address only after verified deployment, token policy, risks and contact channel.
3. Define a real use case for AURID before claiming utility. Do not promise profit, yield, guaranteed liquidity, buybacks or exchange listings.
4. If a token-based service payment or access model is chosen, document the service, redemption terms, accounting, consumer disclosures and legal classification first.
5. Consider liquidity only after independent contract review, legal review, transparent allocation and sufficient risk capital. Liquidity is not revenue and can be lost.

## Brazil legal review gate

Before public sale, fundraising, investment-oriented promotion, profit-sharing, revenue rights, buyback promises, pooled management or secondary-market arrangements, obtain Brazilian legal advice on the exact rights and economic substance of the token. CVM guidance says token classification depends on the rights and economic reality; tokenization alone does not remove securities rules. The Brazilian virtual-asset framework also distinguishes service providers from securities activities.

Official references:
- CVM, cryptoassets and securities: https://www.gov.br/cvm/pt-br/assuntos/noticias/2022/cvm-divulga-parecer-de-orientacao-sobre-criptoativos-e-o-mercado-de-valores-mobiliarios
- CVM, Decree 11.563/2023: https://www.gov.br/cvm/pt-br/assuntos/noticias/2023/publicado-decreto-sobre-ativos-virtuais/
- Law 14.478/2022: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14478.htm

## Mainnet release checklist

- [ ] Confirm ticker and public name
- [ ] Confirm deployer wallet is founder-controlled and hardware-wallet protected
- [ ] Publish allocation and custody policy before any distribution
- [ ] Install exact dependency versions and generate lockfiles
- [ ] Run unit, fuzz, invariant and static-analysis checks
- [ ] Deploy to Sepolia and verify source and metadata
- [ ] Independent security review of source and compiled bytecode
- [ ] Legal review of token rights, offer, marketing, distribution and any exchange/liquidity activity
- [ ] Founder personally reviews and signs the exact Mainnet transaction
- [ ] Verify Mainnet address, supply, decimals and initial holder on an independent explorer

Passing tests is not an audit. Testnet deployment is not Mainnet launch. Mainnet deployment is not exchange listing or guaranteed liquidity.
