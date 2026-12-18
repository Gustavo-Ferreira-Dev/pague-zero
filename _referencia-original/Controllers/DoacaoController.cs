using AspNetCoreHero.ToastNotification.Abstractions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class DoacaoController : Controller
    {
        private readonly AppDbContext _context;
        private readonly INotyfService _notyf;

        public DoacaoController(AppDbContext context, INotyfService notyf)
        {
            _context = context;
            _notyf = notyf;
        }

        public async Task<IActionResult> Index(string? codigo, string? comprovante)
        {
            var idLogado = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (!string.IsNullOrWhiteSpace(comprovante))
            {
                var lista = comprovante
                    .Split(',', StringSplitOptions.RemoveEmptyEntries)
                    .Select(s => int.TryParse(s, out var n) ? n : 0)
                    .Where(n => n > 0)
                    .ToList();

                var resgatados = await _context.CarrinhoItens
                    .Include(i => i.Anuncio).ThenInclude(a => a!.Estabelecimento)
                    .Include(i => i.Carrinho).ThenInclude(c => c!.Beneficiario)
                    .Where(i => lista.Contains(i.Id)
                             && i.Status == StatusProduto.Resgatado
                             && i.Anuncio!.EstabelecimentoId == idLogado)
                    .ToListAsync();

                if (resgatados.Count > 0)
                    ViewBag.Comprovante = resgatados;
            }
            else if (!string.IsNullOrWhiteSpace(codigo))
            {
                codigo = codigo.Trim().ToUpper();
                var (itens, erro) = await BuscarItensAsync(codigo);

                if (erro != null)
                {
                    ViewBag.Erro = erro;
                }
                else
                {
                    ViewBag.Codigo = codigo;
                    ViewBag.Itens = itens;
                    ViewBag.Beneficiario = itens[0].Carrinho!.Beneficiario?.NomeCompleto;
                }
            }

            ViewBag.Historico = await _context.CarrinhoItens
                .Include(i => i.Anuncio)
                .Include(i => i.Carrinho).ThenInclude(c => c!.Beneficiario)
                .Where(i => i.Status == StatusProduto.Resgatado
                         && i.Anuncio!.EstabelecimentoId == idLogado)
                .OrderByDescending(i => i.DataResgatado)
                .Take(100)
                .ToListAsync();

            return View();
        }

        [HttpGet]
        public IActionResult Confirmar()
        {
            return RedirectToAction(nameof(Index));
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Confirmar(string? codigo, int[]? ids)
        {
            codigo = codigo?.Trim().ToUpper();
            var (itens, erro) = await BuscarItensAsync(codigo);

            if (erro != null)
            {
                TempData["Erro"] = erro;
                return RedirectToAction(nameof(Index));
            }

            var escolhidos = itens.Where(i => ids != null && ids.Contains(i.Id)).ToList();

            if (escolhidos.Count == 0)
            {
                TempData["Erro"] = "Selecione pelo menos um produto para doar.";
                return RedirectToAction(nameof(Index), new { codigo });
            }

            var agora = DateTime.Now;
            var estabelecimentoId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var beneficiarioId = escolhidos[0].Carrinho!.BeneficiarioId;
            var nomeBeneficiario = escolhidos[0].Carrinho!.Beneficiario?.NomeCompleto ?? "o beneficiário";

            foreach (var item in escolhidos)
            {
                item.Status = StatusProduto.Resgatado;
                item.DataResgatado = agora;
                item.Anuncio.Quantidade -= 1;

                if (item.Anuncio.Quantidade < item.Anuncio.QuantidadePorBeneficiario)
                    item.Anuncio.QuantidadePorBeneficiario = item.Anuncio.Quantidade;

                if (item.Anuncio.Quantidade <= 0)
                {
                    item.Anuncio.Quantidade = 0;
                    item.Anuncio.Status = StatusAnuncio.Doado;
                    item.Anuncio.DataDoacao = agora;
                }

                _context.Notificacoes.Add(new Notificacao
                {
                    BeneficiarioId = beneficiarioId,
                    Titulo = $"Sua doação de \"{item.Anuncio!.Nome}\" foi confirmada!",
                    Categoria = "Doação",
                    TipoDestino = "Doacao",
                    IdReferencia = item.Id,
                    DataNotificacao = agora
                });

                _context.Notificacoes.Add(new Notificacao
                {
                    BeneficiarioId = beneficiarioId,
                    Titulo = $"Que tal avaliar o estabelecimento pela doação de \"{item.Anuncio.Nome}\"?",
                    Texto = "Toque aqui para avaliar.",
                    Categoria = "Doação",
                    TipoDestino = "Doacao",
                    IdReferencia = item.Id,
                    DataNotificacao = agora
                });

                _context.Notificacoes.Add(new Notificacao
                {
                    EstabelecimentoId = estabelecimentoId,
                    Titulo = $"Você doou \"{item.Anuncio.Nome}\" para {nomeBeneficiario}",
                    Categoria = "Doação",
                    DataNotificacao = agora
                });
            }

            await _context.SaveChangesAsync();

            return RedirectToAction(nameof(Index), new { comprovante = string.Join(",", escolhidos.Select(i => i.Id)) });
        }

        private async Task<(List<CarrinhoItem> Itens, string? Erro)> BuscarItensAsync(string? codigo)
        {
            if (string.IsNullOrEmpty(codigo) || codigo.Length != 8)
                return (new List<CarrinhoItem>(), "Informe o código de 8 caracteres do carrinho.");

            if (!await _context.Carrinhos.AnyAsync(c => c.Codigo == codigo))
                return (new List<CarrinhoItem>(), "Código não encontrado.");

            var estabelecimentoId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var hoje = DateTime.Today;

            var itens = await _context.CarrinhoItens
                .Include(i => i.Anuncio)
                .Include(i => i.Carrinho).ThenInclude(c => c!.Beneficiario)
                .Where(i => i.Carrinho!.Codigo == codigo
                         && i.Status == StatusProduto.Selecionado
                         && i.Anuncio!.EstabelecimentoId == estabelecimentoId
                         && i.Anuncio.DataVencimento >= hoje)
                .ToListAsync();

            if (itens.Count == 0)
                return (itens, "Esse carrinho não tem produtos do seu estabelecimento disponíveis para retirada.");

            return (itens, null);
        }
    }
}