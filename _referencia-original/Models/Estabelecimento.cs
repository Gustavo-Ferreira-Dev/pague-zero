using PagueZero.Classes;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Http;

namespace PagueZero.Web.Models
{
    [Table("Estabelecimentos")]
    public class Estabelecimento
    {
        [Key]
        public int? Id { get; set; }

        public Global.Perfil? Perfil { get; set; }

        [Required(ErrorMessage = "O nome é obrigatório")]
        [Display(Name = "Nome do Estabelecimento")]
        public string? NomeEstabelecimento { get; set; }

        [Required(ErrorMessage = "O CNPJ é obrigatório")]
        public string? CNPJ { get; set; }

        [Required(ErrorMessage = "O email é obrigatório")]
        public string? Email { get; set; }

        [StringLength(20)]
        public string? Telefone { get; set; }

        [Required(ErrorMessage = "O CEP é obrigatório")]
        public string? Cep { get; set; }

        [Required(ErrorMessage = "O número é obrigatório")]
        public int? Numero { get; set; }

        [Required(ErrorMessage = "O logradouro é obrigatório")]
        public string? Logradouro { get; set; }

        [Required(ErrorMessage = "O bairro é obrigatório")]
        public string? Bairro { get; set; }

        [Required(ErrorMessage = "A cidade é obrigatório")]
        public string? Cidade { get; set; }

        public Global.Estado? Estado { get; set; }

        [Required(ErrorMessage = "A senha é obrigatória")]
        [MinLength(4, ErrorMessage = "A senha deve ter no mínimo 4 caracteres.")]
        [RegularExpression(@"^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&#.\-_])[A-Za-z\d@$!%*?&#.\-_]{4,}$",
            ErrorMessage = "A senha deve conter pelo menos uma letra, um número e um caractere especial.")]
        [DataType(DataType.Password)]
        public string? Senha { get; set; }

        [NotMapped]
        [Required(ErrorMessage = "A confirmação da senha é obrigatória.")]
        [DataType(DataType.Password)]
        [Compare("Senha", ErrorMessage = "As senhas não coincidem.")]
        public string? SenhaConfirmacao { get; set; }

        public string? ImagemCaminho { get; set; }

        public int? PrazoNotificacoes { get; set; }

        public DateTime? PrazoNotificacoesAlteradoEm { get; set; }

        public int? PrazoHistoricos { get; set; }

        public DateTime? PrazoHistoricosAlteradoEm { get; set; }

        public DateTime? SuspensoAte { get; set; }

        public int Suspensoes { get; set; }

        public bool Banido { get; set; }

        [StringLength(10)]
        public string? TermoAceitoVersao { get; set; }

        public DateTime? TermoAceitoEm { get; set; }

        public bool CodigoMestreDefinido { get; set; }

        [StringLength(100)]
        public string? CodigoMestreHash { get; set; }

        public double? Latitude { get; set; }

        public double? Longitude { get; set; }

        public bool ResumosAutomaticos { get; set; } = true;

        [NotMapped]
        [Display(Name = "Foto do estabelecimento")]
        public IFormFile? Imagem { get; set; }
    }
}