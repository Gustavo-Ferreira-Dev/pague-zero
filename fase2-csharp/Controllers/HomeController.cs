using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Classes;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Diagnostics;
using System.Globalization;

namespace PagueZero.Controllers
{
    public class HomeController : Controller
    {
        private readonly AppDbContext _context;

        public HomeController(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index(
            string? buscaNomeProduto,
            string? categoriaProduto,
            string? buscaEstabelecimento,
            Global.Perfil? categoriaEstabelecimento,
            string? localizacao,
            bool? vencimentoDistante,
            RegraRetiradaAnuncio? regraRetirada,
            double? latitude,
            double? longitude)
        {
            if (User.IsInRole("Estabelecimento"))
            {
                return RedirectToAction("Index", "Insights");
            }

            var hoje = DateTime.Today;
            var agora = DateTime.Now;

            var comPosicao = latitude.HasValue && longitude.HasValue
                && Math.Abs(latitude.Value) <= 90
                && Math.Abs(longitude.Value) <= 180;

            if (!categoriaEstabelecimento.HasValue)
            {
                categoriaEstabelecimento = Global.Perfil.Mercado;
            }

            IQueryable<Anuncio> query = _context.Anuncios
                .Include(a => a.Estabelecimento)
                .Where(a => a.Status == StatusAnuncio.Ativo && a.Quantidade > 0 && a.DataVencimento >= hoje)
                .Where(a => a.Estabelecimento == null || a.Estabelecimento.SuspensoAte == null || a.Estabelecimento.SuspensoAte <= agora);

            if (!string.IsNullOrWhiteSpace(buscaNomeProduto))
            {
                query = query.Where(a => a.Nome.Contains(buscaNomeProduto));
            }

            if (!string.IsNullOrWhiteSpace(categoriaProduto))
            {
                query = query.Where(a => a.Categoria == categoriaProduto);
            }

            if (!string.IsNullOrWhiteSpace(buscaEstabelecimento))
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    a.Estabelecimento.NomeEstabelecimento.Contains(buscaEstabelecimento));
            }

            query = query.Where(a => a.Estabelecimento != null);

            if (regraRetirada.HasValue)
            {
                query = regraRetirada.Value == RegraRetiradaAnuncio.Nenhuma
                    ? query.Where(a => a.RegraRetirada == RegraRetiradaAnuncio.Nenhuma)
                    : query.Where(a => (a.RegraRetirada & regraRetirada.Value) == regraRetirada.Value);
            }

            var queryBase = query;

            if (!string.IsNullOrWhiteSpace(localizacao))
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    (a.Estabelecimento.Cidade.Contains(localizacao) ||
                     a.Estabelecimento.Bairro.Contains(localizacao) ||
                     a.Estabelecimento.Logradouro.Contains(localizacao)));
            }

            IOrderedQueryable<Anuncio> Ordenar(IQueryable<Anuncio> origem)
            {
                if (vencimentoDistante.HasValue && vencimentoDistante.Value)
                {
                    return origem.OrderByDescending(a => a.DataVencimento).ThenBy(a => a.Id);
                }

                return origem.OrderBy(a => a.DataVencimento).ThenBy(a => a.Id);
            }

            var anuncios = await Ordenar(query)
                .AsNoTracking()
                .ToListAsync();

            var semNaRegiao = false;

            if (anuncios.Count == 0 && comPosicao && !string.IsNullOrWhiteSpace(localizacao))
            {
                anuncios = await Ordenar(queryBase)
                    .AsNoTracking()
                    .ToListAsync();

                semNaRegiao = anuncios.Count > 0;
            }

            if (comPosicao && !(vencimentoDistante ?? false))
            {
                anuncios = anuncios
                    .OrderBy(a => Distancia(latitude!.Value, longitude!.Value, a.Estabelecimento))
                    .ThenBy(a => a.DataVencimento)
                    .ThenBy(a => a.Id)
                    .ToList();
            }

            var estabelecimentos = new List<Estabelecimento>();

            if (!string.IsNullOrWhiteSpace(buscaNomeProduto))
            {
                var queryEstabelecimentos = _context.Estabelecimentos
                    .Where(e => e.NomeEstabelecimento != null && e.NomeEstabelecimento.Contains(buscaNomeProduto))
                    .Where(e => e.SuspensoAte == null || e.SuspensoAte <= agora);

                if (categoriaEstabelecimento.HasValue)
                {
                    queryEstabelecimentos = queryEstabelecimentos.Where(e => e.Perfil == categoriaEstabelecimento.Value);
                }

                estabelecimentos = await queryEstabelecimentos.AsNoTracking().ToListAsync();
            }

            ViewBag.CategoriasProdutos = await _context.Anuncios
                .Where(a => !string.IsNullOrEmpty(a.Categoria))
                .Select(a => a.Categoria)
                .Distinct()
                .ToListAsync();

            ViewBag.Parceiros = await _context.Estabelecimentos
                .Where(e => e.ImagemCaminho != null && e.ImagemCaminho != "")
                .Where(e => e.SuspensoAte == null || e.SuspensoAte <= agora)
                .OrderBy(e => e.Id)
                .AsNoTracking()
                .ToListAsync();

            ViewBag.Estabelecimentos = estabelecimentos;
            ViewBag.BuscaNomeProduto = buscaNomeProduto;
            ViewBag.CategoriaProduto = categoriaProduto;
            ViewBag.BuscaEstabelecimento = buscaEstabelecimento;
            ViewBag.CategoriaEstabelecimento = categoriaEstabelecimento;
            ViewBag.Localizacao = localizacao;
            ViewBag.VencimentoDistante = vencimentoDistante ?? false;
            ViewBag.RegraRetirada = regraRetirada;
            ViewBag.TemPosicao = comPosicao;
            ViewBag.Latitude = comPosicao ? latitude!.Value.ToString("0.000000", CultureInfo.InvariantCulture) : "";
            ViewBag.Longitude = comPosicao ? longitude!.Value.ToString("0.000000", CultureInfo.InvariantCulture) : "";
            ViewBag.SemNaRegiao = semNaRegiao;

            var homeViewModel = new HomeViewModel
            {
                Destaques = anuncios.Take(10).ToList(),
                Anuncios = anuncios.Skip(10).ToList()
            };

            return View(homeViewModel);
        }

        public IActionResult Privacy()
        {
            return View();
        }

        public IActionResult Termos()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }

        private static double Distancia(double latitude, double longitude, Estabelecimento? loja)
        {
            if (loja == null || !loja.Latitude.HasValue || !loja.Longitude.HasValue)
            {
                return double.MaxValue;
            }

            const double raioTerra = 6371;

            var difLatitude = ParaRadianos(loja.Latitude.Value - latitude);
            var difLongitude = ParaRadianos(loja.Longitude.Value - longitude);

            var a = Math.Sin(difLatitude / 2) * Math.Sin(difLatitude / 2)
                + Math.Cos(ParaRadianos(latitude)) * Math.Cos(ParaRadianos(loja.Latitude.Value))
                * Math.Sin(difLongitude / 2) * Math.Sin(difLongitude / 2);

            return raioTerra * 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
        }

        private static double ParaRadianos(double graus)
        {
            return graus * Math.PI / 180;
        }
    }
}