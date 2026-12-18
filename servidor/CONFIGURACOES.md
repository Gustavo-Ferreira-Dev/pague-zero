# Pague Zero — tabela de configurações

O sistema lê estas configurações de variáveis de ambiente (o `__` equivale ao `:` do `appsettings.json`). Nenhuma exige alterar o código.

| Configuração (variável) | Obrigatória | Para que serve | Exemplo |
|---|---|---|---|
| `ConnectionStrings__DefaultConnection` | Sim | Conexão com o SQL Server | `Server=banco;Database=PagueZeroDB;User Id=sa;Password=...;TrustServerCertificate=True;MultipleActiveResultSets=true` |
| `Criptografia__Chave` | Sim (sem ela o sistema não inicia) | Protege dados sensíveis gravados no banco. **Não mude nem perca**: dados já gravados deixam de ser legíveis | texto aleatório com 40+ caracteres |
| `PastaUploads` | Recomendada | Pasta fora do site onde ficam as fotos enviadas (publicadas em `/uploads`). Sem ela, usa `wwwroot/uploads` e as fotos se perdem ao republicar | Docker: `/data/uploads` · Windows: `C:\PagueZeroDados\uploads` |
| `Google__ClientId` e `Google__ClientSecret` | Não | Ativa o login com Google (só se os dois forem preenchidos) | vindos do Google Cloud Console |
| `ASPNETCORE_ENVIRONMENT` | Recomendada | `Production` em servidor (mensagens de erro genéricas e HSTS) | `Production` |
| `ASPNETCORE_HTTP_PORTS` | Só no Docker | Porta interna HTTP | `8080` |

Para o login com Google, cadastre no Google Cloud Console a URI de redirecionamento `https://SEU-ENDEREÇO/signin-google`.

Onde definir: Docker → arquivo `.env` (ver `GUIA-DOCKER.md`); Windows/IIS → variáveis de ambiente do sistema (ver `GUIA-IIS.md`).

## Limites e cuidados (valem para os dois pacotes)

- **SQL Server Express 2022:** 1 processador (socket) / até 4 núcleos, ~1,4 GB de cache de memória, banco de até 10 GB (edição 2025: 50 GB, mesma memória).
- **Uma única instância do sistema:** os serviços automáticos (resumos de insights, exclusão automática, inatividade) rodam dentro dele; duas cópias duplicariam o trabalho.
- **HTTPS:** obrigatório para uso na internet (senhas e cookies de login).
- **Backups:** banco, pasta de uploads e a chave de criptografia.
