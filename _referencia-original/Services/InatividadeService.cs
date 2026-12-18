using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using PagueZero.Models;

namespace PagueZero.Services
{
    public class InatividadeService : BackgroundService
    {
        private readonly IServiceScopeFactory _fabrica;

        public InatividadeService(IServiceScopeFactory fabrica)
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
                    await Task.Delay(TimeSpan.FromHours(1), stoppingToken);
                }
                catch (TaskCanceledException)
                {
                }
            }
        }

        private static async Task ProcessarAsync(AppDbContext context)
        {
            var agora = DateTime.Now;

            await CriarRegistrosAsync(context, agora);
            await LimparRegistrosSemPerfilAsync(context);
            await ExcluirInativosAsync(context, agora);
        }

        private static async Task CriarRegistrosAsync(AppDbContext context, DateTime agora)
        {
            var comRegistroBeneficiario = context.Inatividades
                .Where(i => i.Tipo == Inatividade.TipoBeneficiario)
                .Select(i => i.PerfilId);

            var novosBeneficiarios = await context.Beneficiarios
                .Where(b => !comRegistroBeneficiario.Contains(b.Id))
                .Select(b => b.Id)
                .ToListAsync();

            foreach (var id in novosBeneficiarios)
            {
                context.Inatividades.Add(new Inatividade
                {
                    Tipo = Inatividade.TipoBeneficiario,
                    PerfilId = id,
                    UltimaAtividade = agora
                });
            }

            var comRegistroEstabelecimento = context.Inatividades
                .Where(i => i.Tipo == Inatividade.TipoEstabelecimento)
                .Select(i => i.PerfilId);

            var novosEstabelecimentos = await context.Estabelecimentos
                .Where(e => !comRegistroEstabelecimento.Contains(e.Id.GetValueOrDefault()))
                .Select(e => e.Id.GetValueOrDefault())
                .ToListAsync();

            foreach (var id in novosEstabelecimentos)
            {
                context.Inatividades.Add(new Inatividade
                {
                    Tipo = Inatividade.TipoEstabelecimento,
                    PerfilId = id,
                    UltimaAtividade = agora
                });
            }

            await context.SaveChangesAsync();
        }

        private static async Task LimparRegistrosSemPerfilAsync(AppDbContext context)
        {
            var semBeneficiario = await context.Inatividades
                .Where(i => i.Tipo == Inatividade.TipoBeneficiario && !context.Beneficiarios.Any(b => b.Id == i.PerfilId))
                .ToListAsync();

            var semEstabelecimento = await context.Inatividades
                .Where(i => i.Tipo == Inatividade.TipoEstabelecimento && !context.Estabelecimentos.Any(e => e.Id == i.PerfilId))
                .ToListAsync();

            context.Inatividades.RemoveRange(semBeneficiario);
            context.Inatividades.RemoveRange(semEstabelecimento);

            await context.SaveChangesAsync();
        }

        private static async Task ExcluirInativosAsync(AppDbContext context, DateTime agora)
        {
            var limiteMinimo = agora.AddMonths(-3);

            var candidatos = await context.Inatividades
                .Where(i => i.UltimaAtividade <= limiteMinimo)
                .ToListAsync();

            foreach (var linha in candidatos)
            {
                if (linha.UltimaAtividade > agora.AddMonths(-linha.PrazoMeses))
                {
                    continue;
                }

                try
                {
                    if (linha.Tipo == Inatividade.TipoBeneficiario)
                    {
                        await ExcluirBeneficiarioAsync(context, linha.PerfilId);
                    }
                    else
                    {
                        await ExcluirEstabelecimentoAsync(context, linha.PerfilId);
                    }

                    context.Inatividades.Remove(linha);
                    await context.SaveChangesAsync();
                }
                catch (Exception)
                {
                    context.ChangeTracker.Clear();
                }
            }
        }

        private static async Task ExcluirBeneficiarioAsync(AppDbContext context, int id)
        {
            var beneficiario = await context.Beneficiarios.FirstOrDefaultAsync(b => b.Id == id);

            if (beneficiario == null)
            {
                return;
            }

            var avaliacoes = await context.Avaliacoes.Where(a => a.BeneficiarioId == id).ToListAsync();
            var idsAvaliacoes = avaliacoes.Select(a => a.Id).ToList();

            context.ReacoesAvaliacao.RemoveRange(await context.ReacoesAvaliacao
                .Where(r => idsAvaliacoes.Contains(r.AvaliacaoId) || (r.Papel == "Beneficiario" && r.UsuarioId == id))
                .ToListAsync());

            context.DenunciasComentario.RemoveRange(await context.DenunciasComentario
                .Where(d => idsAvaliacoes.Contains(d.AvaliacaoId) || (d.Papel == "Beneficiario" && d.UsuarioId == id))
                .ToListAsync());

            context.Avaliacoes.RemoveRange(avaliacoes);
            context.AvaliacoesProduto.RemoveRange(await context.AvaliacoesProduto.Where(p => p.BeneficiarioId == id).ToListAsync());
            context.DenunciasAnuncio.RemoveRange(await context.DenunciasAnuncio.Where(d => d.BeneficiarioId == id).ToListAsync());
            context.DenunciasEstabelecimento.RemoveRange(await context.DenunciasEstabelecimento.Where(d => d.BeneficiarioId == id).ToListAsync());
            context.ComentariosRemovidos.RemoveRange(await context.ComentariosRemovidos.Where(c => c.BeneficiarioId == id).ToListAsync());
            context.Notificacoes.RemoveRange(await context.Notificacoes.Where(n => n.BeneficiarioId == id).ToListAsync());

            var carrinho = await context.Carrinhos
                .Include(c => c.Itens)
                .FirstOrDefaultAsync(c => c.BeneficiarioId == id);

            if (carrinho != null)
            {
                context.CarrinhoItens.RemoveRange(carrinho.Itens.Where(i => i.Status != StatusProduto.Resgatado));

                if (carrinho.Itens.Any(i => i.Status == StatusProduto.Resgatado))
                {
                    carrinho.BeneficiarioId = null;
                }
                else
                {
                    context.Carrinhos.Remove(carrinho);
                }
            }

            context.Beneficiarios.Remove(beneficiario);
        }

        private static async Task ExcluirEstabelecimentoAsync(AppDbContext context, int id)
        {
            var estabelecimento = await context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null)
            {
                return;
            }

            var avaliacoes = await context.Avaliacoes.Where(a => a.EstabelecimentoId == id).ToListAsync();
            var idsAvaliacoes = avaliacoes.Select(a => a.Id).ToList();

            var anuncios = await context.Anuncios.Where(a => a.EstabelecimentoId == id).ToListAsync();
            var idsAnuncios = anuncios.Select(a => a.Id).ToList();

            context.ReacoesAvaliacao.RemoveRange(await context.ReacoesAvaliacao
                .Where(r => idsAvaliacoes.Contains(r.AvaliacaoId) || (r.Papel == "Estabelecimento" && r.UsuarioId == id))
                .ToListAsync());

            context.DenunciasComentario.RemoveRange(await context.DenunciasComentario
                .Where(d => idsAvaliacoes.Contains(d.AvaliacaoId) || (d.Papel == "Estabelecimento" && d.UsuarioId == id))
                .ToListAsync());

            context.Avaliacoes.RemoveRange(avaliacoes);
            context.CarrinhoItens.RemoveRange(await context.CarrinhoItens.Where(i => idsAnuncios.Contains(i.AnuncioId)).ToListAsync());
            context.AvaliacoesProduto.RemoveRange(await context.AvaliacoesProduto.Where(p => idsAnuncios.Contains(p.AnuncioId)).ToListAsync());
            context.DenunciasAnuncio.RemoveRange(await context.DenunciasAnuncio.Where(d => idsAnuncios.Contains(d.AnuncioId)).ToListAsync());
            context.Anuncios.RemoveRange(anuncios);
            context.DenunciasEstabelecimento.RemoveRange(await context.DenunciasEstabelecimento.Where(d => d.EstabelecimentoId == id).ToListAsync());
            context.ComentariosRemovidos.RemoveRange(await context.ComentariosRemovidos.Where(c => c.EstabelecimentoId == id).ToListAsync());
            context.Notificacoes.RemoveRange(await context.Notificacoes.Where(n => n.EstabelecimentoId == id).ToListAsync());
            context.Notas.RemoveRange(await context.Notas.Where(n => n.EstabelecimentoId == id).ToListAsync());
            context.VisitasPerfil.RemoveRange(await context.VisitasPerfil.Where(v => v.EstabelecimentoId == id).ToListAsync());
            context.Estabelecimentos.Remove(estabelecimento);
        }
    }
}