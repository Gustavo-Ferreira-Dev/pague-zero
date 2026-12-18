using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("Avaliacoes")]
    [Index(nameof(EstabelecimentoId))]
    public class Avaliacao
    {
        [Key]
        public int Id { get; set; }

        public int EstabelecimentoId { get; set; }

        public int BeneficiarioId { get; set; }
        public Beneficiario? Beneficiario { get; set; }

        [Range(1, 5)]
        public int Nota { get; set; }

        [StringLength(500)]
        public string? Comentario { get; set; }

        public DateTime DataAvaliacao { get; set; }

        [StringLength(500)]
        public string? Resposta { get; set; }

        public DateTime? DataResposta { get; set; }

        public DateTime? ExclusaoComentarioEm { get; set; }

        public DateTime? ExclusaoRespostaEm { get; set; }

        public List<ReacaoAvaliacao> Reacoes { get; set; } = new List<ReacaoAvaliacao>();
    }
}