using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Net;
using System.Security.Claims;
using System.Text;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class InsightsController : Controller
    {
        private readonly AppDbContext _context;

        public InsightsController(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index(string aba = "doacoes", string periodo = "7d")
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(valor, out var meuId)) return Challenge();

            if (aba != "anuncios" && aba != "acessos" && aba != "avaliacoes")
                aba = "doacoes";

            if (periodo != "24h" && periodo != "1m" && periodo != "1a")
                periodo = "7d";

            var agora = DateTime.Now;
            List<DateTime> datas;

            if (aba == "anuncios")
            {
                datas = await _context.Anuncios
                    .Where(a => a.EstabelecimentoId == meuId)
                    .Select(a => (DateTime)a.DataCadastro)
                    .ToListAsync();
            }
            else if (aba == "acessos")
            {
                datas = await _context.VisitasPerfil
                    .Where(v => v.EstabelecimentoId == meuId)
                    .Select(v => v.Data)
                    .ToListAsync();
            }
            else if (aba == "avaliacoes")
            {
                var avaliacoes = await _context.Avaliacoes
                    .Where(a => a.EstabelecimentoId == meuId)
                    .Include(a => a.Beneficiario)
                    .Include(a => a.Reacoes)
                    .AsNoTracking()
                    .OrderByDescending(a => a.DataAvaliacao)
                    .ToListAsync();

                var distribuicao = new int[5];
                foreach (var a in avaliacoes)
                    distribuicao[a.Nota - 1]++;

                ViewBag.NotaMedia = avaliacoes.Count == 0 ? 0d : avaliacoes.Average(a => a.Nota);
                ViewBag.TotalAvaliacoes = avaliacoes.Count;
                ViewBag.Distribuicao = distribuicao;
                ViewBag.Comentarios = avaliacoes.Where(a => !string.IsNullOrWhiteSpace(a.Comentario)).ToList();

                datas = avaliacoes.Select(a => a.DataAvaliacao).ToList();
            }
            else
            {
                datas = await _context.CarrinhoItens
                    .Where(i => i.Status == StatusProduto.Resgatado
                             && i.DataResgatado != null
                             && i.Anuncio!.EstabelecimentoId == meuId)
                    .Select(i => i.DataResgatado!.Value)
                    .ToListAsync();
            }

            var nome = aba == "anuncios" ? "Anúncios"
                     : aba == "acessos" ? "Acessos ao perfil"
                     : aba == "avaliacoes" ? "Avaliações"
                     : "Doações";

            int Conta(DateTime de, DateTime ate) => datas.Count(d => d >= de && d < ate);
            string Tendencia(int atual, int anterior) =>
                atual > anterior ? "up" : atual < anterior ? "down" : "igual";

            var cartoes = new List<(string Periodo, string Titulo, int Atual, string Tendencia)>();
            void AddCartao(string p, string titulo, DateTime inicioAtual, DateTime inicioAnterior)
            {
                int atual = Conta(inicioAtual, agora.AddMinutes(1));
                int anterior = Conta(inicioAnterior, inicioAtual);
                cartoes.Add((p, titulo, atual, Tendencia(atual, anterior)));
            }

            AddCartao("24h", nome + " nas últimas 24 horas", agora.AddHours(-24), agora.AddHours(-48));
            AddCartao("7d", nome + " nos últimos 7 dias", agora.AddDays(-7), agora.AddDays(-14));
            AddCartao("1m", nome + " no último mês", agora.AddMonths(-1), agora.AddMonths(-2));
            AddCartao("1a", nome + " no último ano", agora.AddYears(-1), agora.AddYears(-2));

            var rotulos = new List<string>();
            var valores = new List<int>();

            if (periodo == "24h")
            {
                var horaAtual = new DateTime(agora.Year, agora.Month, agora.Day, agora.Hour, 0, 0);
                for (int i = 23; i >= 0; i--)
                {
                    var h = horaAtual.AddHours(-i);
                    rotulos.Add(h.ToString("HH:00"));
                    valores.Add(Conta(h, h.AddHours(1)));
                }
            }
            else if (periodo == "1a")
            {
                var mesAtual = new DateTime(agora.Year, agora.Month, 1);
                for (int i = 11; i >= 0; i--)
                {
                    var m = mesAtual.AddMonths(-i);
                    rotulos.Add(m.ToString("MM/yyyy"));
                    valores.Add(Conta(m, m.AddMonths(1)));
                }
            }
            else
            {
                int dias = periodo == "1m" ? 30 : 7;
                for (int i = dias; i >= 0; i--)
                {
                    var d = agora.Date.AddDays(-i);
                    rotulos.Add(d.ToString("dd/MM"));
                    valores.Add(Conta(d, d.AddDays(1)));
                }
            }

            ViewBag.Aba = aba;
            ViewBag.NomeAba = nome;
            ViewBag.Periodo = periodo;
            ViewBag.Rotulos = rotulos;
            ViewBag.Valores = valores;
            ViewBag.Cartoes = cartoes;

            return View();
        }

        [HttpPost]
        public async Task<IActionResult> GerarRelatorio(string periodo = "7d")
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(valor, out var meuId)) return Challenge();

            if (periodo != "24h" && periodo != "1m" && periodo != "1a")
                periodo = "7d";

            var agora = DateTime.Now;

            var anuncios = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .AsNoTracking()
                .ToListAsync();

            var notificacoes = await _context.Notificacoes
                .Where(n => n.EstabelecimentoId == meuId && n.Categoria == "Doação")
                .AsNoTracking()
                .ToListAsync();

            DateTime inicio;

            if (periodo == "24h")
            {
                inicio = agora.AddHours(-24);
            }
            else if (periodo == "1a")
            {
                inicio = agora.AddYears(-1);
            }
            else
            {
                int dias = periodo == "1m" ? 30 : 7;
                inicio = agora.Date.AddDays(-dias);
            }

            int totalAnuncios = anuncios.Count;
            int ativosAgora = anuncios.Count(a => a.Status == StatusAnuncio.Ativo && a.DataVencimento >= agora);
            int totalCriados = anuncios.Count(a => a.DataCadastro >= inicio);

            var notificacoesNoPeriodo = notificacoes
                .Where(n => n.DataNotificacao >= inicio)
                .OrderByDescending(n => n.DataNotificacao)
                .ToList();

            int totalDoados = notificacoesNoPeriodo.Count;

            var estabelecimento = await _context.Estabelecimentos
                .AsNoTracking()
                .FirstOrDefaultAsync(e => e.Id == meuId);

            string nomeEmpresa = WebUtility.HtmlEncode(estabelecimento?.NomeEstabelecimento ?? "Estabelecimento");

            StringBuilder sb = new StringBuilder();
            sb.AppendLine("<!DOCTYPE html>");
            sb.AppendLine("<html lang=\"pt-BR\">");
            sb.AppendLine("<head>");
            sb.AppendLine("    <meta charset=\"UTF-8\">");
            sb.AppendLine("    <title>Relatório de Insights e Doações - PagueZero</title>");
            sb.AppendLine("    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">");
            sb.AppendLine("    <style>");
            sb.AppendLine("        body { font-family: Arial, sans-serif; padding: 30px; background-color: #fff; }");
            sb.AppendLine("        @media print { .no-print { display: none !important; } }");
            sb.AppendLine("    </style>");
            sb.AppendLine("</head>");
            sb.AppendLine("<body onload=\"window.print()\">");

            sb.AppendLine("    <div class=\"no-print mb-4 d-flex justify-content-between align-items-center\">");
            sb.AppendLine("        <button onclick=\"window.print()\" class=\"btn btn-sm btn-success\">Imprimir / Salvar PDF</button>");
            sb.AppendLine("    </div>");

            sb.AppendLine("    <div class=\"border-bottom pb-3 mb-4 d-flex justify-content-between align-items-center\">");
            sb.AppendLine("        <div>");
            sb.AppendLine("            <h2 class=\"fw-bold text-success mb-1\">PagueZero</h2>");
            sb.AppendLine("            <h4 class=\"mb-0\">Relatório de Insights e Doações</h4>");
            sb.AppendLine($"            <p class=\"text-muted small mb-0\">Estabelecimento: <strong>{nomeEmpresa}</strong></p>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"text-end\">");
            sb.AppendLine($"            <p class=\"small text-muted mb-0\">Emissão: {agora:dd/MM/yyyy HH:mm}</p>");
            sb.AppendLine($"            <p class=\"small text-muted mb-0\">Período: <strong>{periodo.ToUpper()}</strong></p>");
            sb.AppendLine("        </div>");
            sb.AppendLine("    </div>");

            sb.AppendLine("    <div class=\"row g-3 mb-4\">");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">TOTAL ANÚNCIOS</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold\">{totalAnuncios}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">ATIVOS AGORA</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold text-success\">{ativosAgora}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">CRIADOS NO PERÍODO</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold\">{totalCriados}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">DOADOS NO PERÍODO</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold text-primary\">{totalDoados}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("    </div>");

            sb.AppendLine("    <h6 class=\"fw-bold mb-3\">Histórico de Confirmadas no Período</h6>");
            sb.AppendLine("    <table class=\"table table-bordered align-middle\">");
            sb.AppendLine("        <thead class=\"table-light\">");
            sb.AppendLine("            <tr>");
            sb.AppendLine("                <th style=\"width: 180px;\">Data e Hora</th>");
            sb.AppendLine("                <th>Título / Confirmação</th>");
            sb.AppendLine("            </tr>");
            sb.AppendLine("        </thead>");
            sb.AppendLine("        <tbody>");

            if (notificacoesNoPeriodo.Any())
            {
                foreach (var item in notificacoesNoPeriodo)
                {
                    sb.AppendLine("            <tr>");
                    sb.AppendLine($"                <td>{item.DataNotificacao:dd/MM/yyyy HH:mm}</td>");
                    sb.AppendLine($"                <td class=\"fw-bold\">{WebUtility.HtmlEncode(item.Titulo)}</td>");
                    sb.AppendLine("            </tr>");
                }
            }
            else
            {
                sb.AppendLine("            <tr>");
                sb.AppendLine("                <td colspan=\"2\" class=\"text-center text-muted py-3\">Nenhuma notificação de doação encontrada para este período.</td>");
                sb.AppendLine("            </tr>");
            }

            sb.AppendLine("        </tbody>");
            sb.AppendLine("    </table>");

            sb.AppendLine("</body>");
            sb.AppendLine("</html>");

            return Content(sb.ToString(), "text/html", Encoding.UTF8);
        }
    }
}