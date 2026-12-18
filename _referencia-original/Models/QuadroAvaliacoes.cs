namespace PagueZero.Models
{
    public class ComentarioAvaliacao
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public int Nota { get; set; }
        public string Texto { get; set; } = string.Empty;
        public DateTime Data { get; set; }
        public string? Resposta { get; set; }
        public DateTime? DataResposta { get; set; }
        public int Positivas { get; set; }
        public int Negativas { get; set; }
        public int MinhaReacao { get; set; }
        public bool Minha { get; set; }
        public bool Denunciado { get; set; }
        public bool RespostaDenunciada { get; set; }
    }

    public class QuadroAvaliacoes
    {
        public int EstabelecimentoId { get; set; }
        public int Total { get; set; }
        public int MinhaNota { get; set; }
        public int[] Distribuicao { get; set; } = new int[5];
        public bool PodeReagir { get; set; }
        public bool PodeResponder { get; set; }
        public bool EhBeneficiario { get; set; }
        public List<ComentarioAvaliacao> Comentarios { get; set; } = new List<ComentarioAvaliacao>();
    }
}