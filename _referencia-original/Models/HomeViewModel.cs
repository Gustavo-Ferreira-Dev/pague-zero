using PagueZero.Web.Models;

namespace PagueZero.Models
{
    public class HomeViewModel
    {
        public List<Anuncio> Destaques { get; set; } = new List<Anuncio>();

        public List<Anuncio> Anuncios { get; set; } = new List<Anuncio>();
    }
}