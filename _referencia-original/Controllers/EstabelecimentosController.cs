using System.Globalization;
using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using PagueZero.Models;
using PagueZero.Web.Models;
using AspNetCoreHero.ToastNotification.Abstractions;

namespace PagueZero.Controllers
{
    public class EstabelecimentosController : Controller
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;
        private readonly IConfiguration _config;
        private readonly INotyfService _notyf;

        public EstabelecimentosController(AppDbContext context, IWebHostEnvironment env, IConfiguration config, INotyfService notyf)
        {
            _context = context;
            _env = env;
            _config = config;
            _notyf = notyf;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _context.Estabelecimentos.ToListAsync());
        }

        [AllowAnonymous]
        public IActionResult AccessDenied()
        {
            return View();
        }

        [AllowAnonymous]
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> Login(Estabelecimento estabelecimento)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

            var dados = string.IsNullOrWhiteSpace(estabelecimento.Email)
                ? null
                : await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Email == estabelecimento.Email);

            if (dados == null || !SenhaConfere(estabelecimento.Senha, dados.Senha))
            {
                ViewBag.Message = "Usuário ou senha incorretos";
                if (ajax) return PartialView("Login", estabelecimento);
                return View(estabelecimento);
            }

            if (dados.SuspensoAte != null && dados.SuspensoAte > DateTime.Now)
            {
                ViewBag.Message = "Conta suspensa por denúncias até " + dados.SuspensoAte.Value.ToString("dd/MM/yyyy HH:mm");
                if (ajax) return PartialView("Login", estabelecimento);
                return View(estabelecimento);
            }

            await HistoricosController.LimparAsync(_context, dados);
            await EntrarAsync(dados);

            var destino = Url.Action("Index", "Insights")!;
            if (ajax) return Json(new { success = true, redirectUrl = destino });
            return Redirect(destino);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync();
            return RedirectToAction("Index", "Home");
        }

        [Authorize(Roles = "Estabelecimento")]
        public async Task<IActionResult> Ajustes()
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction(nameof(Login));
            return View(atual);
        }

        [HttpPost]
        [Authorize(Roles = "Estabelecimento")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Ajustes(Estabelecimento modelo, string? senhaAtual, string? latitudeTexto, string? longitudeTexto)
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction(nameof(Login));

            foreach (var campo in new[] { "Id", "Perfil", "CNPJ", "Senha", "SenhaConfirmacao" })
            {
                ModelState.Remove(campo);
            }

            modelo.CNPJ = atual.CNPJ;

            if (!SenhaConfere(senhaAtual, atual.Senha))
            {
                ModelState.AddModelError(string.Empty, "A senha atual está incorreta.");
            }

            if (await _context.Estabelecimentos.AnyAsync(e => e.Email == modelo.Email && e.Id != atual.Id))
            {
                ModelState.AddModelError(nameof(Estabelecimento.Email), "Este e-mail já está em uso.");
            }

            ValidarImagem(modelo.Imagem);
            ValidarLocalizacao(modelo, latitudeTexto, longitudeTexto, false);

            if (!ModelState.IsValid)
            {
                modelo.Perfil ??= atual.Perfil;
                modelo.ImagemCaminho = atual.ImagemCaminho;
                modelo.PrazoNotificacoes = atual.PrazoNotificacoes;
                modelo.PrazoHistoricos = atual.PrazoHistoricos;
                modelo.ResumosAutomaticos = atual.ResumosAutomaticos;
                modelo.Latitude ??= atual.Latitude;
                modelo.Longitude ??= atual.Longitude;
                ViewData["LatitudeTexto"] = string.IsNullOrWhiteSpace(latitudeTexto) ? null : latitudeTexto;
                ViewData["LongitudeTexto"] = string.IsNullOrWhiteSpace(longitudeTexto) ? null : longitudeTexto;
                return View(modelo);
            }

            if (modelo.Perfil.HasValue)
            {
                atual.Perfil = modelo.Perfil;
            }

            atual.NomeEstabelecimento = modelo.NomeEstabelecimento;
            atual.Email = modelo.Email;
            atual.Telefone = modelo.Telefone;
            atual.Cep = modelo.Cep;
            atual.Numero = modelo.Numero;
            atual.Logradouro = modelo.Logradouro;
            atual.Bairro = modelo.Bairro;
            atual.Cidade = modelo.Cidade;
            atual.Estado = modelo.Estado;
            if (modelo.Latitude.HasValue && modelo.Longitude.HasValue)
            {
                atual.Latitude = modelo.Latitude;
                atual.Longitude = modelo.Longitude;
            }
            if (modelo.Imagem != null) atual.ImagemCaminho = await SalvarImagem(modelo.Imagem);

            Notificar(atual.Id, "Os dados do seu perfil foram atualizados", "Perfil");

            await _context.SaveChangesAsync();
            await EntrarAsync(atual);

            TempData["Sucesso"] = "Perfil atualizado com sucesso.";
            return RedirectToAction(nameof(Ajustes));
        }

        [HttpPost]
        [Authorize(Roles = "Estabelecimento")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SalvarSenha(string? senhaAtual, string? novaSenha)
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction(nameof(Login));

            if (!SenhaConfere(senhaAtual, atual.Senha))
            {
                TempData["Erro"] = "A senha atual está incorreta.";
                return RedirectToAction(nameof(Ajustes), null, "seguranca");
            }

            if (string.IsNullOrEmpty(novaSenha) || novaSenha.Length < 6)
            {
                TempData["Erro"] = "A nova senha deve ter ao menos 6 caracteres.";
                return RedirectToAction(nameof(Ajustes), null, "seguranca");
            }

            atual.Senha = BCrypt.Net.BCrypt.HashPassword(novaSenha);
            Notificar(atual.Id, "Sua senha foi alterada", "Segurança");
            await _context.SaveChangesAsync();

            TempData["Sucesso"] = "Senha alterada com sucesso.";
            return RedirectToAction(nameof(Ajustes), null, "seguranca");
        }

        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(m => m.Id == id);

            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        public async Task<IActionResult> Perfil(int? id)
        {
            Estabelecimento? estabelecimento;

            if (id == null)
            {
                if (!User.IsInRole("Estabelecimento"))
                    return NotFound();
                else
                    estabelecimento = await ObterLogadoAsync();
            }

            else
            {
                estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);
            }

            if (estabelecimento == null) return NotFound();

            var ehProprio = User.IsInRole("Estabelecimento") && User.FindFirstValue(ClaimTypes.NameIdentifier) == estabelecimento.Id?.ToString();

            if (estabelecimento.SuspensoAte > DateTime.Now && !ehProprio) return NotFound();

            var hoje = DateTime.Today;

            ViewData["Anuncios"] = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == estabelecimento.Id && a.Status == StatusAnuncio.Ativo && a.DataVencimento >= hoje)
                .OrderBy(a => a!.DataVencimento)
                .ToListAsync();

            ViewData["BannerUrl"] = estabelecimento.ImagemCaminho;

            var avaliacoes = await _context.Avaliacoes
                    .Where(a => a.EstabelecimentoId == estabelecimento.Id)
                    .Include(a => a.Beneficiario)
                    .AsNoTracking()
                    .ToListAsync();

            ViewData["NotaMedia"] = avaliacoes.Count == 0 ? null : avaliacoes.Average(a => a.Nota);

            ViewData["TotalAvaliacoes"] = avaliacoes.Count;

            ViewData["DistribuicaoNotas"] = Enumerable.Range(1, 5).Select(n => avaliacoes.Count(a => a.Nota == n)).ToArray();

            return View(estabelecimento);
        }

        [AllowAnonymous]
        public IActionResult Create()
        {

            return View();
        }

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Telefone,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao, Imagem")] Estabelecimento estabelecimento, string? latitudeTexto, string? longitudeTexto)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

            ValidarImagem(estabelecimento.Imagem);
            ValidarLocalizacao(estabelecimento, latitudeTexto, longitudeTexto, true);

            if (ModelState.IsValid)
            {
                estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);

                if (!string.IsNullOrEmpty(estabelecimento.SenhaConfirmacao))
                {
                    estabelecimento.SenhaConfirmacao = BCrypt.Net.BCrypt.HashPassword(estabelecimento.SenhaConfirmacao);
                }

                if (estabelecimento.Imagem != null)
                {
                    estabelecimento.ImagemCaminho = await SalvarImagem(estabelecimento.Imagem);
                }

                _context.Add(estabelecimento);
                await _context.SaveChangesAsync();

                await EntrarAsync(estabelecimento);

                _notyf.Success("Cadastro efetuado com sucesso!");

                var destino = Url.Action("Index", "Insights")!;

                if (ajax)
                {
                    return Json(new
                    {
                        success = true,
                        message = "Cadastro efetuado com sucesso!",
                        redirectUrl = destino
                    });
                }

                return Redirect(destino);
            }

            ViewData["LatitudeTexto"] = string.IsNullOrWhiteSpace(latitudeTexto) ? null : latitudeTexto;
            ViewData["LongitudeTexto"] = string.IsNullOrWhiteSpace(longitudeTexto) ? null : longitudeTexto;

            if (ajax)
            {
                return PartialView("Create", estabelecimento);
            }

            return View(estabelecimento);
        }

        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos.FindAsync(id);


            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int? id, [Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Telefone,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao, Imagem")] Estabelecimento estabelecimento)
        {
            if (id != estabelecimento.Id)
            {
                return NotFound();
            }

            ValidarImagem(estabelecimento.Imagem);

            var imagemAtual = await _context.Estabelecimentos
             .Where(e => e.Id == id)
             .Select(e => e.ImagemCaminho)
             .FirstOrDefaultAsync();

            estabelecimento.ImagemCaminho = imagemAtual;

            if (ModelState.IsValid)
            {
                try
                {
                    estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);

                    if (!string.IsNullOrEmpty(estabelecimento.SenhaConfirmacao))
                    {
                        estabelecimento.SenhaConfirmacao = BCrypt.Net.BCrypt.HashPassword(estabelecimento.SenhaConfirmacao);
                    }
                    if (estabelecimento.Imagem != null)
                    {
                        estabelecimento.ImagemCaminho = await SalvarImagem(estabelecimento.Imagem);
                    }
                    _context.Update(estabelecimento);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!EstabelecimentoExists(estabelecimento.Id))
                    {
                        return NotFound();
                    }

                    throw;
                }

                return RedirectToAction(nameof(Index));
            }

            return View(estabelecimento);
        }

        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(m => m.Id == id);

            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        [HttpPost, ActionName("Delete")]
        [Authorize(Roles = "Estabelecimento")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(string? senhaAtual, string? codigoMestre)
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction("Login", "Estabelecimentos");

            if (!SenhaConfere(senhaAtual, atual.Senha))
            {
                TempData["Erro"] = "A senha atual está incorreta.";
                return RedirectToAction(nameof(Ajustes), null, "seguranca");
            }

            if (!string.IsNullOrEmpty(atual.CodigoMestreHash))
            {
                var informado = (codigoMestre ?? "").Replace("-", "").Replace(" ", "").Trim().ToUpperInvariant();

                if (!SenhaConfere(informado, atual.CodigoMestreHash))
                {
                    TempData["Erro"] = "O código mestre está incorreto.";
                    return RedirectToAction(nameof(Ajustes), null, "seguranca");
                }
            }

            var id = atual.Id;

            var avaliacoes = await _context.Avaliacoes.Where(a => a.EstabelecimentoId == id).ToListAsync();
            var idsAvaliacoes = avaliacoes.Select(a => a.Id).ToList();

            _context.ReacoesAvaliacao.RemoveRange(await _context.ReacoesAvaliacao.Where(r => idsAvaliacoes.Contains(r.AvaliacaoId)).ToListAsync());
            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario.Where(d => idsAvaliacoes.Contains(d.AvaliacaoId)).ToListAsync());
            _context.Avaliacoes.RemoveRange(avaliacoes);
            _context.DenunciasEstabelecimento.RemoveRange(await _context.DenunciasEstabelecimento.Where(d => d.EstabelecimentoId == id).ToListAsync());
            _context.ComentariosRemovidos.RemoveRange(await _context.ComentariosRemovidos.Where(c => c.EstabelecimentoId == id).ToListAsync());
            _context.Notificacoes.RemoveRange(await _context.Notificacoes.Where(n => n.EstabelecimentoId == id).ToListAsync());
            _context.Notas.RemoveRange(await _context.Notas.Where(n => n.EstabelecimentoId == id).ToListAsync());
            _context.VisitasPerfil.RemoveRange(await _context.VisitasPerfil.Where(v => v.EstabelecimentoId == id).ToListAsync());
            _context.Estabelecimentos.Remove(atual);

            await _context.SaveChangesAsync();
            await HttpContext.SignOutAsync();

            _notyf.Error("Sua conta foi excluída com sucesso.");

            return RedirectToAction("Index", "Home");
        }

        private void Notificar(int? estabelecimentoId, string titulo, string categoria)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = estabelecimentoId,
                Titulo = titulo,
                Categoria = categoria,
                DataNotificacao = DateTime.Now
            });
        }

        private void ValidarImagem(IFormFile? imagem)
        {
            if (imagem == null) return;

            var ext = Path.GetExtension(imagem.FileName).ToLowerInvariant();

            if (ext != ".png" && ext != ".jpg" && ext != ".jpeg")
                ModelState.AddModelError(nameof(Estabelecimento.Imagem), "A imagem deve ser PNG ou JPG.");
            else if (imagem.Length > 2 * 1024 * 1024)
                ModelState.AddModelError(nameof(Estabelecimento.Imagem), "A imagem deve ter no máximo 2 MB.");
        }

        private void ValidarLocalizacao(Estabelecimento modelo, string? latitudeTexto, string? longitudeTexto, bool obrigatoria)
        {
            var latitudeVazia = string.IsNullOrWhiteSpace(latitudeTexto);
            var longitudeVazia = string.IsNullOrWhiteSpace(longitudeTexto);

            if (latitudeVazia && longitudeVazia)
            {
                if (obrigatoria)
                    ModelState.AddModelError(string.Empty, "Use sua localização ou digite as coordenadas do estabelecimento.");

                return;
            }

            if (LerCoordenada(latitudeTexto, 90, out var latitude) && LerCoordenada(longitudeTexto, 180, out var longitude))
            {
                modelo.Latitude = latitude;
                modelo.Longitude = longitude;
                return;
            }

            ModelState.AddModelError(string.Empty, "Coordenadas inválidas. Use números como -19.916700.");
        }

        private static bool LerCoordenada(string? texto, double limite, out double valor)
        {
            valor = 0;

            if (string.IsNullOrWhiteSpace(texto)) return false;

            var normal = texto.Trim().Replace(',', '.');

            return double.TryParse(normal, NumberStyles.Float, CultureInfo.InvariantCulture, out valor)
                && Math.Abs(valor) <= limite;
        }

        private async Task<string> SalvarImagem(IFormFile arquivo)
        {
            var raiz = _config["PastaUploads"] ?? Path.Combine(_env.WebRootPath, "uploads");
            var pasta = Path.Combine(raiz, "estabelecimentos");
            Directory.CreateDirectory(pasta);

            var nome = Guid.NewGuid() + Path.GetExtension(arquivo.FileName).ToLowerInvariant();

            using var stream = new FileStream(Path.Combine(pasta, nome), FileMode.Create);
            await arquivo.CopyToAsync(stream);

            return "/uploads/estabelecimentos/" + nome;
        }

        private bool EstabelecimentoExists(int? id)
        {
            return _context.Estabelecimentos.Any(e => e.Id == id);
        }

        private async Task<Estabelecimento?> ObterLogadoAsync()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return null;
            return await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);
        }

        private static bool SenhaConfere(string? informada, string? armazenada)
        {
            if (string.IsNullOrEmpty(informada) || string.IsNullOrEmpty(armazenada)) return false;

            try
            {
                return BCrypt.Net.BCrypt.Verify(informada, armazenada);
            }
            catch (Exception)
            {
                return false;
            }
        }

        private async Task EntrarAsync(Estabelecimento dados)
        {
            var claims = new List<Claim>
            {
                new(ClaimTypes.Name, dados.NomeEstabelecimento ?? ""),
                new(ClaimTypes.NameIdentifier, dados.Id?.ToString() ?? ""),
                new(ClaimTypes.Role, dados.Perfil?.ToString() ?? ""),
                new(ClaimTypes.Role, "Estabelecimento")
            };

            var identidade = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

            var propriedades = new AuthenticationProperties
            {
                AllowRefresh = true,
                IsPersistent = true,
                ExpiresUtc = DateTimeOffset.UtcNow.AddHours(8)
            };

            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(identidade),
                propriedades);
        }
    }
}