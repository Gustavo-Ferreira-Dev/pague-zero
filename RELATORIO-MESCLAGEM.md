# RELATORIO-MESCLAGEM.md — nova Home (introdução + cabeçalho + destaques coloridos)

> **Para a IA que assumir:** leia este arquivo e depois a seção 0 do `CONTINUAR.md` (regras de tokens e de entrega valem aqui também). Trabalhe por scripts, não cole arquivos grandes na conversa. Ao terminar uma fase, ou ao sentir que os tokens acabam: marque o status (seção 3), escreva o próximo passo exato (seção 4), gere o zip único e entregue. **Mantenha as seções 0 e 1 intactas.**

## 0. Objetivo (palavras do usuário, Gustavo)
1. **Fase 1 — Demo HTML:** o usuário gerou, com IA, um HTML resumido (`_nova-home/Pague_Zero_Nova_Home.original.html`) com a **nova introdução** (hero com fundo em paisagem/retrato, logo, frase, botões, passos com animação, rolagem), o **novo cabeçalho** (`pz-topo`, pílulas), a **faixa colorida no pé do cabeçalho** que muda conforme a cor do anúncio em destaque, e **tarja colorida em cada anúncio** (mesma cor do destaque). Mesclar tudo isso na demo completa (`demo/` + `fonte-views/`), **sem mudar nada do visual do HTML novo** e sem perder o resto da aplicação.
2. **Fase 2 — Versão C# (backend):** aplicar o mesmo no projeto ASP.NET Core MVC, substituindo a introdução antiga.
3. **Fase 3 — Página do GitHub Pages (`index.html`):** a página de apresentação passa a ter como abertura a nova introdução, **mantendo o cabeçalho completo e todo o conteúdo atual** (documentação, tutorial, instalação, código-fonte). Só muda a parte de abertura. No rodapé, em destaque discreto: *projeto de faculdade liderado por Gustavo e desenvolvido junto com os demais membros da equipe* (usar os nomes que já constam na página).
4. **Fase 4 — Publicar:** orientar o envio ao GitHub **pelo terminal**, substituindo os arquivos.

## 1. Regras específicas desta tarefa (não alterar)
- O visual do HTML novo é **canônico**: copie CSS/JS/markup dele, não recrie. Tudo o que for novo entra como arquivo novo (`demo/css/nova-home.css`, `demo/js/nova-home.js` etc.) ou nas views de `fonte-views/`.
- Exceção autorizada pelo usuário à regra 4/5 do `CONTINUAR.md`: **o visual da Home, do cabeçalho, da introdução e dos cards de anúncio muda** para o do HTML novo. Registrar cada arquivo original tocado na seção 7 do `CONTINUAR.md`.
- O que **não** está no HTML novo (login, painel, carrinho, perfil, avaliações etc.) permanece igual ao atual.
- Imagens em base64 do HTML novo (28 blobs, ~2 MB) devem virar **arquivos** em `demo/img/nova-home/` e ser referenciadas por caminho (aumenta o cache do navegador e deixa o repositório legível).
- Responder em português do Brasil; usuário é iniciante.

- **Qualidade das imagens (pedido do usuário): NUNCA reduzir, recomprimir, converter ou rodar otimizador em nenhuma imagem** (fundos, fotos de anúncios, logos). Copiar byte a byte. Se o original for maior que a cópia do HTML, usar o original.

## 2. O que existe no HTML novo (já extraído para `_nova-home/blocos/`)
O arquivo é um **instantâneo renderizado** da Home da demo (links já com `/paguezero/demo/`), com Bootstrap, jQuery e o CSS/JS atuais embutidos inline. Só os blocos abaixo são novidade (linhas referem-se à versão sem base64, `nova_slim`):

