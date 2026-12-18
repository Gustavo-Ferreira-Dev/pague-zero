using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using PagueZero.Models;

namespace PagueZero.Services
{
    public static class RegrasModeracao
    {
        public const string AlvoComentario = "Comentario";
        public const string AlvoResposta = "Resposta";
        public const int HorasParaExcluir = 24;
        public const int ExcluidosParaSuspender = 5;
        public const int SuspensoesParaBanir = 3;
        public const int DiasSuspensao = 7;
        public const int FatorEstabelecimento = 2;

        private static readonly Dictionary<string, int> Limites = new Dictionary<string, int>
        {
            ["falsa"] = 5,
            ["assedio"] = 3,
            ["violencia"] = 3,
            ["automutilacao"] = 3,
            ["golpe"] = 5,
            ["privacidade"] = 5,
            ["outro"] = 3
        };

        public static bool AlvoValido(string? alvo)
        {
            return alvo == AlvoComentario || alvo == AlvoResposta;
        }

        public static bool MotivoValido(string? motivo)
        {
            return motivo != null && Limites.ContainsKey(motivo);
        }

        public static int Limite(IEnumerable<string> listas, string alvo)
        {
            var menor = listas
                .SelectMany(l => l.Split(',', StringSplitOptions.RemoveEmptyEntries))
                .Where(Limites.ContainsKey)
                .Select(m => Limites[m])
                .DefaultIfEmpty(3)
                .Min();

            return alvo == AlvoResposta ? menor * FatorEstabelecimento : menor;
        }

        public static async Task AtualizarAgendamentoAsync(AppDbContext context, Avaliacao avaliacao, string alvo)
        {
            var listas = await context.DenunciasComentario
                .Where(d => d.AvaliacaoId == avaliacao.Id && d.Alvo == alvo)
                .Select(d => d.Motivos)
                .ToListAsync();

            var atingiu = listas.Count > 0 && listas.Count >= Limite(listas, alvo);
            var prazo = DateTime.Now.AddHours(HorasParaExcluir);

            if (alvo == AlvoComentario)
            {
                if (!atingiu)
                {
                    avaliacao.ExclusaoComentarioEm = null;
                }
                else if (avaliacao.ExclusaoComentarioEm == null)
                {
                    avaliacao.ExclusaoComentarioEm = prazo;
                }
            }
            else
            {
                if (!atingiu)
                {
                    avaliacao.ExclusaoRespostaEm = null;
                }
                else if (avaliacao.ExclusaoRespostaEm == null)
                {
                    avaliacao.ExclusaoRespostaEm = prazo;
                }
            }
        }
    }

    public class ExclusaoAutomaticaService : BackgroundService
    {
        private readonly IServiceScopeFactory _fabrica;

        public ExclusaoAutomaticaService(IServiceScopeFactory fabrica)
        {
            _fabrica = fabrica;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    using var escopo = _fabrica.CreateScope();
                    var context = escopo.ServiceProvider.GetRequiredService<AppDbContext>();
                    await ProcessarAsync(context);
                }
                catch (Exception)
                {
                }

