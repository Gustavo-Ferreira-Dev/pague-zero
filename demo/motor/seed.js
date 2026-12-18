"use strict";

var SEED_VERSAO = 8;

function dataIso(dias) {
    var d = Hoje();
    d.setDate(d.getDate() + dias);
    var mes = String(d.getMonth() + 1).padStart(2, "0");
    var dia = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + mes + "-" + dia;
}

function criarDadosIniciais() {
    var agora = new Date().toISOString();

    var estabelecimentos = [
        { Id: 1, Perfil: 0, NomeEstabelecimento: "Supermercados Brasil", CNPJ: "12.345.678/0001-90", Email: "doacao@supermercadosbrasil.com", Telefone: "(31) 3222-1000", Cep: "30110-001", Numero: 450, Logradouro: "Avenida Afonso Pena", Bairro: "Centro", Cidade: "Belo Horizonte", Estado: "MG", Senha: "abc.1234", Latitude: -19.9191, Longitude: -43.9386 },
        { Id: 2, Perfil: 1, NomeEstabelecimento: "Farmácia Mineira", CNPJ: "23.456.789/0001-01", Email: "doacao@farmaciamineira.com", Telefone: "(31) 3225-2000", Cep: "30140-071", Numero: 120, Logradouro: "Rua Pernambuco", Bairro: "Savassi", Cidade: "Belo Horizonte", Estado: "MG", Senha: "abc.1234", Latitude: -19.9386, Longitude: -43.9341 },
        { Id: 3, Perfil: 0, NomeEstabelecimento: "Mercado Bom Preço", CNPJ: "34.567.890/0001-12", Email: "contato@mercadobompreco.com", Telefone: "(31) 3351-3000", Cep: "32010-010", Numero: 88, Logradouro: "Avenida João César de Oliveira", Bairro: "Eldorado", Cidade: "Contagem", Estado: "MG", Senha: "abc.1234", Latitude: -19.9319, Longitude: -44.0539 },
        { Id: 4, Perfil: 0, NomeEstabelecimento: "Hipermercado Vale Verde", CNPJ: "45.678.901/0001-23", Email: "contato@valeverde.com", Telefone: "(31) 3594-4000", Cep: "32600-000", Numero: 1500, Logradouro: "Avenida Amazonas", Bairro: "Centro", Cidade: "Betim", Estado: "MG", Senha: "abc.1234", Latitude: -19.9678, Longitude: -44.1983 },
        { Id: 5, Perfil: 1, NomeEstabelecimento: "Drogaria Saúde Popular", CNPJ: "56.789.012/0001-34", Email: "contato@saudepopular.com", Telefone: "(31) 3391-5000", Cep: "32110-000", Numero: 301, Logradouro: "Rua Rio Grande do Sul", Bairro: "Industrial", Cidade: "Contagem", Estado: "MG", Senha: "abc.1234", Latitude: -19.94, Longitude: -44.06 },
        { Id: 6, Perfil: 0, NomeEstabelecimento: "Sacolão Nova Esperança", CNPJ: "67.890.123/0001-45", Email: "contato@novaesperanca.com", Telefone: "(31) 3641-6000", Cep: "33010-000", Numero: 77, Logradouro: "Rua Direita", Bairro: "Centro", Cidade: "Santa Luzia", Estado: "MG", Senha: "abc.1234", Latitude: -19.7697, Longitude: -43.8514 },
        { Id: 7, Perfil: 1, NomeEstabelecimento: "Drogaria Vida Nova", CNPJ: "78.901.234/0001-56", Email: "contato@drogariavidanova.com", Telefone: "(31) 3499-7000", Cep: "31270-901", Numero: 640, Logradouro: "Avenida Presidente Carlos Luz", Bairro: "Pampulha", Cidade: "Belo Horizonte", Estado: "MG", Senha: "abc.1234", Latitude: -19.8587, Longitude: -43.9715 }
    ].map(function (loja) {
        return Object.assign({ ImagemCaminho: null, SuspensoAte: null, Suspensoes: 0, Banido: false, ResumosAutomaticos: true }, loja);
    });

    function dataHora(dias, hora) {
        return dataIso(dias) + "T" + hora + ":00";
    }

    var anuncios = SEED_PRODUTOS.map(function (p, i) {
        return {
            Id: i + 1,
            Nome: p[0],
            Categoria: p[1],
            Quantidade: p[3],
            DataVencimento: dataIso(p[4]),
            QuantidadePorBeneficiario: p[5],
            RegraRetirada: p[6],
            Observacoes: null,
            ImagemCaminho: p[7],
            Status: "Ativo",
            DataDoacao: null,
            DataCadastro: dataHora(-((i * 9) % 300), "10:00"),
            EstabelecimentoId: p[2],
            Exemplo: true,
            QuantidadeInicial: p[3],
            DiaVencimentoOriginal: dataIso(p[4])
        };
    });

    function avaliacao(id, loja, pessoa, nota, comentario, dias, resposta, diasResposta, reacoes) {
        return {
            Id: id,
            EstabelecimentoId: loja,
            BeneficiarioId: pessoa,
            Nota: nota,
            Comentario: comentario,
            DataAvaliacao: dataHora(dias, "14:30"),
            Resposta: resposta,
            DataResposta: resposta ? dataHora(diasResposta, "09:15") : null,
            Reacoes: reacoes || []
        };
    }

    var avaliacoes = [
        avaliacao(1, 1, 2, 5, "Atendimento excelente e produtos bem conservados.", -20, "Obrigado pela avaliação! Esperamos você novamente.", -19, [{ Papel: "Beneficiario", UsuarioId: 1, Positiva: true }, { Papel: "Beneficiario", UsuarioId: 3, Positiva: true }]),
        avaliacao(2, 1, 3, 5, "Retirada rápida, sem fila.", -12, null, null, [{ Papel: "Beneficiario", UsuarioId: 2, Positiva: true }]),
        avaliacao(3, 1, 4, 4, "Boa variedade de produtos.", -5, null, null, []),
        avaliacao(4, 2, 2, 5, "Funcionários muito atenciosos.", -15, null, null, [{ Papel: "Beneficiario", UsuarioId: 4, Positiva: true }]),
        avaliacao(5, 2, 4, 4, null, -8, null, null, []),
        avaliacao(6, 3, 3, 4, "Local de fácil acesso.", -10, null, null, []),
        avaliacao(7, 4, 2, 3, "Demorou um pouco para ser atendido.", -18, "Estamos trabalhando para melhorar o atendimento.", -17, []),
        avaliacao(8, 4, 4, 5, "Ótimo lugar, equipe prestativa.", -3, null, null, [])
    ];

    var visitasPerfil = [];
    var carrinhoItens = [];
    var notificacoes = [];
    var cargas = { 1: 3, 2: 3, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1 };
    Object.keys(cargas).forEach(function (chave) {
        var lojaId = Number(chave);
        var seusAnuncios = anuncios.filter(function (a) { return a.EstabelecimentoId === lojaId; });
        for (var dia = 0; dia <= 364; dia++) {
            var ritmo = (dia * 7 + lojaId * 3) % 5;
            for (var v = 0; v < ritmo * cargas[chave]; v++) {
                visitasPerfil.push({ EstabelecimentoId: lojaId, Data: dataHora(-dia, String(8 + ((v * 3 + dia) % 12)).padStart(2, "0") + ":" + String((v * 17 + dia) % 60).padStart(2, "0")) });
            }
            var resgates = ((dia * 5 + lojaId) % 4) === 0 ? cargas[chave] : ((dia + lojaId) % 6 === 0 ? 1 : 0);
            for (var r = 0; r < resgates && seusAnuncios.length > 0; r++) {
                var anuncio = seusAnuncios[(dia + r) % seusAnuncios.length];
                var momento = dataHora(-dia, String(9 + ((r * 2 + dia) % 9)).padStart(2, "0") + ":" + String((r * 23 + dia * 7) % 60).padStart(2, "0"));
                carrinhoItens.push({ Id: carrinhoItens.length + 1, CarrinhoId: (carrinhoItens.length % 4) + 1, AnuncioId: anuncio.Id, Status: "Resgatado", DataResgatado: momento });
                notificacoes.push({ Id: notificacoes.length + 1, Titulo: "Doação confirmada: " + anuncio.Nome, Texto: null, Categoria: "Doação", DataNotificacao: momento, Visualizada: true, TipoDestino: null, IdReferencia: null, BeneficiarioId: null, EstabelecimentoId: lojaId });
            }
        }
    });

    var carrinhos = [
        { Id: 1, Codigo: "K7M3Q9XD", BeneficiarioId: 1 },
        { Id: 2, Codigo: "T4W8B2NH", BeneficiarioId: 2 },
        { Id: 3, Codigo: "HRKP4821", BeneficiarioId: 3 },
        { Id: 4, Codigo: "WZNB3076", BeneficiarioId: 4 }
    ];
    function disponiveis(lojaId) {
        return anuncios.filter(function (a) { return a.EstabelecimentoId === lojaId && a.DataVencimento >= dataIso(0) && a.Quantidade > 1; });
    }
    [[1, 1, 0], [1, 1, 1], [1, 2, 0], [2, 1, 2], [2, 1, 3], [2, 3, 0]].forEach(function (par) {
        var anuncio = disponiveis(par[1])[par[2]];
        if (anuncio) {
            carrinhoItens.push({ Id: carrinhoItens.length + 1, CarrinhoId: par[0], AnuncioId: anuncio.Id, Status: "Selecionado", DataResgatado: null });
        }
    });

    [1, 2, 3, 4].forEach(function (carrinhoId) {
        carrinhoItens
            .filter(function (i) { return i.CarrinhoId === carrinhoId && i.Status === "Resgatado"; })
            .sort(function (a, b) { return a.DataResgatado < b.DataResgatado ? 1 : -1; })
            .slice(0, 2)
            .forEach(function (item, posicao) {
                var produto = anuncios.find(function (a) { return a.Id === item.AnuncioId; });
                var base = { Texto: null, Categoria: "Doação", DataNotificacao: item.DataResgatado, Visualizada: posicao > 0, TipoDestino: "Doacao", IdReferencia: item.Id, BeneficiarioId: carrinhoId, EstabelecimentoId: null };
                notificacoes.push(Object.assign({ Id: notificacoes.length + 1, Titulo: "Sua doação de \"" + produto.Nome + "\" foi confirmada!" }, base));
                notificacoes.push(Object.assign({ Id: notificacoes.length + 1, Titulo: "Que tal avaliar o estabelecimento pela doação de \"" + produto.Nome + "\"?", Texto: "Toque aqui para avaliar." }, base, { Texto: "Toque aqui para avaliar." }));
            });
    });

    return {
        versao: SEED_VERSAO,
        estabelecimentos: estabelecimentos,
        anuncios: anuncios,
        beneficiarios: [
            { Id: 1, NomeCompleto: "Usuário Teste", NomeUsuario: "usuarioteste", EmailUsuario: "teste@usuario.com", SenhalUsuario: "1234", ImagemCaminho: null, SuspensoAte: null, Suspensoes: 0, Banido: false },
            { Id: 2, NomeCompleto: "Maria Aparecida", NomeUsuario: "mariaaparecida", EmailUsuario: "maria@exemplo.com", SenhalUsuario: "1234", ImagemCaminho: null, SuspensoAte: null, Suspensoes: 0, Banido: false },
            { Id: 3, NomeCompleto: "João Pedro Santos", NomeUsuario: "joaopedro", EmailUsuario: "joao@exemplo.com", SenhalUsuario: "1234", ImagemCaminho: null, SuspensoAte: null, Suspensoes: 0, Banido: false },
            { Id: 4, NomeCompleto: "Ana Clara Lima", NomeUsuario: "anaclara", EmailUsuario: "ana@exemplo.com", SenhalUsuario: "1234", ImagemCaminho: null, SuspensoAte: null, Suspensoes: 0, Banido: false }
        ],
        avaliacoes: avaliacoes,
        avaliacoesProduto: [],
        denunciasComentario: [],
        denunciasAnuncio: [],
        denunciasEstabelecimento: [],
        visitasPerfil: visitasPerfil,
        carrinhos: carrinhos,
        carrinhoItens: carrinhoItens,
        notificacoes: notificacoes,
        notas: [],
        inatividades: [],
        sessao: { tipo: null, id: null }
    };
}
