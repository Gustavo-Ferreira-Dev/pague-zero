using System.Collections.Concurrent;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;

namespace PagueZero.Classes
{
    public class RegistroAtividade
    {
        private static readonly ConcurrentDictionary<string, DateTime> UltimosRegistros = new ConcurrentDictionary<string, DateTime>();
        private readonly RequestDelegate _proximo;

        public RegistroAtividade(RequestDelegate proximo)
        {
            _proximo = proximo;
        }

        public async Task InvokeAsync(HttpContext contexto, AppDbContext db)
        {
            string? tipo = null;

            if (contexto.User.IsInRole("Estabelecimento"))
            {
                tipo = Inatividade.TipoEstabelecimento;
            }
            else if (contexto.User.IsInRole("Beneficiario"))
            {
                tipo = Inatividade.TipoBeneficiario;
            }

            if (tipo != null && int.TryParse(contexto.User.FindFirstValue(ClaimTypes.NameIdentifier), out var id))
            {
                var chave = tipo + id;
                var agora = DateTime.Now;

                if (!UltimosRegistros.TryGetValue(chave, out var ultimo) || agora - ultimo > TimeSpan.FromHours(1))
                {
                    try
                    {
                        var linha = await db.Inatividades.FirstOrDefaultAsync(i => i.Tipo == tipo && i.PerfilId == id);

                        if (linha == null)
                        {
                            db.Inatividades.Add(new Inatividade
                            {
                                Tipo = tipo,
                                PerfilId = id,
                                UltimaAtividade = agora
                            });
                        }
                        else
                        {
                            linha.UltimaAtividade = agora;
                        }

                        await db.SaveChangesAsync();
                        UltimosRegistros[chave] = agora;
                    }
                    catch (Exception)
                    {
                        db.ChangeTracker.Clear();
                    }
                }
            }

            await _proximo(contexto);
        }
    }
}