                try
                {
                    await Task.Delay(TimeSpan.FromMinutes(1), stoppingToken);
                }
                catch (TaskCanceledException)
                {
                }
            }
        }

        private static async Task ProcessarAsync(AppDbContext context)
        {
            var agora = DateTime.Now;

            var pendentes = await context.Avaliacoes
                .Include(a => a.Reacoes)
                .Where(a => a.ExclusaoComentarioEm <= agora || a.ExclusaoRespostaEm <= agora)
                .ToListAsync();

            foreach (var avaliacao in pendentes)
            {
                if (avaliacao.ExclusaoComentarioEm <= agora)
                {
                    await RegrasModeracao.AtualizarAgendamentoAsync(context, avaliacao, RegrasModeracao.AlvoComentario);

                    if (avaliacao.ExclusaoComentarioEm != null && !string.IsNullOrWhiteSpace(avaliacao.Comentario))
                    {
                        await ExcluirComentarioAsync(context, avaliacao, agora);
                        continue;
                    }

                    avaliacao.ExclusaoComentarioEm = null;
                }

                if (avaliacao.ExclusaoRespostaEm <= agora)
                {
                    await RegrasModeracao.AtualizarAgendamentoAsync(context, avaliacao, RegrasModeracao.AlvoResposta);

                    if (avaliacao.ExclusaoRespostaEm != null && !string.IsNullOrWhiteSpace(avaliacao.Resposta))
                    {
                        await ExcluirRespostaAsync(context, avaliacao, agora);
                        continue;
                    }

                    avaliacao.ExclusaoRespostaEm = null;
                }
            }

            await context.SaveChangesAsync();
        }

        private static void Notificar(AppDbContext context, int? estabelecimentoId, int? beneficiarioId, string titulo, string? texto)
        {
            context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = estabelecimentoId,
                BeneficiarioId = beneficiarioId,
                Titulo = titulo,
                Texto = texto,
                Categoria = "Denúncia",
                DataNotificacao = DateTime.Now
            });
        }

        private static async Task ExcluirComentarioAsync(AppDbContext context, Avaliacao avaliacao, DateTime agora)
        {
            avaliacao.Comentario = null;
            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;
            avaliacao.ExclusaoComentarioEm = null;
            avaliacao.ExclusaoRespostaEm = null;

            context.ReacoesAvaliacao.RemoveRange(avaliacao.Reacoes);
            context.DenunciasComentario.RemoveRange(await context.DenunciasComentario.Where(d => d.AvaliacaoId == avaliacao.Id).ToListAsync());

            context.ComentariosRemovidos.Add(new ComentarioRemovido
            {
                BeneficiarioId = avaliacao.BeneficiarioId,
                EstabelecimentoId = avaliacao.EstabelecimentoId,
                Alvo = RegrasModeracao.AlvoComentario,
                Data = agora
            });

            Notificar(context, avaliacao.EstabelecimentoId, null, "Um comentário foi excluído por denúncias", null);
            Notificar(context, null, avaliacao.BeneficiarioId, "Seu comentário foi excluído por denúncias", null);

            await context.SaveChangesAsync();
            await VerificarBeneficiarioAsync(context, avaliacao.BeneficiarioId, agora);
        }

        private static async Task ExcluirRespostaAsync(AppDbContext context, Avaliacao avaliacao, DateTime agora)
        {
            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;
            avaliacao.ExclusaoRespostaEm = null;

            context.DenunciasComentario.RemoveRange(await context.DenunciasComentario
                .Where(d => d.AvaliacaoId == avaliacao.Id && d.Alvo == RegrasModeracao.AlvoResposta)
                .ToListAsync());

            context.ComentariosRemovidos.Add(new ComentarioRemovido
            {
                BeneficiarioId = avaliacao.BeneficiarioId,
                EstabelecimentoId = avaliacao.EstabelecimentoId,
                Alvo = RegrasModeracao.AlvoResposta,
                Data = agora
            });

            Notificar(context, avaliacao.EstabelecimentoId, null, "Uma resposta sua foi excluída por denúncias", null);

            await context.SaveChangesAsync();
            await VerificarEstabelecimentoAsync(context, avaliacao.EstabelecimentoId, agora);
        }

        private static async Task VerificarBeneficiarioAsync(AppDbContext context, int beneficiarioId, DateTime agora)
        {
            var inicio = agora.AddDays(-30);

            var removidos = await context.ComentariosRemovidos
                .Where(c => c.BeneficiarioId == beneficiarioId && c.Alvo == RegrasModeracao.AlvoComentario && c.Data >= inicio)
                .ToListAsync();

            if (removidos.Count < RegrasModeracao.ExcluidosParaSuspender) return;

            var beneficiario = await context.Beneficiarios.FirstOrDefaultAsync(b => b.Id == beneficiarioId);

            if (beneficiario == null) return;

            context.ComentariosRemovidos.RemoveRange(removidos);
            beneficiario.Suspensoes++;

            if (beneficiario.Suspensoes >= RegrasModeracao.SuspensoesParaBanir)
            {
                beneficiario.Banido = true;
                Notificar(context, null, beneficiarioId, "Sua conta foi banida", $"Você atingiu {RegrasModeracao.SuspensoesParaBanir} suspensões.");
            }
            else
            {
                beneficiario.SuspensoAte = agora.AddDays(RegrasModeracao.DiasSuspensao);
                Notificar(context, null, beneficiarioId, $"Sua conta foi suspensa por {RegrasModeracao.DiasSuspensao} dias",
                    $"Você teve {RegrasModeracao.ExcluidosParaSuspender} comentários excluídos por denúncias em 30 dias. Com {RegrasModeracao.SuspensoesParaBanir} suspensões a conta é banida.");
            }

            await context.SaveChangesAsync();
        }

        private static async Task VerificarEstabelecimentoAsync(AppDbContext context, int estabelecimentoId, DateTime agora)
        {
            var inicio = agora.AddDays(-30);
            var limiteExcluidas = RegrasModeracao.ExcluidosParaSuspender * RegrasModeracao.FatorEstabelecimento;
            var limiteSuspensoes = RegrasModeracao.SuspensoesParaBanir * RegrasModeracao.FatorEstabelecimento;

            var removidas = await context.ComentariosRemovidos
                .Where(c => c.EstabelecimentoId == estabelecimentoId && c.Alvo == RegrasModeracao.AlvoResposta && c.Data >= inicio)
                .ToListAsync();

            if (removidas.Count < limiteExcluidas) return;

            var estabelecimento = await context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == estabelecimentoId);

            if (estabelecimento == null) return;

            context.ComentariosRemovidos.RemoveRange(removidas);
            estabelecimento.Suspensoes++;

            if (estabelecimento.Suspensoes >= limiteSuspensoes)
            {
                estabelecimento.Banido = true;
                Notificar(context, estabelecimentoId, null, "Sua conta foi banida", $"Você atingiu {limiteSuspensoes} suspensões.");
            }
            else
            {
                estabelecimento.SuspensoAte = agora.AddDays(RegrasModeracao.DiasSuspensao);
                Notificar(context, estabelecimentoId, null, $"Sua conta foi suspensa por {RegrasModeracao.DiasSuspensao} dias",
                    $"Você teve {limiteExcluidas} respostas excluídas por denúncias em 30 dias. Com {limiteSuspensoes} suspensões a conta é banida.");
            }

            await context.SaveChangesAsync();
        }
    }
}