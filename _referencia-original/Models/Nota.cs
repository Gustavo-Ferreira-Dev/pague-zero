namespace PagueZero.Web.Models
{
    public class Nota
    {
        public int Id { get; set; }
        public int EstabelecimentoId { get; set; }
        public string Titulo { get; set; } = "";
        public string Texto { get; set; } = "";
        public DateTime DataAtualizacao { get; set; }
    }
}