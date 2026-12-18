using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Classes;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    public class BeneficiariosController : Controller
    {
        private readonly AppDbContext _context;

        public BeneficiariosController(AppDbContext context)
        {
            _context = context;
        }

        [AllowAnonymous]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(Beneficiario beneficiario, string? confirmarSenha)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

            if (await _context.Beneficiarios.AnyAsync(b => b.NomeUsuario == beneficiario.NomeUsuario))
            {
                ModelState.AddModelError(nameof(Beneficiario.NomeUsuario), "Este nome de usuário já está em uso.");
            }

            if (await _context.Beneficiarios.AnyAsync(b => b.EmailUsuario == beneficiario.EmailUsuario))
            {
                ModelState.AddModelError(nameof(Beneficiario.EmailUsuario), "Este e-mail já está cadastrado.");
            }

            if (string.IsNullOrEmpty(confirmarSenha))
            {
                ModelState.AddModelError("confirmarSenha", "Confirme a senha.");
            }
            else if (confirmarSenha != beneficiario.SenhalUsuario)
            {
                ModelState.AddModelError("confirmarSenha", "As senhas não coincidem.");
            }

            if (ModelState.IsValid)
            {
                beneficiario.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(beneficiario.SenhalUsuario);

                _context.Add(beneficiario);
                await _context.SaveChangesAsync();

                await Sessao.EntrarBeneficiarioAsync(HttpContext, beneficiario);

                if (ajax)
                {
                    return Json(new { success = true, redirectUrl = Url.Action("Index", "Home") });
                }

                return RedirectToAction("Index", "Home");
            }

            if (ajax)
            {
                return PartialView("Create", beneficiario);
            }

            return View(beneficiario);
        }
    }
}