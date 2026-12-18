# Pague Zero — servidor próprio com Docker

Sobe o sistema completo (site + banco SQL Server Express) com um comando. Serve para prefeituras, ONGs e empresas que queiram rodar o Pague Zero na própria infraestrutura.

> Estes arquivos não foram testados em uma máquina real pelo autor do pacote (o ambiente de preparo não compila .NET 10 nem roda Docker). Se algo falhar, veja a seção "Problemas comuns" e abra uma *issue* no repositório com o texto do erro.

## O que você precisa

- Um computador ou servidor com **Docker** e **Docker Compose** (Docker Desktop no Windows/Mac; `docker` + plugin `compose` no Linux).
- **Pelo menos 2 GB de memória livre** para o SQL Server (recomendado 4 GB no total) e ~10 GB de disco.
- O **código-fonte do projeto** (arquivo baixado em *Releases*, descompactado).

## Passo a passo

1. Descompacte o código-fonte. Dentro dele há o arquivo `PagueZero.csproj`: esta é a **pasta raiz do projeto**.
2. Copie os 4 arquivos desta pasta `servidor/` (`Dockerfile`, `docker-compose.yml`, `.env.exemplo`, `.dockerignore`) para a pasta raiz do projeto. Pode substituir o `Dockerfile` existente. **Se você baixou o `paguezero-codigo-fonte.zip` dos *Releases*, eles já estão na pasta: pule este passo.**
3. Na pasta raiz, copie `.env.exemplo` para `.env` e edite: troque `SENHA_BANCO` e `CHAVE_CRIPTOGRAFIA` (as regras estão no próprio arquivo).
4. Abra um terminal na pasta raiz e execute:
   ```
   docker compose up -d --build
   ```
   A primeira vez demora (baixa as imagens e compila). O sistema só inicia depois que o banco estiver pronto e **cria as tabelas sozinho**.
5. Abra `http://localhost:8080` (ou a porta definida em `PORTA_WEB`). Em outro computador da rede: `http://IP-DO-SERVIDOR:8080`.
6. Crie o primeiro cadastro de estabelecimento pelo próprio site.

Comandos úteis: `docker compose ps` (estado), `docker compose logs -f sistema` (registros), `docker compose down` (parar; os dados ficam guardados), `docker compose up -d` (iniciar de novo).

## Onde ficam os dados

Três volumes do Docker (sobrevivem a reinícios e atualizações):

| Volume | Conteúdo |
|---|---|
| `dados-banco` | banco de dados |
| `uploads` | fotos enviadas (anúncios, perfis) |
| `chaves` | chaves de login; sem ele todos são deslogados ao recriar o contêiner |

**Nunca** use `docker compose down -v`: o `-v` apaga os volumes (todos os dados).

## Atualizar para uma versão nova

Substitua o código-fonte (mantendo `.env` e os 4 arquivos desta pasta) e rode `docker compose up -d --build`. As migrações do banco são aplicadas automaticamente.

## Backup

Banco:
```
docker compose exec banco /opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -P "SUA_SENHA_BANCO" -Q "BACKUP DATABASE PagueZeroDB TO DISK='/var/opt/mssql/backup.bak' WITH INIT"
docker compose cp banco:/var/opt/mssql/backup.bak ./backup.bak
```
Fotos: copie o volume `uploads` (ex.: `docker run --rm -v NOMEDOPROJETO_uploads:/d -v "$PWD":/b alpine tar czf /b/uploads.tgz -C /d .`; o nome real do volume aparece em `docker volume ls`). Guarde também o `.env` (principalmente a `CHAVE_CRIPTOGRAFIA`).

## HTTPS

O contêiner atende em HTTP. Para uso na internet, coloque na frente um proxy reverso com certificado (Caddy, Nginx, Traefik ou o IIS) apontando para a porta do sistema. Sem HTTPS, senhas trafegam sem proteção.

## Limites do SQL Server Express

- Usa 1 processador (socket), até 4 núcleos, e cerca de 1,4 GB de memória de cache.
- Tamanho máximo do banco: **10 GB** na versão 2022 (50 GB na edição 2025; mesma memória).
- Para crescer: use um SQL Server completo (Standard etc.) em outro servidor e troque só o valor de `ConnectionStrings__DefaultConnection` no `docker-compose.yml` (removendo o serviço `banco` e o `depends_on`).
- Rode **uma única cópia** do sistema: os serviços automáticos (resumos, exclusões, inatividade) rodam dentro dele e duplicariam o trabalho.

## Problemas comuns

- **`sistema` reinicia sem parar**: veja `docker compose logs sistema`. Causas típicas: senha do banco fora das regras do SQL Server, ou `CHAVE_CRIPTOGRAFIA` vazia.
- **`banco` não fica saudável / cai sozinho**: pouca memória (menos de 2 GB livres). Aumente a memória do Docker Desktop (Settings → Resources).
- **Erro de permissão ao enviar foto** (`UnauthorizedAccess` em `/data/uploads`): o contêiner roda sem privilégios. Recrie o volume `uploads` (com o sistema parado) ou ajuste o dono: `docker compose run --rm --user root --entrypoint chown sistema -R 1654 /data/uploads` (confirme o número do usuário em `docker compose run --rm --entrypoint id sistema`).
- **Todos deslogados após atualizar**: o volume `chaves` não está sendo usado. Procure no log o aviso sobre "DataProtection keys" e confira o caminho do volume.
- **Aviso sobre redirecionamento HTTPS no log**: normal, o contêiner só atende HTTP.
