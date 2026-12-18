using System.Globalization;
using System.Security.Claims;
using AspNetCoreHero.ToastNotification.Abstractions;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Classes;
using PagueZero.Models;
using PagueZero.Web.Models;

namespace PagueZero.Controllers
{
    [AllowAnonymous]
    public class ContaController : Controller
    {
        private const string EsquemaExterno = "Externo";

        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;
        private readonly IConfiguration _config;
        private readonly INotyfService _notyf;

        public ContaController(AppDbContext context, IWebHostEnvironment env, IConfiguration config, INotyfService notyf)
        {
            _context = context;
            _env = env;
            _config = config;
            _notyf = notyf;
        }

        public IActionResult Login()
        {
            return RedirectToAction("Index", "Home");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(LoginViewModel modelo)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";
            string? destino = null;

            if (ModelState.IsValid)
            {
                destino = await AutenticarAsync(modelo);
            }

            if (destino == null)
            {
                if (ModelState.IsValid && ViewData["Erro"] == null)
                {
                    ViewData["Erro"] = "Usuário ou senha incorretos";
                }

                return ajax ? PartialView("_Acesso", modelo) : View(modelo);
            }

            return ajax ? Json(new { success = true, redirectUrl = destino }) : Redirect(destino);
        }

        public async Task<IActionResult> Sair()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Index", "Home");
        }

        public IActionResult GoogleEntrar(string? tipo)
        {
            if (string.IsNullOrEmpty(_config["Google:ClientId"]))
            {
                _notyf.Error("O login com Google ainda não foi configurado.");
                return RedirectToAction("Index", "Home");
            }

            var propriedades = new AuthenticationProperties
            {
                RedirectUri = Url.Action(nameof(GoogleRetorno), "Conta", new { tipo })
            };

            return Challenge(propriedades, GoogleDefaults.AuthenticationScheme);
        }

        public async Task<IActionResult> GoogleRetorno(string? tipo)
        {
            var externo = await HttpContext.AuthenticateAsync(EsquemaExterno);
            var email = externo.Principal?.FindFirstValue(ClaimTypes.Email);

            if (!externo.Succeeded || string.IsNullOrEmpty(email))
            {
                await HttpContext.SignOutAsync(EsquemaExterno);
                _notyf.Error("Não foi possível entrar com o Google.");
                return RedirectToAction("Index", "Home");
            }

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Email == email);

            if (estabelecimento != null)
            {
                await HttpContext.SignOutAsync(EsquemaExterno);

                if (ContaBloqueada(estabelecimento.Banido, estabelecimento.SuspensoAte))
                {
                    _notyf.Error(ViewData["Erro"]?.ToString() ?? "");
                    return RedirectToAction("Index", "Home");
                }

                await Sessao.EntrarEstabelecimentoAsync(HttpContext, estabelecimento);
                return RedirectToAction("Index", "Insights");
            }

            var beneficiario = await _context.Beneficiarios.FirstOrDefaultAsync(b => b.EmailUsuario == email);

            if (beneficiario != null)
            {
                await HttpContext.SignOutAsync(EsquemaExterno);

                if (ContaBloqueada(beneficiario.Banido, beneficiario.SuspensoAte))
                {
                    _notyf.Error(ViewData["Erro"]?.ToString() ?? "");
                    return RedirectToAction("Index", "Home");
                }

                await Sessao.EntrarBeneficiarioAsync(HttpContext, beneficiario);
                return RedirectToAction("Index", "Home");
            }

