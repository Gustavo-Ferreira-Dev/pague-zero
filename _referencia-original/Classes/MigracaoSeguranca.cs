using Microsoft.EntityFrameworkCore;
using PagueZero.Models;

namespace PagueZero.Classes
{
    public static class MigracaoSeguranca
    {
        public static async Task ExecutarAsync(AppDbContext db)
        {
            var estabelecimentosSenha = await db.Estabelecimentos
                .Where(e => e.Senha != null && !e.Senha.StartsWith("$2"))
                .ToListAsync();

            foreach (var e in estabelecimentosSenha)
            {
                e.Senha = BCrypt.Net.BCrypt.HashPassword(e.Senha);
            }

            var beneficiariosSenha = await db.Beneficiarios
                .Where(b => !b.SenhalUsuario.StartsWith("$2"))
                .ToListAsync();

            foreach (var b in beneficiariosSenha)
            {
                b.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(b.SenhalUsuario);
            }

            await db.SaveChangesAsync();

            if (await Pendente(db, "SELECT COUNT(*) AS Value FROM Estabelecimentos WHERE (CNPJ IS NOT NULL AND CNPJ <> '' AND CNPJ NOT LIKE 'enc:%') OR (Telefone IS NOT NULL AND Telefone <> '' AND Telefone NOT LIKE 'enc:%')"))
            {
                foreach (var e in await db.Estabelecimentos.ToListAsync())
                {
                    db.Entry(e).Property(x => x.CNPJ).IsModified = true;
                    db.Entry(e).Property(x => x.Telefone).IsModified = true;
                }
                await db.SaveChangesAsync();
            }

            if (await Pendente(db, "SELECT COUNT(*) AS Value FROM Notas WHERE (Titulo IS NOT NULL AND Titulo <> '' AND Titulo NOT LIKE 'enc:%') OR (Texto IS NOT NULL AND Texto <> '' AND Texto NOT LIKE 'enc:%')"))
            {
                foreach (var n in await db.Notas.ToListAsync())
                {
                    db.Entry(n).Property(x => x.Titulo).IsModified = true;
                    db.Entry(n).Property(x => x.Texto).IsModified = true;
                }
                await db.SaveChangesAsync();
            }

            if (await Pendente(db, "SELECT COUNT(*) AS Value FROM Avaliacoes WHERE (Comentario IS NOT NULL AND Comentario <> '' AND Comentario NOT LIKE 'enc:%') OR (Resposta IS NOT NULL AND Resposta <> '' AND Resposta NOT LIKE 'enc:%')"))
            {
                foreach (var a in await db.Avaliacoes.ToListAsync())
                {
                    db.Entry(a).Property(x => x.Comentario).IsModified = true;
                    db.Entry(a).Property(x => x.Resposta).IsModified = true;
                }
                await db.SaveChangesAsync();
            }
        }

        private static async Task<bool> Pendente(AppDbContext db, string sql)
        {
            var resultado = await db.Database.SqlQueryRaw<int>(sql).ToListAsync();
            return resultado.Count > 0 && resultado[0] > 0;
        }
    }
}