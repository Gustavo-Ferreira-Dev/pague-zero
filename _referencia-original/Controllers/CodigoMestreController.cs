using System.Security.Claims;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class CodigoMestreController : Controller
    {
        private const string Letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        private readonly AppDbContext _context;

        public CodigoMestreController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Dispensar()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return Unauthorized();

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();
            if (estabelecimento.CodigoMestreDefinido) return Conflict();

            estabelecimento.CodigoMestreHash = null;
            estabelecimento.CodigoMestreDefinido = true;

            await _context.SaveChangesAsync();

            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Gerar()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return Unauthorized();

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();
            if (estabelecimento.CodigoMestreDefinido) return Conflict();

            var codigo = "";

            for (var i = 0; i < 12; i++)
            {
                codigo += Letras[RandomNumberGenerator.GetInt32(Letras.Length)];
            }

            estabelecimento.CodigoMestreHash = BCrypt.Net.BCrypt.HashPassword(codigo);

            await _context.SaveChangesAsync();

            return Json(new { codigo });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Confirmar()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return Unauthorized();

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();
            if (estabelecimento.CodigoMestreDefinido) return Conflict();
            if (string.IsNullOrEmpty(estabelecimento.CodigoMestreHash)) return Conflict();

            estabelecimento.CodigoMestreDefinido = true;

            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = id,
                Titulo = "Você ativou o código mestre",
                Texto = "Ele é único e não pode ser trocado. A partir de agora, para excluir o estabelecimento você precisa da senha atual e do código mestre. Se perder o código, não será possível excluir a conta.",
                Categoria = "Ajustes",
                DataNotificacao = DateTime.Now
            });

            await _context.SaveChangesAsync();

            return Ok();
        }
    }
}