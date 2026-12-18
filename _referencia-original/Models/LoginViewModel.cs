using System.ComponentModel.DataAnnotations;

namespace PagueZero.Models
{
    public class LoginViewModel
    {
        [Required(ErrorMessage = "Informe o e-mail ou o nome de usuário")]
        [Display(Name = "E-mail ou usuário")]
        public string Identificador { get; set; } = string.Empty;

        [Required(ErrorMessage = "Informe a senha")]
        [DataType(DataType.Password)]
        [Display(Name = "Senha")]
        public string Senha { get; set; } = string.Empty;
    }
}