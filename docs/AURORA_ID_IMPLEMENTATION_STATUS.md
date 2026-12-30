# AURORA I.D — status de implementação e liberação

Atualizado em 2026-12-30.

## Estado comprovado
- A interface atual é demonstrativa; o README informa que não comprova TON Connect, contrato, staking, transações ou liquidez.
- O catálogo `ton-assets` contém metadados AURORA I.D com 9 decimais. Esse registro não prova implantação on-chain.
- Não há nesta auditoria resposta on-chain legível que confirme o endereço anteriormente catalogado.
- Supply máximo desejado: 100 milhões; precisão: 9 casas decimais.

## Bloqueios
- [ ] Confirmar o endereço raw/friendly por checksum e rede.
- [ ] Consultar `get_jetton_data()` em endpoint TON confiável.
- [ ] Obter fonte e bytecode do Master atual, se existir.
- [ ] Determinar se o Master atual pode ser atualizado ou se uma nova implantação é necessária.
- [ ] Implementar Master com hard cap e Wallet TEP-74.
- [ ] Fixar toolchain e dependências.
- [ ] Testes unitários, negativos, fuzz/property e emulador.
- [ ] Metadados TEP-64 hospedados em URL persistente.
- [ ] Integração TON Connect e leitura de saldo validada.
- [ ] Deploy em testnet e verificação independente.
- [ ] Auditoria externa e checklist de Mainnet.

## Regra de segurança
Nenhuma transação Mainnet, mint, transferência de admin, renúncia de admin, bloqueio de mint ou alteração irreversível será executada automaticamente. A aprovação final deve identificar exatamente rede, endereço, valor, operação e carteira destinatária.

## Documentação oficial
- https://docs.ton.org/contracts/standard/tokens/jettons/overview
- https://docs.ton.org/contracts/standard/tokens/jettons/api
- https://docs.ton.org/contracts/standard/tokens/jettons/create
