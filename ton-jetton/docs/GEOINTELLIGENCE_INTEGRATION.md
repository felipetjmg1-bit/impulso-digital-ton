# Integração AURORA I.D. + Aurora GeoIntelligence XAI

## Fronteira de segurança

O pipeline GeoIntelligence continua CPU-first, offline e independente de blockchain. A camada comercial deve ser separada do motor científico. Nenhuma análise ambiental é modificada para criar preço, promessa de retorno ou emissão de tokens.

## Fluxo proposto (ainda não implementado)

1. Cliente contrata análise geoespacial e recebe identificador de pedido.
2. O serviço executa a análise e produz relatório com hash SHA-256 e limitações.
3. O provedor de pagamento confirma o recebimento por evento autenticado e idempotente.
4. Um registro interno associa pedido, comprovante de pagamento e hash do relatório, sem publicar dados pessoais ou coordenadas sensíveis.
5. Uma camada opcional pode usar AURORA I.D. como crédito de acesso, somente depois de definir regras de conversão, resgate e tratamento jurídico. Não emitir ou transferir tokens automaticamente nesta fase.

## Invariantes

- Receita é o valor efetivamente recebido pela empresa, não a quantidade de tokens emitidos ou seu preço de mercado.
- Relatório não comprova pagamento. Pagamento não comprova qualidade científica.
- Eventos repetidos não devem criar pedidos ou créditos duplicados.
- Não publicar dados de clientes, chaves, coordenadas privadas ou relatórios sigilosos em blockchain.
- Não acoplar carteira privada ao repositório, CI ou dispositivo de análise.
- Não declarar lastro, direito a receita, rentabilidade ou participação societária sem documentação específica.

## Antes de implementar cobrança

- Definir serviços, moeda, tabela de preços, responsável pelo recebimento e política de reembolso.
- Escolher se AURORA I.D. é apenas identidade do ecossistema, crédito de uso ou outro instrumento.
- Validar tratamento contábil e regulatório aplicável com profissional habilitado.
- Criar testes de assinatura do webhook, replay, reconciliação e falhas.
- Implantar primeiro em ambiente de testes, sem fundos reais.
