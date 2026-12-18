# Pague Zero

Plataforma solidária que transforma produtos próximos ao vencimento em doações: supermercados, farmácias e pet-shops anunciam, pessoas em vulnerabilidade retiram com um código. Projeto acadêmico (Análise e Desenvolvimento de Sistemas, PUC Minas). Sistema original em ASP.NET Core MVC (.NET 10) com SQL Server.

**Página do projeto e demonstração:** `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` (veja [PUBLICAR-NO-GITHUB.md](PUBLICAR-NO-GITHUB.md)).

## Contas de teste (demonstração)

| Perfil | Usuário | Senha |
|---|---|---|
| Estabelecimento (Supermercados Brasil) | doacao@supermercadosbrasil.com | abc.1234 |
| Estabelecimento (Farmácia Mineira) | doacao@farmaciamineira.com | abc.1234 |
| Beneficiário | usuarioteste ou teste@usuario.com | 1234 |

## O que há neste repositório

| Pasta | Conteúdo |
|---|---|
| `index.html`, `404.html` | página do projeto e redirecionamento de links internos da demonstração |
| `demo/` | demonstração que roda no navegador (Service Worker + IndexedDB, sem servidor) |
| `docs/` | documentação do projeto (contexto, especificação, arquitetura, testes etc.) |
| `servidor/` | pacote para instalar o sistema completo: Docker, Windows Server/IIS e tabela de configurações |
| `fonte-views/`, `ferramentas/` | fontes das telas da demonstração e scripts de conversão e teste |
| `_referencia-original/` | cópia parcial do código original usada para converter as telas da demonstração (**não** é um projeto completo para compilar) |
| `.github/workflows/pages.yml` | publica `index.html`, `404.html` e `demo/` no GitHub Pages |

O código-fonte completo do sistema original fica na página de **Releases** (`paguezero-codigo-fonte.zip`, já com os arquivos de Docker e IIS).

## Reposição mensal de anúncios (somente demonstração)

> **Anúncios que reaparecem não são bug.**

A vitrine da demonstração precisa estar sempre cheia. No sistema original, um anúncio vencido deixa de aparecer na Home. Na demonstração, a cada abertura, os **anúncios de exemplo** vencidos são repostos: a validade vai para o mesmo dia do mês seguinte (repetindo até ficar no futuro; dia 31 vira o último dia de meses mais curtos), o status volta para Ativo e a quantidade original é reposta. Anúncios criados pelo visitante **não** são repostos.

Para desativar: em `demo/reposicao-mensal.js`, troque `var ATIVO = true;` por `var ATIVO = false;`.

## Atualizar a demonstração

Os dados da demonstração ficam no navegador de cada visitante. Se você mudar os dados de exemplo (`demo/motor/seed.js`), aumente `SEED_VERSAO` para que os navegadores recriem o banco local. Para regenerar as telas depois de editar `fonte-views/`: `node ferramentas/compilar-views.js fonte-views demo/motor/views.js`.

## Instalar o sistema completo

- [Guia Docker](servidor/GUIA-DOCKER.md)
- [Guia Windows Server / IIS](servidor/GUIA-IIS.md)
- [Tabela de configurações e limites](servidor/CONFIGURACOES.md)
