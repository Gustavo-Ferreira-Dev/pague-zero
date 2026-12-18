using Microsoft.AspNetCore.Http;
using PagueZero.Classes;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("Beneficiarios")]
    public class Beneficiario
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "É obrigatório informar o seu nome completo")]
        [Display(Name = "Nome completo")]
        public string NomeCompleto { get; set; } = string.Empty;

        [Required(ErrorMessage = "É obrigatório informar o nome de usuário")]
        [Display(Name = "Nome de usuário")]
        public string NomeUsuario { get; set; } = string.Empty;

        [Required(ErrorMessage = "É obrigatório informar o e-mail de usuário")]
        [Display(Name = "E-mail")]
        public string EmailUsuario { get; set; } = string.Empty;

        [Required(ErrorMessage = "A senha é obrigatória")]
        [DataType(DataType.Password)]
        [Display(Name = "Senha")]
        public string SenhalUsuario { get; set; } = string.Empty;

        public string? ImagemCaminho { get; set; }

        public DateTime? SuspensoAte { get; set; }

        public int Suspensoes { get; set; }

        public bool Banido { get; set; }

        [NotMapped]
        [Display(Name = "Foto de perfil")]
        public IFormFile? Imagem { get; set; }
    }
}