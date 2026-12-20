# CONTINUAR.md — instruções para a IA que assumir este trabalho

Este arquivo existe para que o trabalho continue em outra conversa/conta se os tokens da sessão anterior acabarem. **Leia tudo antes de agir.** O usuário envia este zip inteiro; você deve devolver, ao final de cada fase, **um único zip atualizado** (este mesmo pacote, com este arquivo atualizado dentro).

---

## 0. Regras para quem continua (obrigatórias)

1. **Economize tokens.** O usuário tem poucos tokens por sessão. Não releia arquivos grandes sem necessidade, não repita explicações longas, não refaça o que já está marcado como concluído, não gere arquivos que não sejam da fase atual. Respostas curtas; trabalho feito por scripts (bash) em vez de colar conteúdo na conversa.
2. **Ao concluir cada fase** (ou se perceber que os tokens estão acabando): atualize a seção 3 (status) e a seção 4 (estado atual e próximo passo exato) deste arquivo, gere o zip novamente e entregue-o. Faça o mesmo em qualquer momento em que precise interromper. **Instrua a próxima IA a fazer o mesmo** mantendo a seção 0 intacta.
3. **Entregue sempre um arquivo só: o zip completo do pacote, com tudo dentro (inclusive este arquivo e a pasta `fase2-csharp/` com o código C#).** Regra do usuário (vale para TUDO, inclusive código C#, views, CSS e JS): **nunca entregar código em blocos de texto na conversa e nunca entregar arquivos soltos ou relatório separado.** Se algo precisar ser colado no projeto C#, coloque o arquivo completo dentro do zip (pasta espelhando o caminho do projeto) e diga na conversa só o caminho e o que fazer.
4. **Fidelidade visual é inegociável.** O front-end da demo deve corresponder 100% (ou 99,99999999%) ao sistema original. **Nunca recrie o visual.** CSS, JS, imagens e fontes de `demo/` são cópias exatas do projeto original e **não podem ser alterados**, exceto onde a seção 5 permitir expressamente. O markup gerado pelas telas deve ser idêntico ao HTML que o Razor produziria (mesmas tags, classes, ids, atributos e ordem). A tentativa anterior (um HTML único recriado do zero) foi rejeitada por não ficar igual.
5. **Nada de mudar o design.** Nenhuma tela, botão, cor ou texto novo na demo. A única coisa nova permitida é o script de reposição mensal (seção 6), sem nenhuma alteração visual.
6. Comunique-se em português do Brasil. O usuário é iniciante em programação/Visual Studio: se pedir passos em Visual Studio, dê passo a passo.
7. Código do projeto C# (se precisar alterar): arquivo completo para substituir tudo, sem comentários no código, limpo e simples, **dentro do zip** (nunca em blocos de texto na conversa), dizendo na conversa em qual caminho colar. Para HTML/JS da demo: sem código morto, sem complexidade desnecessária.
8. Você não consegue compilar .NET 10 no ambiente do Claude (sem acesso ao SDK). Quem compila/testa o C# e o Docker é o usuário. Seja honesto sobre o que não foi testado.
9. Não invente fatos: confirme no código em `_referencia-original/` antes de afirmar.

---

## 1. Contexto do projeto

- **Pague Zero**: plataforma solidária (curso ADS, PUC Minas) que conecta supermercados, farmácias e pet-shops (estabelecimentos) a pessoas em vulnerabilidade (beneficiários), para doar produtos próximos ao vencimento. Marketplace de doações, sem compra.
- Sistema original: **ASP.NET Core MVC (.NET 10, C#, Razor)**, EF Core + **SQL Server**, login por cookie, login com Google opcional, BCrypt, serviços em segundo plano (`ResumoInsightsService`, `ExclusaoAutomaticaService`, `InatividadeService`), PDF com itext7.pdfhtml.
- O usuário NÃO vai mais usar o Azure (créditos acabaram, assinatura cancelada). O `.exe` desktop antigo só abria o endereço do Azure e foi **abandonado**.
- O usuário publicará tudo no **GitHub Pages da própria conta pessoal** (repositório público novo), como parte de um portfólio com todos os seus projetos. Não usar o repositório da PUC.
- Dados do projeto original: 63 telas Razor (~7.300 linhas), ~10.400 linhas de CSS, ~6.200 linhas de JS, 99 arquivos de migration. Só 12 arquivos JS fazem chamadas ao servidor (rotas como `/Termo/Aceitar`, `/Perfil/Index`, `/Inatividade/Visto`, `/Denuncias/Minhas`, `/Avaliacoes/Quadro`, `/Anuncios/Painel/{id}`, além de carrinho, notificações, notas, insights, menu).

---

## 2. Decisões já tomadas (não rediscutir)

**Entregas finais no GitHub Pages (conta do usuário):**
1. **Demo web** — vitrine para testar rápido, no navegador, sem instalar nada.
2. **Pacote de servidor próprio** (Docker + guia Windows Server/IIS) — versão realmente utilizável por empresas/prefeituras. Sem `.exe`.
3. **Código-fonte original** disponível para download (GitHub Releases) com guia.
4. Página do Pages com: instalação, tutorial por perfil, documentação (aproveitar `docs/*.md` do projeto), botão "Testar agora" (demo) e links das versões de servidor.

**Demo web — decisões:**
- Sem login com Google (botão entra em conta de exemplo ou fica indisponível, sem alterar o visual além do necessário — confirmar com o usuário se houver dúvida).
- Dados em **localStorage/IndexedDB** (fotos podem ir em IndexedDB).
- Geração de PDF pode ser modificada (ex.: janela de impressão / PDF no navegador) — é a única parte funcional que pode mudar.
- Usuários de teste do README original devem existir como dados iniciais: estabelecimentos `doacao@supermercadosbrasil.com` e `doacao@farmaciamineira.com` (senha `abc.1234`) e beneficiário `usuarioteste` / `teste@usuario.com` (senha `1234`). Anúncios e dados visuais de exemplo para a vitrine ficar sempre cheia.
- **Método técnico (ver seção 5).**

**Pacote de servidor — decisões:**
- Reaproveitar o projeto C# sem mudar o código, se possível. O sistema já: aplica migrations sozinho ao iniciar (`Database.Migrate()`); lê configuração por variáveis de ambiente (`ConnectionStrings__DefaultConnection`, `Criptografia__Chave` obrigatória, `PastaUploads`, `Google__ClientId/ClientSecret` opcionais); não referencia o Azure.
- `docker-compose.yml` sobe o sistema + **SQL Server Express** (`MSSQL_PID=Express`), com volumes para banco, uploads e chaves de proteção de dados (senão todos são deslogados ao recriar o contêiner). `.env.exemplo` com senha do banco e chave de criptografia. Esperar o banco ficar saudável antes do sistema (`depends_on` + healthcheck).
- Permitir apontar para um SQL Server externo (Standard etc.) trocando só a connection string — caminho de crescimento.
- Guia alternativo Windows Server/IIS (SQL Server + publicação .NET + Hosting Bundle).
- Documentar limites: SQL Server Express 2022 = 1 socket/4 núcleos, 1410 MB de memória de cache, 10 GB por banco (2025: 50 GB, mesma memória); rodar **uma única instância** do sistema (serviços em segundo plano rodam dentro dele); recomendar HTTPS via proxy reverso; memória mínima ~2 GB para o SQL Server em contêiner; possível erro de permissão na pasta de uploads (usuário sem privilégios no contêiner).

---

## 3. Fases e status

Legenda: [ ] pendente · [~] em andamento · [x] concluída

**Parte A — Demo web (vitrine)**
- [x] **A1** — Estrutura, cópia dos arquivos originais, Service Worker (servidor falso), dados de exemplo e tela Home. *(Concluída e testada em Chromium: Home, introdução, menu, chips, filtros, destaques, cookies e navegação funcionam com o CSS/JS originais. Falta só a comparação visual do usuário com o Visual Studio.)*
- [x] **A2** — Login/cadastro (sem Google), anúncios, popup do anúncio e popup da loja. *(Concluída e testada em Chromium: login por UI e por POST, sair, cadastros com validação no servidor, aviso do Google, popup do anúncio, popup da loja com "Ver avaliações". Falta só a comparação visual do usuário com o Visual Studio.)*
- [x] **A3** — Painel do estabelecimento (Meus anúncios, Histórico, Notificações, Ajustes, Insights, Notas, Doação) + substituto do gerador de PDF. *(Concluída e testada em Chromium: `_LayoutPainel`, Insights + relatório, Anuncios completo, Notas, Notificacoes, Estabelecimentos/Ajustes (+ SalvarSenha, Delete, Historicos/SalvarPrazo, Termo, CodigoMestre, Inatividade), Doacao (busca por código, confirmação, comprovante, histórico). Falta só a comparação visual do usuário com o Visual Studio.)*
- [x] **A4** — Beneficiário (carrinho com código, doação, comprovante, perfil), avaliações, denúncias, termos, introdução e tour. *(Concluída e testada em Chromium: Notificacao, Carrinho, Perfil, Avaliacoes, Denuncias, Home/Termos, Home/Privacy, introdução e tour de 32 passos. Falta só a comparação visual do usuário com o Visual Studio.)*
- [~] **A5** — Script de reposição mensal (seção 6) **feito e testado**; botão do `.exe` na aba Instalação **retirado**. Falta: decisão sobre os pop-ups do primeiro acesso (Históricos no login e `ExclusaoAutomaticaService` já feitos) e revisão final de fidelidade com prints do usuário.

**Parte B — Pacote de servidor próprio**
- [x] **B1** — `servidor/` com `docker-compose.yml`, `.env.exemplo`, `Dockerfile` ajustado, `.dockerignore` e `GUIA-DOCKER.md`. *(Escrita sem poder rodar Docker/.NET aqui: NÃO testada. Pedir ao usuário que rode `docker compose up -d --build` e informe erros.)*
- [x] **B2** — `servidor/GUIA-IIS.md` e `servidor/CONFIGURACOES.md` (tabela de variáveis + limites). *(Escritos sem poder rodar Windows/IIS: NÃO testados. Pontos a confirmar pelo usuário: instalação do Hosting Bundle, login do pool no SQL Server, variáveis de sistema.)*

**Parte C — Página do Pages**
- [x] **C1** — `index.html` (página única: sobre, demo + contas de teste + quadro da reposição mensal, tutorial por perfil, instalação, documentação, código-fonte), `404.html`, `.nojekyll`, `.github/workflows/pages.yml` (publica só `index.html`, `404.html` e `demo/`), `README.md` (com seção da reposição mensal) e `PUBLICAR-NO-GITHUB.md` (GitHub Desktop, passo a passo). Testado em Chromium (desktop, celular e deep link via 404); o fluxo do GitHub Actions NÃO foi testado.

---

## 4. Estado atual e próximo passo exato

**Feito até agora (A1 concluída):**
- `demo/` com cópias exatas de `css/`, `js/`, `img/`, `lib/`, `notificacoes.js`, `manifest.json`, `offline.html`, `termos/`. O `service-worker.js` PWA original e o `.exe` NÃO foram copiados de propósito.
- `_referencia-original/`: código original só para consulta. **Não publicar no Pages.**
- **Compilador de views** (`ferramentas/compilar-views.js`): converte `.cshtml` em funções JS. O markup original é preservado byte a byte; só os trechos de código C# são adaptados à mão para JS na cópia em `fonte-views/`. Detalhes na seção 9.
- Views já convertidas (em `fonte-views/`): `Home/Index` e `Shared/` → `_Layout`, `_Menu`, `_BarraBusca`, `_CardAnuncio`, `_CardDestaque`, `_CookieConsentPartial`, `_AvisoInatividade`, `_Introducao`, `_PainelAcesso`, `_Acesso`, `_BotaoGoogle`, `_PainelNotificacoes`, `_PainelPerfil`.
- Servidor falso: `demo/sw-demo.js` + `demo/motor/*` (runtime, banco IndexedDB, dados de exemplo, controlador da Home). `demo/index.html` registra o Service Worker e recarrega.
- 38 anúncios de exemplo em 7 estabelecimentos (4 mercados, 3 drogarias), com imagens SVG geradas por `ferramentas/gerar-produtos.py` (ilustrações genéricas, não são fotos).

**A2 — já feito (nesta etapa):**
- `Conta/Login` (POST, devolve JSON ou o parcial `_Acesso` com erro), `Conta/Sair`, `Conta/GoogleEntrar` (decisão: comportamento do original sem Google configurado, ou seja, volta à Home com o aviso "O login com Google ainda não foi configurado."), `Beneficiarios/Create` e `Estabelecimentos/Create` (POST, validação no servidor com as mesmas mensagens do original; senha em texto simples; foto do estabelecimento vira data URL), `Anuncios/Painel/{id}` (popup do anúncio, view `Anuncios/_PainelAnuncio`).
- Avisos (toast): `c.dados.sessao.flash = { tipo: "error"|"success", mensagem }` é mostrado uma vez pelo `Component.InvokeAsync("Notyf")` na próxima página renderizada e depois apagado.
- Beneficiários de exemplo agora usam os campos do modelo original (`NomeCompleto`, `NomeUsuario`, `EmailUsuario`, `SenhalUsuario`); `SEED_VERSAO = 2`.
- Ao entrar como estabelecimento, o destino é `Insights`, que só existe na A3 (até lá aparece "Esta tela ainda não foi implementada").

**A2 — concluída nesta etapa (popup da loja):**
- Views convertidas: `Estabelecimentos/Perfil` e `Avaliacoes/_Quadro` (em `fonte-views/`). Rotas novas em `controladores.js`: `GET Estabelecimentos/Perfil` (responde parcial se o cabeçalho `X-Requested-With` for `XMLHttpRequest`, senão página inteira) e `GET Avaliacoes/Quadro?estabelecimentoId=`.
- Dados novos em `seed.js` (`SEED_VERSAO = 3`): tabelas `avaliacoes` (cada uma com `Reacoes` embutidas) e `denunciasComentario` (vazia); beneficiários de exemplo 2 a 4 (autores dos comentários; senha `1234`); 8 avaliações nas lojas 1 a 4 (as lojas 5 a 7 ficam "Ainda sem avaliações").
- `runtime.js`: `Context.Request.Headers[...]` agora existe nas views; `renderizarView` aceita um 5º parâmetro `viewData`.
- Armadilhas do compilador descobertas: `for (int x ...)` precisa virar `for (var x ...)`; `@(expr)` solto dentro de um bloco `{ }` de código precisa estar em `<text>@(expr)</text>`; aspa simples dentro de expressão regular no código quebra o compilador (use `\x27`).
- Teste: `ferramentas/testar-loja.js` (mesmo método da seção 9; clica nos elementos por `evaluate(e => e.click())` porque o aviso de cookies cobre a tela).
- `Estabelecimentos/Perfil` fora do popup (acesso direto por um estabelecimento logado) usa `_LayoutPainel`, que só existe na A3.
- `Anuncios/_PerfilEmbutido` NÃO é usada pelo popup da loja: pertence a `Anuncios/Index` (A3).

**A3 — já feito (nesta etapa):**
- `fonte-views/Shared/_LayoutPainel.cshtml` (layout do painel; `Icone()` devolve `HtmlString(...)`, que o `__esc` do runtime deixa passar sem escapar) e `fonte-views/Insights/Index.cshtml`. Rotas `GET Insights/Index` e `POST Insights/GerarRelatorio` em `controladores.js` (o relatório devolve a mesma página HTML do original, com `window.print()`).
- `runtime.js`: `HtmlString()`, `User.Identity.Name` (nome do estabelecimento/beneficiário logado).
- `seed.js` (`SEED_VERSAO = 4`): tabelas `visitasPerfil`, `carrinhoItens` (só resgatados, com `AnuncioId` e `DataResgatado`) e `notificacoes` (categoria \"Doação\", uma por resgate) geradas para o último ano; `DataCadastro` dos anúncios espalhada nos últimos 300 dias. Esses dados alimentam os gráficos; as telas de Carrinho (A4) e Notificações (A3) devem reaproveitar essas tabelas.
- Armadilhas novas do compilador: `if (...) comando;` sem chaves dentro de `@{ }` quebra (use chaves); `@x?.Y` em markup vira texto (use `@(x.Y)`); objetos `new { A = 1 }` viram `{ A: 1 }`; tuplas viram objetos `{ Item1, Item2 }`.
- Pendências visíveis nas telas do painel: `Notas/Listar` e `Denuncias/Minhas` respondem 501 (Notas é da A3, Denúncias da A4); `Avaliacoes/Reagir`, `Responder` e `ExcluirResposta` (botões da aba Avaliações do Insights) ainda não existem.
- Alteração de markup sem efeito visual: `~/css/Campos.css` virou `~/css/campos.css` também em `Shared/_LayoutPainel.cshtml`.

**A3 — feito na etapa seguinte (Anuncios e Notas):**
- Views convertidas em `fonte-views/`: `Anuncios/` `Index`, `Create`, `_FormAnuncio`, `_FormAnuncioScripts`, `_AnuncioExpandido`, `_PerfilEmbutido`; `Notas/Index`; `Shared/_ValidationScriptsPartial`. Não convertidas de propósito (o controlador original não as usa): `Anuncios/Edit`, `Delete`, `Details`.
- Rotas em `controladores.js`: `GET Anuncios/Index|Create|Edit|Delete`, `POST Anuncios/Create|Edit|Inativar|Reativar|Delete`, `GET Notas/Index|Listar`, `POST Notas/Salvar|Excluir`. Funções de apoio: `exigirLoja(c)` (não logado vai ao Login; beneficiário vai à Home), `statusEfetivo`/`comStatus` (equivale ao getter `Anuncio.Status`: Ativo vencido aparece como Vencido), `notificar(c, titulo)` (cria notificação de categoria "Anúncio"), `avisoSucesso(c, texto)`, `agoraLocal()`, `lerAnuncioForm(c)` + `validarRegras(...)`.
- Dados: tabela nova `notas` (`SEED_VERSAO = 5`). Imagens enviadas viram data URL. O cookie `ultimoAnuncio` virou `c.dados.sessao.ultimoAnuncio`.
- Conferido no original: `ViewBag.Drogaria` nunca é definido, então o filtro "Receita" não aparece no formulário (a demo mantém igual).
- Teste: `ferramentas/testar-anuncios.js` e `ferramentas/testar-notas.js` (mesmo método da seção 9).

**A3 — feito na etapa seguinte (Notificacoes do estabelecimento):**
- `fonte-views/Notificacoes/Index.cshtml` (markup idêntico ao original; só o C# do bloco `@{ }` virou JS: `NomeDia` usa `Hoje()`/`ParseData()`/`FormatarData()`, `foreach` virou `Model.forEach`, `Model.Count()` virou `Model.length`).
- Rotas em `controladores.js`: `GET Notificacoes/Index` (apaga as vencidas conforme `PrazoNotificacoes`/`PrazoNotificacoesAlteradoEm`, como o `ExcluirVencidas` original) e `POST Notificacoes/SalvarPrazo` (aceita 0/30/90; checkbox `resumos` presente = true; cria notificação de categoria "Ajustes"; `avisoSucesso`; redireciona para `Estabelecimentos/Ajustes#notificacoes`). Funções de apoio novas: `minhaLoja(c)`, `localDe(date)` (data local no formato `yyyy-MM-ddTHH:mm:ss`), `novaNotificacaoLoja(c, titulo, categoria)`.
- Compilador: agora suporta `asp-fragment` (acrescenta `#fragmento` ao href gerado por `asp-controller/asp-action`).
- Teste: `ferramentas/testar-notificacoes.js` (mesmo método da seção 9): 303 notificações de exemplo, filtro de busca, salvar prazo, aviso de 30 dias e link para Ajustes conferidos. O link de Ajustes ainda leva a "não implementada" até a rota existir.
- As rotas do beneficiário (`Notificacao/Painel`, `Visualizar`, `Limpar` + parcial `Shared/_Notificacoes`) NÃO foram feitas: são da A4.

**A3 — feito na etapa seguinte (Ajustes e rotas relacionadas):**
- Views convertidas: `Estabelecimentos/Ajustes`, `Shared/_Privacidade`, `Shared/_TermoAdesao` (pop-ups do termo e do código mestre no primeiro acesso do estabelecimento; o original também mostra). `_FotoEstabelecimento` NÃO foi convertida (só é usada por Edit/Create antigos; Ajustes tem foto própria).
- Rotas novas em `controladores.js`: `GET/POST Estabelecimentos/Ajustes` (mesmas validações e mensagens; senha atual; e-mail único; imagem PNG/JPG até 2 MB; coordenadas), `POST Estabelecimentos/SalvarSenha`, `POST Estabelecimentos/Delete` (senha + código mestre; apaga avaliações, denúncias, notificações, notas, visitas, anúncios, carrinho e inatividade da loja; sai e mostra o aviso "Sua conta foi excluída com sucesso."), `POST Historicos/SalvarPrazo`, `POST Termo/Aceitar`, `GET Termo/Baixar` (download), `POST CodigoMestre/Gerar|Confirmar|Dispensar`, `POST Inatividade/Visto|SalvarPrazo`. Apoio: `senhaConfere`, `erroLoja` (grava `TempData["Erro"]` e volta a `Ajustes#fragmento`), `viewAjustes`, `linhaInatividade`.
- Código mestre e senha ficam em texto simples na demo (`CodigoMestreHash` guarda o código).
- Novidades de arquitetura: variável global `TERMO_TEXTO` (carregada por `carregarTermo()`, chamada pelo `sw-demo.js` antes de cada rota; as views usam `@HtmlString(TERMO_TEXTO)` no lugar de `Html.Raw(TermoAdesao.LerTexto(Env))`); `TermoAdesao.Versao` e `PerfilItens` em `runtime.js`; rota pode devolver `{ html, arquivo: { tipo, nome } }` para download.
- ATENÇÃO (armadilha descoberta): `__partial` devolve texto vazio quando a view parcial não existe. Antes desta etapa `_TermoAdesao`, `_Privacidade` e `_AvisoInatividade` não eram exibidos no painel por isso. Ao converter uma tela, confira com `grep "<partial" fonte-views -r` se todos os parciais citados existem em `fonte-views/`.
- Compilador: `@foreach (var (a, b) in lista)` (desestruturação) agora funciona (vira `for (const [a, b] of lista)`); tuplas viram arrays; `$"..{x}.."` precisa ser reescrito à mão como `"..." + x + "..."`.
- Teste: `ferramentas/testar-ajustes.js` (conferiu: página, abas, perfil com senha errada e certa, senha curta, históricos, inatividade, código mestre, termo, download, exclusão de conta). Testes antigos (home, insights, loja, notas, anuncios, notificacoes) continuam passando; o erro `Notyf is not defined` é o CDN bloqueado no ambiente de teste.
- Efeito visível: o primeiro login de cada estabelecimento de exemplo mostra o aviso de inatividade, o termo e o código mestre, como o original faz com contas novas. Depois de aceitos, ficam salvos no navegador (IndexedDB). Se o usuário preferir a vitrine sem esses pop-ups, o caminho é marcar `TermoAceitoVersao: "2026-11-09"`, `CodigoMestreDefinido: true` e `AvisoVisto` nos dados de exemplo em `seed.js` (decisão pendente: perguntar).
- Pendências: `HistoricosController.LimparAsync` (apaga anúncios antigos conforme `PrazoHistoricos` ao logar) ainda não foi portada para `Conta/Login`; com o prazo padrão 0 não faz nada. Aba Instalação de Ajustes ainda tem o botão do `.exe` (A5).

**A3 — feito na etapa seguinte (Doacao):**
- Views convertidas: `Doacao/Index`, `Doacao/_Doar`, `Shared/_Comprovante` (+ helper `DataHora(texto)` em `runtime.js`: "dd/MM/yyyy HH:mm", devolve `null` se vazio). Imagens usam `Imagem(...)`.
- Rotas: `GET Doacao/Index` (parâmetros `codigo` e `comprovante`; histórico dos últimos 100 resgates da loja), `GET Doacao/Confirmar` (volta ao Index), `POST Doacao/Confirmar` (mesmas regras do original: baixa de quantidade, vira "Doado", 3 notificações por item). Apoio: `itemCompleto(c, item)` (junta `Anuncio` + `Estabelecimento`, `Carrinho` + `Beneficiario`, como os `Include` do EF) e `buscarItensDoacao(c, codigo)`. Erros viram `TempData["Erro"]` via `c.dados.sessao.tempData`.
- Dados novos (`SEED_VERSAO = 6`): tabela `carrinhos` (`Id`, `Codigo` de 8 caracteres, `BeneficiarioId`); `carrinhoItens` agora têm `CarrinhoId`. Carrinhos 1 a 4 guardam os resgates antigos; carrinhos 5 e 6 estão PENDENTES, com itens `Status: "Selecionado"` para testar a doação: **`K7M3Q9XD`** (beneficiário 1, produtos das lojas 1 e 2) e **`T4W8B2NH`** (beneficiário 2, lojas 1 e 3). Cada loja só vê os itens dela. A A4 deve reaproveitar essas tabelas (o beneficiário cria/edita carrinhos e o código vem de `CarrinhoController.GerarCodigoAsync`).
- Teste: `ferramentas/testar-doacao.js` (código curto, não encontrado, carrinho, selecionar todos, confirmar, comprovante, segunda busca sem itens). Para repetir o teste é preciso apagar o banco do navegador (o teste usa um contexto novo a cada execução, então funciona).
- Pendência: `window.abrirDoacao(id)` (usado por `carrinho.js` e `notificacoes.js`, para abrir o detalhe de uma doação do lado do beneficiário) é da A4 (`Carrinho/_DoacaoDetalhe`).

**A4 — feito nesta etapa ((a) Notificacao do beneficiário e (b) Carrinho):**
- Views convertidas em `fonte-views/`: `Shared/_Notificacoes`, `Carrinho/_Carrinho`, `Carrinho/_DoacaoDetalhe` (markup original; só o C# virou JS; o `@Html.AntiForgeryToken()` virou o `<input name="__RequestVerificationToken" type="hidden" value="demo" />` literal; `action="/Avaliacoes/Avaliar"` virou `@(BASE.slice(0, -1) + "/Avaliacoes/Avaliar")` para ter o prefixo do caminho base).
- Rotas novas em `controladores.js` (final do arquivo): `GET Notificacao/Painel`, `POST Notificacao/Visualizar`, `POST Notificacao/Limpar`, `GET Carrinho/Painel`, `POST Carrinho/Adicionar|Remover|Trocar`, `GET Carrinho/Doacao/{id}` (404 se o item não for do beneficiário ou não estiver Resgatado). Apoio: `exigirBeneficiario(c)` (igual a `exigirLoja`, para o papel Beneficiario), `obterCarrinho(c)` (cria o carrinho se não existir), `carrinhoCompleto(c, carrinho)` (junta `Itens` com `Anuncio.Estabelecimento`, como os `Include` do EF), `gerarCodigoCarrinho(c)` (4 letras sem I/O + número de 1000 a 9999, igual ao original), `porDataDesc(campo)`.
- `runtime.js`: `renderizarParcial` ganhou um 6º parâmetro `viewBag` (as views leem `ViewBag.X`).
- Seed (`SEED_VERSAO = 7`): o original permite UM carrinho por beneficiário; a versão 6 tinha dois para os beneficiários 1 e 2. Agora são 4 carrinhos (um por beneficiário 1 a 4) e os itens PENDENTES ficam nos carrinhos 1 e 2, cujos códigos continuam sendo **`K7M3Q9XD`** (beneficiário 1) e **`T4W8B2NH`** (beneficiário 2); os carrinhos 3 e 4 usam `HRKP4821` e `WZNB3076`. Notificações de exemplo do beneficiário (2 resgates mais recentes de cada um, 2 notificações por resgate, `TipoDestino: "Doacao"`, só a mais recente do beneficiário 1 não lida). Tabela nova e vazia `avaliacoesProduto` (usada em `Carrinho/Doacao`; deve ser alimentada por `Avaliacoes/Avaliar` na etapa (d)).
- Observação: o histórico do beneficiário 1 tem ~305 doações (o seed gera resgates do último ano para os gráficos das lojas). Se a lista ficar pesada no popup do carrinho, reduzir a carga do seed para beneficiários em vez de alterar a view.
- Teste: `ferramentas/testar-carrinho.js` (notificações: listar, marcar como lidas, limpar; carrinho: código, itens, remover, adicionar respeitando o limite por beneficiário, trocar código no formato `AAAA 0000`, detalhe da doação). Testes antigos (home, doacao, insights) continuam passando.
- Pendências: o botão "Concluir" do detalhe da doação posta em `Avaliacoes/Avaliar`, que ainda não existe (etapa (d)); `Denuncias/Minhas` ainda responde 501.

**A4 — feito nesta etapa ((c) Perfil do beneficiário):**
- Views convertidas em `fonte-views/Perfil/`: `Index` e `_FormPerfil` (markup original; só o bloco `@{ }` virou JS e `Url.Content(Model.ImagemCaminho!)` virou `Imagem(Model.ImagemCaminho)`).
- Rotas no fim de `controladores.js`: `GET Perfil/Index` (parcial se `X-Requested-With: XMLHttpRequest`, senão página inteira), `POST Perfil/Index` (mesmas validações e mensagens do original; senha atual; e-mail único; nova senha mínimo 4 e confirmação; imagem PNG/JPG até 2 MB vira data URL; notificações "Os dados do seu perfil foram atualizados" e "Sua senha foi alterada"; `TempData["Sucesso"]`), `POST Perfil/Excluir` (apaga avaliações, reações, denúncias, avaliações de produto, notificações, inatividade; carrinho com itens resgatados fica órfão com `BeneficiarioId = null`, senão é apagado; sai e mostra aviso). Apoio: `meuPerfil(c)`, `ehAjax(c)`, `exibirPerfil(c, modelo, estado)`, `novaNotificacaoPerfil(c, titulo, categoria, destino)`.
- `runtime.js`: `renderizarParcial` agora entrega `TempData` (lido uma vez, via Proxy: só é consumido se a view acessar). Assinatura de `renderizarView`: `(c, nome, modelo, viewBag, viewData)`; atenção à ordem.
- Atenção para a etapa (e): `Perfil/Excluir` ainda NÃO apaga `denunciasEstabelecimento` nem `comentariosRemovidos` do beneficiário (tabelas ainda não existem na demo); ao criá-las, acrescentar o filtro por `BeneficiarioId` na rota.
- Teste: `ferramentas/testar-perfil.js` (página, parcial, erros, senha curta, salvar, login com senha nova, notificações, excluir com senha errada e certa). Testes antigos (home, carrinho, ajustes) continuam passando.

**A4 — feito nesta etapa ((d) Avaliacoes):**
- Sem views novas (o `Avaliacoes/_Quadro` já existia). Rotas no fim de `controladores.js`: `POST Avaliacoes/Avaliar` (nota 1 a 5, comentário até 100; exige item Resgatado na loja, senão 403; cria ou atualiza a avaliação, sem comentário novo mantém o antigo; grava `avaliacoesProduto` pelos pares `anuncioIds`/`notasItens`), `ExcluirComentario`, `Responder` (só a loja dona; 409 se já respondida; devolve JSON `{resposta, data}`), `ExcluirResposta`, `Excluir`, `Reagir` (alterna a reação positiva; 400 em reação negativa, comentário vazio ou na própria avaliação; devolve `{excluida, positivas, negativas, minha}`). Apoio: `papelDe(c)`, `negar(c, papeis)` (401 sem login, 403 papel errado), `ruim()`, `naoAchou()`, `semDenuncias(dados, filtro)`.
- Corpos chegam como formulário (URLSearchParams ou FormData); `Avaliar` lê `c.req.formData()` direto por causa dos campos repetidos.
- Teste: `ferramentas/testar-avaliacoes.js` (autorização, validações, avaliar, reavaliar, reagir, excluir comentário, responder, excluir resposta).
- Pendência: `Avaliacoes/Excluir` (por id) não é chamada por nenhum JS da demo, mas existe como no original.

**A4 — feito nesta etapa ((e) Denuncias):**
- Rotas no fim de `controladores.js`: `POST Denuncias/DenunciarEstabelecimento` (limites por motivo em 7 dias; suspende a loja por 7 dias, banimento na 3ª suspensão, com notificação), `DenunciarAnuncio` (5 graves ou 10 leves em 7 dias suspendem o anúncio; notificações por motivo sem repetir), `Denunciar` (comentário ou resposta de avaliação; grava `ExclusaoComentarioEm`/`ExclusaoRespostaEm` ao atingir o limite), `Retirar`, `GET Denuncias/Minhas?alvo=`. Regras e constantes portadas de `DenunciasController` e `RegrasModeracao` (em `Services/ExclusaoAutomaticaService.cs`). Erros devolvem JSON `{ mensagem }` com status 400/409, como o `denuncias.js` espera.
- `sw-demo.js`: respostas `{ json, status }` agora respeitam o status.
- Seed (`SEED_VERSAO = 8`): tabelas novas e vazias `denunciasAnuncio` e `denunciasEstabelecimento`. `Perfil/Excluir` agora apaga `denunciasEstabelecimento` do beneficiário.
- Teste: `ferramentas/testar-denuncias.js`. Testes de perfil e avaliações continuam passando (no de perfil, o fetch segue o redirect e consome o aviso de erro; por isso ele lê o aviso na resposta do POST).
- (RESOLVIDO depois, ver "Exclusão automática (feito)") Antes: o serviço `ExclusaoAutomaticaService` NÃO tinha sido portado. Na demo, comentários e respostas agendados para exclusão (`ExclusaoComentarioEm <= agora`) nunca são apagados, e não há suspensão automática de beneficiário nem a tabela `comentariosRemovidos`. Se o usuário quiser, portar como uma função chamada a cada requisição (ler `ProcessarAsync` e `ExcluirComentarioAsync` do arquivo original antes).

**A4 — feito nesta etapa ((f) telas restantes):**
- `fonte-views/Home/Termos` e `Home/Privacy` convertidas (layout escolhido por papel: loja usa `_LayoutPainel`, os demais `_Layout`; data do termo por `FormatarData(TermoAdesao.Versao)`, texto por `HtmlString(TERMO_TEXTO)`). Rotas `GET Home/Termos` e `GET Home/Privacy` no fim de `controladores.js`.
- Introdução (`introducao.js`) e tour (`tour.js`) conferidos no navegador: só usam JS do lado do cliente, nenhuma rota. A introdução aparece na primeira visita e some ao pular. O tour da loja começa DEPOIS de fechar os pop-ups do primeiro acesso (termo, código mestre, aviso de inatividade): é o comportamento original (`codigo-mestre.js` adia o tour). Percorridos 12 passos em 5 telas sem erro.
- Decisões: NÃO foram convertidas `Conta/CompletarCadastro` (só existe no fluxo do Google, que a demo não tem), `Estabelecimentos/Login`, `Beneficiarios/Login` (telas antigas; nenhum link da interface leva a elas, o login é o painel `_Acesso`), `Home/Error` e as telas CRUD antigas (`Index`, `Details`, `Edit`, `Delete`).
- Testes: `ferramentas/testar-termos.js` e `ferramentas/testar-tour.js`. Para testar o tour, o script aceita antes os pop-ups do primeiro acesso por rotas POST.

**A5 — feito nesta etapa:**
- `demo/reposicao-mensal.js` (isolado, `var ATIVO = true;` no topo). Carregado por `importScripts` em `sw-demo.js` e chamado (`await reposicaoMensal(dados)`) logo após `Db.carregar()` em toda rota dinâmica; só grava a tabela `anuncios` se algo mudou. Regra: anúncio com `Exemplo: true` e `DataVencimento < hoje` vai para o dia `DiaVencimentoOriginal` do mês seguinte, repetindo até ser >= hoje (dia 31 vira o último dia dos meses curtos, sem "derivar" porque usa sempre o dia original); `Status = "Ativo"` e `Quantidade = QuantidadeInicial`. Anúncios do testador (sem `Exemplo`) não são tocados. Sem efeito visual.
- Teste: `ferramentas/testar-reposicao.js` (vencidos recentes, dia 31, muito antigos, vencendo hoje e anúncio do testador).
- Aba Instalação de `Estabelecimentos/Ajustes`: removidos o link `~/downloads/PagueZero.exe` e a frase "A versão para Windows abre o Pague Zero em uma janela própria e precisa de internet." (o `.exe` foi abandonado e o arquivo não existe na demo; o botão "Instalar como webapp" permanece). Registrado na seção 7. Se o usuário quiser outro texto no lugar, é só editar `fonte-views/Estabelecimentos/Ajustes.cshtml` e recompilar.

**Etapa seguinte (feita): histórico no login + B1.**
- `limparHistoricos(c, loja)` em `controladores.js`, chamada em `POST Conta/Login` (só estabelecimento, antes de `entrar`): porta de `HistoricosController.LimparAsync` (prazo 0 ou sem data = nada; só se `PrazoHistoricosAlteradoEm` <= agora - prazo; apaga anúncios antigos que não sejam Inativo/Suspenso e (não Ativo ou vencidos), exceto os com item Resgatado; apaga também seus itens de carrinho). Teste: `ferramentas/testar-historicos.js`.
- B1: pacote `servidor/` (arquivos para copiar na raiz do projeto C#, ao lado de `PagueZero.csproj`). Dockerfile: cria `/data/uploads` e `/home/app/.aspnet/DataProtection-Keys` com dono `$APP_UID` (volumes nomeados herdam o dono); compose: SQL Server 2022 Express + healthcheck (`sqlcmd` tools18) + `depends_on: service_healthy`; variáveis `ConnectionStrings__DefaultConnection`, `Criptografia__Chave`, `PastaUploads`, `Google__*`; volumes `dados-banco`, `uploads`, `chaves`. Hipótese não verificada: HOME do usuário `app` = `/home/app` (se o log avisar que as chaves não são persistidas, corrigir o caminho do volume).

**B2 (feito):** `servidor/GUIA-IIS.md` + `servidor/CONFIGURACOES.md`. Configurações via variáveis de ambiente de máquina (sobrevivem a republicações); pool sem código gerenciado, idle 0, AlwaysRunning, reciclagem sobreposta desativada (serviços em segundo plano); `PastaUploads` fora do site.

**Repositório original recebido (feito):** `pmv-ads-2026-2-e2-proj-int-t1-pagzero-main_1_.zip` (projeto completo em `src/PagueZero`, docs em `docs/`). Conferido: `demo/css|js|img|lib` e `manifest.json`/`notificacoes.js`/`offline.html` idênticos ao `wwwroot` original (só faltavam os 4 PNG de `img/pwa`, já copiados; `favicon.ico` agora é o original). `Controllers`, `Models`, `Services`, `Classes`, `Views`, `Program.cs`, `.csproj` idênticos a `_referencia-original/` (nenhuma tela mudou). `docs/01..14*.md` + `docs/img` copiados para o repositório do Pages (sem vídeos, sem o `GUIA-GIT-EQUIPE.md` e sem o PPTX); `index.html` lista os 14 documentos. Pacote de código `paguezero-codigo-fonte.zip` entregue à parte (projeto completo + arquivos de servidor; sem `.exe`, sem `wwwroot/uploads/*`; única alteração de código: botão do `.exe` removido de `Views/Estabelecimentos/Ajustes.cshtml`). Não há .NET SDK aqui: nada foi compilado. As DESCOBERTAS (1) e (2) da C1 estão RESOLVIDAS; a (3) (texto do tour sobre o `.exe`) segue pendente de autorização.

**Exclusão automática (feito):** `exclusaoAutomatica(dados)` em `controladores.js` (antes de `Denuncias/DenunciarEstabelecimento`), chamada em `sw-demo.js` após `reposicaoMensal` a cada requisição dinâmica. Porta de `ExclusaoAutomaticaService.ProcessarAsync` (comentário/resposta com `Exclusao*Em <= agora`: reavalia o agendamento; apaga se o limite de denúncias ainda vale, senão cancela; notificações; `comentariosRemovidos`; 5 comentários em 30 dias suspendem o beneficiário, 3 suspensões banem; para lojas, 10 respostas e 6 suspensões). Tabela nova `comentariosRemovidos` criada sob demanda (sem aumentar `SEED_VERSAO`). Teste: `ferramentas/testar-exclusao.js`. Denúncias e avaliações continuam passando.

**C1 (feito):** os links do repositório na página são calculados em JavaScript a partir do endereço (`usuario.github.io/repo`); em `localhost` mostram `SEU-USUARIO`. Molde para o portfólio: copiar `index.html`/`404.html`/`pages.yml` e trocar textos. Teste: `ferramentas/testar-pagina.js` (usa servidor com 404 em porta 8766, rodar com `timeout`; processos em segundo plano sem redirecionar saída travam o comando).
- DESCOBERTAS (pendentes, dependem do usuário): (1) `demo/img/pwa/` está VAZIA: faltam `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` (original `wwwroot/img/pwa`); sem eles a instalação como webapp fica sem ícone/pode não ser oferecida. (2) `_referencia-original/` não tem `wwwroot` nem `Migrations`: não compila; o Release de código-fonte deve vir do projeto completo do Visual Studio. (3) O texto original do tour (`js/tour.js`, não alterável) ainda diz "A versão para Windows (.exe) chega em breve." no passo Instalação; a aba Instalação de Ajustes não tem mais o botão `.exe`. Decidir com o usuário se aceita (é texto original) ou se autoriza alterar o passo (registrar na seção 7).

**Próximo passo exato (o que resta):**
1. Perguntar ao usuário (uma vez, curto) se prefere a vitrine SEM os pop-ups do primeiro acesso do estabelecimento (termo, código mestre, aviso de inatividade): se sim, marcar `TermoAceitoVersao: "2026-11-09"`, `CodigoMestreDefinido: true` e `AvisoVisto` nos dados de exemplo em `seed.js` e aumentar `SEED_VERSAO`.
2. (feito) Históricos no login.
3. (feito) `ExclusaoAutomaticaService` portado.
4. Revisão final de fidelidade (prints do usuário vs Visual Studio).
5. Marcar A5 como [x] quando o usuário responder às decisões pendentes e enviar os prints. Depois disso só restam: pós-revisão de fidelidade e ajustes pedidos pelo usuário.

**(Histórico) Próximo passo que estava planejado antes da A5:**
1. Script de reposição mensal (seção 6): `demo/reposicao-mensal.js` com `ATIVO = true`, isolado, sem efeito visual; registrar no `sw-demo.js`/`index.html` do jeito mais simples.
2. Aba Instalação de `Estabelecimentos/Ajustes`: tratar o botão do `.exe` antigo (perguntar ao usuário o que prefere se houver dúvida).
3. Pendências conhecidas: `HistoricosController.LimparAsync` no login; serviço `ExclusaoAutomaticaService` (ver nota da etapa Denúncias); decisão sobre os pop-ups do primeiro acesso da vitrine (ver nota de Ajustes).
4. Revisão final de fidelidade (comparar com o original quando o usuário enviar prints).
5. Atualizar este arquivo, gerar o zip e entregar.

**Faltam também (não esquecer):** a A5, Partes B e C.

**Pendências conhecidas da A1 (não bloqueiam):**
- `favicon.ico` da demo foi gerado a partir de `img/pwa/icon-192.png`, porque o original (`wwwroot/favicon.ico`) não veio no zip. O usuário pode substituir pelo real.
- Imagens dos produtos são ilustrações geradas. Para usar fotos reais, o usuário pode trocar os arquivos de `demo/uploads/produtos/` mantendo os mesmos nomes.
- O componente `Notyf` do ASP.NET foi recriado em `runtime.js` (`Component.InvokeAsync`): carrega `notyf.min.js` 3.10.0 do cdnjs e cria `window.notyf` (10 s, canto superior direito, com botão de fechar). Se o toast sair diferente do original, ajustar ali.
- Links com `asp-append-version` saem com `?v=1` (o original usa hash do arquivo). Sem efeito visual.
- Acesso direto a uma URL interna (ex.: `/paguezero/demo/Perfil`) numa primeira visita, sem o Service Worker instalado, dá 404 do GitHub Pages. Tratar na C1 com um `404.html` na raiz do site que redireciona para `demo/?ir=<caminho>` (o `demo/index.html` já aceita `?ir=`).

## 5. Método técnico da demo (para preservar a fidelidade)

- **Reutilizar, nunca recriar:** CSS/JS/imagens originais intactos. As 63 telas Razor viram funções de template em JS, tradução 1 para 1 (`@if`/`@foreach`/`@Model` viram JS equivalente; tag helpers como `asp-for`, `asp-action`, `asp-validation-for`, `asp-append-version` devem produzir o mesmo HTML que o ASP.NET geraria — conferir em `_referencia-original/Views`).
- **Servidor falso no navegador:** um Service Worker intercepta as mesmas rotas do app (chamadas `fetch` dos JS originais e envios de formulário) e responde com HTML/JSON gerado a partir dos dados locais. Os JS originais rodam sem modificação.
- **Atenção ao caminho no GitHub Pages:** a demo ficará em subcaminho (`usuario.github.io/paguezero/demo/`). Os JS originais usam caminhos absolutos como `/Termo/Aceitar`. Requisições `fetch` feitas por páginas controladas pelo Service Worker podem ser interceptadas mesmo fora do escopo, mas **navegações** (links e `action` de formulários) fora do escopo não são. Por isso os templates devem gerar links/ações já com o prefixo do caminho base, sem alterar o restante do HTML. Validar isso logo na A1.
- **Única alteração funcional permitida:** substituir o back end, o login com Google e o gerador de PDF. Qualquer alteração em JS/CSS originais só se for estritamente inevitável para o funcionamento sem servidor, mínima, e registrada aqui na seção 7.
- **Conferência de fidelidade:** não é possível rodar o original no ambiente do Claude. Compare o HTML gerado com as Views; o usuário compara visualmente com o sistema rodando no Visual Studio e envia prints das diferenças.

---

## 6. Script de reposição mensal de anúncios (somente demo)

Pedido do usuário: a vitrine deve estar sempre completa. No original, `Anuncio.Status` vira "Vencido" quando `DataVencimento < hoje`, e a Home só mostra anúncios ativos, com quantidade > 0 e vencimento >= hoje.

Especificação:
- Arquivo **separado e isolado** (ex.: `demo/reposicao-mensal.js`), com chave `ATIVO = true/false` no topo. Sem nenhuma mudança visual.
- Ao abrir a demo: para cada anúncio **de exemplo** vencido, mover a data para o **mesmo dia do mês seguinte**, repetindo até ficar no futuro (se o visitante ficar meses sem entrar, alcança o mês atual; dia 31 vai para o último dia de meses mais curtos); voltar o status para Ativo e repor a quantidade original.
- Anúncios criados pelo testador **não** são repostos: seguem a regra normal e vencem de verdade.
- **Documentar com destaque** no README final e na documentação do Pages: o que é, por que existe, como desativar (`ATIVO = false`) e que anúncios que reaparecem **não são bug**.

---

## 7. Registro de alterações em arquivos originais da demo

Nenhum arquivo de `demo/css`, `demo/js`, `demo/img`, `demo/lib` foi alterado em disco. Alterações feitas **na hora de servir** (pelo Service Worker, `demo/sw-demo.js`), sem tocar nos arquivos:
- Em `js/*.js` e `notificacoes.js`: strings com caminhos absolutos dos controladores (`'/Home/Index?...'`, `"/Carrinho/Adicionar"`, `'/uploads...'`, etc.) ganham o prefixo do caminho base do site. Também `href = '/'` vira o caminho base, e `register('/service-worker.js')` vira `register('<base>sw-demo.js')` (para não registrar um segundo Service Worker).
- Em `manifest.json`: `start_url`, `scope` e ícones ganham o prefixo base.

Diferenças de markup em relação ao original (sem efeito visual): `~/css/Campos.css` virou `~/css/campos.css` em `fonte-views/Shared/_Layout.cshtml`, porque o GitHub Pages diferencia maiúsculas de minúsculas e o arquivo se chama `campos.css`; `<script src="~/motor/shim.js">` foi adicionado no fim do layout (esconde o aviso de cookies se `.AspNet.Consent=yes` já estiver no cookie, pois o Service Worker não enxerga cookies).

---

Alterações da A2 no serviço do Service Worker e nas ferramentas (também sem tocar nos arquivos originais):
- `sw-demo.js` (função `estatico`): em `js/*.js`, `.test(window.location.pathname)`, `.test(link.pathname)` e `window.location.pathname.toLowerCase()` passam a tirar o prefixo do caminho base antes de comparar (as expressões regulares originais esperam o caminho começando em `/Home`, `/Estabelecimentos/Perfil` etc.). Sem isso, `menu.js`, `menu-retrato.js`, `tour.js` e o popup da loja não reconhecem a página.
- `ferramentas/compilar-views.js` agora suporta `asp-validation-summary`, `<select asp-for asp-items>` (as opções são geradas por `Campos.opcoes`; `asp-items` recebe uma expressão JS, não Razor), `<label asp-for>` com texto próprio (só gera o texto padrão se o label estiver vazio) e a classe `input-validation-error`/`field-validation-error` conforme `ModelState`.

Alterações da A3 (Anuncios/Notas) no markup, sem efeito visual:
- Formulários `<form asp-action>` sem atributo `method` agora saem com `method="post"` (o compilador acrescenta). O `FormTagHelper` do ASP.NET também deixa o formulário enviar por POST; sem isso o navegador enviaria GET.
- `Layout = "~/Views/Shared/_LayoutPainel.cshtml"` virou `Layout = "_LayoutPainel"` em `Anuncios/Index`, `Anuncios/Create` e `Notas/Index` (o runtime resolve o layout pelo nome).

Alterações da A3 (Notificacoes), sem efeito visual: `Layout = "~/Views/Shared/_LayoutPainel.cshtml"` virou `Layout = "_LayoutPainel"` em `Notificacoes/Index`; o compilador passou a aceitar `asp-fragment` (o ASP.NET gera `href="/Estabelecimentos/Ajustes#notificacoes"`, a demo gera o mesmo com o prefixo base).

Alterações da A3 (Ajustes), sem efeito visual: em `Estabelecimentos/Ajustes` o `Layout`, `@inject` e `@using` foram retirados/ajustados; `~/downloads/PagueZero.exe` permanece (A5). `sw-demo.js` ganhou `await carregarTermo()` antes das rotas e o suporte a `{ arquivo }` (cabeçalho `Content-Disposition`).

Alteração da A5 no markup, sem efeito visual relevante: em `Estabelecimentos/Ajustes` (aba Instalação) foram removidos o link do `.exe` e a frase sobre a versão Windows (ver seção 4, A5). `sw-demo.js` ganhou `reposicao-mensal.js` no `importScripts` e a chamada `await reposicaoMensal(dados)` após `Db.carregar()`.

Alteração autorizada pelo usuário (única em `demo/js`): em `demo/js/tour.js`, passo "Instalação", removida a frase "A versão para Windows (.exe) chega em breve." (o .exe foi abandonado).

## 8. Como entregar o zip (para a IA que continuar)

No ambiente do Claude: gerar o zip da pasta `paguezero-pages/` (inclui este arquivo), salvar em `/mnt/user-data/outputs/paguezero-pages.zip` e apresentar com `present_files`. Mensagem final curta: o que foi feito, o que falta, e lembrar o usuário de enviar o zip novo na próxima conversa.

---

## 9. Arquitetura da demo (como tudo funciona — leia antes de converter novas telas)

**Fluxo:** o navegador pede uma URL dentro de `demo/` → o Service Worker (`demo/sw-demo.js`) intercepta. Se o primeiro segmento é um controlador (lista `CONTROLADORES` em `demo/motor/controladores.js`) ou a raiz, roda a rota dinâmica; senão repassa ao arquivo estático (reescrevendo JS/manifest, seção 7). Dados ficam no IndexedDB (`demo/motor/db.js`), criados por `criarDadosIniciais()` em `demo/motor/seed.js` (aumente `SEED_VERSAO` ao mudar os dados de exemplo, para recriar o banco de quem já abriu).

**Rotas:** `Rotas["GET Home/Index"] = function (c) { ... }` em `controladores.js`. `c` tem `req`, `url`, `consulta` (URLSearchParams), `id`, `rota`, `dados` (todas as tabelas, em memória), `sessao`, `Url`, `User`. Retorne `{ html }`, `{ redirect }` ou `{ json }`. Para gravar: altere `c.dados` e chame `await Db.salvar(c.dados, ["anuncios"])`. Para POST, leia o corpo de `c.req` (formData/json). `renderizarView(c, "Pasta/Nome", modelo, viewBag)` aplica o layout (`_Layout` por padrão, como o `_ViewStart`).

**Views:** cada `.cshtml` original vai para `fonte-views/<Pasta>/<Nome>.cshtml`. Só se trocam os trechos de C# por JS equivalente; o markup, as tags e os tag helpers ficam iguais. Depois: `node ferramentas/compilar-views.js fonte-views demo/motor/views.js` (gera `demo/motor/views.js`, não editar à mão). Convenções que já funcionam sem edição: `@expr`, `@(expr)`, `@if/else`, `@foreach (var x in lista)`, `@{ ... }`, `<partial name="_X" model="expr" />`, `@section Scripts {}`, `@@`, `<text>`, `asp-controller/action/route-*/for/validation-for/append-version`, `~/`, atributos booleanos (`checked="@(cond)"`), `User.IsInRole(...)`, `User.Identity?.IsAuthenticated`, `ViewData[...]`, `ViewBag.X`, `Url.Content(...)`, `Context.Request.Query["x"].ToString()`, `.Any()`, `.Substring()`, `.ToUpper()`, `string.IsNullOrEmpty()`. O que precisa de edição manual: tipos e casts (`as List<T>`, `(bool)`), `new X()` (use `{}`), funções locais com `=>` (use `function`), `is string x`, acesso a banco (`Db.X...` vira `Dados.tabela` e lógica em JS), `required: false`, `await`. Helpers disponíveis nas views: `Dias(vencimento)`, `Imagem(caminho)` (prefixa o caminho base em `/uploads/...`), `Hoje()`, `ParseData(texto)`, `RegraRetiradaAnuncio`. Se aparecer tag helper novo, o compilador para com erro: acrescente-o em `compilarTag`.

**Dados:** tabelas `estabelecimentos`, `anuncios`, `beneficiarios`, `inatividades`, `sessao`. Anúncios de exemplo têm `Exemplo: true` e `QuantidadeInicial`/`DiaVencimentoOriginal` (para o script de reposição mensal da A5). Datas são `"yyyy-mm-dd"`. Caminhos de imagem são guardados como `/uploads/...` (como no original) e resolvidos por `Imagem()`; fotos enviadas pelo usuário na demo devem ser guardadas como data URL.

**Testar no ambiente do Claude:** servir `demo/` em um subcaminho, por exemplo `mkdir -p site/paguezero && ln -s $PWD/demo site/paguezero/demo && cd site && python3 -m http.server 8765`, e rodar `NODE_PATH=$(npm root -g) node ferramentas/testar-home.js` (Playwright/Chromium já instalados; o CDN do Notyf é bloqueado no ambiente, ignore esse erro). Erros do Service Worker aparecem como texto "Erro na demonstração: ..." na página.

**Novidades de arquitetura (A2):** `renderizarParcial(c, "Pasta/_View", modelo, viewData, modelState)` (runtime.js) renderiza uma view sem layout, com `ViewData` e `ModelState` (objeto campo → mensagem; chave `""` = erro geral, mostrado no resumo de validação). Helpers novos: `FormatarData(texto)` (dd/MM/yyyy), `EstadoItens`/`ESTADOS`, `string.IsNullOrWhiteSpace` (compat.js), `lerForm(c)`, `entrar(c, tipo, id)` e `bloqueio(conta)` (controladores.js). Metadados de campos novos: `Modelos.Beneficiario` e `Modelos.Estabelecimento` em runtime.js (com `extras` para atributos `data-val-*` além do obrigatório). Rotas que respondem `{ status: 404, html: "" }` já são suportadas.

**Testar:** o servidor `python3 -m http.server` precisa ser iniciado no MESMO comando bash que roda o teste (processos em segundo plano morrem ao fim de cada chamada). Na primeira visita, abra a URL duas vezes (a primeira só instala o Service Worker).

**Novidades de arquitetura (A3, Anuncios/Notas):**
- `TempData["Sucesso"]` existe nas views: grave com `c.dados.sessao.tempData = { Sucesso: "..." }` (ou `avisoSucesso(c, ...)`) e salve a `sessao`; `renderizarView` entrega o valor uma vez e apaga. Não confundir com o aviso Notyf (`sessao.flash`).
- `ModelState` aceita mensagens em lista por campo (`estado.Campo = ["msg1", "msg2"]`) ou texto único. `asp-validation-summary="All"` lista todas as mensagens de todos os campos, na ordem de inserção; `"ModelOnly"` lista só a chave `""`. Para re-renderizar uma tela com layout após erro: `c.modelState = estado; renderizarView(...)`.
- `Modelos.Anuncio` em `runtime.js` (para `asp-for`); metadados aceitam `padrao` (valor quando o modelo está vazio, ex.: `"0001-01-01"` em `DataVencimento`) e `tipo: "file"` (sem atributo `value`).
- Rotas de API JSON: devolva `{ json: ... }` (nomes em camelCase como o ASP.NET faz) e use `{ status: 401, html: "" }` para não autorizado. Corpo JSON: `await c.req.json()`; `id` por query: `c.consulta.get("id")`; `id` de rota: `c.id`.
- Compilador (`ferramentas/compilar-views.js`) agora aceita: `@if/@foreach` direto dentro de `@section X { }`; `asp-action="@expr"` e `asp-controller="@expr"`; `TempData`. Armadilhas novas: `if (...) comando;` sem chaves dentro de `@{ }` quebra (já conhecida: use chaves); `new { id = x }` dentro de atributo vira `{ id: x }` à mão.
- Subir o servidor de teste: `pkill -f "http.server 8765"` mata o próprio shell (a linha de comando contém o texto); não use. Inicie o servidor no mesmo comando do teste, sem encerrar o anterior.


---

## 10. Atualização (rodada do repositório original)

- Conferido com o repositório original: ícones PWA e favicon da demo são idênticos aos originais; `_referencia-original/` (Controllers, Models, Services, Classes, Views) é idêntico ao código do repositório.
- Pacote de código-fonte para o Release gerado à parte (`PagueZero-codigo-fonte.zip`): sem `PagueZero.exe`, sem `bin/obj`, sem `dashboard.db`, sem `docs/videos`, com `LEIA-ME-CODIGO-FONTE.md` e o caminho do projeto corrigido em `PagueZero.slnx`. Não é publicado no Pages: vai como arquivo do Release.
- `wwwroot/uploads` do original tem 51 fotos de exemplo (anúncios e estabelecimentos), sem fotos de beneficiários.
- Decisões do usuário: texto do tour trocado (feito); pop-ups do primeiro acesso mantidos como no original. Pendências: prints do usuário (ele enviará a cada fase de publicação/teste) e testar GitHub/Docker/IIS.

Alterações da nova Home (fases 1c e 1d; detalhes em `RELATORIO-MESCLAGEM.md`, seção 9), autorizadas pelo usuário: em `demo/css` (`site`, `carrinho`, `menu`, `menu-retrato`, `paisagem`, `visual`, `home`, `setas`) blocos `@media` trocados de largura para orientação; em `demo/js` (`menu`, `menu-retrato`, `painel-anuncio`, `home`, `tema-barra`) as diferenças da seção 7 do relatório; novos `demo/css/nova-home.css` e `demo/js/nova-home.js`; seed trocado (4 lojas, 20 anúncios, `SEED_VERSAO` 9).
Fase 1e (nova Home): `demo/motor/runtime.js` (`Url.Content` prefixa caminhos que começam com `/`), `ferramentas/testar-ajustes.js`, `testar-loja.js` e novo `testar-nova-home-paginas.js`; removidos `demo/css/introducao.css`, `demo/js/introducao.js`, `demo/uploads/produtos/` e `ferramentas/gerar-produtos.py`. Ver `RELATORIO-MESCLAGEM.md`, seção 10.
Fase 2 (C#) da nova Home: gerada em `fase2-csharp/` (HomeController, views, CSS/JS, 2 fundos). Ver `RELATORIO-MESCLAGEM.md`, seção 11. Nenhum arquivo da demo foi alterado nesta fase.
Fase 3 (nova abertura do `index.html` do Pages): ver `RELATORIO-MESCLAGEM.md`, seção 12. Só `index.html` mudou; `demo/` e `pages.yml` ficaram intactos.
Fase 4: guia de envio ao GitHub pelo terminal em `PUBLICAR-NO-GITHUB.md`; removido `_nova-home/Pague_Zero_Nova_Home.original.html`. A mesclagem da nova Home está concluída (ver `RELATORIO-MESCLAGEM.md`).
