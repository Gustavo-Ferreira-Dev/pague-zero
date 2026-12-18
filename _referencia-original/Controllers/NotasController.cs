using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    public class NotaDto
    {
        public int Id { get; set; }
        public string? Titulo { get; set; }
        public string? Texto { get; set; }
    }

    [Authorize(Roles = "Estabelecimento")]
    public class NotasController : Controller
    {
        private readonly AppDbContext _context;

        public NotasController(AppDbContext context)
        {
            _context = context;
        }

        private int? EstabelecimentoLogadoId()
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return int.TryParse(valor, out var id) ? id : null;
        }

        public IActionResult Index()
        {
            return View();
        }

        [HttpGet]
        public async Task<IActionResult> Listar()
        {
            var meuId = EstabelecimentoLogadoId();
            if (meuId == null) return Unauthorized();

            var lista = await _context.Notas
                .Where(n => n.EstabelecimentoId == meuId)
                .OrderByDescending(n => n.DataAtualizacao)
                .Select(n => new { n.Id, n.Titulo, n.Texto, n.DataAtualizacao })
                .ToListAsync();

            return Json(lista);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Salvar([FromBody] NotaDto dto)
        {
            var meuId = EstabelecimentoLogadoId();
            if (meuId == null) return Unauthorized();

            Nota? nota = null;

            if (dto.Id > 0)
            {
                nota = await _context.Notas
                    .FirstOrDefaultAsync(n => n.Id == dto.Id && n.EstabelecimentoId == meuId);

                if (nota == null) return NotFound();
            }
            else
            {
                nota = new Nota { EstabelecimentoId = meuId.Value };
                _context.Notas.Add(nota);
            }

            var titulo = dto.Titulo ?? "";
            if (titulo.Length > 100) titulo = titulo.Substring(0, 100);

            nota.Titulo = titulo;
            nota.Texto = dto.Texto ?? "";
            nota.DataAtualizacao = DateTime.Now;

            await _context.SaveChangesAsync();

            return Json(new { id = nota.Id, dataAtualizacao = nota.DataAtualizacao });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Excluir(int id)
        {
            var meuId = EstabelecimentoLogadoId();
            if (meuId == null) return Unauthorized();

            var nota = await _context.Notas
                .FirstOrDefaultAsync(n => n.Id == id && n.EstabelecimentoId == meuId);

            if (nota != null)
            {
                _context.Notas.Remove(nota);
                await _context.SaveChangesAsync();
            }

            return Json(new { ok = true });
        }
    }
}