| Bloco extraído | Conteúdo | Destino sugerido |
|---|---|---|
| 01-css-topo-pz-nav.css, 03-css-boasvindas.css | cabeçalho `pz-topo`, `pz-nav`, pílulas, boas-vindas | `demo/css/nova-home.css` |
| 02-markup-topo-pz-topo.html | marcação do cabeçalho novo | `_Menu.cshtml` / `_Layout.cshtml` |
| 04-js-topo-nav-usuario.js | comportamento do cabeçalho/usuário | `demo/js/nova-home.js` |
| 05-css-chips-destaques-base.css | chips, destaques, rolagem sem barra | `demo/css/nova-home.css` |
| 06-css-hero.css, 07-markup-hero-e-passos.html | hero (`#pzHero`, fundos paisagem/retrato) e seção de passos | `Home/Index.cshtml` (substitui `_Introducao`) |
| 08-animacao-pzAnim0-embed.html | animação em 4 cenas (Tailwind próprio, `script type=text/plain#pzAnim0`) | arquivo próprio `demo/nova-home/animacao.html` ou mantido embutido |
| 09-markup-destaques-area.html | área de destaques com setas e cards coloridos | `Home/Index.cshtml`, `_CardDestaque.cshtml` |
| 10-js-hero-fundo-cor-adaptativa.js | fundo do hero e **cor adaptativa** da faixa do cabeçalho | `demo/js/nova-home.js` |
| 11-css-intro-pz-intro.css (36 KB), 12-js-intro-rolagem.js | introdução, rolagem/“pino”, paradas | `demo/css/nova-home.css`, `demo/js/nova-home.js` |
| 13-js-ilha-pzIlha.js | “ilha” de navegação da introdução | `demo/js/nova-home.js` |
| 14-css-v44-ilhas-destaques.css, 15-js-v44-largura-anuncio.js | ajustes finais (v44) | por último, para vencer a cascata |

Classes do `<body>` do HTML novo: `cabecalho-claro pz-hero-ativo pz-so-intro` (e `pz-mundo-solido` aplicado por JS). **Atenção à ordem**: CSS v44 e JS v44 vêm por último no original e dependem dessa ordem.

Os blocos 16-531 (Bootstrap), 532-900 (CSS já existente no projeto: site, menu, carrinho…) e 3763-6600 (jQuery, Bootstrap, scripts atuais) **não** são novidade: ignorar. Falta confirmar por `diff` o que mudou **dentro** de `menu.css`, `site.css`, `introducao.css` e `visual.css` (o HTML novo pode ter versões alteradas desses CSS embutidas nos blocos 532-886).

