using Microsoft.AspNetCore.Http;
using PagueZero.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Web.Models
{
    [Table("Anuncios")]
    public class Anuncio
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "O nome do produto é obrigatório")]
        [Display(Name = "Nome do produto")]
        public string Nome { get; set; } = string.Empty;

        [Required(ErrorMessage = "Informe a categoria")]
        [StringLength(60, ErrorMessage = "A categoria deve ter no máximo 60 caracteres")]
        public string Categoria { get; set; } = string.Empty;

        [Range(1, int.MaxValue, ErrorMessage = "A quantidade deve ser maior que zero")]
        public int Quantidade { get; set; }

        [Required(ErrorMessage = "A data de vencimento é obrigatória")]
        [DataType(DataType.Date)]
        [DisplayFormat(DataFormatString = "{0:yyyy-MM-dd}", ApplyFormatInEditMode = true)]
        [Display(Name = "Vencimento")]
        public DateTime DataVencimento { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Informe a quantidade por beneficiário")]
        [Display(Name = "Quantidade por beneficiário")]
        public int QuantidadePorBeneficiario { get; set; }

        [Display(Name = "Regra de retirada")]
        public RegraRetiradaAnuncio RegraRetirada { get; set; } = RegraRetiradaAnuncio.Nenhuma;

        [Display(Name = "Observações")]
        public string? Observacoes { get; set; }

        public string? ImagemCaminho { get; set; }

        private StatusAnuncio _status = StatusAnuncio.Ativo;

        [Display(Name = "Status")]
        public StatusAnuncio Status
        {
            get
            {
                if (_status == StatusAnuncio.Ativo && DataVencimento.Date < DateTime.Today)
                {
                    return StatusAnuncio.Vencido;
                }
                return _status;
            }
            set => _status = value;
        }

        public DateTime? DataDoacao { get; set; }

        public DateTime DataCadastro { get; set; } = DateTime.Now;

        [NotMapped]
        [Display(Name = "Imagem")]
        public IFormFile? Imagem { get; set; }
        public int EstabelecimentoId { get; set; }
        public Estabelecimento? Estabelecimento { get; set; }
    }

    [Flags]
    public enum RegraRetiradaAnuncio { Nenhuma = 0, CPF = 1, CadUnico = 2, Receita = 4 }
    public enum StatusAnuncio { Ativo, Doado, Vencido, Cancelado, Inativo, Suspenso }
}