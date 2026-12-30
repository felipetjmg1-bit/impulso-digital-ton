# AURORA I.D — especificação técnica do Jetton

Status: especificação de implementação. **Não é prova de contrato implantado, compilado ou auditado.**

## Parâmetros aprovados
- Nome: AURORA I.D
- Símbolo: AUR I.D
- Rede-alvo: TON
- Padrão de integração: Jetton TEP-74 e metadados TEP-64
- Decimais: 9
- Supply máximo absoluto: 100.000.000 AUR I.D
- Supply máximo em unidades mínimas: 100000000000000000

## Invariante obrigatório de emissão
Para qualquer operação de mint:
`amount > 0` e `total_supply + amount <= 100000000000000000`.
A operação deve falhar atomicamente se qualquer condição não for satisfeita. O limite deve estar no código do Jetton Master, não apenas na interface, API ou script de deploy.

## Encerramento da emissão
O contrato deve oferecer um caminho administrativo explícito para encerrar a emissão. Após o encerramento:
- nenhuma mensagem de mint pode aumentar o supply;
- a condição deve ser persistente no estado on-chain;
- o estado de mintability reportado por `get_jetton_data()` deve ser false;
- a renúncia/remoção de admin, se adotada, só ocorre depois da verificação independente do supply e do estado final.

Não confundir `mintable=false` com prova do teto: também é obrigatório comprovar que o supply atual não excede o teto e que o código impõe o limite enquanto a emissão estiver aberta.

## Compatibilidade
O Jetton Master deve expor os métodos TEP-74, incluindo `get_jetton_data()` e `get_wallet_address()`. O Jetton Wallet deve respeitar os fluxos TEP-74 de transferência, notificação, excesso e burn. Metadados devem seguir TEP-64.

## Decisões ainda não aprovadas
Não inventar alocação, preço, venda, liquidez, vesting, staking, rendimento, governança ou destinatário de mint. Esses itens exigem decisão separada e documentação pública. Staking não faz parte do contrato inicial.

## Requisitos de segurança
- Admin em carteira controlada pelo fundador, nunca em segredo de frontend.
- Nenhuma seed phrase ou chave privada em GitHub, CI, .env versionado ou navegador.
- Compilação reproduzível e testes locais/emulador.
- Testnet antes de Mainnet.
- Revisão independente do código e do bytecode.
- Publicar endereço, rede, hash do código, supply, admin e transação de implantação somente após confirmação on-chain.

## Critérios de aceite
1. Compilar Master e Wallet com toolchain fixada por versão.
2. Testar mint inicial, mint parcial e mint exato até o teto.
3. Rejeitar mint que exceda o teto por uma unidade mínima.
4. Rejeitar mint com amount zero e mint após encerramento.
5. Confirmar transferências entre carteiras e burn.
6. Confirmar `get_jetton_data()`, `get_wallet_address()` e metadados TEP-64.
7. Reproduzir testes em testnet e registrar hashes/evidências.
8. Fazer revisão independente antes de qualquer Mainnet.
