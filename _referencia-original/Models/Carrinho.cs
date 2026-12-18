using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("Carrinhos")]
    [Index(nameof(Codigo), IsUnique = true)]
    [Index(nameof(BeneficiarioId), IsUnique = true)]
    public class Carrinho
    {
        [Key]
        public int Id { get; set; }

        [StringLength(8)]
        public string Codigo { get; set; } = string.Empty;

        public int? BeneficiarioId { get; set; }
        public Beneficiario? Beneficiario { get; set; }

        public List<CarrinhoItem> Itens { get; set; } = new List<CarrinhoItem>();
    }
}