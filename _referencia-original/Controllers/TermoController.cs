using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Classes;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class TermoController : Controller
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public TermoController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Aceitar()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return Unauthorized();

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();

            estabelecimento.TermoAceitoVersao = TermoAdesao.Versao;
            estabelecimento.TermoAceitoEm = DateTime.Now;

            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = id,
                Titulo = $"Você aceitou o Termo de Adesão de {TermoAdesao.DataAtualizacao:dd/MM/yyyy}",
                Categoria = "Ajustes",
                DataNotificacao = DateTime.Now
            });

            await _context.SaveChangesAsync();

            return Ok();
        }

        public IActionResult Baixar()
        {
            var texto = TermoAdesao.LerTexto(_env);

            var html = "<!DOCTYPE html><html lang=\"pt-br\"><head><meta charset=\"utf-8\"><title>Termo de Adesão - Pague Zero</title></head>"
                + "<body style=\"font-family:Arial,sans-serif;max-width:800px;margin:24px auto;line-height:1.5\">"
                + "<h1>Termo de Adesão - Pague Zero</h1>"
                + $"<p>Última atualização: {TermoAdesao.DataAtualizacao:dd/MM/yyyy}</p>"
                + texto
                + "</body></html>";

            return File(Encoding.UTF8.GetBytes(html), "text/html", "Termo-de-Adesao-Pague-Zero.html");
        }
    }
}