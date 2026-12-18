using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    [Authorize]
    public class InatividadeController : Controller
    {
        private readonly AppDbContext _context;

        public InatividadeController(AppDbContext context)
        {
            _context = context;
        }

        private async Task<Inatividade?> ObterLinhaAsync()
        {
            string tipo;

            if (User.IsInRole("Estabelecimento"))
            {
                tipo = Inatividade.TipoEstabelecimento;
            }
            else if (User.IsInRole("Beneficiario"))
            {
                tipo = Inatividade.TipoBeneficiario;
            }
            else
            {
                return null;
            }

            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id))
            {
                return null;
            }

            var linha = await _context.Inatividades.FirstOrDefaultAsync(i => i.Tipo == tipo && i.PerfilId == id);

            if (linha == null)
            {
                linha = new Inatividade
                {
                    Tipo = tipo,
                    PerfilId = id,
                    UltimaAtividade = DateTime.Now
                };

                _context.Inatividades.Add(linha);
            }

            return linha;
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Visto()
        {
            var linha = await ObterLinhaAsync();

            if (linha == null) return Unauthorized();

            linha.AvisoVisto = true;

            await _context.SaveChangesAsync();

            return Ok();
        }

        [HttpPost]
        [Authorize(Roles = "Estabelecimento")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SalvarPrazo(int meses)
        {
            if (meses != 3 && meses != 6 && meses != 12)
            {
                return RedirectToAction("Ajustes", "Estabelecimentos", null, "privacidade");
            }

            var linha = await ObterLinhaAsync();

            if (linha == null) return Unauthorized();

            if (linha.PrazoMeses != meses)
            {
                linha.PrazoMeses = meses;
                linha.UltimaAtividade = DateTime.Now;

                var texto = meses == 12 ? "1 ano" : meses + " meses";

                _context.Notificacoes.Add(new Notificacao
                {
                    EstabelecimentoId = linha.PerfilId,
                    Titulo = "O prazo de exclusão por inatividade foi alterado para " + texto,
                    Texto = "Se o estabelecimento ficar " + texto + " sem uso, ele será excluído automaticamente junto com os dados.",
                    Categoria = "Ajustes",
                    DataNotificacao = DateTime.Now
                });

                await _context.SaveChangesAsync();

                TempData["Sucesso"] = "Prazo de inatividade salvo.";
            }

            return RedirectToAction("Ajustes", "Estabelecimentos", null, "privacidade");
        }
    }
}