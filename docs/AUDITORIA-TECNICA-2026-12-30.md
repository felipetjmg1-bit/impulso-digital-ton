# Auditoria técnica inicial — AUR I.D

Data da inspeção: 2026-12-30  
Repositório: https://github.com/felipetjmg1-bit/impulso-digital-ton  
Escopo: leitura estática dos arquivos disponíveis na branch main. Esta auditoria não substitui execução local, CI verde, teste em carteira, inspeção on-chain ou auditoria independente.

## Resultado executivo

**Classificação comprovável: interface demonstrativa, não aplicação Web3 funcional.**

O README e o plano de implantação reconhecem que a interface não comprova conexão de carteira, emissão, staking, transferências ou liquidez. A revisão do código confirma que a tela contém controles de demonstração: o botão de carteira apenas apresenta uma mensagem informativa, o endereço do contrato é um texto placeholder e o estado de carteira/saldo é local. O controle de staking usa estado local e não executa operação on-chain.

O endereço de Jetton Master registrado no catálogo de ativos é:
`0:e5bac0f8f3e2311a85832c1b0b144b355da314aaa2065ba8521eb6dd8033c3af`

Esse registro é uma referência de metadados, não prova por si só que o contrato existe ou está ativo na TON Mainnet. A PR #1 do repositório ton-assets informa que a TonAPI retornava `verification: none`. A conversão friendly deve ser derivada do endereço raw validado; não reutilizar o endereço friendly anteriormente informado pelo usuário, cujo checksum falhou na validação anterior.

## Achados desta inspeção

| Prioridade | Achado | Evidência | Ação necessária |
|---|---|---|---|
| Crítica | Carteira não integrada | `Home.tsx` mantém estado local e handlers apenas exibem toast | Integrar TON Connect oficial, validar rede e testar conexão/desconexão |
| Crítica | Endereço do contrato é placeholder na UI | `contractAddress = "Contrato ainda não implantado"` | Exibir endereço somente após validação on-chain |
| Crítica | Staking é apenas visual | slider e estado local, sem contrato ou transação | Manter desabilitado até existir contrato auditado e regras públicas |
| Alta | Saldo não é consultado na blockchain | `aurBalance` é texto fixo | Consultar Jetton wallet derivada do master e validar master esperado |
| Alta | Metadados não são comprovados em runtime | UI não consome get-methods nem metadata on-chain | Consultar `get_jetton_data()`, TEP-64 e metadados da rede |
| Alta | Servidor usava rota curinga legada | `app.get("*")` com Express 5 | Substituído por middleware SPA compatível com Express 5 |
| Média | Endpoint de saúde ausente | servidor anterior não expunha health check | Adicionado `GET /healthz` |
| Média | Cabeçalhos básicos ausentes | servidor anterior não definia headers de proteção | Adicionados cabeçalhos básicos e remoção de X-Powered-By |

## Alterações nesta branch

- Corrige fallback SPA para Express 5 sem rota curinga incompatível.
- Adiciona endpoint de saúde simples.
- Adiciona cabeçalhos HTTP básicos.
- Valida PORT e implementa encerramento gracioso.
- Registra limites funcionais observados para impedir que demonstrações sejam divulgadas como funcionalidades on-chain.

## Validação ainda pendente

Esta alteração foi feita via GitHub API. Não foi executado ambiente Node/pnpm nesta sessão. A CI do GitHub deve executar `pnpm install --frozen-lockfile`, `pnpm check` e `pnpm build`. O servidor deve ser testado depois do build em produção, incluindo:

1. `GET /healthz` retorna 200 e JSON.
2. `GET /` retorna a aplicação.
3. Uma rota interna desconhecida sem extensão retorna `index.html`.
4. Uma rota inexistente com extensão ou pedido não HTML retorna 404.
5. Encerramento por SIGTERM/SIGINT fecha o servidor.

## Bloqueios para declarar AUR I.D funcional

- Confirmar em explorador/API independente que o Jetton Master raw está implantado na Mainnet.
- Registrar evidência de `get_jetton_data()`: total_supply, mintable, admin_address e wallet code.
- Decodificar TEP-64 e confirmar name, symbol, decimals, image e description.
- Validar no bytecode e em testes que o supply máximo é 100.000.000 tokens com 9 decimais, emitido uma única vez para a tesouraria, sem mint público, admin ou upgrade.
- Confirmar controle seguro da carteira de tesouraria sem compartilhar seed ou chave privada.
- Implementar e testar TON Connect, leitura de saldo, transferência e tratamento de falhas.
- Implementar staking apenas se houver contrato específico, auditoria e regras verificáveis.
- Executar testes automatizados, build, revisão de segurança e teste em testnet antes de qualquer fluxo mainnet.

## Referências técnicas

- TON Jetton overview: https://docs.ton.org/contracts/standard/tokens/jettons/overview
- Jetton get methods: https://docs.ton.org/contracts/standard/tokens/jettons/api
- Criar Jetton e validar deployment: https://docs.ton.org/contracts/standard/tokens/jettons/create
- Jetton payments e validação de master/wallet: https://docs.ton.org/applications/payments/jettons

## Conclusão

Esta branch corrige um defeito concreto do servidor e documenta os bloqueios reais encontrados na interface. Ela **não** implanta contrato, não habilita carteira, não cria staking e não altera ativos. O projeto só deve mudar de classificação quando os critérios on-chain e de integração acima forem demonstrados por testes reproduzíveis.
