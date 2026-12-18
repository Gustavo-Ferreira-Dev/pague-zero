using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("DenunciasEstabelecimento")]
    public class DenunciaEstabelecimento
    {
        [Key]
        public int Id { get; set; }

        public int EstabelecimentoId { get; set; }

        public int BeneficiarioId { get; set; }

        [StringLength(120)]
        public string Motivos { get; set; } = string.Empty;

        public DateTime Data { get; set; }
    }
}