# Impulso Digital | AUR I.D — Interface demonstrativa TON

<p align="center"><img src="PROJECT-OVERVIEW.svg" alt="Diagrama explicativo de AUR I.D · TON" width="100%"></p>


Interface Web3 demonstrativa que apresenta uma vitrine para o conceito AUR I.D associado ao ecossistema TON. O repositório contém uma interface React/Vite e um servidor Express que serve os arquivos estáticos compilados.

> **Aviso importante:** a interface contém estados e valores demonstrativos. A interface ainda não comprova conexão real com carteira TON, contrato inteligente implantado, staking, transações ou pool de liquidez. Os controles de carteira e staking permanecem indisponíveis até a integração e os testes. Não envie fundos nem interprete a interface como oferta de ativo.

## Objetivo

Apresentar uma experiência visual para o conceito AUR I.D, organizar informações do ecossistema e servir como base para futuras integrações Web3, após implementação e auditoria independentes.

## Arquitetura observável

- **Frontend:** React 19 e TypeScript.
- **Build e desenvolvimento:** Vite.
- **Estilização e componentes:** Tailwind CSS e componentes React reutilizáveis.
- **Interações:** estado local do navegador e componentes de interface.
- **Servidor:** Express 4 para servir os arquivos estáticos e encaminhar rotas da aplicação para `index.html`.
- **Build de produção:** Vite compila o cliente; esbuild empacota o servidor TypeScript.

```mermaid
flowchart TD
  U[Usuário] --> W[Aplicação React]
  W --> S[Estado local demonstrativo]
  W --> N[Servidor Express]
  N --> P[Arquivos estáticos compilados]
```

## Requisitos

- Node.js e npm.
- Acesso à internet para instalar as dependências.

## Instalação e execução

```bash
git clone https://github.com/felipetjmg1-bit/impulso-digital-ton.git
cd impulso-digital-ton
npm install
npm run dev
```

O script de desenvolvimento inicia o Vite. Use a URL local exibida no terminal.

## Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Compila o frontend e empacota o servidor |
| `npm run start` | Inicia o servidor empacotado em produção |
| `npm run preview` | Visualiza a build do Vite |
| `npm run check` | Executa a verificação TypeScript |
| `npm run format` | Formata os arquivos com Prettier |

## Segurança e integração TON

Antes de qualquer integração real:
1. Substitua os estados simulados por adaptadores de carteira oficiais e documentados.
2. Obtenha endereços de contratos de fontes verificáveis e publique a rede utilizada.
3. Nunca armazene seed phrases ou chaves privadas no frontend.
4. Faça revisão independente dos contratos inteligentes e dos cálculos financeiros.
5. Exiba claramente rede, taxas, riscos e estado real de cada transação.
6. Não prometa rendimento nem apresente simulações como retorno garantido.

## Plano de implantação

Consulte [PLANO-IMPLANTACAO-TON.md](docs/PLANO-IMPLANTACAO-TON.md) para os bloqueios, requisitos de segurança e etapas de testnet/mainnet.

## Estado do projeto

Interface demonstrativa. A publicação deste código não constitui oferta de ativo, serviço financeiro, auditoria de contrato, garantia de rendimento ou recomendação de investimento.

## Contribuição

Pull requests devem incluir descrição, testes executados, screenshots quando relevantes e limitações conhecidas. Não inclua segredos, credenciais ou dados pessoais.

## Licença

O manifesto do projeto declara MIT. Consulte [LICENSE](LICENSE) para os termos efetivamente publicados.


**Empresa responsável:** Impulso Digital Soluções em IA.


## Fluxo passo a passo

Consulte o [guia textual com as etapas do projeto](docs/PROCESSO-PASSO-A-PASSO.md). O infográfico acima resume visualmente o mesmo fluxo.

## Engenharia e manutenção

Consulte o [baseline de engenharia](docs/ENGINEERING_BASELINE.md) para maturidade observada, arquitetura verificável, plano de validação, segurança e critérios de release.

## Governança e manutenção

- [Baseline de engenharia](docs/ENGINEERING_BASELINE.md)
- [Como contribuir](CONTRIBUTING.md)
- [Política de segurança](SECURITY.md)
- [Histórico de alterações](CHANGELOG.md)
- [Como citar este projeto](CITATION.cff)
- [Pipeline de CI](.github/workflows/ci.yml)

A maturidade e as capacidades descritas devem corresponder ao código e às evidências disponíveis. Consulte o baseline antes de reproduzir, integrar ou divulgar resultados.
