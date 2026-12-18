using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("DenunciasAnuncio")]
    public class DenunciaAnuncio
    {
        [Key]
        public int Id { get; set; }

        public int AnuncioId { get; set; }

        public int BeneficiarioId { get; set; }

        [StringLength(80)]
        public string Motivos { get; set; } = string.Empty;

        public DateTime Data { get; set; }
    }
}