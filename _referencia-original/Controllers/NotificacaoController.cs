using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Beneficiario")]
    public class NotificacaoController : Controller
    {
        private readonly AppDbContext _context;

        public NotificacaoController(AppDbContext context)
        {
            _context = context;
        }

        private int BeneficiarioId()
        {
            return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        }

        public async Task<IActionResult> Painel()
        {
            var beneficiarioId = BeneficiarioId();

            var notificacoes = await _context.Notificacoes
                .Where(n => n.BeneficiarioId == beneficiarioId)
                .OrderByDescending(n => n.DataNotificacao)
                .ToListAsync();

            return PartialView("_Notificacoes", notificacoes);
        }

        [HttpPost]
        public async Task<IActionResult> Visualizar()
        {
            var beneficiarioId = BeneficiarioId();

            var notificacoes = await _context.Notificacoes
                .Where(n => n.BeneficiarioId == beneficiarioId && !n.Visualizada)
                .ToListAsync();

            foreach (var notificacao in notificacoes)
            {
                notificacao.Visualizada = true;
            }

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        public async Task<IActionResult> Limpar()
        {
            var beneficiarioId = BeneficiarioId();

            var notificacoes = await _context.Notificacoes
                .Where(n => n.BeneficiarioId == beneficiarioId)
                .ToListAsync();

            _context.Notificacoes.RemoveRange(notificacoes);
            await _context.SaveChangesAsync();
            return Ok();
        }
    }
}