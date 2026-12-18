using PagueZero.Web.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("Notificacoes")]
    public class Notificacao
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(200)]
        public string Titulo { get; set; } = string.Empty;

        [StringLength(300)]
        public string? Texto { get; set; }

        [StringLength(30)]
        public string? Categoria { get; set; }

        public DateTime DataNotificacao { get; set; }

        public bool Visualizada { get; set; }

        [StringLength(20)]
        public string? TipoDestino { get; set; }

        public int? IdReferencia { get; set; }

        public int? BeneficiarioId { get; set; }
        public Beneficiario? Beneficiario { get; set; }

        public int? EstabelecimentoId { get; set; }
        public Estabelecimento? Estabelecimento { get; set; }
    }
}