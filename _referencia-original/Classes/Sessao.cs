using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using PagueZero.Models;
using PagueZero.Web.Models;

namespace PagueZero.Classes
{
    public static class Sessao
    {
        public static Task EntrarBeneficiarioAsync(HttpContext contexto, Beneficiario beneficiario)
        {
            return EntrarAsync(contexto, new List<Claim>
            {
                new(ClaimTypes.Name, beneficiario.NomeUsuario),
                new(ClaimTypes.NameIdentifier, beneficiario.Id.ToString()),
                new(ClaimTypes.Role, "Beneficiario")
            });
        }

        public static Task EntrarEstabelecimentoAsync(HttpContext contexto, Estabelecimento estabelecimento)
        {
            return EntrarAsync(contexto, new List<Claim>
            {
                new(ClaimTypes.Name, estabelecimento.NomeEstabelecimento ?? ""),
                new(ClaimTypes.NameIdentifier, estabelecimento.Id?.ToString() ?? ""),
                new(ClaimTypes.Role, estabelecimento.Perfil?.ToString() ?? ""),
                new(ClaimTypes.Role, "Estabelecimento")
            });
        }

        private static Task EntrarAsync(HttpContext contexto, List<Claim> claims)
        {
            var identidade = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

            var propriedades = new AuthenticationProperties
            {
                AllowRefresh = true,
                IsPersistent = true,
                ExpiresUtc = DateTimeOffset.UtcNow.AddHours(8)
            };

            return contexto.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(identidade),
                propriedades);
        }
    }
}