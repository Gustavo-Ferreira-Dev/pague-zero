using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("CarrinhoItens")]
    public class CarrinhoItem
    {
        [Key]
        public int Id { get; set; }

        public int CarrinhoId { get; set; }
        public Carrinho? Carrinho { get; set; }

        public int AnuncioId { get; set; }
        public Anuncio? Anuncio { get; set; }

        public StatusProduto Status { get; set; } = StatusProduto.Selecionado;

        public DateTime? DataResgatado { get; set; }
    }
}

