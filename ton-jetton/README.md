# AURORA I.D. Jetton para TON

**Estado: protótipo experimental. Não implantar em Mainnet.**

## Parâmetros definidos

- Nome: AURORA I.D.
- Símbolo: AURORA
- Supply máximo: 100.000.000 tokens.
- Decimais: 9.
- Unidades-base máximas: 100000000000000000.
- Emissão inicial: uma única vez, para a carteira de tesouraria definida no StateInit do Master.
- Sem mint público, administrador ou função de upgrade.
- Queima reduz o supply total.

## Estrutura

- `contracts/aurora.tact`: Jetton Master e Jetton Wallet.
- `metadata.ts`: construtor de metadados TEP-64 on-chain.
- `tests/jetton.test.ts`: testes sandbox de supply, emissão repetida, metadados, transferência e burn.
- `tact.config.json`: configuração do compilador.

## Metadados

O construtor publica em TEP-64:
- `name = AURORA I.D.`
- `symbol = AURORA`
- `decimals = 9`
- `description`

A imagem oficial ainda precisa ser hospedada em URI HTTPS/IPFS estável e revisada. A função `assertAuroraReleaseMetadata(imageUri)` rejeita esquemas de dados locais e exige HTTPS/IPFS para a liberação. Não inserir URI inventada ou placeholder no contrato final.

## Build e testes

```bash
cd ton-jetton
npm install --ignore-scripts --no-audit --no-fund
npm run build
npm test
```

## Segurança e limitações

- O Master emite supply ao receber a primeira mensagem interna válida. Qualquer carteira pode iniciar a ativação, mas o destinatário é sempre a tesouraria imutável; não existe mint posterior.
- O teste deve provar que a segunda ativação não emite novamente.
- A implementação precisa de revisão independente de TEP-74, fluxo de bounce, gas, storage reserve, notificações, transferências e burn.
- O parâmetro `WALLET_FUND` ainda precisa de ensaios de gas em sandbox com diferentes condições e revisão.
- O teste sandbox não substitui auditoria independente nem prova comportamento Mainnet.
- A CI mais recente ainda não foi confirmada como verde.
- Não existe script de deploy nem autorização para Mainnet.
- Nenhuma chave privada, seed ou segredo deve entrar no GitHub, CI ou repositório.

## Procedimento de liberação

1. CI verde no commit final.
2. Logo oficial hospedada e metadados verificados.
3. Revisão independente do contrato e dos relatórios do compilador.
4. Determinar carteira de tesouraria e verificar endereço antes da assinatura.
5. Implantar somente na TON Testnet por carteira controlada pelo titular.
6. Consultar `get_jetton_data()`, `get_wallet_address()` e `get_wallet_data()` em explorador/API independente.
7. Testar transferências, notificações, excesso, queima, falhas e recuperação.
8. Só depois de revisão e aprovação separada discutir qualquer implantação Mainnet.

**Nenhum deploy foi executado. Mainnet permanece bloqueada.**
