using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("ReacoesAvaliacao")]
    public class ReacaoAvaliacao
    {
        [Key]
        public int Id { get; set; }

        public int AvaliacaoId { get; set; }
        public Avaliacao? Avaliacao { get; set; }

        public int UsuarioId { get; set; }

        [StringLength(20)]
        public string Papel { get; set; } = string.Empty;

        public bool Positiva { get; set; }

        public DateTime Data { get; set; }
    }
}