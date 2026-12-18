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
