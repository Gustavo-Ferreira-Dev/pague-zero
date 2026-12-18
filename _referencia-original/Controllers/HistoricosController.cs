using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class HistoricosController : Controller
    {
        private readonly AppDbContext _context;

        public HistoricosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SalvarPrazo(int prazo)
        {
            if (prazo != 0 && prazo != 30 && prazo != 90)
                return RedirectToAction("Ajustes", "Estabelecimentos", null, "historicos");

            var id = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();

            if ((estabelecimento.PrazoHistoricos ?? 0) != prazo)
            {
                estabelecimento.PrazoHistoricos = prazo;
                estabelecimento.PrazoHistoricosAlteradoEm = DateTime.Now;

                _context.Notificacoes.Add(new Notificacao
                {
                    EstabelecimentoId = id,
                    Titulo = prazo == 0
                        ? "A partir de agora, seus históricos não serão mais excluídos automaticamente"
                        : $"A partir de agora, seus históricos serão excluídos após {prazo} dias",
                    Categoria = "Ajustes",
                    DataNotificacao = DateTime.Now
                });

                await _context.SaveChangesAsync();
                TempData["Sucesso"] = "Preferência de históricos salva.";
            }

            return RedirectToAction("Ajustes", "Estabelecimentos", null, "historicos");
        }

        public static async Task LimparAsync(AppDbContext context, Estabelecimento estabelecimento)
        {
            var prazo = estabelecimento.PrazoHistoricos ?? 0;
            var inicio = estabelecimento.PrazoHistoricosAlteradoEm;

            if (prazo == 0 || inicio == null) return;

            var limite = DateTime.Now.AddDays(-prazo);

            if (inicio > limite) return;

            var hoje = DateTime.Today;
            var id = estabelecimento.Id;

            var antigos = await context.Anuncios
                .Where(a => a.EstabelecimentoId == id
                         && a.DataCadastro < limite
                         && a.Status != StatusAnuncio.Inativo
                         && a.Status != StatusAnuncio.Suspenso
                         && (a.Status != StatusAnuncio.Ativo || a.DataVencimento < hoje))
                .Select(a => a.Id)
                .ToListAsync();

            if (antigos.Count == 0) return;

            var comDoacao = await context.CarrinhoItens
                .Where(i => antigos.Contains(i.AnuncioId) && i.Status == StatusProduto.Resgatado)
                .Select(i => i.AnuncioId)
                .Distinct()
                .ToListAsync();

            var ids = antigos.Except(comDoacao).ToList();

            if (ids.Count == 0) return;

            context.CarrinhoItens.RemoveRange(await context.CarrinhoItens.Where(i => ids.Contains(i.AnuncioId)).ToListAsync());
            context.Anuncios.RemoveRange(await context.Anuncios.Where(a => ids.Contains(a.Id)).ToListAsync());

            await context.SaveChangesAsync();
        }
    }
}