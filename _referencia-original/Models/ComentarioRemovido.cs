using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("ComentariosRemovidos")]
    public class ComentarioRemovido
    {
        [Key]
        public int Id { get; set; }

        public int BeneficiarioId { get; set; }

        public int EstabelecimentoId { get; set; }

        [StringLength(20)]
        public string Alvo { get; set; } = "Comentario";

        public DateTime Data { get; set; }
    }
}