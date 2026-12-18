using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class AnunciosController : Controller
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;
        private readonly IConfiguration _config;

        public AnunciosController(AppDbContext context, IWebHostEnvironment env, IConfiguration config)
        {
            _context = context;
            _env = env;
            _config = config;
        }

        private int? EstabelecimentoLogadoId()
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return int.TryParse(valor, out var id) ? id : null;
        }

        private async Task<Anuncio?> BuscarMeuAnuncio(int? id)
        {
            var meuId = EstabelecimentoLogadoId();
            if (id == null || meuId == null) return null;

            return await _context.Anuncios
                .FirstOrDefaultAsync(a => a.Id == id && a.EstabelecimentoId == meuId);
        }

        private void Notificar(int? estabelecimentoId, string titulo)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = estabelecimentoId,
                Titulo = titulo,
                Categoria = "Anúncio",
                DataNotificacao = DateTime.Now
            });
        }

        private async Task CarregarLocalRetirada()
        {
            var meuId = EstabelecimentoLogadoId();
            var e = await _context.Estabelecimentos.FirstOrDefaultAsync(x => x.Id == meuId);

            ViewBag.LocalRetirada = e == null
                ? ""
                : $"{e.Logradouro}, {e.Numero} - {e.Bairro}, {e.Cidade}/{e.Estado} - CEP {e.Cep}";
        }

        private async Task CarregarHistorico()
        {
            var meuId = EstabelecimentoLogadoId();

            ViewBag.Historico = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .OrderByDescending(a => a.DataCadastro)
                .ToListAsync();
        }

        private async Task<List<Anuncio>> CarregarPerfil()
        {
            var meuId = EstabelecimentoLogadoId();
            var hoje = DateTime.Today;

            ViewBag.Estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == meuId);

            var ativos = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId
                         && a.Status == StatusAnuncio.Ativo
                         && a.DataVencimento >= hoje)
                .OrderBy(a => a.DataVencimento)
                .ToListAsync();

            var avaliacoes = await _context.Avaliacoes
                    .Where(a => a.EstabelecimentoId == meuId)
                    .Include(a => a.Beneficiario)
                    .AsNoTracking()
                    .ToListAsync();

            ViewData["Anuncios"] = ativos;
            ViewData["NotaMedia"] = avaliacoes.Count == 0 ? null : avaliacoes.Average(a => a.Nota);
            ViewData["TotalAvaliacoes"] = avaliacoes.Count;

            return ativos;
        }

        private async Task<List<Anuncio>> CarregarLista()
        {
            var meuId = EstabelecimentoLogadoId();

            var lista = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId
                         && a.Status != StatusAnuncio.Cancelado
                         && a.Status != StatusAnuncio.Inativo
                         && a.Status != StatusAnuncio.Suspenso)
                .OrderByDescending(a => a.DataCadastro)
                .ToListAsync();

            ViewBag.Lista = lista;

            return lista;
        }

        private async Task<List<Anuncio>> CarregarSuspensos()
        {
            var meuId = EstabelecimentoLogadoId();

            var suspensos = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId && a.Status == StatusAnuncio.Suspenso)
                .OrderByDescending(a => a.DataCadastro)
                .ToListAsync();

            ViewBag.Suspensos = suspensos;

            return suspensos;
        }

        private async Task CarregarInativos()
        {
            var meuId = EstabelecimentoLogadoId();

            ViewBag.Inativos = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId && a.Status == StatusAnuncio.Inativo)
                .OrderByDescending(a => a.DataCadastro)
                .ToListAsync();
        }

        private void ValidarRegras(Anuncio a, bool imagemObrigatoria)
        {
            if (a.DataVencimento.Date < DateTime.Today.AddDays(1))
                ModelState.AddModelError(nameof(a.DataVencimento),
                    "O produto não pode vencer nas próximas 24 horas. Informe uma data a partir de amanhã.");

            if (a.QuantidadePorBeneficiario > a.Quantidade)
                ModelState.AddModelError(nameof(a.QuantidadePorBeneficiario),
                    "A quantidade por beneficiário não pode ser maior que a quantidade total.");

            if (a.Imagem == null)
            {
                if (imagemObrigatoria)
                    ModelState.AddModelError(nameof(a.Imagem), "Envie uma imagem do produto.");
            }
            else
            {
                var ext = Path.GetExtension(a.Imagem.FileName).ToLowerInvariant();

                if (ext != ".png" && ext != ".jpg" && ext != ".jpeg")
                    ModelState.AddModelError(nameof(a.Imagem), "A imagem deve ser PNG ou JPG.");
                else if (a.Imagem.Length > 2 * 1024 * 1024)
                    ModelState.AddModelError(nameof(a.Imagem), "A imagem deve ter no máximo 2 MB.");
            }
        }

        private async Task<string> SalvarImagem(IFormFile arquivo)
        {
            var raiz = _config["PastaUploads"] ?? Path.Combine(_env.WebRootPath, "uploads");
            var pasta = Path.Combine(raiz, "anuncios");
            Directory.CreateDirectory(pasta);

            var nome = Guid.NewGuid() + Path.GetExtension(arquivo.FileName).ToLowerInvariant();

            using var stream = new FileStream(Path.Combine(pasta, nome), FileMode.Create);
            await arquivo.CopyToAsync(stream);

            return "/uploads/anuncios/" + nome;
        }

        public async Task<IActionResult> Index(int? id, bool editar = false, bool abrir = false)
        {
            var meuId = EstabelecimentoLogadoId();
            if (meuId == null) return Challenge();

            var todos = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .ToListAsync();

            foreach (var a in todos.Where(a => a.Status == StatusAnuncio.Ativo && a.DataVencimento.Date < DateTime.Today))
                a.Status = StatusAnuncio.Vencido;

            await _context.SaveChangesAsync();

            var ativos = await CarregarPerfil();
            var lista = await CarregarLista();
            var suspensos = await CarregarSuspensos();
            await CarregarInativos();
            await CarregarLocalRetirada();

            int.TryParse(Request.Cookies["ultimoAnuncio"], out var ultimo);

            var selecionado = lista.FirstOrDefault(a => a.Id == id)
                ?? suspensos.FirstOrDefault(a => a.Id == id)
                ?? ativos.FirstOrDefault(a => a.Id == ultimo)
                ?? ativos.FirstOrDefault()
                ?? lista.FirstOrDefault();

            if (selecionado != null)
                Response.Cookies.Append("ultimoAnuncio", selecionado.Id.ToString());

            ViewBag.Selecionado = selecionado;
            ViewBag.Editando = editar && selecionado != null;
            ViewBag.Abrir = (abrir || editar) && selecionado != null;

            return View();
        }

        [AllowAnonymous]
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null) return NotFound();

            var anuncio = await _context.Anuncios
                .Include(a => a.Estabelecimento)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (anuncio == null) return NotFound();

            return View(anuncio);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Painel(int id)
        {
            var anuncio = await _context.Anuncios
                .Include(a => a.Estabelecimento)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (anuncio == null) return NotFound();

            return PartialView("_PainelAnuncio", anuncio);
        }

        public async Task<IActionResult> Create(int? copiarDe)
        {
            var modelo = new Anuncio();
            var origem = await BuscarMeuAnuncio(copiarDe);

            if (origem != null)
            {
                modelo.Nome = origem.Nome;
                modelo.Categoria = origem.Categoria;
                modelo.Quantidade = origem.Quantidade;
                modelo.QuantidadePorBeneficiario = origem.QuantidadePorBeneficiario;
                modelo.RegraRetirada = origem.RegraRetirada;
                modelo.Observacoes = origem.Observacoes;
                modelo.ImagemCaminho = origem.ImagemCaminho;

                ViewBag.CopiadoDe = origem.Nome;
            }

            await CarregarLocalRetirada();
            await CarregarHistorico();

            return View(modelo);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Nome,Categoria,Quantidade,DataVencimento,QuantidadePorBeneficiario,RegraRetirada,Observacoes,Imagem")] Anuncio anuncio, string? imagemOrigem)
        {
            var meuId = EstabelecimentoLogadoId();
            if (meuId == null) return Challenge();

            string? fotoCopiada = null;

            if (anuncio.Imagem == null && !string.IsNullOrEmpty(imagemOrigem))
            {
                fotoCopiada = await _context.Anuncios
                    .Where(a => a.EstabelecimentoId == meuId && a.ImagemCaminho == imagemOrigem)
                    .Select(a => a.ImagemCaminho)
                    .FirstOrDefaultAsync();
            }

            ValidarRegras(anuncio, fotoCopiada == null);

            if (ModelState.IsValid)
            {
                anuncio.EstabelecimentoId = meuId.Value;
                anuncio.Status = StatusAnuncio.Ativo;
                anuncio.DataCadastro = DateTime.Now;
                anuncio.ImagemCaminho = fotoCopiada ?? await SalvarImagem(anuncio.Imagem!);

                _context.Add(anuncio);
                Notificar(meuId, $"Você publicou o anúncio \"{anuncio.Nome}\"");
                await _context.SaveChangesAsync();

                TempData["Sucesso"] = "Anúncio publicado com sucesso!";
                return RedirectToAction(nameof(Create));
            }

            anuncio.ImagemCaminho = fotoCopiada;

            await CarregarLocalRetirada();
            await CarregarHistorico();
            return View(anuncio);
        }

        public IActionResult Edit(int? id)
        {
            return RedirectToAction(nameof(Index), new { id, editar = true });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit([Bind("Id,Nome,Categoria,Quantidade,DataVencimento,QuantidadePorBeneficiario,RegraRetirada,Observacoes,Imagem")] Anuncio form)
        {
            var anuncio = await BuscarMeuAnuncio(form.Id);
            if (anuncio == null) return NotFound();

            ValidarRegras(form, false);

            if (!ModelState.IsValid)
            {
                form.ImagemCaminho = anuncio.ImagemCaminho;
                form.Status = anuncio.Status;

                await CarregarPerfil();
                await CarregarLista();
                await CarregarSuspensos();
                await CarregarInativos();
                await CarregarLocalRetirada();

                ViewBag.Selecionado = form;
                ViewBag.Editando = true;
                ViewBag.Abrir = true;

                return View("Index");
            }

            anuncio.Nome = form.Nome;
            anuncio.Categoria = form.Categoria;
            anuncio.Quantidade = form.Quantidade;
            anuncio.DataVencimento = form.DataVencimento;
            anuncio.QuantidadePorBeneficiario = form.QuantidadePorBeneficiario;
            anuncio.RegraRetirada = form.RegraRetirada;
            anuncio.Observacoes = form.Observacoes;

            if (form.Imagem != null)
                anuncio.ImagemCaminho = await SalvarImagem(form.Imagem);

            Notificar(anuncio.EstabelecimentoId, $"Você editou o anúncio \"{anuncio.Nome}\"");
            await _context.SaveChangesAsync();

            TempData["Sucesso"] = "Anúncio atualizado com sucesso!";
            return RedirectToAction(nameof(Index), new { id = anuncio.Id });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Inativar(int? id)
        {
            var anuncio = await BuscarMeuAnuncio(id);

            if (anuncio != null && anuncio.Status == StatusAnuncio.Ativo)
            {
                anuncio.Status = StatusAnuncio.Inativo;
                Notificar(anuncio.EstabelecimentoId, $"Você inativou o anúncio \"{anuncio.Nome}\"");
                await _context.SaveChangesAsync();

                TempData["Sucesso"] = "Anúncio inativado. Você pode reativá-lo em Inativos.";
            }

            return RedirectToAction(nameof(Index));
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Reativar(int? id)
        {
            var anuncio = await BuscarMeuAnuncio(id);

            if (anuncio != null && anuncio.Status == StatusAnuncio.Inativo)
            {
                if (anuncio.DataVencimento.Date < DateTime.Today)
                {
                    anuncio.Status = StatusAnuncio.Vencido;
                    TempData["Sucesso"] = "O anúncio já venceu e foi movido para a lista.";
                }
                else
                {
                    anuncio.Status = StatusAnuncio.Ativo;
                    TempData["Sucesso"] = "Anúncio reativado.";
                }

                Notificar(anuncio.EstabelecimentoId, $"Você reativou o anúncio \"{anuncio.Nome}\"");
                await _context.SaveChangesAsync();
            }

            return RedirectToAction(nameof(Index));
        }

        public IActionResult Delete(int? id)
        {
            return RedirectToAction(nameof(Index), new { id });
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            var anuncio = await BuscarMeuAnuncio(id);

            if (anuncio != null)
            {
                anuncio.Status = StatusAnuncio.Cancelado;
                Notificar(anuncio.EstabelecimentoId, $"Você excluiu o anúncio \"{anuncio.Nome}\"");
                await _context.SaveChangesAsync();

                TempData["Sucesso"] = "Anúncio excluído.";
            }

            return RedirectToAction(nameof(Index));
        }
    }
}