using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("VisitasPerfil")]
    public class VisitaPerfil
    {
        [Key]
        public int Id { get; set; }

        public int EstabelecimentoId { get; set; }

        [StringLength(80)]
        public string Visitante { get; set; } = string.Empty;

        public DateTime Data { get; set; }
    }
}