# Como publicar no GitHub Pages (passo a passo)

Você vai precisar de uma conta gratuita no GitHub (github.com) e do programa **GitHub Desktop** (desktop.github.com). Este pacote tem muitos arquivos, por isso não use o botão "Upload" do site: o navegador aceita poucos arquivos por vez.

## 1. Criar o repositório

1. No site do GitHub, clique em **New repository**.
2. Nome: `paguezero` (o endereço final será `https://SEU-USUARIO.github.io/paguezero/`). Marque **Public**. Não marque "Add a README". Clique em **Create repository**.

## 2. Copiar os arquivos

1. No GitHub Desktop: **File → Clone repository**, escolha `paguezero` e uma pasta no seu computador.
2. Descompacte este pacote e copie **todo o conteúdo** (inclusive pastas e arquivos que começam com ponto, como `.github` e `.nojekyll`) para dentro da pasta clonada. No Windows, ative *Exibir → Itens ocultos* no Explorador para enxergá-los.
3. Os ícones do aplicativo (`demo/img/pwa/`) e o `favicon.ico` já são os do sistema original.

## 3. Enviar

No GitHub Desktop, escreva "Primeira versão" no campo de resumo, clique em **Commit to main** e depois em **Push origin**.

## 4. Ligar o Pages

No site do GitHub, no repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Abra a aba **Actions**: o fluxo "Publicar no GitHub Pages" roda sozinho (se não rodar, clique em *Run workflow*). Em 1 a 2 minutos o site está no ar. O endereço aparece em Settings → Pages.

## 5. Publicar o código-fonte (Releases)

O arquivo **`paguezero-codigo-fonte.zip`** já está pronto: é o projeto completo do repositório original (`src/PagueZero`), sem as pastas `bin` e `obj`, sem o `PagueZero.exe` antigo (52 MB) e sem as fotos de exemplo de `wwwroot/uploads`, e já com os arquivos de Docker e IIS na pasta raiz. Para publicá-lo:

1. No repositório: **Releases → Create a new release**.
2. Crie a tag `v1.0`, anexe o `paguezero-codigo-fonte.zip` e clique em **Publish release**.

Alterações em relação ao original: só a tela `Views/Estabelecimentos/Ajustes.cshtml`, que não oferece mais o botão de baixar o `.exe` (o arquivo foi abandonado). O arquivo `appsettings.Development.json` traz uma chave de criptografia de exemplo, usada só em desenvolvimento: em servidor, defina a sua própria (veja `CONFIGURACOES.md`).

## Atualizar depois

Altere os arquivos na pasta clonada, faça **Commit** e **Push**. O site é republicado automaticamente.

## Se algo der errado

- Página 404 no endereço do site: confira se **Source** está em *GitHub Actions* e se o fluxo terminou com sucesso na aba Actions.
- A demonstração mostra tela em branco: abra uma vez `.../paguezero/demo/` e espere recarregar; use um navegador atual (não funciona em janela anônima de alguns navegadores, que bloqueiam o armazenamento).

---

## Atualizar pelo terminal (substituindo os arquivos pelos do zip novo)

Use este caminho quando já existir o repositório no GitHub e você receber um zip novo (por exemplo, com a nova introdução, cabeçalho e destaques coloridos). Você precisa ter o **Git** instalado (git-scm.com). Os comandos abaixo funcionam no **Prompt de Comando**, no **PowerShell** ou no **Git Bash**.

**1. Baixar o repositório (só na primeira vez)**

```
git clone https://github.com/SEU-USUARIO/paguezero.git
cd paguezero
```

Se já tem a pasta clonada, entre nela (`cd` + caminho da pasta) e rode `git pull` para trazer o que houver de novo.

**2. Substituir os arquivos**

1. Descompacte o zip novo em qualquer lugar. Dentro dele há uma pasta `pague-zero-main`.
2. Na pasta clonada, **apague tudo, menos a pasta oculta `.git`**. No Explorador de Arquivos, ative *Exibir → Itens ocultos* e selecione tudo, tirando o `.git` da seleção. Isso é importante: só copiar por cima deixaria arquivos velhos que foram removidos (por exemplo `demo/css/introducao.css`, `demo/js/introducao.js` e `demo/uploads/produtos/`).
3. Copie para dentro da pasta clonada **todo o conteúdo** de `pague-zero-main` (inclusive `.github` e `.nojekyll`).

**3. Conferir, registrar e enviar**

```
git status
git add -A
git commit -m "Nova introdução, cabeçalho e destaques coloridos"
git push origin main
```

- `git status` mostra o que mudou: devem aparecer arquivos novos (`demo/css/nova-home.css`, `demo/js/nova-home.js`, `demo/img/nova-home/`, `fase2-csharp/`), alterados (`index.html`, vários CSS/JS da demo) e apagados (os antigos citados acima).
- Se o `push` pedir senha, use um **Personal Access Token** no lugar dela (GitHub → Settings → Developer settings → Personal access tokens). Se pedir usuário, é o seu usuário do GitHub.
- Avisos sobre "LF/CRLF" são só avisos; pode ignorar.
- Se o `push` for recusado com *rejected*, rode `git pull --rebase` e repita o `git push origin main`.

**4. Conferir o site**

Abra a aba **Actions** do repositório: o fluxo "Publicar no GitHub Pages" deve terminar com ✔ em 1 a 2 minutos. Depois abra `https://SEU-USUARIO.github.io/paguezero/`.

- A página deve abrir com o fundo do supermercado, o logo, o botão **Testar agora** e o carrossel de lojas. Role para ver os 4 passos animados e, depois, o menu e o resto do conteúdo. Role até o fim para ver o crédito da equipe.
- Clique em **Testar agora**. Na primeira vez a demonstração abre duas vezes (instala o Service Worker); depois funciona normalmente.
- Se a demonstração mostrar a versão antiga, force a atualização com **Ctrl + F5**, ou use o botão "Apagar os dados da demonstração neste navegador" da página e abra de novo.

**5. Versão C# (Visual Studio)**

A pasta `fase2-csharp/` **não faz parte do site**: ela só viaja junto no repositório. Copie o conteúdo dela por cima do seu projeto C# (mesmos caminhos, a raiz é a pasta do `PagueZero.csproj`) e apague `Views/Shared/_Introducao.cshtml`, `wwwroot/css/introducao.css` e `wwwroot/js/introducao.js`. Compile, rode e teste. Depois, gere de novo o `paguezero-codigo-fonte.zip` e troque o arquivo no *Release* do GitHub.

