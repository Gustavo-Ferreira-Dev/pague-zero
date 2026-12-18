using System.Security.Cryptography;
using System.Text;

namespace PagueZero.Classes
{
    public static class Criptografia
    {
        private const string Prefixo = "enc:";
        private static byte[] chaveAes = Array.Empty<byte>();
        private static byte[] chaveMac = Array.Empty<byte>();

        public static void Iniciar(string chave)
        {
            chaveAes = SHA256.HashData(Encoding.UTF8.GetBytes(chave + "|aes"));
            chaveMac = SHA256.HashData(Encoding.UTF8.GetBytes(chave + "|mac"));
        }

        public static string Criptografar(string texto)
        {
            if (string.IsNullOrEmpty(texto)) return texto;

            var dados = Encoding.UTF8.GetBytes(texto);
            var iv = HMACSHA256.HashData(chaveMac, dados).AsSpan(0, 16).ToArray();

            using var aes = Aes.Create();
            aes.Key = chaveAes;
            var cifrado = aes.EncryptCbc(dados, iv);

            var saida = new byte[16 + cifrado.Length];
            iv.CopyTo(saida, 0);
            cifrado.CopyTo(saida, 16);

            return Prefixo + Convert.ToBase64String(saida);
        }

        public static string Descriptografar(string texto)
        {
            if (string.IsNullOrEmpty(texto) || !texto.StartsWith(Prefixo)) return texto;

            try
            {
                var bytes = Convert.FromBase64String(texto.Substring(Prefixo.Length));
                var iv = bytes[..16];
                var cifrado = bytes[16..];

                using var aes = Aes.Create();
                aes.Key = chaveAes;
                return Encoding.UTF8.GetString(aes.DecryptCbc(cifrado, iv));
            }
            catch (Exception)
            {
                return texto;
            }
        }
    }
}