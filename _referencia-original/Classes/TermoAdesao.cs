using System.Globalization;

namespace PagueZero.Classes
{
    public static class TermoAdesao
    {
        public const string Versao = "2026-11-09";

        public static DateTime DataAtualizacao
        {
            get { return DateTime.ParseExact(Versao, "yyyy-MM-dd", CultureInfo.InvariantCulture); }
        }

        public static string LerTexto(IWebHostEnvironment env)
        {
            return File.ReadAllText(Path.Combine(env.WebRootPath, "termos", "termo-adesao.html"));
        }
    }
}