## 3. Fases e status
Legenda: [ ] pendente · [~] em andamento · [x] concluída
- [x] **0** — Análise do zip e do HTML novo; blocos extraídos para `_nova-home/blocos/`; este relatório criado.
- [x] **1a** — (concluída, ver seção 7) `diff` dos CSS/JS embutidos (blocos 532-886 e 3773-6600) contra `demo/css` e `demo/js`; listar o que mudou. Gerar o `nova-home.css/js` só com diferenças.
- [x] **1b** — (concluída, ver seção 8) Extrair as imagens base64 para `demo/img/nova-home/` (script) e trocar pelas URLs.
- [x] **1c** — Atualizar `fonte-views` (`_Layout`, `_Menu`, `Home/Index`, `_CardDestaque`, remover `_Introducao`/`introducao.js`/`introducao.css` antigos da Home) e recompilar: `node ferramentas/compilar-views.js fonte-views demo/motor/views.js`. *(feita; ver seção 9)*
- [x] **1d** — Rota `Home/Index` (`demo/motor/controladores.js`): fornecer o que a faixa colorida precisa (**cor por anúncio**: ver `data-*`/style dos `.pz-destaque` em `09-markup-destaques-area.html`; criar campo de cor derivado, sem alterar o modelo C# na demo se possível). *(feita; ver seção 9: a cor é calculada no navegador, não há campo de cor)*
- [x] **1e** — Aumentar `SEED_VERSAO` e testar com Playwright. *(feita; ver seção 10)*
- [x] **2** — *(arquivos gerados em `fase2-csharp/`, NÃO compilados; ver seção 11)* C#: Views (`_Layout`, `_Menu`, `Home/Index`, `_CardDestaque`), CSS/JS em `wwwroot`, **cálculo da cor** (ver 1d) no `HomeController`/`Anuncio`/ViewModel se necessário. Entregar arquivo completo por bloco de texto (regra 7 do `CONTINUAR.md`) e dizer em qual caminho colar. Não compilável aqui: dizer isso.
- [x] **3** — *(feita e testada em Chromium; ver seção 12)* `index.html` do Pages: nova abertura + cabeçalho/seções atuais + crédito no rodapé. Conferir `pages.yml` (copia só `index.html`, `404.html`, `demo/`: se criar pasta nova, **adicionar ao `cp`**).
- [x] **4** — *(guia escrito em `PUBLICAR-NO-GITHUB.md`, seção "Atualizar pelo terminal"; envio e conferência dependem do usuário)* Guia de envio ao GitHub (seção 5 abaixo) e conferência final.

## 4. Estado atual e próximo passo exato
- **Feito:** fases 0 a 4. O trabalho da IA está concluído; faltam só as verificações do usuário (que a IA não consegue fazer).
- **Pendências do usuário:** (1) compilar a fase 2 no Visual Studio e reportar erros/diferenças; (2) enviar ao GitHub (guia em `PUBLICAR-NO-GITHUB.md`) e conferir o site publicado; (3) regerar o Release do código-fonte com a fase 2 aplicada.
- **Se o usuário voltar com erros:** corrigir só o que ele reportar, atualizar a seção correspondente (9 a 12) e entregar um zip novo. Não refazer fases concluídas.
- Removido nesta fase: `_nova-home/Pague_Zero_Nova_Home.original.html` (2,6 MB). `_nova-home/blocos/` e `mapa-imagens.json` permanecem como referência.

## 5. Fase 4 — enviar ao GitHub pelo terminal (substituindo arquivos)
Dentro da pasta do repositório clonado (`git clone https://github.com/USUARIO/pague-zero.git`):
```
git pull
# copie para cá os arquivos do zip novo, sobrescrevendo (mesma estrutura de pastas)
git status
git add -A
git commit -m "Nova introdução, cabeçalho e destaques coloridos"
git push origin main
```
Se o `push` pedir senha, use um **Personal Access Token** (GitHub → Settings → Developer settings → Tokens) no lugar da senha. Depois acompanhe em *Actions* até o deploy do Pages terminar. Se o Windows reclamar de fim de linha (LF/CRLF), é só aviso.

## 6. Como entregar
Um único zip do pacote inteiro, com este arquivo atualizado dentro. Nunca entregar relatório separado. O arquivo `_nova-home/Pague_Zero_Nova_Home.original.html` fica no zip como referência até a fase 1 acabar; depois pode ser removido do repositório (2,6 MB).

## 7. Resultado da fase 1a (diff do HTML novo contra `demo/`)
**Regra central:** o HTML novo é um *resumo*; os arquivos dele são subconjuntos dos originais. Regras ausentes no HTML **não** foram removidas de propósito: **não apague nada da demo por isso**. Só aplique as diferenças reais abaixo.

**Idênticos (nada a fazer):** `mascaras.js`, `site.js`, `carrinho.js`, `auth.js`, `notificacoes.js`, `confirmar-limpar.js`, `instalar.js`, `avaliacoes.js`, `denuncias.js`, `shim.js`, `campos.css`, `confirmacao.css`, `aviso-dados.css`.

**Diferenças reais a aplicar nos arquivos da demo:**
1. **Breakpoints trocados de largura para orientação** (é o “muda em paisagem/retrato”): `(min-width: 768px)` → `(orientation:landscape)` e `(max-width: 767.98px)` → `(orientation:portrait)`. Aplicar **somente nas ocorrências que o HTML novo mostra** em `css/site.css`, `css/paisagem.css`, `css/visual.css`, `css/home.css`, `js/tema-barra.js`, `js/menu-retrato.js` (`matchMedia('(max-width: 767.98px)')` → `'(orientation: portrait)'`) e `js/painel-anuncio.js` (idem). Em `tema-barra.js`, também tirar a condição `(min-width:992px) and`. Os demais arquivos que ainda usam largura (`menu.css`, `menu-retrato.css`, `painel-*.css`, `popups.css`, `rolagem.css/js`, `setas.css`, `insights.css/js`) o HTML novo **não alterou**: manter, e só mudar se o teste visual do usuário mostrar problema.
2. **`js/menu.js`:** clique no logo: se existir `#pzHero`, rola ao topo (`window.scrollTo({top:0,behavior:'smooth'})`), senão vai para `data-inicio` (substitui `window.abrirIntroducao()`). Troca de perfil (radio Mercados/Drogarias) deixa de recarregar a página e chama `window.pzFiltrarPerfil(Number(radio.value))` (definida em `blocos/13-js-ilha-pzIlha.js`, que **tem de carregar**).
3. **`js/tema-barra.js`:** adicionar `.pz-carrossel,` nas duas listas de seletores e retirar `.pz-intro, #pzIntro,` da lista (a introdução antiga sai).
4. **`js/home.js`:** duas guardas novas: não pedir geolocalização se a URL já tem `latitude` (`if (endereco.searchParams.has('latitude')) { return; }` e `!new URL(window.location.href).searchParams.has('latitude') &&`).
5. **`css/home.css`:** +1 bloco de ~2,4 KB com `.pz-carrossel*`, `.pz-cena*`, `.pz-hero*`, `.pz-surge`, `body.pz-hero-ativo ... fundo transparente`, mais regras `@media (orientation:portrait)` e `prefers-reduced-motion`. Copiar do bloco da linha 1855 (`blocos/05-css-chips-destaques-base.css`).
6. **Introdução antiga sai:** remover `_Introducao`, `introducao.css`, `introducao.js` do `_Layout`; as regras `.pz-intro-onda-lateral` de `visual.css` ficam inofensivas.
7. **Blocos totalmente novos** (copiar como estão, ordem do original, v44 por último): `blocos/01..15` conforme a tabela da seção 2. O bloco de linhas 601-638 do HTML (carrinho/filtros) e 639-645 são CSS existente (comparar com `carrinho.css`/`Botao.css` na 1c, só se algo faltar).
8. **Dependência:** `pzFiltrarPerfil` e `pzEstado` (bloco 6602-6661) são usados por vários scripts: manter a ordem de carregamento do original.

## 8. Resultado da fase 1b (imagens)
Extraídas **byte a byte** (sem recompressão, sem redimensionar) para `demo/img/nova-home/`; mapa hash→arquivo em `_nova-home/mapa-imagens.json`. O logo SVG já existia (`demo/img/logo-pague-zero-animado.svg`, idêntico) e foi reaproveitado.

| Arquivo | Uso no HTML novo | Tamanho |
|---|---|---|
| `data-fundo-03.jpg` | fundo do hero em **paisagem** (`data-fundo`) | 1672×941 |
| `data-fundo-retrato-02.jpg` | fundo do hero em **retrato** (`data-fundo-retrato`) | 1080×1920 |
| `src-04..07.jpg` | logos do carrossel de lojas (linhas 2055-2064) | 400×400 |
| `src-08..12.jpg` | fotos dos 5 anúncios em destaque (Alface, Batata, Suco de Abacaxi, Leite em Pó, Macarrão Parafuso) | ≤420 px |
| `src-13..27.jpg` | fotos dos anúncios da lista (Macarrão Instantâneo, Mistura p/ Bolo, Feijão, Maizena, Farinha, Arroz, Espaguete, Batata Palha, Açúcar, Desodorante, Café, Sabonete, Desinfetante, Pasta de Dente, Detergente) | ≤420 px |

**Atenção (qualidade):** as fotos de anúncio e os logos só existem aqui com no máximo 420 px, porque o HTML novo já as trazia assim. As fotos originais do sistema (51 em `wwwroot/uploads`) estão no *Release* `paguezero-codigo-fonte.zip`, **não** neste repositório. Se o usuário tiver as originais maiores, copiar para `demo/uploads/` e apontar para elas (mesmo nome do banco); não redimensionar. Os fundos (1672×941 e 1080×1920) foram gravados exatamente como vieram; se existir uma versão maior, trocar o arquivo mantendo o nome.
Os dados dos anúncios do HTML (nome, loja, cor da tarja) devem virar **dados do seed** (`demo/motor/seed.js`) na fase 1d, com `SEED_VERSAO` aumentada: ler a marcação do bloco `09-markup-destaques-area.html` para ver os campos usados.

## 9. Resultado das fases 1c e 1d

**9.1 Correções ao que a fase 1a registrou**
- Além de `site`, `paisagem`, `visual` e `home`, o HTML novo também trocou `@media` de largura para orientação em `menu.css`, `menu-retrato.css`, `carrinho.css` e `setas.css` (a 1a dizia que `menu` e `menu-retrato` não mudaram). Aplicado só nos blocos `@media` em que o HTML novo mostra a regra com a consulta nova e nenhuma com a antiga. Em `menu.css` o bloco `(min-width: 768px) and (max-width: 899.98px)` virou `not all`. Arquivos não embutidos no HTML (`painel-*`, `popups`, `rolagem`, `insights`, `ajustes`) ficaram intactos.
- A cor da tarja dos destaques é calculada no navegador (`nova-home.js`, bloco 10); `_CardDestaque` e `_CardAnuncio` não mudaram. Não existe campo de cor no modelo.
- A marcação da "ilha" (`#pzIlha`) não estava em `blocos/`: agora é `fonte-views/Shared/_Ilha.cshtml` (só na Home).

**9.2 O que mudou**
- `demo/js`: `menu.js`, `menu-retrato.js`, `painel-anuncio.js`, `home.js`, `tema-barra.js` (diferenças da seção 7). Novo: `demo/js/nova-home.js` (pzEstado + blocos 10, 12, 13 e 15).
- Bloco 13 sem o "login de demonstração" do protótipo (quebraria o login real). Dois ajustes: o filtro de perfil começa pelo rádio marcado (e não sempre em Mercados); e o logo em retrato é buscado por `fetch` e vira Blob, porque agora é arquivo, não `data:`.
- Novo: `demo/css/nova-home.css` (417 regras, geradas só com o que não existe nos demais CSS e `<style>` das views).
- Views: `Home/_Hero`, `Home/_Passos` (inclui o `#pzAnim0`), `Shared/_Ilha`; alteradas `Home/Index` (sem abas Mercados/Drogarias), `_Layout`, `_Menu` (`data-inicio`), `_CookieConsentPartial`. Removida `_Introducao`. `introducao.css` e `introducao.js` não são mais carregados, mas os arquivos continuam em `demo/` (apagar na 1e, se nada quebrar).
- Rota `Home/Index`: devolve anúncios dos dois perfis (o filtro agora é no navegador) e `ViewBag.Parceiros` (carrossel).
- Seed (`SEED_VERSAO` 9): 4 lojas (1 Supermercados Brasil, 2 Farmácia Mineira, 3 Mercearia Mineira, 4 Drogaria Brasil) com logos e os 20 anúncios do HTML novo (ids 1-10 e 21-30, fotos em `img/nova-home/`). Todos os 20 são de Mercados; as Drogarias ficam sem anúncios, como no HTML. Lojas antigas 5, 6 e 7 removidas; 3 e 4 foram substituídas. `ferramentas/gerar-produtos.py` removido (regeraria o seed antigo).

**9.3 Testado (Chromium, paisagem 1280x800 e retrato 390x844)**
Hero, carrossel (4 lojas), animações dos passos (8 iframes com conteúdo), 10 destaques, botão Login abre o painel, sem erros de JS (exceto `Notyf`, só porque a CDN foi bloqueada no teste).

**9.4 Falta na fase 1e**
- Ver visualmente a faixa dos destaques e a cor adaptativa (no teste, `--pz-cor` ainda estava no verde padrão).
- Testar: login real e usuário logado (o hero aparece para todos), troca Mercados/Drogarias (aba Drogarias está vazia), busca, cookies, tema escuro, painel do estabelecimento (não se esperam efeitos, mas as trocas de `@media` afetam várias telas).
- Corrigir `ferramentas/testar-ajustes.js` (cita lojas removidas) e rodar os demais `testar-*.js`.
- Decidir: apagar `introducao.css/js` e `demo/uploads/produtos/*.svg` (órfãos).

## 10. Resultado da fase 1e (testes)

**10.1 Correções feitas durante os testes**
- `Url.Content` do runtime da demo agora aplica o prefixo do site a caminhos que começam com `/` (o logo da loja no `_LayoutPainel` dava 404, pois antes nenhuma loja tinha imagem). Na versão C# isso não existe: lá `Url.Content("/uploads/...")` já funciona.
- `nova-home.js`: o bloco do hero tinha erro em páginas sem `#pzLinha`; agora sai sem fazer nada.
- `testar-ajustes.js` (loja 7 virou a loja 4, Drogaria Brasil) e `testar-loja.js` (card clicado por `.click()` em JS, porque os cards ficam abaixo da introdução).
- Removidos os órfãos `demo/css/introducao.css`, `demo/js/introducao.js` e `demo/uploads/produtos/` (nada mais os referencia).

**10.2 Testado em Chromium (paisagem 1280x800 e retrato 390x844)**
- Todos os `testar-*.js` passam (exceto `testar-pagina.js`, que precisa de outro servidor e não foi rodado). Só restam `Notyf is not defined` (CDN bloqueada no teste) e o 409 esperado em `CodigoMestre/Dispensar`.
- Novo `ferramentas/testar-nova-home-paginas.js`: varre páginas como anônimo, beneficiário e loja, nas duas orientações: 0 erros de JS ou HTTP.
- Fluxo da Home: rolar a introdução até o fim, aceitar os cookies (entra no sistema), cabeçalho, destaques tingidos pela foto, lista, "ilha" no retrato, tema escuro. Troca Mercados/Drogarias sem recarregar e abertura direta em Drogarias (a aba mostra 0 anúncios, pois todos os 20 são de mercados).
- Observação: durante a introdução a página fica presa até chegar ao fim dos passos e aceitar os cookies. É o comportamento do protótipo; o botão "Explorar" só aparece depois do OK.

**10.3 Para a fase 2 (C#) lembrar**
- Home: o `HomeController` precisa devolver anúncios dos dois perfis e `ViewBag.Parceiros` (lojas ativas), e o filtro de perfil passa a ser no navegador (`pzFiltrarPerfil`, bloco 13 de `nova-home.js`). As lojas do carrossel usam `ImagemCaminho`.
- A cor da tarja é calculada no navegador: não há campo no modelo.
- `_Hero`, `_Passos` e `_Ilha` são parciais novas; `_Introducao` foi removida; `_Layout` carrega `nova-home.css` e `nova-home.js` (este depois de `RenderSection("Scripts")`).
- O seed da demo (4 lojas, 20 anúncios) não existe no sistema real; as fotos de `demo/img/nova-home/` são só da demo.
- Limpar do repositório real: `introducao.css`, `introducao.js` e a view `_Introducao.cshtml`.

## 11. Resultado da fase 2 (C#) — `fase2-csharp/`
A pasta espelha o projeto real (raiz = pasta do `PagueZero.csproj`). **Copie por cima, mantendo os caminhos.** Não foi possível compilar (sem .NET SDK aqui); os arquivos foram gerados por patch sobre `_referencia-original/` (cada troca verificada por script), sem as adaptações exclusivas da demo (`shim.js`, `Imagem()`, `Dias()`, cookie sem `ITrackingConsentFeature`).

**Substituir/criar:**
- `Controllers/HomeController.cs`: o filtro de perfil deixou de ser feito no servidor (`Estabelecimento != null` no lugar); novo `ViewBag.Parceiros` (lojas com logo e não suspensas, para o carrossel). `ViewBag.CategoriaEstabelecimento` continua (define o rádio marcado e a busca de lojas).
- `Views/Home/Index.cshtml` (sem abas Mercados/Drogarias; chama `_Hero` e `_Passos`; `@media` em orientação), `Views/Home/_Hero.cshtml`, `Views/Home/_Passos.cshtml`, `Views/Shared/_Ilha.cshtml` (novos).
- `Views/Shared/_Layout.cshtml` (sem `_Introducao`/`introducao.*`; classes do body na Home; `_Ilha`; `nova-home.css` depois de `visual.css`; `nova-home.js` depois da seção `Scripts`), `_Menu.cshtml` (logo com `data-inicio`), `_CookieConsentPartial.cshtml` (2 chamadas a `pzCookieAjustar`/`pzEntrar`).
- `wwwroot/css`: `site, paisagem, visual, home, menu, menu-retrato, carrinho, setas` (@media por orientação) e `nova-home.css`. `wwwroot/js`: `menu, menu-retrato, painel-anuncio, home, tema-barra` e `nova-home.js`. `wwwroot/img/nova-home/data-fundo-03.jpg` e `data-fundo-retrato-02.jpg` (únicas imagens que o sistema real usa; as fotos de anúncio de `demo/img/nova-home/` são só da demo).

**Apagar do projeto:** `Views/Shared/_Introducao.cshtml`, `wwwroot/css/introducao.css`, `wwwroot/js/introducao.js`.

**Atenção:** o filtro Mercados/Drogarias é feito no navegador por nome da loja (regex farmácia/drogaria/drogas/pharma, bloco 13 do protótipo); no sistema real, uma drogaria sem essas palavras no nome aparece em Mercados. Se isso incomodar, a correção é gravar `data-perfil` no card e filtrar por ele (pedir à IA). Os CSS/JS de `wwwroot` do original não vieram no zip; os de `demo/` são idênticos a eles, salvo as trocas registradas, por isso é seguro sobrescrever. Não testado: compilação, Razor em tempo de execução, SQL Server.

## 12. Resultado da fase 3 (`index.html` do Pages)
**O que mudou:** só `index.html` (o anterior era o cabeçalho verde com título e 3 botões). Nada em `demo/` nem em `.github/workflows/pages.yml` (a página usa apenas arquivos já copiados: `demo/css/home.css`, `demo/css/nova-home.css`, `demo/js/nova-home.js`, `demo/img/nova-home/*`, `demo/img/logo-pague-zero-animado.svg`).
- **Abertura nova:** o cabeçalho verde foi substituído pelo hero canônico (fundo de paisagem/retrato, logo, título, frase, carrossel de parceiros com as 4 lojas da demo, botão Explorar) seguido dos 4 passos animados com rolagem (`_Passos`, incluindo `#pzAnim0`). Usa o `nova-home.css/js` da demo sem alteração, para o visual ser idêntico.
- **Botões do hero:** "Testar agora" (demo), "Instalar no meu servidor" (`#instalacao`) e "Ver o código" (repositório): são os 3 botões do cabeçalho antigo. O "Instalar"/"Login" do hero original não existem aqui.
- **Cabeçalho/menu e conteúdo:** o menu fixo (Sobre, Demonstração, Como usar, Instalação, Documentação, Código-fonte) e todas as seções ficaram iguais; o menu aparece logo depois da abertura. "Vamos lá" e a rolagem levam direto ao início do conteúdo (`window.pzVamos` redefinido no `index.html`, pois o original abre o aviso de cookies do app).
- **Adaptações necessárias:** (1) um `<span class="pz-usuario-login" hidden>` falso, porque o JS apaga os passos se não o achar; (2) o marcador `#pzFimIntro` (classe `pz-destaques-area`, dentro do menu) diz ao JS onde a introdução termina; `display:block !important` porque o JS o esconde; (3) `section.pz-hero/.pz-passos` com `padding:0` (o `section` genérico da página tinha padding).
- **Rodapé:** destaque discreto com "Projeto de faculdade liderado por Gustavo e desenvolvido junto com os demais membros da equipe" e os nomes da equipe tirados de `_referencia-original/README-do-projeto.md` e `docs/03-Metodologia.md` (a página antiga não listava nomes): Emily Alves Costa, Gustavo Henrique Carvalho Ferreira, Kaique Gabriel da Silva Paiva, Kaique Silveira Sampaio, Kauan de Sousa Vilaça, Luiz Miguel de Lira Sá; orientadora Luciana de Nardin.
- **Testado (Chromium, 1280x800 e 390x844):** hero, carrossel, 4 passos, Explorar, Vamos lá, menu fixo, rodapé, sem erros de JS (só CDN bloqueada no teste: Tailwind/fontes das animações; no Pages online carregam). Não testado: Pages de verdade (precisa publicar), tema escuro da página, `testar-pagina.js`.
- **Atenção:** os logos do carrossel (`demo/img/nova-home/src-04..07.jpg`) levam a `demo/Estabelecimentos/Perfil/N`: no primeiro acesso o `404.html` redireciona para a demo. O arquivo `_nova-home/Pague_Zero_Nova_Home.original.html` (2,6 MB) pode ser removido do repositório antes de publicar (fase 4).
