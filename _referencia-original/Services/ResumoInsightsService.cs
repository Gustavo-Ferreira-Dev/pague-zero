using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;

namespace PagueZero.Services
{
    public class ResumoInsightsService : BackgroundService
    {
        private readonly IServiceScopeFactory _fabrica;
        private readonly ILogger<ResumoInsightsService> _log;

        public ResumoInsightsService(IServiceScopeFactory fabrica, ILogger<ResumoInsightsService> log)
        {
            _fabrica = fabrica;
            _log = log;
        }

        protected override async Task ExecuteAsync(CancellationToken parar)
        {
            while (!parar.IsCancellationRequested)
            {
                try
                {
                    await GerarResumos();
                }
                catch (Exception erro)
                {
                    _log.LogError(erro, "Não foi possível gerar os resumos de insights.");
                }

                try
                {
                    await Task.Delay(TimeSpan.FromHours(1), parar);
                }
                catch (OperationCanceledException)
                {
                    break;
                }
            }
        }

        private async Task GerarResumos()
        {
            using var escopo = _fabrica.CreateScope();
            var contexto = escopo.ServiceProvider.GetRequiredService<AppDbContext>();

            var hoje = DateTime.Today;
            var segunda = hoje.AddDays(-(((int)hoje.DayOfWeek + 6) % 7));
            var mesAtual = new DateTime(hoje.Year, hoje.Month, 1);
            var anoAtual = new DateTime(hoje.Year, 1, 1);

            var periodos = new List<(string Titulo, DateTime Inicio, DateTime Fim)>
            {
                ("Resumo do dia " + hoje.AddDays(-1).ToString("dd/MM/yyyy"), hoje.AddDays(-1), hoje),
                ("Resumo da semana de " + segunda.AddDays(-7).ToString("dd/MM/yyyy") + " a " + segunda.AddDays(-1).ToString("dd/MM/yyyy"), segunda.AddDays(-7), segunda)
            };

            if ((hoje - mesAtual).TotalDays <= 25)
            {
                periodos.Add(("Resumo do mês " + mesAtual.AddMonths(-1).ToString("MM/yyyy"), mesAtual.AddMonths(-1), mesAtual));
            }

            if ((hoje - anoAtual).TotalDays <= 25)
            {
                periodos.Add(("Resumo do ano " + (hoje.Year - 1), anoAtual.AddYears(-1), anoAtual));
            }

            var ids = await contexto.Estabelecimentos
                .Where(e => e.ResumosAutomaticos && e.Id != null)
                .Select(e => e.Id!.Value)
                .ToListAsync();

            foreach (var id in ids)
            {
                foreach (var periodo in periodos)
                {
                    var titulo = periodo.Titulo;
                    var inicio = periodo.Inicio;
                    var fim = periodo.Fim;

                    var existe = await contexto.Notificacoes
                        .AnyAsync(n => n.EstabelecimentoId == id && n.Titulo == titulo);

                    if (existe) continue;

                    var avaliacoes = await contexto.Avaliacoes
                        .CountAsync(a => a.EstabelecimentoId == id && a.DataAvaliacao >= inicio && a.DataAvaliacao < fim);

                    var anuncios = await contexto.Anuncios
                        .CountAsync(a => a.EstabelecimentoId == id && a.DataCadastro >= inicio && a.DataCadastro < fim);

                    var acessos = await contexto.VisitasPerfil
                        .CountAsync(v => v.EstabelecimentoId == id && v.Data >= inicio && v.Data < fim);

                    var doacoes = await contexto.CarrinhoItens
                        .CountAsync(i => i.Status == StatusProduto.Resgatado
                            && i.DataResgatado != null
                            && i.DataResgatado >= inicio
                            && i.DataResgatado < fim
                            && i.Anuncio!.EstabelecimentoId == id);

                    if (avaliacoes + anuncios + acessos + doacoes == 0) continue;

                    contexto.Notificacoes.Add(new Notificacao
                    {
                        EstabelecimentoId = id,
                        Titulo = titulo,
                        Texto = doacoes + " doações, " + anuncios + " anúncios criados, " + acessos + " acessos ao perfil e " + avaliacoes + " avaliações recebidas.",
                        Categoria = "Resumo",
                        DataNotificacao = DateTime.Now
                    });

                    await contexto.SaveChangesAsync();
                }
            }
        }
    }
}