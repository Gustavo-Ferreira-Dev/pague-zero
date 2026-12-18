using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using PagueZero.Classes;
using PagueZero.Web.Models;

namespace PagueZero.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Estabelecimento> Estabelecimentos { get; set; }
        public DbSet<Beneficiario> Beneficiarios { get; set; }
        public DbSet<Anuncio> Anuncios { get; set; }
        public DbSet<Carrinho> Carrinhos { get; set; }
        public DbSet<CarrinhoItem> CarrinhoItens { get; set; }
        public DbSet<Notificacao> Notificacoes { get; set; }
        public DbSet<Nota> Notas { get; set; }
        public DbSet<Avaliacao> Avaliacoes { get; set; }
        public DbSet<ReacaoAvaliacao> ReacoesAvaliacao { get; set; }
        public DbSet<AvaliacaoProduto> AvaliacoesProduto { get; set; }
        public DbSet<VisitaPerfil> VisitasPerfil { get; set; }
        public DbSet<DenunciaEstabelecimento> DenunciasEstabelecimento { get; set; }
        public DbSet<DenunciaComentario> DenunciasComentario { get; set; }
        public DbSet<DenunciaAnuncio> DenunciasAnuncio { get; set; }
        public DbSet<ComentarioRemovido> ComentariosRemovidos { get; set; }
        public DbSet<Inatividade> Inatividades { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            ValueConverter cripto = new ValueConverter<string, string>(
                v => Criptografia.Criptografar(v),
                v => Criptografia.Descriptografar(v));

            modelBuilder.Entity<CarrinhoItem>()
                .HasIndex(i => new { i.CarrinhoId, i.AnuncioId });

            modelBuilder.Entity<Nota>()
                .HasIndex(n => n.EstabelecimentoId);

            modelBuilder.Entity<Nota>()
                .Property(n => n.Titulo)
                .HasConversion(cripto)
                .HasColumnType("nvarchar(max)");

            modelBuilder.Entity<Nota>()
                .Property(n => n.Texto)
                .HasConversion(cripto)
                .HasColumnType("nvarchar(max)");

            modelBuilder.Entity<Avaliacao>()
                .Property(a => a.Comentario)
                .HasConversion(cripto)
                .HasColumnType("nvarchar(max)");

            modelBuilder.Entity<Avaliacao>()
                .Property(a => a.Resposta)
                .HasConversion(cripto)
                .HasColumnType("nvarchar(max)");

            modelBuilder.Entity<Estabelecimento>()
                .Property(e => e.CNPJ)
                .HasConversion(cripto)
                .HasColumnType("nvarchar(max)");

            modelBuilder.Entity<Estabelecimento>()
                .Property(e => e.Telefone)
                .HasConversion(cripto)
                .HasColumnType("nvarchar(max)");

            modelBuilder.Entity<ReacaoAvaliacao>()
                .HasIndex(r => new { r.AvaliacaoId, r.Papel, r.UsuarioId })
                .IsUnique();

            modelBuilder.Entity<AvaliacaoProduto>()
                .HasIndex(p => new { p.AnuncioId, p.BeneficiarioId })
                .IsUnique();

            modelBuilder.Entity<VisitaPerfil>()
                .HasIndex(v => new { v.EstabelecimentoId, v.Data });

            modelBuilder.Entity<DenunciaEstabelecimento>()
                .HasIndex(d => new { d.EstabelecimentoId, d.Data });

            modelBuilder.Entity<DenunciaAnuncio>()
                .HasIndex(d => new { d.AnuncioId, d.Data });

            modelBuilder.Entity<DenunciaComentario>()
                .HasIndex(d => new { d.AvaliacaoId, d.Papel, d.UsuarioId, d.Alvo })
                .IsUnique();

            modelBuilder.Entity<DenunciaComentario>()
                .Property(d => d.Alvo)
                .HasDefaultValue("Comentario");

            modelBuilder.Entity<ComentarioRemovido>()
                .HasIndex(c => new { c.BeneficiarioId, c.Data });

            modelBuilder.Entity<ComentarioRemovido>()
                .Property(c => c.Alvo)
                .HasDefaultValue("Comentario");

            modelBuilder.Entity<Estabelecimento>()
                .Property(e => e.ResumosAutomaticos)
                .HasDefaultValue(true);

            modelBuilder.Entity<Inatividade>()
                .HasIndex(i => new { i.Tipo, i.PerfilId })
                .IsUnique();
        }
    }
}