            return RedirectToAction(nameof(CompletarCadastro), new { tipo });
        }

        public async Task<IActionResult> CompletarCadastro(string? tipo)
        {
            var externo = await HttpContext.AuthenticateAsync(EsquemaExterno);

            if (!externo.Succeeded || externo.Principal == null)
            {
                return RedirectToAction("Index", "Home");
            }

            var modelo = new Estabelecimento
            {
                Perfil = 0,
                NomeEstabelecimento = externo.Principal.FindFirstValue(ClaimTypes.Name)
            };

            return MostrarCompletar(tipo, externo.Principal, modelo, null, null);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> CompletarBeneficiario(string? nomeUsuario)
        {
            var externo = await HttpContext.AuthenticateAsync(EsquemaExterno);

            if (!externo.Succeeded || externo.Principal == null)
            {
                return RedirectToAction("Index", "Home");
            }

            var email = externo.Principal.FindFirstValue(ClaimTypes.Email) ?? "";
            nomeUsuario = nomeUsuario?.Trim();

            if (string.IsNullOrEmpty(nomeUsuario))
            {
                ModelState.AddModelError("nomeUsuario", "Informe o nome de usuário.");
            }
            else if (await _context.Beneficiarios.AnyAsync(b => b.NomeUsuario == nomeUsuario))
            {
                ModelState.AddModelError("nomeUsuario", "Este nome de usuário já está em uso.");
            }

            if (!ModelState.IsValid)
            {
                return MostrarCompletar("beneficiario", externo.Principal, new Estabelecimento(), null, null);
            }

            var beneficiario = new Beneficiario
            {
                NomeCompleto = externo.Principal.FindFirstValue(ClaimTypes.Name) ?? email.Split('@')[0],
                NomeUsuario = nomeUsuario!,
                EmailUsuario = email,
                SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(Guid.NewGuid().ToString()),
                ImagemCaminho = await BaixarFotoAsync(externo.Principal.FindFirstValue("urn:google:picture"), "beneficiarios")
            };

            _context.Add(beneficiario);
            await _context.SaveChangesAsync();

            await HttpContext.SignOutAsync(EsquemaExterno);
            await Sessao.EntrarBeneficiarioAsync(HttpContext, beneficiario);

            _notyf.Success("Conta criada com sucesso!");
            return RedirectToAction("Index", "Home");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> CompletarEstabelecimento(
            [Bind("Perfil,NomeEstabelecimento,CNPJ,Telefone,Cep,Numero,Logradouro,Bairro,Cidade,Estado")] Estabelecimento estabelecimento,
            string? latitudeTexto,
            string? longitudeTexto)
        {
            var externo = await HttpContext.AuthenticateAsync(EsquemaExterno);

            if (!externo.Succeeded || externo.Principal == null)
            {
                return RedirectToAction("Index", "Home");
            }

            foreach (var campo in new[] { "Id", "Email", "Senha", "SenhaConfirmacao", "Imagem" })
            {
                ModelState.Remove(campo);
            }

            double latitude = 0;
            double longitude = 0;

            if (!LerCoordenada(latitudeTexto, 90, out latitude) || !LerCoordenada(longitudeTexto, 180, out longitude))
            {
                ModelState.AddModelError(string.Empty, "Use sua localização ou digite as coordenadas do estabelecimento.");
            }

            if (!ModelState.IsValid)
            {
                return MostrarCompletar("estabelecimento", externo.Principal, estabelecimento, latitudeTexto, longitudeTexto);
            }

            estabelecimento.Email = externo.Principal.FindFirstValue(ClaimTypes.Email);
            estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(Guid.NewGuid().ToString());
            estabelecimento.Latitude = latitude;
            estabelecimento.Longitude = longitude;
            estabelecimento.ImagemCaminho = await BaixarFotoAsync(externo.Principal.FindFirstValue("urn:google:picture"), "estabelecimentos");

            _context.Add(estabelecimento);
            await _context.SaveChangesAsync();

            await HttpContext.SignOutAsync(EsquemaExterno);
            await Sessao.EntrarEstabelecimentoAsync(HttpContext, estabelecimento);

            _notyf.Success("Cadastro efetuado com sucesso!");
            return RedirectToAction("Index", "Insights");
        }

        public async Task<IActionResult> CancelarGoogle()
        {
            await HttpContext.SignOutAsync(EsquemaExterno);
            return RedirectToAction("Index", "Home");
        }

        private IActionResult MostrarCompletar(string? tipo, ClaimsPrincipal google, Estabelecimento modelo, string? latitudeTexto, string? longitudeTexto)
        {
            ViewData["Tipo"] = tipo;
            ViewData["NomeGoogle"] = google.FindFirstValue(ClaimTypes.Name);
            ViewData["EmailGoogle"] = google.FindFirstValue(ClaimTypes.Email);
            ViewData["FotoGoogle"] = google.FindFirstValue("urn:google:picture");
            ViewData["LatitudeTexto"] = latitudeTexto;
            ViewData["LongitudeTexto"] = longitudeTexto;

            return View("CompletarCadastro", modelo);
        }

        private async Task<string?> BaixarFotoAsync(string? endereco, string subpasta)
        {
            if (string.IsNullOrEmpty(endereco)) return null;

            try
            {
                using var cliente = new HttpClient();
                var bytes = await cliente.GetByteArrayAsync(endereco);

                var raiz = _config["PastaUploads"] ?? Path.Combine(_env.WebRootPath, "uploads");
                var pasta = Path.Combine(raiz, subpasta);
                Directory.CreateDirectory(pasta);

                var nome = Guid.NewGuid() + ".jpg";
                await System.IO.File.WriteAllBytesAsync(Path.Combine(pasta, nome), bytes);

                return "/uploads/" + subpasta + "/" + nome;
            }
            catch (Exception)
            {
                return null;
            }
        }

        private static bool LerCoordenada(string? texto, double limite, out double valor)
        {
            valor = 0;

            if (string.IsNullOrWhiteSpace(texto)) return false;

            var normal = texto.Trim().Replace(',', '.');

            return double.TryParse(normal, NumberStyles.Float, CultureInfo.InvariantCulture, out valor)
                && Math.Abs(valor) <= limite;
        }

        private bool ContaBloqueada(bool banido, DateTime? suspensoAte)
        {
            if (banido)
            {
                ViewData["Erro"] = "Esta conta foi banida permanentemente.";
                return true;
            }

            if (suspensoAte != null && suspensoAte > DateTime.Now)
            {
                ViewData["Erro"] = $"Esta conta está suspensa até {suspensoAte:dd/MM/yyyy HH:mm}.";
                return true;
            }

            return false;
        }

        private async Task<string?> AutenticarAsync(LoginViewModel modelo)
        {
            var identificador = modelo.Identificador.Trim();

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(e => e.Email == identificador || e.CNPJ == identificador);

            if (estabelecimento != null && SenhaConfere(modelo.Senha, estabelecimento.Senha))
            {
                if (ContaBloqueada(estabelecimento.Banido, estabelecimento.SuspensoAte))
                {
                    return null;
                }

                await Sessao.EntrarEstabelecimentoAsync(HttpContext, estabelecimento);

                return Url.Action("Index", "Insights");
            }

            var beneficiario = await _context.Beneficiarios
                .FirstOrDefaultAsync(b => b.EmailUsuario == identificador || b.NomeUsuario == identificador);

            if (beneficiario != null && SenhaConfere(modelo.Senha, beneficiario.SenhalUsuario))
            {
                if (ContaBloqueada(beneficiario.Banido, beneficiario.SuspensoAte))
                {
                    return null;
                }

                await Sessao.EntrarBeneficiarioAsync(HttpContext, beneficiario);

                return Url.Action("Index", "Home");
            }

            return null;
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
    }
}