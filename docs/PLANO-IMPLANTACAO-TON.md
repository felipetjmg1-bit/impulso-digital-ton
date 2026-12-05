# AUR I.D — Plano de implantação TON

## Estado confirmado

Este repositório contém uma interface React/Vite e um servidor Express. A interface, por si só, não cria um ativo na blockchain.

Até que exista uma transação confirmada e um endereço de Jetton Master verificável, o AUR I.D deve ser tratado como **projeto em desenvolvimento**, não como token negociável.

## Bloqueios antes de qualquer lançamento

- [ ] Definir nome, ticker, descrição, imagem e casas decimais definitivos.
- [ ] Aprovar publicamente a tokenomics: supply inicial, supply máximo, política de mint, alocação, vesting, tesouraria e governança.
- [ ] Definir a carteira administradora TON sob controle exclusivo do responsável.
- [ ] Não reutilizar uma carteira cuja frase de recuperação foi perdida ou cujo controle não possa ser comprovado.
- [ ] Criar carteira nova, se necessário, guardando a frase offline e nunca em GitHub, chat, formulário ou variável pública.
- [ ] Implementar Jetton conforme o padrão TEP-74, usando implementação conhecida e revisada.
- [ ] Compilar e executar testes locais.
- [ ] Implantar primeiro na TON testnet e verificar total_supply, admin_address, metadados e wallet code.
- [ ] Testar mint, transfer, recebimento e consultas de saldo na testnet.
- [ ] Fazer revisão de segurança independente do contrato e da integração da aplicação.
- [ ] Publicar endereço do Jetton Master, rede, hash da transação e links de explorador.
- [ ] Só então habilitar TON Connect, saldos on-chain e transferências reais no frontend.
- [ ] Não oferecer staking, APY, rendimento ou pool de liquidez até que contratos, regras, riscos e auditoria existam e sejam verificáveis.
- [ ] Antes de mainnet, revisar enquadramento jurídico, tributário, publicidade e proteção do consumidor aplicáveis no Brasil.

## Regras de segurança

1. A aplicação nunca deve pedir ou armazenar seed phrase, chave privada ou PIN.
2. A conexão de carteira deve usar TON Connect e mostrar claramente rede, endereço e transação a assinar.
3. O frontend deve obter saldos e metadados da blockchain ou de APIs confiáveis, nunca de valores fixos.
4. Nunca exibir endereço de contrato fictício, selo de auditoria, liquidez bloqueada, quantidade de holders ou rendimento sem evidência verificável.
5. Não enviar fundos para serviços ou endereços recebidos por mensagens privadas.
6. Mainnet só depois de testes e revisão. Transações on-chain são irreversíveis.

## Sequência técnica recomendada

1. **Fase 0 — Governança:** fechar tokenomics e confirmar controle da carteira administradora.
2. **Fase 1 — Contrato:** partir do template Jetton oficial, revisar código, compilar e testar.
3. **Fase 2 — Testnet:** implantar e validar o ciclo completo de emissão e transferência.
4. **Fase 3 — Aplicação:** integrar TON Connect, leitura on-chain e estados reais de transação.
5. **Fase 4 — Segurança:** auditoria independente, correções e publicação dos artefatos.
6. **Fase 5 — Mainnet:** implantação aprovada pelo responsável, verificação do contrato e anúncio do endereço oficial.
7. **Fase 6 — Mercado:** avaliar liquidez e listagem sem prometer preço, retorno ou volume.

## Referências oficiais

- [TON Docs — Create a Jetton](https://docs.ton.org/contracts/standard/tokens/jettons/create)
- [TON Docs — Jetton overview](https://docs.ton.org/standard/tokens/jettons/overview)
- [TON Docs — TON Connect](https://docs.ton.org/applications/ton-connect)
- [TON Minter](https://minter.ton.org/) — ferramenta open source; conferir código, rede, permissões e transação antes de assinar.

## Critério de pronto

O AUR I.D só poderá ser anunciado como token ativo quando houver endereço real do Jetton Master na rede declarada, supply e metadados confirmados por leitura on-chain, carteira administradora identificada, transferências testadas e evidências públicas reproduzíveis.
