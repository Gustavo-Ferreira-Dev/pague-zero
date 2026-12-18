using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Services;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize]
    public class AvaliacoesController : Controller
    {
        private readonly AppDbContext _context;

        public AvaliacoesController(AppDbContext context)
        {
            _context = context;
        }

        private int UsuarioId()
        {
            return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Quadro(int estabelecimentoId)
        {
            var papel = User.IsInRole("Estabelecimento") ? "Estabelecimento" : User.IsInRole("Beneficiario") ? "Beneficiario" : "";
            var usuarioId = papel == "" ? 0 : UsuarioId();

            var avaliacoes = await _context.Avaliacoes
                .Include(a => a.Beneficiario)
                .Include(a => a.Reacoes)
                .Where(a => a.EstabelecimentoId == estabelecimentoId)
                .AsNoTracking()
                .ToListAsync();

            var minhasDenuncias = papel == ""
                ? new List<DenunciaComentario>()
                : await _context.DenunciasComentario
                    .Where(d => d.Papel == papel && d.UsuarioId == usuarioId)
                    .AsNoTracking()
                    .ToListAsync();

            var modelo = new QuadroAvaliacoes
            {
                EstabelecimentoId = estabelecimentoId,
                Total = avaliacoes.Count,
                PodeReagir = papel != "",
                PodeResponder = papel == "Estabelecimento" && usuarioId == estabelecimentoId,
                EhBeneficiario = papel == "Beneficiario"
            };

            for (int estrela = 1; estrela <= 5; estrela++)
            {
                modelo.Distribuicao[estrela - 1] = avaliacoes.Count(a => a.Nota == estrela);
            }

            var minha = avaliacoes.FirstOrDefault(a => papel == "Beneficiario" && a.BeneficiarioId == usuarioId);
            modelo.MinhaNota = minha == null ? 0 : minha.Nota;

            modelo.Comentarios = avaliacoes
                .Where(a => !string.IsNullOrWhiteSpace(a.Comentario))
                .OrderByDescending(a => papel == "Beneficiario" && a.BeneficiarioId == usuarioId)
                .ThenByDescending(a => a.DataAvaliacao)
                .Select(a => new ComentarioAvaliacao
                {
                    Id = a.Id,
                    Nome = a.Beneficiario == null ? "Usuário" : a.Beneficiario.NomeCompleto,
                    Nota = a.Nota,
                    Texto = a.Comentario!,
                    Data = a.DataAvaliacao,
                    Resposta = a.Resposta,
                    DataResposta = a.DataResposta,
                    Positivas = a.Reacoes.Count(r => r.Positiva),
                    MinhaReacao = a.Reacoes.Any(r => papel != "" && r.Papel == papel && r.UsuarioId == usuarioId && r.Positiva) ? 1 : 0,
                    Minha = papel == "Beneficiario" && a.BeneficiarioId == usuarioId,
                    Denunciado = minhasDenuncias.Any(d => d.AvaliacaoId == a.Id && d.Alvo == RegrasModeracao.AlvoComentario),
                    RespostaDenunciada = minhasDenuncias.Any(d => d.AvaliacaoId == a.Id && d.Alvo == RegrasModeracao.AlvoResposta)
                })
                .ToList();

            return PartialView("_Quadro", modelo);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> Avaliar(int estabelecimentoId, int nota, string? comentario, int[]? anuncioIds, int[]? notasItens)
        {
            var beneficiarioId = UsuarioId();

            if (nota < 1 || nota > 5) return BadRequest();

            comentario = string.IsNullOrWhiteSpace(comentario) ? null : comentario.Trim();
            if (comentario != null && comentario.Length > 100) return BadRequest();

            var anunciosResgatados = await _context.Carrinhos
                .Where(c => c.BeneficiarioId == beneficiarioId)
                .SelectMany(c => c.Itens)
                .Where(i => i.Status == StatusProduto.Resgatado && i.Anuncio!.EstabelecimentoId == estabelecimentoId)
                .Select(i => i.AnuncioId)
                .Distinct()
                .ToListAsync();

            if (anunciosResgatados.Count == 0) return Forbid();

            var agora = DateTime.Now;

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.EstabelecimentoId == estabelecimentoId && a.BeneficiarioId == beneficiarioId);

            if (avaliacao == null)
            {
                _context.Avaliacoes.Add(new Avaliacao
                {
                    EstabelecimentoId = estabelecimentoId,
                    BeneficiarioId = beneficiarioId,
                    Nota = nota,
                    Comentario = comentario,
                    DataAvaliacao = agora
                });
            }
            else
            {
                avaliacao.Nota = nota;

                if (comentario != null)
                {
                    avaliacao.Comentario = comentario;
                }
            }

            if (anuncioIds != null && notasItens != null)
            {
                var total = Math.Min(anuncioIds.Length, notasItens.Length);

                for (int i = 0; i < total; i++)
                {
                    var anuncioId = anuncioIds[i];
                    var notaItem = notasItens[i];

                    if (notaItem < 1 || notaItem > 5 || !anunciosResgatados.Contains(anuncioId)) continue;

                    var existente = await _context.AvaliacoesProduto
                        .FirstOrDefaultAsync(p => p.AnuncioId == anuncioId && p.BeneficiarioId == beneficiarioId);

                    if (existente == null)
                    {
                        _context.AvaliacoesProduto.Add(new AvaliacaoProduto
                        {
                            AnuncioId = anuncioId,
                            BeneficiarioId = beneficiarioId,
                            Nota = notaItem,
                            Data = agora
                        });
                    }
                    else if (existente.Nota != notaItem)
                    {
                        existente.Nota = notaItem;
                        existente.Data = agora;
                    }
                }
            }

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> ExcluirComentario(int estabelecimentoId)
        {
            var beneficiarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .Include(a => a.Reacoes)
                .FirstOrDefaultAsync(a => a.EstabelecimentoId == estabelecimentoId && a.BeneficiarioId == beneficiarioId);

            if (avaliacao == null) return NotFound();

            avaliacao.Comentario = null;
            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;
            avaliacao.ExclusaoComentarioEm = null;
            avaliacao.ExclusaoRespostaEm = null;

            _context.ReacoesAvaliacao.RemoveRange(avaliacao.Reacoes);
            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario.Where(d => d.AvaliacaoId == avaliacao.Id).ToListAsync());

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento")]
        public async Task<IActionResult> Responder(int id, string? texto)
        {
            texto = texto?.Trim();
            if (string.IsNullOrEmpty(texto) || texto.Length > 500) return BadRequest();

            var estabelecimentoId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.Id == id && a.EstabelecimentoId == estabelecimentoId);

            if (avaliacao == null) return NotFound();
            if (avaliacao.Resposta != null) return Conflict();

            avaliacao.Resposta = texto;
            avaliacao.DataResposta = DateTime.Now;

            await _context.SaveChangesAsync();

            return Ok(new { resposta = avaliacao.Resposta, data = avaliacao.DataResposta.Value.ToString("dd/MM/yyyy HH:mm") });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento")]
        public async Task<IActionResult> ExcluirResposta(int id)
        {
            var estabelecimentoId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.Id == id && a.EstabelecimentoId == estabelecimentoId);

            if (avaliacao == null) return NotFound();

            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;
            avaliacao.ExclusaoRespostaEm = null;

            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario
                .Where(d => d.AvaliacaoId == id && d.Alvo == RegrasModeracao.AlvoResposta)
                .ToListAsync());

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> Excluir(int id)
        {
            var beneficiarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.Id == id && a.BeneficiarioId == beneficiarioId);

            if (avaliacao == null) return NotFound();

            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario.Where(d => d.AvaliacaoId == id).ToListAsync());
            _context.Avaliacoes.Remove(avaliacao);
            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento,Beneficiario")]
        public async Task<IActionResult> Reagir(int id, bool positiva)
        {
            if (!positiva) return BadRequest();

            var papel = User.IsInRole("Estabelecimento") ? "Estabelecimento" : "Beneficiario";
            var usuarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes.FirstOrDefaultAsync(a => a.Id == id);

            if (avaliacao == null) return NotFound();
            if (string.IsNullOrWhiteSpace(avaliacao.Comentario)) return BadRequest();
            if (papel == "Beneficiario" && avaliacao.BeneficiarioId == usuarioId) return BadRequest();

            var reacao = await _context.ReacoesAvaliacao
                .FirstOrDefaultAsync(r => r.AvaliacaoId == id && r.Papel == papel && r.UsuarioId == usuarioId);

            var minha = 1;

            if (reacao == null)
            {
                _context.ReacoesAvaliacao.Add(new ReacaoAvaliacao
                {
                    AvaliacaoId = id,
                    UsuarioId = usuarioId,
                    Papel = papel,
                    Positiva = true,
                    Data = DateTime.Now
                });
            }
            else if (reacao.Positiva)
            {
                _context.ReacoesAvaliacao.Remove(reacao);
                minha = 0;
            }
            else
            {
                reacao.Positiva = true;
                reacao.Data = DateTime.Now;
            }

            await _context.SaveChangesAsync();

            var positivas = await _context.ReacoesAvaliacao.CountAsync(r => r.AvaliacaoId == id && r.Positiva);

            return Ok(new { excluida = false, positivas, negativas = 0, minha });
        }
    }
}