using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Services;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize]
    public class DenunciasController : Controller
    {
        private const int DiasJanela = 7;
        private const int DiasSuspensao = 7;
        private const int SuspensoesParaBanir = 3;
        private const int LimiteAnuncioGrave = 5;
        private const int LimiteAnuncioLeve = 10;

        private static readonly Dictionary<string, string> MotivosAnuncio = new Dictionary<string, string>
        {
            ["fraudulento"] = "anúncio fraudulento",
            ["ilegal"] = "produto ilegal",
            ["errado"] = "anúncio errado",
            ["outro"] = "outro motivo"
        };

        private static readonly Dictionary<string, (string Rotulo, int Limite)> MotivosEstabelecimento = new Dictionary<string, (string, int)>
        {
            ["golpe"] = ("golpe ou fraude", 10),
            ["pagamento"] = ("exigiu pagamento para liberar doação", 10),
            ["nao_estabelecimento"] = ("não é um estabelecimento", 10),
            ["se_passando"] = ("está se passando por um estabelecimento", 10),
            ["mau_tratamento"] = ("mau tratamento aos beneficiários", 20)
        };

        private readonly AppDbContext _context;

        public DenunciasController(AppDbContext context)
        {
            _context = context;
        }

        private int UsuarioId()
        {
            return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        }

        private string Papel()
        {
            return User.IsInRole("Estabelecimento") ? "Estabelecimento" : "Beneficiario";
        }

        private static bool TemMotivo(string lista, string motivo)
        {
            return lista.Split(',').Contains(motivo);
        }

        private static string Resumir(string texto)
        {
            return texto.Length > 60 ? texto.Substring(0, 60) + "…" : texto;
        }

        private void Notificar(int? estabelecimentoId, int? beneficiarioId, string titulo, string? texto, int? referencia = null)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = estabelecimentoId,
                BeneficiarioId = beneficiarioId,
                Titulo = titulo,
                Texto = texto,
                Categoria = "Denúncia",
                IdReferencia = referencia,
                DataNotificacao = DateTime.Now
            });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> DenunciarEstabelecimento(int id, string[]? motivos)
        {
            var escolhidos = (motivos ?? Array.Empty<string>())
                .Where(MotivosEstabelecimento.ContainsKey)
                .Distinct()
                .ToList();

            if (escolhidos.Count == 0) return BadRequest(new { mensagem = "Escolha ao menos um motivo." });

            var beneficiarioId = UsuarioId();

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();

            var agora = DateTime.Now;
            var inicio = agora.AddDays(-DiasJanela);

            var jaDenunciou = await _context.DenunciasEstabelecimento
                .AnyAsync(d => d.EstabelecimentoId == id && d.BeneficiarioId == beneficiarioId && d.Data >= inicio);

            if (jaDenunciou) return Conflict(new { mensagem = $"Você já denunciou este estabelecimento nos últimos {DiasJanela} dias." });

            _context.DenunciasEstabelecimento.Add(new DenunciaEstabelecimento
            {
                EstabelecimentoId = id,
                BeneficiarioId = beneficiarioId,
                Motivos = string.Join(",", escolhidos),
                Data = agora
            });

            await _context.SaveChangesAsync();

            var recentes = await _context.DenunciasEstabelecimento
                .Where(d => d.EstabelecimentoId == id && d.Data >= inicio)
                .ToListAsync();

            var atingido = MotivosEstabelecimento
                .FirstOrDefault(m => recentes.Count(d => TemMotivo(d.Motivos, m.Key)) >= m.Value.Limite);

            if (atingido.Key != null)
            {
                await SuspenderEstabelecimentoAsync(estabelecimento, atingido.Value.Rotulo, atingido.Value.Limite, recentes, agora);
            }

            return Ok();
        }

        private async Task SuspenderEstabelecimentoAsync(Estabelecimento estabelecimento, string rotulo, int limite, List<DenunciaEstabelecimento> recentes, DateTime agora)
        {
            _context.DenunciasEstabelecimento.RemoveRange(recentes);
            estabelecimento.Suspensoes++;

            if (estabelecimento.Suspensoes >= SuspensoesParaBanir)
            {
                estabelecimento.Banido = true;
                estabelecimento.SuspensoAte = new DateTime(9999, 12, 31);
                Notificar(estabelecimento.Id, null, "Sua conta foi banida", $"Você atingiu {SuspensoesParaBanir} suspensões.");
            }
            else
            {
                estabelecimento.SuspensoAte = agora.AddDays(DiasSuspensao);
                Notificar(estabelecimento.Id, null, $"Sua conta foi suspensa por {DiasSuspensao} dias",
                    $"Você recebeu {limite} denúncias por {rotulo} em {DiasJanela} dias. Com {SuspensoesParaBanir} suspensões a conta é banida.");
            }

            await _context.SaveChangesAsync();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> DenunciarAnuncio(int id, string[]? motivos)
        {
            var escolhidos = (motivos ?? Array.Empty<string>())
                .Where(MotivosAnuncio.ContainsKey)
                .Distinct()
                .ToList();

            if (escolhidos.Count == 0) return BadRequest(new { mensagem = "Escolha ao menos um motivo." });

            var anuncio = await _context.Anuncios.FirstOrDefaultAsync(a => a.Id == id);

            if (anuncio == null || anuncio.Status != StatusAnuncio.Ativo) return NotFound();

            var beneficiarioId = UsuarioId();
            var agora = DateTime.Now;
            var inicio = agora.AddDays(-DiasJanela);

            var jaDenunciou = await _context.DenunciasAnuncio
                .AnyAsync(d => d.AnuncioId == id && d.BeneficiarioId == beneficiarioId && d.Data >= inicio);

            if (jaDenunciou) return Conflict(new { mensagem = $"Você já denunciou este anúncio nos últimos {DiasJanela} dias." });

            _context.DenunciasAnuncio.Add(new DenunciaAnuncio
            {
                AnuncioId = id,
                BeneficiarioId = beneficiarioId,
                Motivos = string.Join(",", escolhidos),
                Data = agora
            });

            await _context.SaveChangesAsync();

            foreach (var motivo in escolhidos)
            {
                await NotificarDenunciaAnuncioAsync(anuncio, motivo);
            }

            var recentes = await _context.DenunciasAnuncio
                .Where(d => d.AnuncioId == id && d.Data >= inicio)
                .ToListAsync();

            var graves = recentes.Count(d => TemMotivo(d.Motivos, "fraudulento") || TemMotivo(d.Motivos, "ilegal"));
            var leves = recentes.Count(d => TemMotivo(d.Motivos, "errado") || TemMotivo(d.Motivos, "outro"));

            if (graves >= LimiteAnuncioGrave || leves >= LimiteAnuncioLeve)
            {
                anuncio.Status = StatusAnuncio.Suspenso;

                Notificar(anuncio.EstabelecimentoId, null, $"Seu anúncio \"{Resumir(anuncio.Nome)}\" foi suspenso",
                    "Ele recebeu denúncias suficientes em 7 dias e saiu da Home. Veja em Meus anúncios, na Lista.", anuncio.Id);
            }

            await _context.SaveChangesAsync();

            return Ok();
        }

        private async Task NotificarDenunciaAnuncioAsync(Anuncio anuncio, string motivo)
        {
            var titulo = $"Seu anúncio \"{Resumir(anuncio.Nome)}\" foi denunciado: {MotivosAnuncio[motivo]}";

            var jaNotificado = await _context.Notificacoes
                .AnyAsync(n => n.EstabelecimentoId == anuncio.EstabelecimentoId && n.IdReferencia == anuncio.Id && n.Titulo == titulo);

            if (jaNotificado) return;

            var grave = motivo == "fraudulento" || motivo == "ilegal";

            var texto = grave
                ? $"Com {LimiteAnuncioGrave} denúncias de anúncio fraudulento ou produto ilegal em {DiasJanela} dias, o anúncio é suspenso automaticamente."
                : $"Com {LimiteAnuncioLeve} denúncias de anúncio errado ou outro motivo em {DiasJanela} dias, o anúncio é suspenso automaticamente.";

            Notificar(anuncio.EstabelecimentoId, null, titulo, texto, anuncio.Id);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento,Beneficiario")]
        public async Task<IActionResult> Denunciar(int id, string? alvo, string[]? motivos)
        {
            if (!RegrasModeracao.AlvoValido(alvo)) return BadRequest();

            var escolhidos = (motivos ?? Array.Empty<string>())
                .Where(RegrasModeracao.MotivoValido)
                .Distinct()
                .ToList();

            if (escolhidos.Count == 0) return BadRequest(new { mensagem = "Escolha ao menos um motivo." });

            var papel = Papel();
            var usuarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes.FirstOrDefaultAsync(a => a.Id == id);

            if (avaliacao == null) return NotFound();

            if (alvo == RegrasModeracao.AlvoComentario)
            {
                if (string.IsNullOrWhiteSpace(avaliacao.Comentario)) return NotFound();
                if (papel == "Beneficiario" && avaliacao.BeneficiarioId == usuarioId) return BadRequest();
                if (papel == "Estabelecimento" && avaliacao.EstabelecimentoId != usuarioId) return Forbid();
            }
            else
            {
                if (string.IsNullOrWhiteSpace(avaliacao.Resposta)) return NotFound();
                if (papel != "Beneficiario") return Forbid();
            }

            var jaDenunciou = await _context.DenunciasComentario
                .AnyAsync(d => d.AvaliacaoId == id && d.Alvo == alvo && d.Papel == papel && d.UsuarioId == usuarioId);

            if (jaDenunciou) return Conflict(new { mensagem = "Você já denunciou este conteúdo." });

            _context.DenunciasComentario.Add(new DenunciaComentario
            {
                AvaliacaoId = id,
                UsuarioId = usuarioId,
                Papel = papel,
                Alvo = alvo!,
                Motivos = string.Join(",", escolhidos),
                Data = DateTime.Now
            });

            await _context.SaveChangesAsync();

            await RegrasModeracao.AtualizarAgendamentoAsync(_context, avaliacao, alvo!);
            await _context.SaveChangesAsync();

            return Ok(new { excluido = false });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento,Beneficiario")]
        public async Task<IActionResult> Retirar(int id, string? alvo)
        {
            if (!RegrasModeracao.AlvoValido(alvo)) return BadRequest();

            var papel = Papel();
            var usuarioId = UsuarioId();

            var denuncia = await _context.DenunciasComentario
                .FirstOrDefaultAsync(d => d.AvaliacaoId == id && d.Alvo == alvo && d.Papel == papel && d.UsuarioId == usuarioId);

            if (denuncia == null) return NotFound();

            _context.DenunciasComentario.Remove(denuncia);
            await _context.SaveChangesAsync();

            var avaliacao = await _context.Avaliacoes.FirstOrDefaultAsync(a => a.Id == id);

            if (avaliacao != null)
            {
                await RegrasModeracao.AtualizarAgendamentoAsync(_context, avaliacao, alvo!);
                await _context.SaveChangesAsync();
            }

            return Ok();
        }

        [Authorize(Roles = "Estabelecimento,Beneficiario")]
        public async Task<IActionResult> Minhas(string? alvo)
        {
            if (!RegrasModeracao.AlvoValido(alvo)) return BadRequest();

            var papel = Papel();
            var usuarioId = UsuarioId();

            var ids = await _context.DenunciasComentario
                .Where(d => d.Alvo == alvo && d.Papel == papel && d.UsuarioId == usuarioId)
                .Select(d => d.AvaliacaoId)
                .ToListAsync();

            return Json(ids);
        }
    }
}