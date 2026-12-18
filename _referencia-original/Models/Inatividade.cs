using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("Inatividades")]
    public class Inatividade
    {
        public const string TipoBeneficiario = "Beneficiario";
        public const string TipoEstabelecimento = "Estabelecimento";

        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(20)]
        public string Tipo { get; set; } = string.Empty;

        public int PerfilId { get; set; }

        public DateTime UltimaAtividade { get; set; }

        public int PrazoMeses { get; set; } = 12;

        public bool AvisoVisto { get; set; }
    }
}