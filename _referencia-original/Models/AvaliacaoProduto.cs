using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("AvaliacoesProduto")]
    public class AvaliacaoProduto
    {
        [Key]
        public int Id { get; set; }

        public int AnuncioId { get; set; }

        public int BeneficiarioId { get; set; }

        [Range(1, 5)]
        public int Nota { get; set; }

        public DateTime Data { get; set; }
    }
}