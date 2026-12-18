# Pague Zero — servidor próprio no Windows Server (IIS)

Alternativa ao Docker para quem já usa Windows Server. Veja também `CONFIGURACOES.md`.

> Guia escrito sem poder executá-lo em um servidor real (o ambiente de preparo não roda Windows nem compila .NET 10). Siga na ordem e, se um passo falhar, abra uma *issue* com o texto do erro. Os nomes de menus podem variar um pouco entre versões do Windows Server (2019, 2022, 2025).

## Requisitos

- Windows Server 2019 ou superior, com pelo menos 4 GB de memória.
- Acesso de administrador.
- O código-fonte do projeto (*Releases*), ou o site já publicado por alguém que tenha o Visual Studio.

## 1. Instalar o IIS

No PowerShell (como administrador):

```powershell
Install-WindowsFeature Web-Server, Web-Mgmt-Console, Web-Http-Redirect, Web-Includes -IncludeManagementTools
```

(Alternativa: *Gerenciador do Servidor → Adicionar funções → Servidor Web (IIS)*.)

## 2. Instalar o .NET 10 Hosting Bundle

Baixe o **ASP.NET Core Runtime 10 — Hosting Bundle** na página oficial de downloads do .NET (dotnet.microsoft.com/download/dotnet/10.0) e instale **depois** do IIS. Ao terminar, execute `iisreset` no PowerShell.

## 3. Instalar o SQL Server

Instale o **SQL Server Express** (gratuito) ou outra edição, com autenticação do Windows. Instalando também o *SQL Server Management Studio* (SSMS) fica mais fácil conferir o banco. Anote o nome da instância (padrão do Express: `localhost\SQLEXPRESS`).

## 4. Publicar o sistema

Em um computador com o **.NET 10 SDK** (pode ser o próprio servidor), na pasta do projeto (onde está `PagueZero.csproj`):

```powershell
dotnet publish -c Release -o C:\inetpub\paguezero
```

(No Visual Studio: *Compilar → Publicar → Pasta*.) Se publicar em outro computador, copie a pasta resultante para `C:\inetpub\paguezero` no servidor.

## 5. Criar o site no IIS

1. No *Gerenciador do IIS*, **Pools de Aplicativos → Adicionar**: nome `PagueZero`, **Versão do .NET CLR: Sem código gerenciado**.
2. Nas **Configurações Avançadas** do pool:
   - *Tempo limite de ociosidade (minutos)*: **0** (os serviços automáticos do sistema rodam dentro dele e param se o pool "dormir");
   - *Modo de início*: **AlwaysRunning**;
   - *Desabilitar reciclagem sobreposta*: **True** (evita duas cópias rodando ao mesmo tempo).
3. **Sites → Adicionar Site da Web**: nome `PagueZero`, pool `PagueZero`, caminho físico `C:\inetpub\paguezero`, a porta/endereço desejados.

## 6. Pastas de dados e permissões

```powershell
New-Item -ItemType Directory C:\PagueZeroDados\uploads -Force
icacls C:\PagueZeroDados /grant "IIS APPPOOL\PagueZero:(OI)(CI)M"
```

## 7. Banco: dar acesso ao pool

No SSMS (ou `sqlcmd`), conectado como administrador:

```sql
CREATE LOGIN [IIS APPPOOL\PagueZero] FROM WINDOWS;
ALTER SERVER ROLE dbcreator ADD MEMBER [IIS APPPOOL\PagueZero];
```

O sistema cria o banco `PagueZeroDB` e as tabelas sozinho na primeira inicialização, e a conta que o cria passa a ser a dona dele.

## 8. Configurações (variáveis de ambiente do sistema)

Defina no PowerShell (troque os valores; evite `;` nas senhas):

```powershell
[Environment]::SetEnvironmentVariable("ConnectionStrings__DefaultConnection", "Server=localhost\SQLEXPRESS;Database=PagueZeroDB;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true", "Machine")
[Environment]::SetEnvironmentVariable("Criptografia__Chave", "TEXTO-ALEATORIO-LONGO-COM-40-OU-MAIS-CARACTERES", "Machine")
[Environment]::SetEnvironmentVariable("PastaUploads", "C:\PagueZeroDados\uploads", "Machine")
[Environment]::SetEnvironmentVariable("ASPNETCORE_ENVIRONMENT", "Production", "Machine")
iisreset
```

Guarde uma cópia da `Criptografia__Chave` em local seguro: sem ela os dados já gravados deixam de ser legíveis. Variáveis de sistema valem para todos os sites do servidor e **não são apagadas ao republicar** (diferente do `web.config`). Opcionais: `Google__ClientId` e `Google__ClientSecret`.

## 9. Testar

Acesse o endereço do site. A primeira abertura demora (cria o banco). Se aparecer erro 500.30 ou 502.5, veja o *Visualizador de Eventos → Aplicativo* ou ative o registro em `web.config` (`stdoutLogEnabled="true"`, pasta `logs` criada dentro de `C:\inetpub\paguezero`) e desative depois.

## 10. HTTPS

Instale um certificado (ex.: Let's Encrypt com o programa gratuito *win-acme*, ou um certificado da sua organização) e crie a associação (*binding*) `https` no site. Sem HTTPS, não exponha o sistema na internet.

## Login de usuários após reiniciar

O ASP.NET Core guarda as chaves de login no registro do Windows quando o pool não carrega o perfil do usuário, então reiniciar o IIS ou republicar não desloga ninguém. Se notar deslogamento a cada reinício, revise as permissões do pool.

## Atualizar

1. Pare o site (*Parar* no IIS).
2. Publique de novo sobre `C:\inetpub\paguezero` (apaga/substitui os arquivos; os dados estão fora dessa pasta).
3. Inicie o site. As migrações do banco rodam sozinhas.

## Backup

- Banco: no SSMS, *Tarefas → Fazer Backup* de `PagueZeroDB` (o SQL Express não tem agendador; use o Agendador de Tarefas do Windows com `sqlcmd`).
- Fotos: copie `C:\PagueZeroDados\uploads`.
- Chave: `Criptografia__Chave`.

## Limites

Os do SQL Server Express e a regra de uma única instância estão em `CONFIGURACOES.md`.
