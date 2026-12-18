"use strict";

var Rotas = {};

var CONTROLADORES = ["Home", "Anuncios", "Avaliacoes", "Beneficiarios", "Carrinho", "CodigoMestre", "Conta", "Denuncias", "Doacao", "Estabelecimentos", "Historicos", "Inatividade", "Insights", "Notas", "Notificacao", "Notificacoes", "Perfil", "Termo"];

function lerPerfil(texto) {
    var t = (texto || "").toLowerCase();
    if (t === "1" || t === "drogaria") {
        return "Drogaria";
    }
    if (t === "0" || t === "mercado") {
        return "Mercado";
    }
    return null;
}

function lerRegra(texto) {
    if (!texto) {
        return null;
    }
    if (/^\d+$/.test(texto)) {
        return Number(texto);
    }
    var valores = { nenhuma: 0, cpf: 1, cadunico: 2, receita: 4 };
    var total = 0;
    var partes = texto.split(",");
    for (var i = 0; i < partes.length; i++) {
        var v = valores[partes[i].trim().toLowerCase()];
        if (v === undefined) {
            return null;
        }
        total |= v;
    }
    return total;
}

function nomeRegra(valor) {
    if (valor === null) {
        return null;
    }
    if (valor === 0) {
        return "Nenhuma";
    }
    var nomes = [];
    if (valor & 1) {
        nomes.push("CPF");
    }
    if (valor & 2) {
        nomes.push("CadUnico");
    }
    if (valor & 4) {
        nomes.push("Receita");
    }
    return nomes.join(", ");
}

function lerNumero(texto) {
    var n = parseFloat(texto);
    return isNaN(n) ? null : n;
}

function contem(texto, parte) {
    return (texto || "").toLowerCase().indexOf(parte.toLowerCase()) !== -1;
}

function vazio(texto) {
    return texto === null || texto === undefined || texto.trim() === "";
}

function distancia(latitude, longitude, loja) {
    if (!loja || loja.Latitude === null || loja.Longitude === null) {
        return Number.MAX_VALUE;
    }
    var rad = function (g) { return g * Math.PI / 180; };
    var difLat = rad(loja.Latitude - latitude);
    var difLon = rad(loja.Longitude - longitude);
    var a = Math.sin(difLat / 2) * Math.sin(difLat / 2) +
        Math.cos(rad(latitude)) * Math.cos(rad(loja.Latitude)) * Math.sin(difLon / 2) * Math.sin(difLon / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

Rotas["GET Home/Index"] = function (c) {
    if (c.User.IsInRole("Estabelecimento")) {
        return { redirect: c.Url.Action("Index", "Insights", {}) };
    }

    var q = c.consulta;
    var buscaNomeProduto = q.get("buscaNomeProduto");
    var categoriaProduto = q.get("categoriaProduto");
    var buscaEstabelecimento = q.get("buscaEstabelecimento");
    var localizacao = q.get("localizacao");
    var perfil = lerPerfil(q.get("categoriaEstabelecimento")) || "Mercado";
    var perfilNumero = perfil === "Drogaria" ? 1 : 0;
    var regra = lerRegra(q.get("regraRetirada"));
    var vencimentoDistante = (q.get("vencimentoDistante") || "").toLowerCase() === "true";
    var latitude = lerNumero(q.get("latitude"));
    var longitude = lerNumero(q.get("longitude"));
    var comPosicao = latitude !== null && longitude !== null && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;

    var hoje = Hoje();
    var agora = new Date();
    var lojas = c.dados.estabelecimentos;
    var lojaDe = function (id) { return lojas.find(function (l) { return l.Id === id; }) || null; };
    var ativa = function (loja) { return !loja || !loja.SuspensoAte || new Date(loja.SuspensoAte) <= agora; };

    var base = c.dados.anuncios
        .map(function (a) { return Object.assign({}, a, { Estabelecimento: lojaDe(a.EstabelecimentoId) }); })
        .filter(function (a) {
            return a.Status === "Ativo" && a.Quantidade > 0 && ParseData(a.DataVencimento) >= hoje && ativa(a.Estabelecimento);
        });

    if (!vazio(buscaNomeProduto)) {
        base = base.filter(function (a) { return contem(a.Nome, buscaNomeProduto); });
    }
    if (!vazio(categoriaProduto)) {
        base = base.filter(function (a) { return a.Categoria === categoriaProduto; });
    }
    if (!vazio(buscaEstabelecimento)) {
        base = base.filter(function (a) { return a.Estabelecimento && contem(a.Estabelecimento.NomeEstabelecimento, buscaEstabelecimento); });
    }
    base = base.filter(function (a) { return a.Estabelecimento && a.Estabelecimento.Perfil === perfilNumero; });
    if (regra !== null) {
        base = base.filter(function (a) {
            return regra === 0 ? a.RegraRetirada === 0 : (a.RegraRetirada & regra) === regra;
        });
    }

    var ordenar = function (lista) {
        return lista.slice().sort(function (x, y) {
            var cmp = ParseData(x.DataVencimento) - ParseData(y.DataVencimento);
            if (vencimentoDistante) {
                cmp = -cmp;
            }
            return cmp !== 0 ? cmp : x.Id - y.Id;
        });
    };

    var filtrados = base;
    if (!vazio(localizacao)) {
        filtrados = base.filter(function (a) {
            var l = a.Estabelecimento;
            return l && (contem(l.Cidade, localizacao) || contem(l.Bairro, localizacao) || contem(l.Logradouro, localizacao));
        });
    }

    var anuncios = ordenar(filtrados);
    var semNaRegiao = false;

    if (anuncios.length === 0 && comPosicao && !vazio(localizacao)) {
        anuncios = ordenar(base);
        semNaRegiao = anuncios.length > 0;
    }

    if (comPosicao && !vencimentoDistante) {
        anuncios = anuncios.slice().sort(function (x, y) {
            var d = distancia(latitude, longitude, x.Estabelecimento) - distancia(latitude, longitude, y.Estabelecimento);
            if (d !== 0) {
                return d;
            }
            var v = ParseData(x.DataVencimento) - ParseData(y.DataVencimento);
            return v !== 0 ? v : x.Id - y.Id;
        });
    }

    var estabelecimentos = [];
    if (!vazio(buscaNomeProduto)) {
        estabelecimentos = lojas.filter(function (l) {
            return l.NomeEstabelecimento && contem(l.NomeEstabelecimento, buscaNomeProduto) && ativa(l) && l.Perfil === perfilNumero;
        });
    }

    var categorias = [];
    c.dados.anuncios.forEach(function (a) {
        if (a.Categoria && categorias.indexOf(a.Categoria) === -1) {
            categorias.push(a.Categoria);
        }
    });

    var viewBag = {
        CategoriasProdutos: categorias,
        Estabelecimentos: estabelecimentos,
        BuscaNomeProduto: buscaNomeProduto,
        CategoriaProduto: categoriaProduto,
        BuscaEstabelecimento: buscaEstabelecimento,
        CategoriaEstabelecimento: perfil,
        Localizacao: localizacao,
        VencimentoDistante: vencimentoDistante,
        RegraRetirada: nomeRegra(regra),
        TemPosicao: comPosicao,
        Latitude: comPosicao ? latitude.toFixed(6) : "",
        Longitude: comPosicao ? longitude.toFixed(6) : "",
        SemNaRegiao: semNaRegiao
    };

    var modelo = { Destaques: anuncios.slice(0, 10), Anuncios: anuncios.slice(10) };
    return { html: renderizarView(c, "Home/Index", modelo, viewBag) };
};

async function lerForm(c) {
    var dados = await c.req.formData();
    var campos = {};
    dados.forEach(function (valor, chave) {
        campos[chave] = valor;
    });
    return campos;
}

function textoDe(valor) {
    return typeof valor === "string" ? valor : "";
}

function igual(a, b) {
    return (a || "").toLowerCase() === (b || "").toLowerCase();
}

function proximoId(lista) {
    return lista.reduce(function (maior, item) { return Math.max(maior, item.Id); }, 0) + 1;
}

function formatarDataHora(texto) {
    var d = new Date(texto);
    var dois = function (n) { return String(n).padStart(2, "0"); };
    return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear() + " " + dois(d.getHours()) + ":" + dois(d.getMinutes());
}

function bloqueio(conta) {
    if (conta.Banido) {
        return "Esta conta foi banida permanentemente.";
    }
    if (conta.SuspensoAte && new Date(conta.SuspensoAte) > new Date()) {
        return "Esta conta está suspensa até " + formatarDataHora(conta.SuspensoAte) + ".";
    }
    return null;
}

async function entrar(c, tipo, id) {
    c.dados.sessao = { tipo: tipo, id: id };
    await Db.salvar(c.dados, ["sessao"]);
}

function paraDataUrl(arquivo) {
    return arquivo.arrayBuffer().then(function (buffer) {
        var bytes = new Uint8Array(buffer);
        var texto = "";
        for (var i = 0; i < bytes.length; i++) {
            texto += String.fromCharCode(bytes[i]);
        }
        return "data:" + (arquivo.type || "image/jpeg") + ";base64," + btoa(texto);
    });
}

Rotas["GET Conta/Login"] = function (c) {
    return { redirect: c.Url.Action("Index", "Home", {}) };
};

async function limparHistoricos(c, loja) {
    var prazo = loja.PrazoHistoricos || 0;
    var inicio = loja.PrazoHistoricosAlteradoEm;
    if (prazo === 0 || !inicio) {
        return;
    }
    var limite = new Date();
    limite.setDate(limite.getDate() - prazo);
    var limiteLocal = localDe(limite);
    if (inicio > limiteLocal) {
        return;
    }
    var hoje = Hoje();
    var antigos = c.dados.anuncios.filter(function (a) {
        return a.EstabelecimentoId === loja.Id
            && a.DataCadastro < limiteLocal
            && a.Status !== "Inativo"
            && a.Status !== "Suspenso"
            && (a.Status !== "Ativo" || ParseData(a.DataVencimento) < hoje);
    }).map(function (a) { return a.Id; });
    var comDoacao = c.dados.carrinhoItens
        .filter(function (i) { return antigos.indexOf(i.AnuncioId) !== -1 && i.Status === "Resgatado"; })
        .map(function (i) { return i.AnuncioId; });
    var ids = antigos.filter(function (id) { return comDoacao.indexOf(id) === -1; });
    if (ids.length === 0) {
        return;
    }
    c.dados.carrinhoItens = c.dados.carrinhoItens.filter(function (i) { return ids.indexOf(i.AnuncioId) === -1; });
    c.dados.anuncios = c.dados.anuncios.filter(function (a) { return ids.indexOf(a.Id) === -1; });
    await Db.salvar(c.dados, ["anuncios", "carrinhoItens"]);
}

Rotas["POST Conta/Login"] = async function (c) {
    var form = await lerForm(c);
    var modelo = { Identificador: textoDe(form.Identificador), Senha: textoDe(form.Senha) };
    var estado = {};
    if (vazio(modelo.Identificador)) {
        estado.Identificador = "Informe o e-mail ou o nome de usuário";
    }
    if (vazio(modelo.Senha)) {
        estado.Senha = "Informe a senha";
    }

    var destino = null;
    var erro = null;

    if (Object.keys(estado).length === 0) {
        var identificador = modelo.Identificador.trim();

        var loja = c.dados.estabelecimentos.find(function (e) {
            return igual(e.Email, identificador) || e.CNPJ === identificador;
        });
        if (loja && loja.Senha === modelo.Senha) {
            erro = bloqueio(loja);
            if (!erro) {
                await limparHistoricos(c, loja);
                await entrar(c, "Estabelecimento", loja.Id);
                destino = c.Url.Action("Index", "Insights", {});
            }
        }

        if (!destino && !erro) {
            var pessoa = c.dados.beneficiarios.find(function (b) {
                return igual(b.EmailUsuario, identificador) || igual(b.NomeUsuario, identificador);
            });
            if (pessoa && pessoa.SenhalUsuario === modelo.Senha) {
                erro = bloqueio(pessoa);
                if (!erro) {
                    await entrar(c, "Beneficiario", pessoa.Id);
                    destino = c.Url.Action("Index", "Home", {});
                }
            }
        }

        if (!destino && !erro) {
            erro = "Usuário ou senha incorretos";
        }
    }

    if (destino) {
        return { json: { success: true, redirectUrl: destino } };
    }
    return { html: renderizarParcial(c, "Shared/_Acesso", modelo, erro ? { Erro: erro } : {}, estado) };
};

Rotas["GET Conta/Sair"] = async function (c) {
    await entrar(c, null, null);
    return { redirect: c.Url.Action("Index", "Home", {}) };
};

Rotas["GET Conta/GoogleEntrar"] = async function (c) {
    c.dados.sessao.flash = { tipo: "error", mensagem: "O login com Google ainda não foi configurado." };
    await Db.salvar(c.dados, ["sessao"]);
    return { redirect: c.Url.Action("Index", "Home", {}) };
};

Rotas["POST Beneficiarios/Create"] = async function (c) {
    var form = await lerForm(c);
    var modelo = {
        NomeCompleto: textoDe(form.NomeCompleto),
        NomeUsuario: textoDe(form.NomeUsuario),
        EmailUsuario: textoDe(form.EmailUsuario),
        SenhalUsuario: textoDe(form.SenhalUsuario)
    };
    var confirmar = textoDe(form.confirmarSenha);
    var estado = {};
    var erro = function (campo, mensagem) {
        if (!estado[campo]) {
            estado[campo] = mensagem;
        }
    };

    if (vazio(modelo.NomeCompleto)) {
        erro("NomeCompleto", "É obrigatório informar o seu nome completo");
    }
    if (vazio(modelo.NomeUsuario)) {
        erro("NomeUsuario", "É obrigatório informar o nome de usuário");
    }
    if (vazio(modelo.EmailUsuario)) {
        erro("EmailUsuario", "É obrigatório informar o e-mail de usuário");
    }
    if (vazio(modelo.SenhalUsuario)) {
        erro("SenhalUsuario", "A senha é obrigatória");
    }
    if (c.dados.beneficiarios.some(function (b) { return igual(b.NomeUsuario, modelo.NomeUsuario); })) {
        erro("NomeUsuario", "Este nome de usuário já está em uso.");
    }
    if (c.dados.beneficiarios.some(function (b) { return igual(b.EmailUsuario, modelo.EmailUsuario); })) {
        erro("EmailUsuario", "Este e-mail já está cadastrado.");
    }
    if (confirmar === "") {
        erro("confirmarSenha", "Confirme a senha.");
    } else if (confirmar !== modelo.SenhalUsuario) {
        erro("confirmarSenha", "As senhas não coincidem.");
    }

    if (Object.keys(estado).length > 0) {
        return { html: renderizarParcial(c, "Beneficiarios/Create", modelo, {}, estado) };
    }

    var pessoa = Object.assign({ Id: proximoId(c.dados.beneficiarios), ImagemCaminho: null, SuspensoAte: null, Suspensoes: 0, Banido: false }, modelo);
    c.dados.beneficiarios.push(pessoa);
    c.dados.sessao = { tipo: "Beneficiario", id: pessoa.Id };
    await Db.salvar(c.dados, ["beneficiarios", "sessao"]);
    return { json: { success: true, redirectUrl: c.Url.Action("Index", "Home", {}) } };
};

var REGEX_SENHA = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&#.\-_])[A-Za-z\d@$!%*?&#.\-_]{4,}$/;

function lerCoordenada(texto, limite) {
    if (vazio(texto)) {
        return null;
    }
    var n = Number(texto.trim().replace(",", "."));
    return isNaN(n) || Math.abs(n) > limite ? null : n;
}

Rotas["POST Estabelecimentos/Create"] = async function (c) {
    var form = await lerForm(c);
    var modelo = {
        Perfil: form.Perfil === "0" || form.Perfil === "1" ? Number(form.Perfil) : null,
        NomeEstabelecimento: textoDe(form.NomeEstabelecimento),
        CNPJ: textoDe(form.CNPJ),
        Email: textoDe(form.Email),
        Telefone: textoDe(form.Telefone),
        Cep: textoDe(form.Cep),
        Numero: textoDe(form.Numero),
        Logradouro: textoDe(form.Logradouro),
        Bairro: textoDe(form.Bairro),
        Cidade: textoDe(form.Cidade),
        Estado: textoDe(form.Estado),
        Senha: textoDe(form.Senha),
        SenhaConfirmacao: textoDe(form.SenhaConfirmacao)
    };
    var latitudeTexto = textoDe(form.latitudeTexto);
    var longitudeTexto = textoDe(form.longitudeTexto);
    var imagem = form.Imagem && typeof form.Imagem !== "string" && form.Imagem.size > 0 ? form.Imagem : null;
    var estado = {};
    var erro = function (campo, mensagem) {
        if (!estado[campo]) {
            estado[campo] = mensagem;
        }
    };

    if (imagem) {
        var extensao = imagem.name.toLowerCase().split(".").pop();
        if (["png", "jpg", "jpeg"].indexOf(extensao) === -1) {
            erro("Imagem", "A imagem deve ser PNG ou JPG.");
        } else if (imagem.size > 2 * 1024 * 1024) {
            erro("Imagem", "A imagem deve ter no máximo 2 MB.");
        }
    }

    var latitude = null;
    var longitude = null;
    if (vazio(latitudeTexto) && vazio(longitudeTexto)) {
        erro("", "Use sua localização ou digite as coordenadas do estabelecimento.");
    } else {
        latitude = lerCoordenada(latitudeTexto, 90);
        longitude = lerCoordenada(longitudeTexto, 180);
        if (latitude === null || longitude === null) {
            erro("", "Coordenadas inválidas. Use números como -19.916700.");
        }
    }

    if (vazio(modelo.NomeEstabelecimento)) {
        erro("NomeEstabelecimento", "O nome é obrigatório");
    }
    if (vazio(modelo.CNPJ)) {
        erro("CNPJ", "O CNPJ é obrigatório");
    }
    if (vazio(modelo.Email)) {
        erro("Email", "O email é obrigatório");
    }
    if (modelo.Telefone.length > 20) {
        erro("Telefone", "The field Telefone must be a string with a maximum length of 20.");
    }
    if (vazio(modelo.Cep)) {
        erro("Cep", "O CEP é obrigatório");
    }
    if (vazio(modelo.Numero)) {
        erro("Numero", "O número é obrigatório");
    } else if (!/^-?\d+$/.test(modelo.Numero.trim())) {
        erro("Numero", "The value '" + modelo.Numero + "' is not valid for Numero.");
    }
    if (vazio(modelo.Logradouro)) {
        erro("Logradouro", "O logradouro é obrigatório");
    }
    if (vazio(modelo.Bairro)) {
        erro("Bairro", "O bairro é obrigatório");
    }
    if (vazio(modelo.Cidade)) {
        erro("Cidade", "A cidade é obrigatório");
    }
    if (modelo.Senha === "") {
        erro("Senha", "A senha é obrigatória");
    } else if (modelo.Senha.length < 4) {
        erro("Senha", "A senha deve ter no mínimo 4 caracteres.");
    } else if (!REGEX_SENHA.test(modelo.Senha)) {
        erro("Senha", "A senha deve conter pelo menos uma letra, um número e um caractere especial.");
    }
    if (modelo.SenhaConfirmacao === "") {
        erro("SenhaConfirmacao", "A confirmação da senha é obrigatória.");
    } else if (modelo.SenhaConfirmacao !== modelo.Senha) {
        erro("SenhaConfirmacao", "As senhas não coincidem.");
    }

    if (Object.keys(estado).length > 0) {
        var viewData = {
            LatitudeTexto: vazio(latitudeTexto) ? null : latitudeTexto,
            LongitudeTexto: vazio(longitudeTexto) ? null : longitudeTexto
        };
        return { html: renderizarParcial(c, "Estabelecimentos/Create", modelo, viewData, estado) };
    }

    var loja = {
        Id: proximoId(c.dados.estabelecimentos),
        Perfil: modelo.Perfil,
        NomeEstabelecimento: modelo.NomeEstabelecimento,
        CNPJ: modelo.CNPJ,
        Email: modelo.Email,
        Telefone: vazio(modelo.Telefone) ? null : modelo.Telefone,
        Cep: modelo.Cep,
        Numero: Number(modelo.Numero),
        Logradouro: modelo.Logradouro,
        Bairro: modelo.Bairro,
        Cidade: modelo.Cidade,
        Estado: vazio(modelo.Estado) ? null : ESTADOS[Number(modelo.Estado)],
        Senha: modelo.Senha,
        ImagemCaminho: imagem ? await paraDataUrl(imagem) : null,
        SuspensoAte: null,
        Suspensoes: 0,
        Banido: false,
        ResumosAutomaticos: true,
        Latitude: latitude,
        Longitude: longitude
    };
    c.dados.estabelecimentos.push(loja);
    c.dados.sessao = { tipo: "Estabelecimento", id: loja.Id, flash: { tipo: "success", mensagem: "Cadastro efetuado com sucesso!" } };
    await Db.salvar(c.dados, ["estabelecimentos", "sessao"]);
    return { json: { success: true, message: "Cadastro efetuado com sucesso!", redirectUrl: c.Url.Action("Index", "Insights", {}) } };
};

Rotas["GET Anuncios/Painel"] = function (c) {
    var id = Number(c.id);
    var anuncio = c.dados.anuncios.find(function (a) { return a.Id === id; });
    if (!anuncio) {
        return { status: 404, html: "" };
    }
    var modelo = Object.assign({}, anuncio, {
        Estabelecimento: c.dados.estabelecimentos.find(function (l) { return l.Id === anuncio.EstabelecimentoId; }) || null
    });
    return { html: renderizarParcial(c, "Anuncios/_PainelAnuncio", modelo) };
};

Rotas["GET Estabelecimentos/Perfil"] = function (c) {
    var loja;
    if (c.id === null) {
        if (!c.User.IsInRole("Estabelecimento")) {
            return { status: 404, html: "" };
        }
        loja = c.dados.estabelecimentos.find(function (l) { return l.Id === c.User.Id; });
    } else {
        var id = Number(c.id);
        loja = c.dados.estabelecimentos.find(function (l) { return l.Id === id; });
    }
    if (!loja) {
        return { status: 404, html: "" };
    }
    var ehProprio = c.User.IsInRole("Estabelecimento") && String(c.User.Id) === String(loja.Id);
    if (loja.SuspensoAte && new Date(loja.SuspensoAte) > new Date() && !ehProprio) {
        return { status: 404, html: "" };
    }
    var anuncios = c.dados.anuncios
        .filter(function (a) { return a.EstabelecimentoId === loja.Id && a.Status === "Ativo" && Dias(a.DataVencimento) >= 0; })
        .sort(function (a, b) { return a.DataVencimento < b.DataVencimento ? -1 : a.DataVencimento > b.DataVencimento ? 1 : 0; })
        .map(function (a) { return Object.assign({}, a, { Estabelecimento: loja }); });
    var avaliacoes = c.dados.avaliacoes.filter(function (a) { return a.EstabelecimentoId === loja.Id; });
    var viewData = {
        Anuncios: anuncios,
        BannerUrl: loja.ImagemCaminho,
        NotaMedia: avaliacoes.length === 0 ? null : avaliacoes.reduce(function (t, a) { return t + a.Nota; }, 0) / avaliacoes.length,
        TotalAvaliacoes: avaliacoes.length,
        DistribuicaoNotas: [1, 2, 3, 4, 5].map(function (n) { return avaliacoes.filter(function (a) { return a.Nota === n; }).length; })
    };
    if (c.req.headers.get("X-Requested-With") === "XMLHttpRequest") {
        return { html: renderizarParcial(c, "Estabelecimentos/Perfil", loja, viewData) };
    }
    return { html: renderizarView(c, "Estabelecimentos/Perfil", loja, {}, viewData) };
};

Rotas["GET Avaliacoes/Quadro"] = function (c) {
    var lojaId = Number(c.consulta.get("estabelecimentoId"));
    var papel = c.User.IsInRole("Estabelecimento") ? "Estabelecimento" : c.User.IsInRole("Beneficiario") ? "Beneficiario" : "";
    var usuarioId = papel === "" ? 0 : c.User.Id;
    var avaliacoes = c.dados.avaliacoes.filter(function (a) { return a.EstabelecimentoId === lojaId; });
    var minhasDenuncias = papel === "" ? [] : c.dados.denunciasComentario.filter(function (d) { return d.Papel === papel && d.UsuarioId === usuarioId; });
    var modelo = {
        EstabelecimentoId: lojaId,
        Total: avaliacoes.length,
        PodeReagir: papel !== "",
        PodeResponder: papel === "Estabelecimento" && usuarioId === lojaId,
        EhBeneficiario: papel === "Beneficiario",
        Distribuicao: [1, 2, 3, 4, 5].map(function (n) { return avaliacoes.filter(function (a) { return a.Nota === n; }).length; }),
        MinhaNota: 0,
        Comentarios: []
    };
    var minha = avaliacoes.find(function (a) { return papel === "Beneficiario" && a.BeneficiarioId === usuarioId; });
    modelo.MinhaNota = minha ? minha.Nota : 0;
    modelo.Comentarios = avaliacoes
        .filter(function (a) { return a.Comentario && a.Comentario.trim() !== ""; })
        .sort(function (a, b) {
            var ma = papel === "Beneficiario" && a.BeneficiarioId === usuarioId ? 1 : 0;
            var mb = papel === "Beneficiario" && b.BeneficiarioId === usuarioId ? 1 : 0;
            if (ma !== mb) {
                return mb - ma;
            }
            return a.DataAvaliacao < b.DataAvaliacao ? 1 : a.DataAvaliacao > b.DataAvaliacao ? -1 : 0;
        })
        .map(function (a) {
            var pessoa = c.dados.beneficiarios.find(function (b) { return b.Id === a.BeneficiarioId; });
            return {
                Id: a.Id,
                Nome: pessoa ? pessoa.NomeCompleto : "Usuário",
                Nota: a.Nota,
                Texto: a.Comentario,
                Data: a.DataAvaliacao,
                Resposta: a.Resposta,
                DataResposta: a.DataResposta,
                Positivas: a.Reacoes.filter(function (r) { return r.Positiva; }).length,
                MinhaReacao: a.Reacoes.some(function (r) { return papel !== "" && r.Papel === papel && r.UsuarioId === usuarioId && r.Positiva; }) ? 1 : 0,
                Minha: papel === "Beneficiario" && a.BeneficiarioId === usuarioId,
                Denunciado: minhasDenuncias.some(function (d) { return d.AvaliacaoId === a.Id && d.Alvo === "Comentario"; }),
                RespostaDenunciada: minhasDenuncias.some(function (d) { return d.AvaliacaoId === a.Id && d.Alvo === "Resposta"; })
            };
        });
    return { html: renderizarParcial(c, "Avaliacoes/_Quadro", modelo) };
};

function somarMeses(data, n) {
    var r = new Date(data.getTime());
    var dia = r.getDate();
    r.setDate(1);
    r.setMonth(r.getMonth() + n);
    var ultimo = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(dia, ultimo));
    return r;
}

function somarMs(data, ms) {
    return new Date(data.getTime() + ms);
}

function dois(n) {
    return String(n).padStart(2, "0");
}

function lerPeriodo(texto) {
    return texto === "24h" || texto === "1m" || texto === "1a" ? texto : "7d";
}

Rotas["GET Insights/Index"] = function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { redirect: c.Url.Action("Index", "Home", {}) };
    }
    var meuId = c.User.Id;
    var aba = c.consulta.get("aba") || "doacoes";
    if (aba !== "anuncios" && aba !== "acessos" && aba !== "avaliacoes") {
        aba = "doacoes";
    }
    var periodo = lerPeriodo(c.consulta.get("periodo"));
    var agora = new Date();
    var datas;
    var viewBag = {};

    if (aba === "anuncios") {
        datas = c.dados.anuncios.filter(function (a) { return a.EstabelecimentoId === meuId; }).map(function (a) { return new Date(a.DataCadastro); });
    } else if (aba === "acessos") {
        datas = c.dados.visitasPerfil.filter(function (v) { return v.EstabelecimentoId === meuId; }).map(function (v) { return new Date(v.Data); });
    } else if (aba === "avaliacoes") {
        var avaliacoes = c.dados.avaliacoes
            .filter(function (a) { return a.EstabelecimentoId === meuId; })
            .sort(function (a, b) { return a.DataAvaliacao < b.DataAvaliacao ? 1 : a.DataAvaliacao > b.DataAvaliacao ? -1 : 0; });
        var distribuicao = [0, 0, 0, 0, 0];
        avaliacoes.forEach(function (a) { distribuicao[a.Nota - 1]++; });
        viewBag.NotaMedia = avaliacoes.length === 0 ? 0 : avaliacoes.reduce(function (t, a) { return t + a.Nota; }, 0) / avaliacoes.length;
        viewBag.TotalAvaliacoes = avaliacoes.length;
        viewBag.Distribuicao = distribuicao;
        viewBag.Comentarios = avaliacoes
            .filter(function (a) { return a.Comentario && a.Comentario.trim() !== ""; })
            .map(function (a) {
                return Object.assign({}, a, { Beneficiario: c.dados.beneficiarios.find(function (b) { return b.Id === a.BeneficiarioId; }) || null });
            });
        datas = avaliacoes.map(function (a) { return new Date(a.DataAvaliacao); });
    } else {
        var meusAnuncios = c.dados.anuncios.filter(function (a) { return a.EstabelecimentoId === meuId; }).map(function (a) { return a.Id; });
        datas = c.dados.carrinhoItens
            .filter(function (i) { return i.Status === "Resgatado" && i.DataResgatado && meusAnuncios.indexOf(i.AnuncioId) !== -1; })
            .map(function (i) { return new Date(i.DataResgatado); });
    }

    var nome = aba === "anuncios" ? "Anúncios" : aba === "acessos" ? "Acessos ao perfil" : aba === "avaliacoes" ? "Avaliações" : "Doações";

    function conta(de, ate) {
        return datas.filter(function (d) { return d >= de && d < ate; }).length;
    }

    var cartoes = [];
    function addCartao(p, titulo, inicioAtual, inicioAnterior) {
        var atual = conta(inicioAtual, somarMs(agora, 60000));
        var anterior = conta(inicioAnterior, inicioAtual);
        cartoes.push({ Periodo: p, Titulo: titulo, Atual: atual, Tendencia: atual > anterior ? "up" : atual < anterior ? "down" : "igual" });
    }
    addCartao("24h", nome + " nas últimas 24 horas", somarMs(agora, -24 * 3600000), somarMs(agora, -48 * 3600000));
    addCartao("7d", nome + " nos últimos 7 dias", somarMs(agora, -7 * 86400000), somarMs(agora, -14 * 86400000));
    addCartao("1m", nome + " no último mês", somarMeses(agora, -1), somarMeses(agora, -2));
    addCartao("1a", nome + " no último ano", somarMeses(agora, -12), somarMeses(agora, -24));

    var rotulos = [];
    var valores = [];
    if (periodo === "24h") {
        var horaAtual = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), agora.getHours(), 0, 0);
        for (var i = 23; i >= 0; i--) {
            var h = new Date(horaAtual.getFullYear(), horaAtual.getMonth(), horaAtual.getDate(), horaAtual.getHours() - i, 0, 0);
            var h2 = new Date(h.getFullYear(), h.getMonth(), h.getDate(), h.getHours() + 1, 0, 0);
            rotulos.push(dois(h.getHours()) + ":00");
            valores.push(conta(h, h2));
        }
    } else if (periodo === "1a") {
        var mesAtual = new Date(agora.getFullYear(), agora.getMonth(), 1);
        for (var k = 11; k >= 0; k--) {
            var m = new Date(mesAtual.getFullYear(), mesAtual.getMonth() - k, 1);
            var m2 = new Date(m.getFullYear(), m.getMonth() + 1, 1);
            rotulos.push(dois(m.getMonth() + 1) + "/" + m.getFullYear());
            valores.push(conta(m, m2));
        }
    } else {
        var dias = periodo === "1m" ? 30 : 7;
        for (var j = dias; j >= 0; j--) {
            var d = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - j);
            var d2 = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
            rotulos.push(dois(d.getDate()) + "/" + dois(d.getMonth() + 1));
            valores.push(conta(d, d2));
        }
    }

    Object.assign(viewBag, { Aba: aba, NomeAba: nome, Periodo: periodo, Rotulos: rotulos, Valores: valores, Cartoes: cartoes });
    return { html: renderizarView(c, "Insights/Index", null, viewBag) };
};

Rotas["POST Insights/GerarRelatorio"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { redirect: c.Url.Action("Index", "Home", {}) };
    }
    var meuId = c.User.Id;
    var form = await lerForm(c);
    var periodo = lerPeriodo(form.periodo);
    var agora = new Date();
    var inicio = periodo === "24h" ? somarMs(agora, -24 * 3600000)
        : periodo === "1a" ? somarMeses(agora, -12)
        : new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - (periodo === "1m" ? 30 : 7));
    var anuncios = c.dados.anuncios.filter(function (a) { return a.EstabelecimentoId === meuId; });
    var ativosAgora = anuncios.filter(function (a) { return a.Status === "Ativo" && new Date(a.DataVencimento + "T23:59:59") >= agora; }).length;
    var criados = anuncios.filter(function (a) { return new Date(a.DataCadastro) >= inicio; }).length;
    var doacoes = c.dados.notificacoes
        .filter(function (n) { return n.EstabelecimentoId === meuId && n.Categoria === "Doação" && new Date(n.DataNotificacao) >= inicio; })
        .sort(function (a, b) { return a.DataNotificacao < b.DataNotificacao ? 1 : a.DataNotificacao > b.DataNotificacao ? -1 : 0; });
    var loja = c.dados.estabelecimentos.find(function (l) { return l.Id === meuId; });
    var nomeEmpresa = __esc(loja ? loja.NomeEstabelecimento : "Estabelecimento");
    function dataHora(texto) {
        return FormatarData(texto) + " " + String(texto).slice(11, 16);
    }
    function caixa(rotulo, valor, classe) {
        return '    <div class="col-3">\n        <div class="p-3 border rounded text-center bg-light">\n            <span class="text-muted small d-block">' + rotulo + '</span>\n            <span class="fs-3 fw-bold' + classe + '">' + valor + '</span>\n        </div>\n    </div>\n';
    }
    var linhas = doacoes.length > 0
        ? doacoes.map(function (n) { return '            <tr>\n                <td>' + dataHora(n.DataNotificacao) + '</td>\n                <td class="fw-bold">' + __esc(n.Titulo) + '</td>\n            </tr>\n'; }).join("")
        : '            <tr>\n                <td colspan="2" class="text-center text-muted py-3">Nenhuma notificação de doação encontrada para este período.</td>\n            </tr>\n';
    var emissao = agora.getFullYear() + "-" + dois(agora.getMonth() + 1) + "-" + dois(agora.getDate()) + "T" + dois(agora.getHours()) + ":" + dois(agora.getMinutes());
    var html = '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n    <meta charset="UTF-8">\n    <title>Relatório de Insights e Doações - PagueZero</title>\n    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n    <style>\n        body { font-family: Arial, sans-serif; padding: 30px; background-color: #fff; }\n        @media print { .no-print { display: none !important; } }\n    </style>\n</head>\n<body onload="window.print()">\n' +
        '    <div class="no-print mb-4 d-flex justify-content-between align-items-center">\n        <button onclick="window.print()" class="btn btn-sm btn-success">Imprimir / Salvar PDF</button>\n    </div>\n' +
        '    <div class="border-bottom pb-3 mb-4 d-flex justify-content-between align-items-center">\n        <div>\n            <h2 class="fw-bold text-success mb-1">PagueZero</h2>\n            <h4 class="mb-0">Relatório de Insights e Doações</h4>\n            <p class="text-muted small mb-0">Estabelecimento: <strong>' + nomeEmpresa + '</strong></p>\n        </div>\n        <div class="text-end">\n            <p class="small text-muted mb-0">Emissão: ' + dataHora(emissao) + '</p>\n            <p class="small text-muted mb-0">Período: <strong>' + periodo.toUpperCase() + '</strong></p>\n        </div>\n    </div>\n' +
        '    <div class="row g-3 mb-4">\n' + caixa("TOTAL ANÚNCIOS", anuncios.length, "") + caixa("ATIVOS AGORA", ativosAgora, " text-success") + caixa("CRIADOS NO PERÍODO", criados, "") + caixa("DOADOS NO PERÍODO", doacoes.length, " text-primary") + '    </div>\n' +
        '    <h6 class="fw-bold mb-3">Histórico de Confirmadas no Período</h6>\n    <table class="table table-bordered align-middle">\n        <thead class="table-light">\n            <tr>\n                <th style="width: 180px;">Data e Hora</th>\n                <th>Título / Confirmação</th>\n            </tr>\n        </thead>\n        <tbody>\n' + linhas + '        </tbody>\n    </table>\n</body>\n</html>\n';
    return { html: html };
};

function agoraLocal() {
    var d = new Date();
    return d.getFullYear() + "-" + dois(d.getMonth() + 1) + "-" + dois(d.getDate()) + "T" + dois(d.getHours()) + ":" + dois(d.getMinutes()) + ":" + dois(d.getSeconds());
}

function exigirLoja(c) {
    if (c.User.IsInRole("Estabelecimento")) {
        return null;
    }
    if (!c.User.Identity.IsAuthenticated) {
        return { redirect: c.Url.Action("Login", "Conta", { ReturnUrl: c.url.pathname + c.url.search }) };
    }
    return { redirect: c.Url.Action("Index", "Home", {}) };
}

function booleano(texto) {
    return (texto || "").toLowerCase() === "true";
}

function statusEfetivo(a) {
    return a.Status === "Ativo" && ParseData(a.DataVencimento) < Hoje() ? "Vencido" : a.Status;
}

function comStatus(a) {
    return Object.assign({}, a, { Status: statusEfetivo(a) });
}

function porCadastroDesc(a, b) {
    return a.DataCadastro < b.DataCadastro ? 1 : a.DataCadastro > b.DataCadastro ? -1 : 0;
}

function meusAnuncios(c) {
    return c.dados.anuncios.filter(function (a) { return a.EstabelecimentoId === c.User.Id; });
}

function meuAnuncio(c, id) {
    if (id === null || id === undefined || isNaN(id)) {
        return null;
    }
    return meusAnuncios(c).find(function (a) { return a.Id === id; }) || null;
}

function notificar(c, titulo) {
    c.dados.notificacoes.push({
        Id: proximoId(c.dados.notificacoes),
        Titulo: titulo,
        Texto: null,
        Categoria: "Anúncio",
        DataNotificacao: agoraLocal(),
        Visualizada: false,
        TipoDestino: null,
        IdReferencia: null,
        BeneficiarioId: null,
        EstabelecimentoId: c.User.Id
    });
}

function avisoSucesso(c, mensagem) {
    c.dados.sessao.tempData = { Sucesso: mensagem };
}

function salvarAnuncios(c) {
    return Db.salvar(c.dados, ["anuncios", "notificacoes", "sessao"]);
}

function anuncioVazio() {
    return { Id: 0, Nome: "", Categoria: "", Quantidade: 0, DataVencimento: "", QuantidadePorBeneficiario: 0, RegraRetirada: 0, Observacoes: null, ImagemCaminho: null, Status: "Ativo" };
}

function dadosIndex(c) {
    var meuId = c.User.Id;
    var loja = c.dados.estabelecimentos.find(function (l) { return l.Id === meuId; }) || null;
    var meus = meusAnuncios(c);
    var ativos = meus
        .filter(function (a) { return a.Status === "Ativo" && ParseData(a.DataVencimento) >= Hoje(); })
        .sort(function (a, b) { return a.DataVencimento < b.DataVencimento ? -1 : a.DataVencimento > b.DataVencimento ? 1 : 0; })
        .map(function (a) { return Object.assign({}, a, { Estabelecimento: loja }); });
    var avaliacoes = c.dados.avaliacoes.filter(function (a) { return a.EstabelecimentoId === meuId; });
    var lista = meus
        .filter(function (a) { return a.Status !== "Cancelado" && a.Status !== "Inativo" && a.Status !== "Suspenso"; })
        .sort(porCadastroDesc)
        .map(comStatus);
    var suspensos = meus.filter(function (a) { return a.Status === "Suspenso"; }).sort(porCadastroDesc).map(comStatus);
    var inativos = meus.filter(function (a) { return a.Status === "Inativo"; }).sort(porCadastroDesc).map(comStatus);
    return {
        ativos: ativos,
        lista: lista,
        suspensos: suspensos,
        inativos: inativos,
        viewBag: { Estabelecimento: loja, Lista: lista, Suspensos: suspensos, Inativos: inativos },
        viewData: {
            Anuncios: ativos,
            NotaMedia: avaliacoes.length === 0 ? null : avaliacoes.reduce(function (t, a) { return t + a.Nota; }, 0) / avaliacoes.length,
            TotalAvaliacoes: avaliacoes.length
        }
    };
}

function historicoAnuncios(c) {
    return meusAnuncios(c).sort(porCadastroDesc).map(comStatus);
}

Rotas["GET Anuncios/Index"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var hoje = Hoje();
    meusAnuncios(c).forEach(function (a) {
        if (a.Status === "Ativo" && ParseData(a.DataVencimento) < hoje) {
            a.Status = "Vencido";
        }
    });
    var textoId = c.id || c.consulta.get("id");
    var id = textoId ? Number(textoId) : null;
    var editar = booleano(c.consulta.get("editar"));
    var abrir = booleano(c.consulta.get("abrir"));
    var d = dadosIndex(c);
    var ultimo = Number(c.dados.sessao.ultimoAnuncio) || 0;
    var porId = function (lista, valor) { return lista.find(function (a) { return a.Id === valor; }) || null; };
    var selecionado = porId(d.lista, id) || porId(d.suspensos, id) || porId(d.ativos, ultimo) || d.ativos[0] || d.lista[0] || null;
    if (selecionado) {
        c.dados.sessao.ultimoAnuncio = selecionado.Id;
    }
    await Db.salvar(c.dados, ["anuncios", "sessao"]);
    var viewBag = Object.assign({}, d.viewBag, {
        Selecionado: selecionado,
        Editando: editar && selecionado !== null,
        Abrir: (abrir || editar) && selecionado !== null
    });
    return { html: renderizarView(c, "Anuncios/Index", null, viewBag, d.viewData) };
};

Rotas["GET Anuncios/Create"] = function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var modelo = anuncioVazio();
    var viewBag = {};
    var origem = meuAnuncio(c, c.consulta.get("copiarDe") ? Number(c.consulta.get("copiarDe")) : null);
    if (origem) {
        modelo.Nome = origem.Nome;
        modelo.Categoria = origem.Categoria;
        modelo.Quantidade = origem.Quantidade;
        modelo.QuantidadePorBeneficiario = origem.QuantidadePorBeneficiario;
        modelo.RegraRetirada = origem.RegraRetirada;
        modelo.Observacoes = origem.Observacoes;
        modelo.ImagemCaminho = origem.ImagemCaminho;
        viewBag.CopiadoDe = origem.Nome;
    }
    viewBag.Historico = historicoAnuncios(c);
    return { html: renderizarView(c, "Anuncios/Create", modelo, viewBag) };
};

async function lerAnuncioForm(c) {
    var form = await lerForm(c);
    var estado = {};
    var erro = function (campo, mensagem) {
        if (!estado[campo]) {
            estado[campo] = [];
        }
        estado[campo].push(mensagem);
    };
    var inteiro = function (campo, rotulo) {
        var texto = textoDe(form[campo]).trim();
        if (texto === "") {
            erro(campo, "A value is required.");
            return 0;
        }
        if (!/^-?\d+$/.test(texto)) {
            erro(campo, "The value '" + texto + "' is not valid for " + rotulo + ".");
            return 0;
        }
        return Number(texto);
    };
    var modelo = {
        Id: /^\d+$/.test(textoDe(form.Id)) ? Number(form.Id) : 0,
        Nome: textoDe(form.Nome),
        Categoria: textoDe(form.Categoria),
        Quantidade: inteiro("Quantidade", "Quantidade"),
        DataVencimento: "",
        QuantidadePorBeneficiario: inteiro("QuantidadePorBeneficiario", "Quantidade por beneficiário"),
        RegraRetirada: /^\d+$/.test(textoDe(form.RegraRetirada)) ? Number(form.RegraRetirada) : 0,
        Observacoes: vazio(textoDe(form.Observacoes)) ? null : textoDe(form.Observacoes),
        ImagemCaminho: null,
        Status: "Ativo"
    };
    var textoData = textoDe(form.DataVencimento).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(textoData)) {
        modelo.DataVencimento = textoData;
    } else {
        modelo.DataVencimento = "0001-01-01";
        if (textoData !== "") {
            erro("DataVencimento", "The value '" + textoData + "' is not valid for Vencimento.");
        }
    }
    if (vazio(modelo.Nome)) {
        erro("Nome", "O nome do produto é obrigatório");
    }
    if (vazio(modelo.Categoria)) {
        erro("Categoria", "Informe a categoria");
    } else if (modelo.Categoria.length > 60) {
        erro("Categoria", "A categoria deve ter no máximo 60 caracteres");
    }
    if (modelo.Quantidade < 1 && !estado.Quantidade) {
        erro("Quantidade", "A quantidade deve ser maior que zero");
    }
    if (modelo.QuantidadePorBeneficiario < 1 && !estado.QuantidadePorBeneficiario) {
        erro("QuantidadePorBeneficiario", "Informe a quantidade por beneficiário");
    }
    return {
        modelo: modelo,
        estado: estado,
        erro: erro,
        imagem: form.Imagem && typeof form.Imagem !== "string" && form.Imagem.size > 0 ? form.Imagem : null,
        imagemOrigem: textoDe(form.imagemOrigem)
    };
}

function validarRegras(leitura, imagemObrigatoria) {
    var m = leitura.modelo;
    var amanha = new Date(Hoje().getTime());
    amanha.setDate(amanha.getDate() + 1);
    if (ParseData(m.DataVencimento) < amanha) {
        leitura.erro("DataVencimento", "O produto não pode vencer nas próximas 24 horas. Informe uma data a partir de amanhã.");
    }
    if (m.QuantidadePorBeneficiario > m.Quantidade) {
        leitura.erro("QuantidadePorBeneficiario", "A quantidade por beneficiário não pode ser maior que a quantidade total.");
    }
    if (!leitura.imagem) {
        if (imagemObrigatoria) {
            leitura.erro("Imagem", "Envie uma imagem do produto.");
        }
    } else {
        var extensao = leitura.imagem.name.toLowerCase().split(".").pop();
        if (["png", "jpg", "jpeg"].indexOf(extensao) === -1) {
            leitura.erro("Imagem", "A imagem deve ser PNG ou JPG.");
        } else if (leitura.imagem.size > 2 * 1024 * 1024) {
            leitura.erro("Imagem", "A imagem deve ter no máximo 2 MB.");
        }
    }
}

Rotas["POST Anuncios/Create"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var leitura = await lerAnuncioForm(c);
    var m = leitura.modelo;
    var fotoCopiada = null;
    if (!leitura.imagem && !vazio(leitura.imagemOrigem)) {
        var origem = meusAnuncios(c).find(function (a) { return a.ImagemCaminho === leitura.imagemOrigem; });
        fotoCopiada = origem ? origem.ImagemCaminho : null;
    }
    validarRegras(leitura, fotoCopiada === null);
    if (Object.keys(leitura.estado).length > 0) {
        m.ImagemCaminho = fotoCopiada;
        c.modelState = leitura.estado;
        return { html: renderizarView(c, "Anuncios/Create", m, { Historico: historicoAnuncios(c) }) };
    }
    var anuncio = {
        Id: proximoId(c.dados.anuncios),
        Nome: m.Nome,
        Categoria: m.Categoria,
        Quantidade: m.Quantidade,
        DataVencimento: m.DataVencimento,
        QuantidadePorBeneficiario: m.QuantidadePorBeneficiario,
        RegraRetirada: m.RegraRetirada,
        Observacoes: m.Observacoes,
        ImagemCaminho: fotoCopiada || await paraDataUrl(leitura.imagem),
        Status: "Ativo",
        DataDoacao: null,
        DataCadastro: agoraLocal(),
        EstabelecimentoId: c.User.Id
    };
    c.dados.anuncios.push(anuncio);
    notificar(c, "Você publicou o anúncio \"" + anuncio.Nome + "\"");
    avisoSucesso(c, "Anúncio publicado com sucesso!");
    await salvarAnuncios(c);
    return { redirect: c.Url.Action("Create", "Anuncios", {}) };
};

Rotas["GET Anuncios/Edit"] = function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    return { redirect: c.Url.Action("Index", "Anuncios", { id: c.id, editar: "true" }) };
};

Rotas["POST Anuncios/Edit"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var leitura = await lerAnuncioForm(c);
    var form = leitura.modelo;
    var anuncio = meuAnuncio(c, form.Id);
    if (!anuncio) {
        return { status: 404, html: "" };
    }
    validarRegras(leitura, false);
    if (Object.keys(leitura.estado).length > 0) {
        form.ImagemCaminho = anuncio.ImagemCaminho;
        form.Status = statusEfetivo(anuncio);
        var d = dadosIndex(c);
        c.modelState = leitura.estado;
        var viewBag = Object.assign({}, d.viewBag, { Selecionado: form, Editando: true, Abrir: true });
        return { html: renderizarView(c, "Anuncios/Index", null, viewBag, d.viewData) };
    }
    anuncio.Nome = form.Nome;
    anuncio.Categoria = form.Categoria;
    anuncio.Quantidade = form.Quantidade;
    anuncio.DataVencimento = form.DataVencimento;
    anuncio.QuantidadePorBeneficiario = form.QuantidadePorBeneficiario;
    anuncio.RegraRetirada = form.RegraRetirada;
    anuncio.Observacoes = form.Observacoes;
    if (leitura.imagem) {
        anuncio.ImagemCaminho = await paraDataUrl(leitura.imagem);
    }
    notificar(c, "Você editou o anúncio \"" + anuncio.Nome + "\"");
    avisoSucesso(c, "Anúncio atualizado com sucesso!");
    await salvarAnuncios(c);
    return { redirect: c.Url.Action("Index", "Anuncios", { id: anuncio.Id }) };
};

Rotas["POST Anuncios/Inativar"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var anuncio = meuAnuncio(c, c.id ? Number(c.id) : null);
    if (anuncio && anuncio.Status === "Ativo") {
        anuncio.Status = "Inativo";
        notificar(c, "Você inativou o anúncio \"" + anuncio.Nome + "\"");
        avisoSucesso(c, "Anúncio inativado. Você pode reativá-lo em Inativos.");
        await salvarAnuncios(c);
    }
    return { redirect: c.Url.Action("Index", "Anuncios", {}) };
};

Rotas["POST Anuncios/Reativar"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var anuncio = meuAnuncio(c, c.id ? Number(c.id) : null);
    if (anuncio && anuncio.Status === "Inativo") {
        if (ParseData(anuncio.DataVencimento) < Hoje()) {
            anuncio.Status = "Vencido";
            avisoSucesso(c, "O anúncio já venceu e foi movido para a lista.");
        } else {
            anuncio.Status = "Ativo";
            avisoSucesso(c, "Anúncio reativado.");
        }
        notificar(c, "Você reativou o anúncio \"" + anuncio.Nome + "\"");
        await salvarAnuncios(c);
    }
    return { redirect: c.Url.Action("Index", "Anuncios", {}) };
};

Rotas["GET Anuncios/Delete"] = function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    return { redirect: c.Url.Action("Index", "Anuncios", { id: c.id }) };
};

Rotas["POST Anuncios/Delete"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var anuncio = meuAnuncio(c, c.id ? Number(c.id) : null);
    if (anuncio) {
        anuncio.Status = "Cancelado";
        notificar(c, "Você excluiu o anúncio \"" + anuncio.Nome + "\"");
        avisoSucesso(c, "Anúncio excluído.");
        await salvarAnuncios(c);
    }
    return { redirect: c.Url.Action("Index", "Anuncios", {}) };
};

Rotas["GET Notas/Index"] = function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    return { html: renderizarView(c, "Notas/Index", null, {}) };
};

function minhasNotas(c) {
    return c.dados.notas.filter(function (n) { return n.EstabelecimentoId === c.User.Id; });
}

Rotas["GET Notas/Listar"] = function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var lista = minhasNotas(c)
        .sort(function (a, b) { return a.DataAtualizacao < b.DataAtualizacao ? 1 : a.DataAtualizacao > b.DataAtualizacao ? -1 : 0; })
        .map(function (n) { return { id: n.Id, titulo: n.Titulo, texto: n.Texto, dataAtualizacao: n.DataAtualizacao }; });
    return { json: lista };
};

Rotas["POST Notas/Salvar"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var dto = await c.req.json();
    var nota;
    if (dto.id > 0) {
        nota = minhasNotas(c).find(function (n) { return n.Id === dto.id; });
        if (!nota) {
            return { status: 404, html: "" };
        }
    } else {
        nota = { Id: proximoId(c.dados.notas), EstabelecimentoId: c.User.Id };
        c.dados.notas.push(nota);
    }
    nota.Titulo = (dto.titulo || "").substring(0, 100);
    nota.Texto = dto.texto || "";
    nota.DataAtualizacao = agoraLocal();
    await Db.salvar(c.dados, ["notas"]);
    return { json: { id: nota.Id, dataAtualizacao: nota.DataAtualizacao } };
};

Rotas["POST Notas/Excluir"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var id = Number(c.consulta.get("id"));
    c.dados.notas = c.dados.notas.filter(function (n) { return !(n.Id === id && n.EstabelecimentoId === c.User.Id); });
    await Db.salvar(c.dados, ["notas"]);
    return { json: { ok: true } };
};

function minhaLoja(c) {
    return c.dados.estabelecimentos.find(function (e) { return e.Id === c.User.Id; });
}

function localDe(d) {
    return d.getFullYear() + "-" + dois(d.getMonth() + 1) + "-" + dois(d.getDate()) + "T" + dois(d.getHours()) + ":" + dois(d.getMinutes()) + ":" + dois(d.getSeconds());
}

function novaNotificacaoLoja(c, titulo, categoria) {
    c.dados.notificacoes.push({
        Id: proximoId(c.dados.notificacoes),
        Titulo: titulo,
        Texto: null,
        Categoria: categoria,
        DataNotificacao: agoraLocal(),
        Visualizada: false,
        TipoDestino: null,
        IdReferencia: null,
        BeneficiarioId: null,
        EstabelecimentoId: c.User.Id
    });
}

Rotas["GET Notificacoes/Index"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var loja = minhaLoja(c);
    if (!loja) {
        return { status: 404, html: "" };
    }
    var prazo = loja.PrazoNotificacoes || 0;
    var inicio = loja.PrazoNotificacoesAlteradoEm;
    if (prazo !== 0 && inicio) {
        var limite = localDe(new Date(Date.now() - prazo * 86400000));
        if (inicio <= limite) {
            c.dados.notificacoes = c.dados.notificacoes.filter(function (n) { return !(n.EstabelecimentoId === loja.Id && n.DataNotificacao < limite); });
            await Db.salvar(c.dados, ["notificacoes"]);
        }
    }
    var lista = c.dados.notificacoes
        .filter(function (n) { return n.EstabelecimentoId === loja.Id; })
        .sort(function (a, b) { return a.DataNotificacao < b.DataNotificacao ? 1 : a.DataNotificacao > b.DataNotificacao ? -1 : 0; });
    return { html: renderizarView(c, "Notificacoes/Index", lista, { Prazo: prazo }) };
};

Rotas["POST Notificacoes/SalvarPrazo"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var campos = await lerForm(c);
    var prazo = parseInt(campos.prazo, 10) || 0;
    var volta = c.Url.Action("Ajustes", "Estabelecimentos", {}) + "#notificacoes";
    if (prazo !== 0 && prazo !== 30 && prazo !== 90) {
        return { redirect: volta };
    }
    var loja = minhaLoja(c);
    if (!loja) {
        return { status: 404, html: "" };
    }
    var resumos = campos.resumos === "true";
    var mudou = false;
    if ((loja.PrazoNotificacoes || 0) !== prazo) {
        loja.PrazoNotificacoes = prazo;
        loja.PrazoNotificacoesAlteradoEm = agoraLocal();
        novaNotificacaoLoja(c, prazo === 0
            ? "A partir de agora, suas notificações não serão mais excluídas automaticamente"
            : "A partir de agora, suas notificações serão excluídas após " + prazo + " dias", "Ajustes");
        mudou = true;
    }
    if (loja.ResumosAutomaticos !== resumos) {
        loja.ResumosAutomaticos = resumos;
        novaNotificacaoLoja(c, resumos
            ? "Os resumos automáticos de insights foram ativados"
            : "Os resumos automáticos de insights foram desativados", "Ajustes");
        mudou = true;
    }
    if (mudou) {
        avisoSucesso(c, "Preferência de notificações salva.");
        await Db.salvar(c.dados, ["estabelecimentos", "notificacoes", "sessao"]);
    }
    return { redirect: volta };
};

var TERMO_TEXTO = null;

async function carregarTermo() {
    if (TERMO_TEXTO === null) {
        var resposta = await fetch(BASE + "termos/termo-adesao.html");
        TERMO_TEXTO = resposta.ok ? (await resposta.text()).replace(/^\uFEFF/, "") : "";
    }
}

function senhaConfere(informada, armazenada) {
    return !!informada && !!armazenada && informada === armazenada;
}

function erroLoja(c, texto, fragmento) {
    c.dados.sessao.tempData = { Erro: texto };
    return Db.salvar(c.dados, ["sessao"]).then(function () {
        return { redirect: c.Url.Action("Ajustes", "Estabelecimentos", {}) + "#" + fragmento };
    });
}

function viewAjustes(c, loja, estado, viewData) {
    c.modelState = estado || {};
    return { html: renderizarView(c, "Estabelecimentos/Ajustes", loja, viewData || {}) };
}

Rotas["GET Estabelecimentos/Ajustes"] = function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var loja = minhaLoja(c);
    if (!loja) {
        return { redirect: c.Url.Action("Index", "Home", {}) };
    }
    return viewAjustes(c, loja);
};

Rotas["POST Estabelecimentos/Ajustes"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var atual = minhaLoja(c);
    if (!atual) {
        return { redirect: c.Url.Action("Index", "Home", {}) };
    }
    var form = await lerForm(c);
    var modelo = {
        Id: atual.Id,
        Perfil: form.Perfil === "0" || form.Perfil === "1" ? Number(form.Perfil) : null,
        NomeEstabelecimento: textoDe(form.NomeEstabelecimento),
        CNPJ: atual.CNPJ,
        Email: textoDe(form.Email),
        Telefone: textoDe(form.Telefone),
        Cep: textoDe(form.Cep),
        Numero: textoDe(form.Numero),
        Logradouro: textoDe(form.Logradouro),
        Bairro: textoDe(form.Bairro),
        Cidade: textoDe(form.Cidade),
        Estado: textoDe(form.Estado)
    };
    var latitudeTexto = textoDe(form.latitudeTexto);
    var longitudeTexto = textoDe(form.longitudeTexto);
    var imagem = form.Imagem && typeof form.Imagem !== "string" && form.Imagem.size > 0 ? form.Imagem : null;
    var estado = {};
    var erro = function (campo, mensagem) {
        if (!estado[campo]) {
            estado[campo] = mensagem;
        }
    };

    if (vazio(modelo.NomeEstabelecimento)) {
        erro("NomeEstabelecimento", "O nome é obrigatório");
    }
    if (vazio(modelo.Email)) {
        erro("Email", "O email é obrigatório");
    }
    if (modelo.Telefone.length > 20) {
        erro("Telefone", "The field Telefone must be a string with a maximum length of 20.");
    }
    if (vazio(modelo.Cep)) {
        erro("Cep", "O CEP é obrigatório");
    }
    if (vazio(modelo.Numero)) {
        erro("Numero", "O número é obrigatório");
    } else if (!/^-?\d+$/.test(modelo.Numero.trim())) {
        erro("Numero", "The value '" + modelo.Numero + "' is not valid for Numero.");
    }
    if (vazio(modelo.Logradouro)) {
        erro("Logradouro", "O logradouro é obrigatório");
    }
    if (vazio(modelo.Bairro)) {
        erro("Bairro", "O bairro é obrigatório");
    }
    if (vazio(modelo.Cidade)) {
        erro("Cidade", "A cidade é obrigatório");
    }
    if (!senhaConfere(textoDe(form.senhaAtual), atual.Senha)) {
        erro("", "A senha atual está incorreta.");
    }
    if (c.dados.estabelecimentos.some(function (e) { return igual(e.Email, modelo.Email) && e.Id !== atual.Id; })) {
        erro("Email", "Este e-mail já está em uso.");
    }
    if (imagem) {
        var extensao = imagem.name.toLowerCase().split(".").pop();
        if (["png", "jpg", "jpeg"].indexOf(extensao) === -1) {
            erro("Imagem", "A imagem deve ser PNG ou JPG.");
        } else if (imagem.size > 2 * 1024 * 1024) {
            erro("Imagem", "A imagem deve ter no máximo 2 MB.");
        }
    }
    var latitude = null;
    var longitude = null;
    if (!(vazio(latitudeTexto) && vazio(longitudeTexto))) {
        latitude = lerCoordenada(latitudeTexto, 90);
        longitude = lerCoordenada(longitudeTexto, 180);
        if (latitude === null || longitude === null) {
            latitude = null;
            longitude = null;
            erro("", "Coordenadas inválidas. Use números como -19.916700.");
        }
    }

    if (Object.keys(estado).length > 0) {
        modelo.Perfil = modelo.Perfil === null ? atual.Perfil : modelo.Perfil;
        modelo.ImagemCaminho = atual.ImagemCaminho;
        modelo.PrazoNotificacoes = atual.PrazoNotificacoes;
        modelo.PrazoHistoricos = atual.PrazoHistoricos;
        modelo.ResumosAutomaticos = atual.ResumosAutomaticos;
        modelo.CodigoMestreHash = atual.CodigoMestreHash;
        modelo.Latitude = atual.Latitude;
        modelo.Longitude = atual.Longitude;
        return viewAjustes(c, modelo, estado, {
            LatitudeTexto: vazio(latitudeTexto) ? null : latitudeTexto,
            LongitudeTexto: vazio(longitudeTexto) ? null : longitudeTexto
        });
    }

    if (modelo.Perfil !== null) {
        atual.Perfil = modelo.Perfil;
    }
    atual.NomeEstabelecimento = modelo.NomeEstabelecimento;
    atual.Email = modelo.Email;
    atual.Telefone = vazio(modelo.Telefone) ? null : modelo.Telefone;
    atual.Cep = modelo.Cep;
    atual.Numero = Number(modelo.Numero);
    atual.Logradouro = modelo.Logradouro;
    atual.Bairro = modelo.Bairro;
    atual.Cidade = modelo.Cidade;
    atual.Estado = vazio(modelo.Estado) ? null : modelo.Estado;
    if (latitude !== null && longitude !== null) {
        atual.Latitude = latitude;
        atual.Longitude = longitude;
    }
    if (imagem) {
        atual.ImagemCaminho = await paraDataUrl(imagem);
    }
    novaNotificacaoLoja(c, "Os dados do seu perfil foram atualizados", "Perfil");
    avisoSucesso(c, "Perfil atualizado com sucesso.");
    await Db.salvar(c.dados, ["estabelecimentos", "notificacoes", "sessao"]);
    return { redirect: c.Url.Action("Ajustes", "Estabelecimentos", {}) };
};

Rotas["POST Estabelecimentos/SalvarSenha"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var atual = minhaLoja(c);
    var form = await lerForm(c);
    var nova = textoDe(form.novaSenha);
    if (!senhaConfere(textoDe(form.senhaAtual), atual.Senha)) {
        return erroLoja(c, "A senha atual está incorreta.", "seguranca");
    }
    if (nova.length < 6) {
        return erroLoja(c, "A nova senha deve ter ao menos 6 caracteres.", "seguranca");
    }
    atual.Senha = nova;
    novaNotificacaoLoja(c, "Sua senha foi alterada", "Segurança");
    avisoSucesso(c, "Senha alterada com sucesso.");
    await Db.salvar(c.dados, ["estabelecimentos", "notificacoes", "sessao"]);
    return { redirect: c.Url.Action("Ajustes", "Estabelecimentos", {}) + "#seguranca" };
};

Rotas["POST Estabelecimentos/Delete"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var atual = minhaLoja(c);
    var form = await lerForm(c);
    if (!senhaConfere(textoDe(form.senhaAtual), atual.Senha)) {
        return erroLoja(c, "A senha atual está incorreta.", "seguranca");
    }
    if (!vazio(atual.CodigoMestreHash)) {
        var informado = textoDe(form.codigoMestre).replace(/-/g, "").replace(/ /g, "").trim().toUpperCase();
        if (!senhaConfere(informado, atual.CodigoMestreHash)) {
            return erroLoja(c, "O código mestre está incorreto.", "seguranca");
        }
    }
    var id = atual.Id;
    var dados = c.dados;
    var idsAvaliacoes = dados.avaliacoes.filter(function (a) { return a.EstabelecimentoId === id; }).map(function (a) { return a.Id; });
    var idsAnuncios = dados.anuncios.filter(function (a) { return a.EstabelecimentoId === id; }).map(function (a) { return a.Id; });
    var dele = function (n) { return n.EstabelecimentoId !== id; };
    dados.avaliacoes = dados.avaliacoes.filter(dele);
    dados.denunciasComentario = dados.denunciasComentario.filter(function (d) { return idsAvaliacoes.indexOf(d.AvaliacaoId) === -1; });
    dados.notificacoes = dados.notificacoes.filter(dele);
    dados.notas = dados.notas.filter(dele);
    dados.visitasPerfil = dados.visitasPerfil.filter(dele);
    dados.carrinhoItens = dados.carrinhoItens.filter(function (i) { return idsAnuncios.indexOf(i.AnuncioId) === -1; });
    dados.anuncios = dados.anuncios.filter(dele);
    dados.inatividades = dados.inatividades.filter(function (i) { return !(i.Tipo === "Estabelecimento" && i.PerfilId === id); });
    dados.estabelecimentos = dados.estabelecimentos.filter(function (e) { return e.Id !== id; });
    dados.sessao = { tipo: null, id: null, flash: { tipo: "error", mensagem: "Sua conta foi excluída com sucesso." } };
    await Db.salvar(dados, ["estabelecimentos", "avaliacoes", "denunciasComentario", "notificacoes", "notas", "visitasPerfil", "carrinhoItens", "anuncios", "inatividades", "sessao"]);
    return { redirect: c.Url.Action("Index", "Home", {}) };
};

Rotas["POST Historicos/SalvarPrazo"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var form = await lerForm(c);
    var prazo = parseInt(form.prazo, 10);
    var volta = c.Url.Action("Ajustes", "Estabelecimentos", {}) + "#historicos";
    if (prazo !== 0 && prazo !== 30 && prazo !== 90) {
        return { redirect: volta };
    }
    var loja = minhaLoja(c);
    if ((loja.PrazoHistoricos || 0) !== prazo) {
        loja.PrazoHistoricos = prazo;
        loja.PrazoHistoricosAlteradoEm = agoraLocal();
        novaNotificacaoLoja(c, prazo === 0
            ? "A partir de agora, seus históricos não serão mais excluídos automaticamente"
            : "A partir de agora, seus históricos serão excluídos após " + prazo + " dias", "Ajustes");
        avisoSucesso(c, "Preferência de históricos salva.");
        await Db.salvar(c.dados, ["estabelecimentos", "notificacoes", "sessao"]);
    }
    return { redirect: volta };
};

Rotas["POST Termo/Aceitar"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var loja = minhaLoja(c);
    loja.TermoAceitoVersao = TermoAdesao.Versao;
    loja.TermoAceitoEm = agoraLocal();
    novaNotificacaoLoja(c, "Você aceitou o Termo de Adesão de " + FormatarData(TermoAdesao.Versao), "Ajustes");
    await Db.salvar(c.dados, ["estabelecimentos", "notificacoes"]);
    return { html: "" };
};

Rotas["GET Termo/Baixar"] = function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return exigirLoja(c);
    }
    var html = "<!DOCTYPE html><html lang=\"pt-br\"><head><meta charset=\"utf-8\"><title>Termo de Adesão - Pague Zero</title></head>"
        + "<body style=\"font-family:Arial,sans-serif;max-width:800px;margin:24px auto;line-height:1.5\">"
        + "<h1>Termo de Adesão - Pague Zero</h1>"
        + "<p>Última atualização: " + FormatarData(TermoAdesao.Versao) + "</p>"
        + TERMO_TEXTO
        + "</body></html>";
    return { html: html, arquivo: { tipo: "text/html", nome: "Termo-de-Adesao-Pague-Zero.html" } };
};

Rotas["POST CodigoMestre/Dispensar"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var loja = minhaLoja(c);
    if (loja.CodigoMestreDefinido) {
        return { status: 409, html: "" };
    }
    loja.CodigoMestreHash = null;
    loja.CodigoMestreDefinido = true;
    await Db.salvar(c.dados, ["estabelecimentos"]);
    return { html: "" };
};

Rotas["POST CodigoMestre/Gerar"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var loja = minhaLoja(c);
    if (loja.CodigoMestreDefinido) {
        return { status: 409, html: "" };
    }
    var letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var sorteio = crypto.getRandomValues(new Uint32Array(12));
    var codigo = "";
    for (var i = 0; i < 12; i++) {
        codigo += letras.charAt(sorteio[i] % letras.length);
    }
    loja.CodigoMestreHash = codigo;
    await Db.salvar(c.dados, ["estabelecimentos"]);
    return { json: { codigo: codigo } };
};

Rotas["POST CodigoMestre/Confirmar"] = async function (c) {
    if (!c.User.IsInRole("Estabelecimento")) {
        return { status: 401, html: "" };
    }
    var loja = minhaLoja(c);
    if (loja.CodigoMestreDefinido || vazio(loja.CodigoMestreHash)) {
        return { status: 409, html: "" };
    }
    loja.CodigoMestreDefinido = true;
    c.dados.notificacoes.push({
        Id: proximoId(c.dados.notificacoes),
        Titulo: "Você ativou o código mestre",
        Texto: "Ele é único e não pode ser trocado. A partir de agora, para excluir o estabelecimento você precisa da senha atual e do código mestre. Se perder o código, não será possível excluir a conta.",
        Categoria: "Ajustes",
        DataNotificacao: agoraLocal(),
        Visualizada: false,
        TipoDestino: null,
        IdReferencia: null,
        BeneficiarioId: null,
        EstabelecimentoId: c.User.Id
    });
    await Db.salvar(c.dados, ["estabelecimentos", "notificacoes"]);
    return { html: "" };
};

function linhaInatividade(c) {
    var tipo = c.User.IsInRole("Estabelecimento") ? "Estabelecimento" : c.User.IsInRole("Beneficiario") ? "Beneficiario" : null;
    if (!tipo) {
        return null;
    }
    var linha = c.dados.inatividades.find(function (i) { return i.Tipo === tipo && i.PerfilId === c.User.Id; });
    if (!linha) {
        linha = { Id: proximoId(c.dados.inatividades), Tipo: tipo, PerfilId: c.User.Id, UltimaAtividade: agoraLocal(), PrazoMeses: 12, AvisoVisto: false };
        c.dados.inatividades.push(linha);
    }
    return linha;
}

Rotas["POST Inatividade/Visto"] = async function (c) {
    var linha = linhaInatividade(c);
    if (!linha) {
        return { status: 401, html: "" };
    }
    linha.AvisoVisto = true;
    await Db.salvar(c.dados, ["inatividades"]);
    return { html: "" };
};

Rotas["POST Inatividade/SalvarPrazo"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var form = await lerForm(c);
    var meses = parseInt(form.meses, 10);
    var volta = c.Url.Action("Ajustes", "Estabelecimentos", {}) + "#privacidade";
    if (meses !== 3 && meses !== 6 && meses !== 12) {
        return { redirect: volta };
    }
    var linha = linhaInatividade(c);
    if (linha.PrazoMeses !== meses) {
        linha.PrazoMeses = meses;
        linha.UltimaAtividade = agoraLocal();
        var texto = meses === 12 ? "1 ano" : meses + " meses";
        c.dados.notificacoes.push({
            Id: proximoId(c.dados.notificacoes),
            Titulo: "O prazo de exclusão por inatividade foi alterado para " + texto,
            Texto: "Se o estabelecimento ficar " + texto + " sem uso, ele será excluído automaticamente junto com os dados.",
            Categoria: "Ajustes",
            DataNotificacao: agoraLocal(),
            Visualizada: false,
            TipoDestino: null,
            IdReferencia: null,
            BeneficiarioId: null,
            EstabelecimentoId: linha.PerfilId
        });
        avisoSucesso(c, "Prazo de inatividade salvo.");
        await Db.salvar(c.dados, ["inatividades", "notificacoes", "sessao"]);
    }
    return { redirect: volta };
};

function itemCompleto(c, item) {
    var anuncio = c.dados.anuncios.find(function (a) { return a.Id === item.AnuncioId; });
    var carrinho = c.dados.carrinhos.find(function (k) { return k.Id === item.CarrinhoId; }) || {};
    var loja = c.dados.estabelecimentos.find(function (e) { return e.Id === anuncio.EstabelecimentoId; }) || {};
    var beneficiario = c.dados.beneficiarios.find(function (b) { return b.Id === carrinho.BeneficiarioId; }) || {};
    return Object.assign({}, item, {
        Anuncio: Object.assign({}, anuncio, { Estabelecimento: loja }),
        Carrinho: Object.assign({}, carrinho, { Beneficiario: beneficiario })
    });
}

function buscarItensDoacao(c, codigo) {
    if (!codigo || codigo.length !== 8) {
        return { itens: [], erro: "Informe o código de 8 caracteres do carrinho." };
    }
    var carrinho = c.dados.carrinhos.find(function (k) { return k.Codigo === codigo; });
    if (!carrinho) {
        return { itens: [], erro: "Código não encontrado." };
    }
    var hoje = Hoje();
    var itens = c.dados.carrinhoItens
        .filter(function (i) { return i.CarrinhoId === carrinho.Id && i.Status === "Selecionado"; })
        .map(function (i) { return itemCompleto(c, i); })
        .filter(function (i) { return i.Anuncio.EstabelecimentoId === c.User.Id && ParseData(i.Anuncio.DataVencimento) >= hoje; });
    if (itens.length === 0) {
        return { itens: itens, erro: "Esse carrinho não tem produtos do seu estabelecimento disponíveis para retirada." };
    }
    return { itens: itens, erro: null };
}

Rotas["GET Doacao/Index"] = function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var viewBag = {};
    var comprovante = (c.consulta.get("comprovante") || "").trim();
    var codigo = (c.consulta.get("codigo") || "").trim();
    if (comprovante) {
        var lista = comprovante.split(",").map(function (s) { return parseInt(s, 10) || 0; }).filter(function (n) { return n > 0; });
        var resgatados = c.dados.carrinhoItens
            .filter(function (i) { return lista.indexOf(i.Id) !== -1 && i.Status === "Resgatado"; })
            .map(function (i) { return itemCompleto(c, i); })
            .filter(function (i) { return i.Anuncio.EstabelecimentoId === c.User.Id; });
        if (resgatados.length > 0) {
            viewBag.Comprovante = resgatados;
        }
    } else if (codigo) {
        codigo = codigo.toUpperCase();
        var busca = buscarItensDoacao(c, codigo);
        if (busca.erro) {
            viewBag.Erro = busca.erro;
        } else {
            viewBag.Codigo = codigo;
            viewBag.Itens = busca.itens;
            viewBag.Beneficiario = busca.itens[0].Carrinho.Beneficiario.NomeCompleto;
        }
    }
    viewBag.Historico = c.dados.carrinhoItens
        .filter(function (i) { return i.Status === "Resgatado"; })
        .map(function (i) { return itemCompleto(c, i); })
        .filter(function (i) { return i.Anuncio.EstabelecimentoId === c.User.Id; })
        .sort(function (a, b) { return a.DataResgatado < b.DataResgatado ? 1 : a.DataResgatado > b.DataResgatado ? -1 : 0; })
        .slice(0, 100);
    return { html: renderizarView(c, "Doacao/Index", null, viewBag) };
};

Rotas["GET Doacao/Confirmar"] = function (c) {
    return { redirect: c.Url.Action("Index", "Doacao", {}) };
};

Rotas["POST Doacao/Confirmar"] = async function (c) {
    var negado = exigirLoja(c);
    if (negado) {
        return negado;
    }
    var dados = await c.req.formData();
    var codigo = (dados.get("codigo") || "").trim().toUpperCase();
    var ids = dados.getAll("ids").map(function (s) { return parseInt(s, 10); });
    var busca = buscarItensDoacao(c, codigo);
    var volta = c.Url.Action("Index", "Doacao", {});
    if (busca.erro) {
        c.dados.sessao.tempData = { Erro: busca.erro };
        await Db.salvar(c.dados, ["sessao"]);
        return { redirect: volta };
    }
    var escolhidos = busca.itens.filter(function (i) { return ids.indexOf(i.Id) !== -1; });
    if (escolhidos.length === 0) {
        c.dados.sessao.tempData = { Erro: "Selecione pelo menos um produto para doar." };
        await Db.salvar(c.dados, ["sessao"]);
        return { redirect: c.Url.Action("Index", "Doacao", { codigo: codigo }) };
    }
    var agora = agoraLocal();
    var beneficiarioId = escolhidos[0].Carrinho.BeneficiarioId;
    var nomeBeneficiario = escolhidos[0].Carrinho.Beneficiario.NomeCompleto || "o beneficiário";
    var notificacao = function (campos) {
        c.dados.notificacoes.push(Object.assign({
            Id: proximoId(c.dados.notificacoes),
            Texto: null,
            Visualizada: false,
            TipoDestino: null,
            IdReferencia: null,
            BeneficiarioId: null,
            EstabelecimentoId: null,
            DataNotificacao: agora
        }, campos));
    };
    escolhidos.forEach(function (escolhido) {
        var item = c.dados.carrinhoItens.find(function (i) { return i.Id === escolhido.Id; });
        var anuncio = c.dados.anuncios.find(function (a) { return a.Id === item.AnuncioId; });
        item.Status = "Resgatado";
        item.DataResgatado = agora;
        anuncio.Quantidade -= 1;
        if (anuncio.Quantidade < anuncio.QuantidadePorBeneficiario) {
            anuncio.QuantidadePorBeneficiario = anuncio.Quantidade;
        }
        if (anuncio.Quantidade <= 0) {
            anuncio.Quantidade = 0;
            anuncio.Status = "Doado";
            anuncio.DataDoacao = agora;
        }
        notificacao({ BeneficiarioId: beneficiarioId, Titulo: "Sua doação de \"" + anuncio.Nome + "\" foi confirmada!", Categoria: "Doação", TipoDestino: "Doacao", IdReferencia: item.Id });
        notificacao({ BeneficiarioId: beneficiarioId, Titulo: "Que tal avaliar o estabelecimento pela doação de \"" + anuncio.Nome + "\"?", Texto: "Toque aqui para avaliar.", Categoria: "Doação", TipoDestino: "Doacao", IdReferencia: item.Id });
        notificacao({ EstabelecimentoId: c.User.Id, Titulo: "Você doou \"" + anuncio.Nome + "\" para " + nomeBeneficiario, Categoria: "Doação" });
    });
    await Db.salvar(c.dados, ["carrinhoItens", "anuncios", "notificacoes"]);
    return { redirect: c.Url.Action("Index", "Doacao", { comprovante: escolhidos.map(function (i) { return i.Id; }).join(",") }) };
};


function exigirBeneficiario(c) {
    if (c.User.IsInRole("Beneficiario")) {
        return null;
    }
    if (!c.User.Identity.IsAuthenticated) {
        return { redirect: c.Url.Action("Login", "Conta", { ReturnUrl: c.url.pathname + c.url.search }) };
    }
    return { redirect: c.Url.Action("Index", "Home", {}) };
}

function porDataDesc(campo) {
    return function (a, b) { return a[campo] < b[campo] ? 1 : a[campo] > b[campo] ? -1 : 0; };
}

Rotas["GET Notificacao/Painel"] = function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var lista = c.dados.notificacoes
        .filter(function (n) { return n.BeneficiarioId === c.User.Id; })
        .sort(porDataDesc("DataNotificacao"));
    return { html: renderizarParcial(c, "Shared/_Notificacoes", lista) };
};

Rotas["POST Notificacao/Visualizar"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    c.dados.notificacoes.forEach(function (n) {
        if (n.BeneficiarioId === c.User.Id) {
            n.Visualizada = true;
        }
    });
    await Db.salvar(c.dados, ["notificacoes"]);
    return { html: "" };
};

Rotas["POST Notificacao/Limpar"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    c.dados.notificacoes = c.dados.notificacoes.filter(function (n) { return n.BeneficiarioId !== c.User.Id; });
    await Db.salvar(c.dados, ["notificacoes"]);
    return { html: "" };
};

function gerarCodigoCarrinho(c) {
    var letras = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    var codigo;
    do {
        var prefixo = "";
        for (var i = 0; i < 4; i++) {
            prefixo += letras.charAt(Math.floor(Math.random() * letras.length));
        }
        codigo = prefixo + (1000 + Math.floor(Math.random() * 9000));
    } while (c.dados.carrinhos.some(function (k) { return k.Codigo === codigo; }));
    return codigo;
}

async function obterCarrinho(c) {
    var carrinho = c.dados.carrinhos.find(function (k) { return k.BeneficiarioId === c.User.Id; });
    if (!carrinho) {
        carrinho = { Id: proximoId(c.dados.carrinhos), Codigo: gerarCodigoCarrinho(c), BeneficiarioId: c.User.Id };
        c.dados.carrinhos.push(carrinho);
        await Db.salvar(c.dados, ["carrinhos"]);
    }
    return carrinho;
}

function carrinhoCompleto(c, carrinho) {
    var itens = c.dados.carrinhoItens
        .filter(function (i) { return i.CarrinhoId === carrinho.Id && c.dados.anuncios.some(function (a) { return a.Id === i.AnuncioId; }); })
        .sort(function (a, b) { return a.Id - b.Id; })
        .map(function (i) { return itemCompleto(c, i); });
    return Object.assign({}, carrinho, { Itens: itens });
}

async function painelCarrinho(c) {
    var carrinho = await obterCarrinho(c);
    return { html: renderizarParcial(c, "Carrinho/_Carrinho", carrinhoCompleto(c, carrinho)) };
}

Rotas["GET Carrinho/Painel"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    return painelCarrinho(c);
};

Rotas["POST Carrinho/Adicionar"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var carrinho = await obterCarrinho(c);
    var anuncioId = parseInt((await lerForm(c)).anuncioId, 10);
    var anuncio = c.dados.anuncios.find(function (a) { return a.Id === anuncioId; });
    if (anuncio && statusEfetivo(anuncio) === "Ativo" && anuncio.Quantidade > 0 && ParseData(anuncio.DataVencimento) >= Hoje()) {
        var jaNoCarrinho = c.dados.carrinhoItens.filter(function (i) { return i.CarrinhoId === carrinho.Id && i.AnuncioId === anuncioId && i.Status === "Selecionado"; }).length;
        var limite = Math.max(1, Math.min(anuncio.QuantidadePorBeneficiario, anuncio.Quantidade));
        if (jaNoCarrinho < limite) {
            c.dados.carrinhoItens.push({ Id: proximoId(c.dados.carrinhoItens), CarrinhoId: carrinho.Id, AnuncioId: anuncioId, Status: "Selecionado", DataResgatado: null });
            await Db.salvar(c.dados, ["carrinhoItens"]);
        }
    }
    return painelCarrinho(c);
};

Rotas["POST Carrinho/Remover"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var carrinho = await obterCarrinho(c);
    var anuncioId = parseInt((await lerForm(c)).anuncioId, 10);
    var item = c.dados.carrinhoItens
        .filter(function (i) { return i.CarrinhoId === carrinho.Id && i.AnuncioId === anuncioId && i.Status === "Selecionado"; })
        .sort(function (a, b) { return a.Id - b.Id; })[0];
    if (item) {
        c.dados.carrinhoItens = c.dados.carrinhoItens.filter(function (i) { return i.Id !== item.Id; });
        await Db.salvar(c.dados, ["carrinhoItens"]);
    }
    return painelCarrinho(c);
};

Rotas["POST Carrinho/Trocar"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var carrinho = await obterCarrinho(c);
    carrinho.Codigo = gerarCodigoCarrinho(c);
    await Db.salvar(c.dados, ["carrinhos"]);
    return painelCarrinho(c);
};

Rotas["GET Carrinho/Doacao"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var carrinho = carrinhoCompleto(c, await obterCarrinho(c));
    var id = Number(c.id);
    var referencia = carrinho.Itens.find(function (i) { return i.Id === id && i.Status === "Resgatado"; });
    if (!referencia) {
        return { status: 404, html: "" };
    }
    var itens = carrinho.Itens
        .filter(function (i) { return i.Status === "Resgatado" && i.DataResgatado === referencia.DataResgatado && i.Anuncio.EstabelecimentoId === referencia.Anuncio.EstabelecimentoId; })
        .sort(function (a, b) { return a.Id - b.Id; });
    var viewBag = { NotasLojas: {}, ComentariosLojas: {}, NotasProdutos: {} };
    c.dados.avaliacoes.forEach(function (a) {
        if (a.BeneficiarioId === c.User.Id && viewBag.NotasLojas[a.EstabelecimentoId] === undefined) {
            viewBag.NotasLojas[a.EstabelecimentoId] = a.Nota;
            viewBag.ComentariosLojas[a.EstabelecimentoId] = a.Comentario || "";
        }
    });
    (c.dados.avaliacoesProduto || []).forEach(function (a) {
        if (a.BeneficiarioId === c.User.Id && viewBag.NotasProdutos[a.AnuncioId] === undefined) {
            viewBag.NotasProdutos[a.AnuncioId] = a.Nota;
        }
    });
    return { html: renderizarParcial(c, "Carrinho/_DoacaoDetalhe", itens, {}, {}, viewBag) };
};


function meuPerfil(c) {
    return c.dados.beneficiarios.find(function (b) { return b.Id === c.User.Id; }) || null;
}

function ehAjax(c) {
    return c.req.headers.get("X-Requested-With") === "XMLHttpRequest";
}

function exibirPerfil(c, modelo, estado) {
    var viewData = { Editando: Object.keys(estado).length > 0 };
    c.modelState = estado;
    if (ehAjax(c)) {
        return { html: renderizarParcial(c, "Perfil/_FormPerfil", modelo, viewData, estado) };
    }
    return { html: renderizarView(c, "Perfil/Index", modelo, {}, viewData) };
}

function novaNotificacaoPerfil(c, titulo, categoria, destino) {
    c.dados.notificacoes.push({
        Id: proximoId(c.dados.notificacoes),
        Titulo: titulo,
        Texto: null,
        Categoria: categoria,
        DataNotificacao: agoraLocal(),
        Visualizada: false,
        TipoDestino: destino,
        IdReferencia: null,
        BeneficiarioId: c.User.Id,
        EstabelecimentoId: null
    });
}

Rotas["GET Perfil/Index"] = function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var atual = meuPerfil(c);
    if (!atual) {
        return { redirect: c.Url.Action("Login", "Conta", {}) };
    }
    return exibirPerfil(c, Object.assign({}, atual, { SenhalUsuario: "" }), {});
};

Rotas["POST Perfil/Index"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var atual = meuPerfil(c);
    if (!atual) {
        return { redirect: c.Url.Action("Login", "Conta", {}) };
    }
    var form = await lerForm(c);
    var modelo = {
        Id: atual.Id,
        NomeCompleto: textoDe(form.NomeCompleto),
        NomeUsuario: atual.NomeUsuario,
        EmailUsuario: textoDe(form.EmailUsuario),
        SenhalUsuario: "",
        ImagemCaminho: atual.ImagemCaminho
    };
    var senhaAtual = textoDe(form.senhaAtual);
    var novaSenha = textoDe(form.novaSenha);
    var confirmarSenha = textoDe(form.confirmarSenha);
    var imagem = form.Imagem && typeof form.Imagem !== "string" && form.Imagem.size > 0 ? form.Imagem : null;
    var estado = {};
    var erro = function (campo, mensagem) {
        if (!estado[campo]) {
            estado[campo] = mensagem;
        }
    };

    if (vazio(modelo.NomeCompleto)) {
        erro("NomeCompleto", "É obrigatório informar o seu nome completo");
    }
    if (vazio(modelo.EmailUsuario)) {
        erro("EmailUsuario", "É obrigatório informar o e-mail de usuário");
    }
    if (senhaAtual === "") {
        erro("", "Informe sua senha atual.");
    } else if (!senhaConfere(senhaAtual, atual.SenhalUsuario)) {
        erro("", "A senha atual está incorreta.");
    }
    if (c.dados.beneficiarios.some(function (b) { return igual(b.EmailUsuario, modelo.EmailUsuario) && b.Id !== atual.Id; })) {
        erro("EmailUsuario", "Este e-mail já está cadastrado.");
    }
    if (novaSenha !== "" && novaSenha.length < 4) {
        erro("", "A nova senha deve ter ao menos 4 caracteres.");
    }
    if (novaSenha !== "" && novaSenha !== confirmarSenha) {
        erro("", "As senhas não coincidem.");
    }
    if (imagem) {
        var extensao = imagem.name.toLowerCase().split(".").pop();
        if (["png", "jpg", "jpeg"].indexOf(extensao) === -1) {
            erro("Imagem", "A imagem deve ser PNG ou JPG.");
        } else if (imagem.size > 2 * 1024 * 1024) {
            erro("Imagem", "A imagem deve ter no máximo 2 MB.");
        }
    }

    if (Object.keys(estado).length > 0) {
        return exibirPerfil(c, modelo, estado);
    }

    atual.NomeCompleto = modelo.NomeCompleto;
    atual.EmailUsuario = modelo.EmailUsuario;
    if (imagem) {
        atual.ImagemCaminho = await paraDataUrl(imagem);
    }
    novaNotificacaoPerfil(c, "Os dados do seu perfil foram atualizados", "Perfil", "Perfil");
    if (novaSenha !== "") {
        atual.SenhalUsuario = novaSenha;
        novaNotificacaoPerfil(c, "Sua senha foi alterada", "Segurança", null);
    }
    c.dados.sessao.tempData = { Sucesso: "Perfil atualizado com sucesso." };
    if (!ehAjax(c)) {
        c.dados.sessao.flash = { tipo: "success", mensagem: "Perfil atualizado com sucesso." };
    }
    await Db.salvar(c.dados, ["beneficiarios", "notificacoes", "sessao"]);
    return { redirect: c.Url.Action("Index", "Perfil", {}) };
};

Rotas["POST Perfil/Excluir"] = async function (c) {
    var negado = exigirBeneficiario(c);
    if (negado) {
        return negado;
    }
    var atual = meuPerfil(c);
    if (!atual) {
        return { redirect: c.Url.Action("Login", "Conta", {}) };
    }
    var form = await lerForm(c);
    if (!senhaConfere(textoDe(form.senhaAtual), atual.SenhalUsuario)) {
        c.dados.sessao.tempData = { Erro: "A senha atual está incorreta." };
        await Db.salvar(c.dados, ["sessao"]);
        return { redirect: c.Url.Action("Index", "Perfil", {}) };
    }
    var id = atual.Id;
    var dados = c.dados;
    var idsAvaliacoes = dados.avaliacoes.filter(function (a) { return a.BeneficiarioId === id; }).map(function (a) { return a.Id; });
    dados.avaliacoes = dados.avaliacoes.filter(function (a) { return a.BeneficiarioId !== id; });
    dados.avaliacoes.forEach(function (a) {
        a.Reacoes = (a.Reacoes || []).filter(function (r) { return !(r.Papel === "Beneficiario" && r.UsuarioId === id); });
    });
    dados.denunciasComentario = dados.denunciasComentario.filter(function (d) {
        return idsAvaliacoes.indexOf(d.AvaliacaoId) === -1 && !(d.Papel === "Beneficiario" && d.UsuarioId === id);
    });
    dados.avaliacoesProduto = dados.avaliacoesProduto.filter(function (a) { return a.BeneficiarioId !== id; });
    dados.denunciasEstabelecimento = dados.denunciasEstabelecimento.filter(function (d) { return d.BeneficiarioId !== id; });
    dados.notificacoes = dados.notificacoes.filter(function (n) { return n.BeneficiarioId !== id; });
    var carrinho = dados.carrinhos.find(function (k) { return k.BeneficiarioId === id; });
    if (carrinho) {
        var itens = dados.carrinhoItens.filter(function (i) { return i.CarrinhoId === carrinho.Id; });
        var resgatados = itens.some(function (i) { return i.Status === "Resgatado"; });
        dados.carrinhoItens = dados.carrinhoItens.filter(function (i) { return i.CarrinhoId !== carrinho.Id || i.Status === "Resgatado"; });
        if (resgatados) {
            carrinho.BeneficiarioId = null;
        } else {
            dados.carrinhos = dados.carrinhos.filter(function (k) { return k.Id !== carrinho.Id; });
        }
    }
    dados.inatividades = dados.inatividades.filter(function (i) { return !(i.Tipo === "Beneficiario" && i.PerfilId === id); });
    dados.beneficiarios = dados.beneficiarios.filter(function (b) { return b.Id !== id; });
    dados.sessao = { tipo: null, id: null, flash: { tipo: "success", mensagem: "Sua conta foi excluída." } };
    await Db.salvar(dados, ["beneficiarios", "avaliacoes", "denunciasComentario", "avaliacoesProduto", "denunciasEstabelecimento", "notificacoes", "carrinhos", "carrinhoItens", "inatividades", "sessao"]);
    return { redirect: c.Url.Action("Index", "Home", {}) };
};


function papelDe(c) {
    return c.User.IsInRole("Estabelecimento") ? "Estabelecimento" : c.User.IsInRole("Beneficiario") ? "Beneficiario" : "";
}

function negar(c, papeis) {
    var papel = papelDe(c);
    if (papel === "") {
        return { status: 401, html: "" };
    }
    return papeis.indexOf(papel) === -1 ? { status: 403, html: "" } : null;
}

function ruim() {
    return { status: 400, html: "" };
}

function naoAchou() {
    return { status: 404, html: "" };
}

function semDenuncias(dados, filtro) {
    dados.denunciasComentario = dados.denunciasComentario.filter(function (d) { return !filtro(d); });
}

Rotas["POST Avaliacoes/Avaliar"] = async function (c) {
    var negado = negar(c, ["Beneficiario"]);
    if (negado) {
        return negado;
    }
    var dados = c.dados;
    var corpo = await c.req.formData();
    var lojaId = Number(corpo.get("estabelecimentoId"));
    var nota = Number(corpo.get("nota"));
    var comentario = textoDe(corpo.get("comentario")).trim();
    comentario = comentario === "" ? null : comentario;
    if (!(nota >= 1 && nota <= 5) || (comentario !== null && comentario.length > 100)) {
        return ruim();
    }
    var id = c.User.Id;
    var carrinho = dados.carrinhos.find(function (k) { return k.BeneficiarioId === id; });
    var resgatados = [];
    if (carrinho) {
        dados.carrinhoItens.forEach(function (i) {
            var anuncio = dados.anuncios.find(function (a) { return a.Id === i.AnuncioId; });
            if (i.CarrinhoId === carrinho.Id && i.Status === "Resgatado" && anuncio && anuncio.EstabelecimentoId === lojaId && resgatados.indexOf(i.AnuncioId) === -1) {
                resgatados.push(i.AnuncioId);
            }
        });
    }
    if (resgatados.length === 0) {
        return { status: 403, html: "" };
    }
    var agora = agoraLocal();
    var avaliacao = dados.avaliacoes.find(function (a) { return a.EstabelecimentoId === lojaId && a.BeneficiarioId === id; });
    if (!avaliacao) {
        dados.avaliacoes.push({
            Id: proximoId(dados.avaliacoes),
            EstabelecimentoId: lojaId,
            BeneficiarioId: id,
            Nota: nota,
            Comentario: comentario,
            DataAvaliacao: agora,
            Resposta: null,
            DataResposta: null,
            Reacoes: []
        });
    } else {
        avaliacao.Nota = nota;
        if (comentario !== null) {
            avaliacao.Comentario = comentario;
        }
    }
    var anuncioIds = corpo.getAll("anuncioIds").map(Number);
    var notasItens = corpo.getAll("notasItens").map(Number);
    var total = Math.min(anuncioIds.length, notasItens.length);
    for (var n = 0; n < total; n++) {
        var anuncioId = anuncioIds[n];
        var notaItem = notasItens[n];
        if (!(notaItem >= 1 && notaItem <= 5) || resgatados.indexOf(anuncioId) === -1) {
            continue;
        }
        var existente = dados.avaliacoesProduto.find(function (p) { return p.AnuncioId === anuncioId && p.BeneficiarioId === id; });
        if (!existente) {
            dados.avaliacoesProduto.push({ Id: proximoId(dados.avaliacoesProduto), AnuncioId: anuncioId, BeneficiarioId: id, Nota: notaItem, Data: agora });
        } else if (existente.Nota !== notaItem) {
            existente.Nota = notaItem;
            existente.Data = agora;
        }
    }
    await Db.salvar(dados, ["avaliacoes", "avaliacoesProduto"]);
    return { html: "" };
};

Rotas["POST Avaliacoes/ExcluirComentario"] = async function (c) {
    var negado = negar(c, ["Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await lerForm(c);
    var lojaId = Number(corpo.estabelecimentoId);
    var avaliacao = c.dados.avaliacoes.find(function (a) { return a.EstabelecimentoId === lojaId && a.BeneficiarioId === c.User.Id; });
    if (!avaliacao) {
        return naoAchou();
    }
    avaliacao.Comentario = null;
    avaliacao.Resposta = null;
    avaliacao.DataResposta = null;
    avaliacao.Reacoes = [];
    semDenuncias(c.dados, function (d) { return d.AvaliacaoId === avaliacao.Id; });
    await Db.salvar(c.dados, ["avaliacoes", "denunciasComentario"]);
    return { html: "" };
};

Rotas["POST Avaliacoes/Responder"] = async function (c) {
    var negado = negar(c, ["Estabelecimento"]);
    if (negado) {
        return negado;
    }
    var corpo = await lerForm(c);
    var texto = textoDe(corpo.texto).trim();
    if (texto === "" || texto.length > 500) {
        return ruim();
    }
    var id = Number(corpo.id);
    var avaliacao = c.dados.avaliacoes.find(function (a) { return a.Id === id && a.EstabelecimentoId === c.User.Id; });
    if (!avaliacao) {
        return naoAchou();
    }
    if (avaliacao.Resposta) {
        return { status: 409, html: "" };
    }
    avaliacao.Resposta = texto;
    avaliacao.DataResposta = agoraLocal();
    await Db.salvar(c.dados, ["avaliacoes"]);
    return { json: { resposta: avaliacao.Resposta, data: DataHora(avaliacao.DataResposta) } };
};

Rotas["POST Avaliacoes/ExcluirResposta"] = async function (c) {
    var negado = negar(c, ["Estabelecimento"]);
    if (negado) {
        return negado;
    }
    var corpo = await lerForm(c);
    var id = Number(corpo.id);
    var avaliacao = c.dados.avaliacoes.find(function (a) { return a.Id === id && a.EstabelecimentoId === c.User.Id; });
    if (!avaliacao) {
        return naoAchou();
    }
    avaliacao.Resposta = null;
    avaliacao.DataResposta = null;
    semDenuncias(c.dados, function (d) { return d.AvaliacaoId === id && d.Alvo === "Resposta"; });
    await Db.salvar(c.dados, ["avaliacoes", "denunciasComentario"]);
    return { html: "" };
};

Rotas["POST Avaliacoes/Excluir"] = async function (c) {
    var negado = negar(c, ["Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await lerForm(c);
    var id = Number(corpo.id);
    var avaliacao = c.dados.avaliacoes.find(function (a) { return a.Id === id && a.BeneficiarioId === c.User.Id; });
    if (!avaliacao) {
        return naoAchou();
    }
    semDenuncias(c.dados, function (d) { return d.AvaliacaoId === id; });
    c.dados.avaliacoes = c.dados.avaliacoes.filter(function (a) { return a.Id !== id; });
    await Db.salvar(c.dados, ["avaliacoes", "denunciasComentario"]);
    return { html: "" };
};

Rotas["POST Avaliacoes/Reagir"] = async function (c) {
    var negado = negar(c, ["Estabelecimento", "Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await lerForm(c);
    if (String(corpo.positiva).toLowerCase() !== "true") {
        return ruim();
    }
    var papel = papelDe(c);
    var usuarioId = c.User.Id;
    var id = Number(corpo.id);
    var avaliacao = c.dados.avaliacoes.find(function (a) { return a.Id === id; });
    if (!avaliacao) {
        return naoAchou();
    }
    if (vazio(avaliacao.Comentario) || (papel === "Beneficiario" && avaliacao.BeneficiarioId === usuarioId)) {
        return ruim();
    }
    var minha = 1;
    var existente = avaliacao.Reacoes.find(function (r) { return r.Papel === papel && r.UsuarioId === usuarioId; });
    if (!existente) {
        avaliacao.Reacoes.push({ Papel: papel, UsuarioId: usuarioId, Positiva: true });
    } else {
        avaliacao.Reacoes = avaliacao.Reacoes.filter(function (r) { return r !== existente; });
        minha = 0;
    }
    await Db.salvar(c.dados, ["avaliacoes"]);
    var positivas = avaliacao.Reacoes.filter(function (r) { return r.Positiva; }).length;
    return { json: { excluida: false, positivas: positivas, negativas: 0, minha: minha } };
};


var DIAS_JANELA = 7;
var DIAS_SUSPENSAO = 7;
var SUSPENSOES_PARA_BANIR = 3;
var LIMITE_ANUNCIO_GRAVE = 5;
var LIMITE_ANUNCIO_LEVE = 10;
var HORAS_PARA_EXCLUIR = 24;
var FATOR_RESPOSTA = 2;

var MOTIVOS_ANUNCIO = {
    fraudulento: "anúncio fraudulento",
    ilegal: "produto ilegal",
    errado: "anúncio errado",
    outro: "outro motivo"
};

var MOTIVOS_LOJA = {
    golpe: { rotulo: "golpe ou fraude", limite: 10 },
    pagamento: { rotulo: "exigiu pagamento para liberar doação", limite: 10 },
    nao_estabelecimento: { rotulo: "não é um estabelecimento", limite: 10 },
    se_passando: { rotulo: "está se passando por um estabelecimento", limite: 10 },
    mau_tratamento: { rotulo: "mau tratamento aos beneficiários", limite: 20 }
};

var LIMITES_COMENTARIO = { falsa: 5, assedio: 3, violencia: 3, automutilacao: 3, golpe: 5, privacidade: 5, outro: 3 };

function motivosValidos(corpo, tabela) {
    var lista = [];
    corpo.getAll("motivos").forEach(function (m) {
        if (Object.prototype.hasOwnProperty.call(tabela, m) && lista.indexOf(m) === -1) {
            lista.push(m);
        }
    });
    return lista;
}

function temMotivo(lista, motivo) {
    return lista.split(",").indexOf(motivo) !== -1;
}

function resumir(texto) {
    return texto.length > 60 ? texto.substring(0, 60) + "…" : texto;
}

function recusa(mensagem, status) {
    return { status: status, json: { mensagem: mensagem } };
}

function notificarDenuncia(dados, lojaId, titulo, texto, referencia) {
    dados.notificacoes.push({
        Id: proximoId(dados.notificacoes),
        Titulo: titulo,
        Texto: texto,
        Categoria: "Denúncia",
        DataNotificacao: agoraLocal(),
        Visualizada: false,
        TipoDestino: null,
        IdReferencia: referencia === undefined ? null : referencia,
        BeneficiarioId: null,
        EstabelecimentoId: lojaId
    });
}

function desde(dias) {
    return localDe(new Date(Date.now() - dias * 24 * 3600 * 1000));
}

function limiteComentario(listas, alvo) {
    var menor = 3;
    var achou = [];
    listas.forEach(function (l) {
        l.split(",").forEach(function (m) {
            if (LIMITES_COMENTARIO[m] !== undefined) {
                achou.push(LIMITES_COMENTARIO[m]);
            }
        });
    });
    if (achou.length > 0) {
        menor = Math.min.apply(null, achou);
    }
    return alvo === "Resposta" ? menor * FATOR_RESPOSTA : menor;
}

function atualizarAgendamento(dados, avaliacao, alvo) {
    var listas = dados.denunciasComentario
        .filter(function (d) { return d.AvaliacaoId === avaliacao.Id && d.Alvo === alvo; })
        .map(function (d) { return d.Motivos; });
    var atingiu = listas.length > 0 && listas.length >= limiteComentario(listas, alvo);
    var campo = alvo === "Comentario" ? "ExclusaoComentarioEm" : "ExclusaoRespostaEm";
    if (!atingiu) {
        avaliacao[campo] = null;
    } else if (!avaliacao[campo]) {
        avaliacao[campo] = localDe(new Date(Date.now() + HORAS_PARA_EXCLUIR * 3600 * 1000));
    }
}

var COMENTARIOS_PARA_SUSPENDER = 5;

function notificarModeracao(dados, lojaId, pessoaId, titulo, texto) {
    dados.notificacoes.push({
        Id: proximoId(dados.notificacoes),
        Titulo: titulo,
        Texto: texto,
        Categoria: "Denúncia",
        DataNotificacao: agoraLocal(),
        Visualizada: false,
        TipoDestino: null,
        IdReferencia: null,
        BeneficiarioId: pessoaId,
        EstabelecimentoId: lojaId
    });
}

function suspenderOuBanir(conta, limiteBanir, quantas, tipoTexto, notificar) {
    conta.Suspensoes = (conta.Suspensoes || 0) + 1;
    if (conta.Suspensoes >= limiteBanir) {
        conta.Banido = true;
        notificar("Sua conta foi banida", "Você atingiu " + limiteBanir + " suspensões.");
    } else {
        conta.SuspensoAte = localDe(new Date(Date.now() + DIAS_SUSPENSAO * 24 * 3600 * 1000));
        notificar("Sua conta foi suspensa por " + DIAS_SUSPENSAO + " dias", "Você teve " + quantas + " " + tipoTexto + " excluídos por denúncias em 30 dias. Com " + limiteBanir + " suspensões a conta é banida.");
    }
}

function removerComentarioDenunciado(dados, av, agora) {
    av.Comentario = null;
    av.Resposta = null;
    av.DataResposta = null;
    av.ExclusaoComentarioEm = null;
    av.ExclusaoRespostaEm = null;
    av.Reacoes = [];
    dados.denunciasComentario = dados.denunciasComentario.filter(function (d) { return d.AvaliacaoId !== av.Id; });
    dados.comentariosRemovidos.push({ Id: proximoId(dados.comentariosRemovidos), BeneficiarioId: av.BeneficiarioId, EstabelecimentoId: av.EstabelecimentoId, Alvo: "Comentario", Data: agora });
    notificarModeracao(dados, av.EstabelecimentoId, null, "Um comentário foi excluído por denúncias", null);
    notificarModeracao(dados, null, av.BeneficiarioId, "Seu comentário foi excluído por denúncias", null);
    var inicio = desde(30);
    var removidos = dados.comentariosRemovidos.filter(function (r) { return r.BeneficiarioId === av.BeneficiarioId && r.Alvo === "Comentario" && r.Data >= inicio; });
    var pessoa = dados.beneficiarios.find(function (b) { return b.Id === av.BeneficiarioId; });
    if (pessoa && removidos.length >= COMENTARIOS_PARA_SUSPENDER) {
        dados.comentariosRemovidos = dados.comentariosRemovidos.filter(function (r) { return removidos.indexOf(r) === -1; });
        suspenderOuBanir(pessoa, SUSPENSOES_PARA_BANIR, COMENTARIOS_PARA_SUSPENDER, "comentários", function (t, x) { notificarModeracao(dados, null, pessoa.Id, t, x); });
    }
}

function removerRespostaDenunciada(dados, av, agora) {
    av.Resposta = null;
    av.DataResposta = null;
    av.ExclusaoRespostaEm = null;
    dados.denunciasComentario = dados.denunciasComentario.filter(function (d) { return !(d.AvaliacaoId === av.Id && d.Alvo === "Resposta"); });
    dados.comentariosRemovidos.push({ Id: proximoId(dados.comentariosRemovidos), BeneficiarioId: av.BeneficiarioId, EstabelecimentoId: av.EstabelecimentoId, Alvo: "Resposta", Data: agora });
    notificarModeracao(dados, av.EstabelecimentoId, null, "Uma resposta sua foi excluída por denúncias", null);
    var inicio = desde(30);
    var limiteExcluidas = COMENTARIOS_PARA_SUSPENDER * FATOR_RESPOSTA;
    var removidas = dados.comentariosRemovidos.filter(function (r) { return r.EstabelecimentoId === av.EstabelecimentoId && r.Alvo === "Resposta" && r.Data >= inicio; });
    var loja = dados.estabelecimentos.find(function (e) { return e.Id === av.EstabelecimentoId; });
    if (loja && removidas.length >= limiteExcluidas) {
        dados.comentariosRemovidos = dados.comentariosRemovidos.filter(function (r) { return removidas.indexOf(r) === -1; });
        suspenderOuBanir(loja, SUSPENSOES_PARA_BANIR * FATOR_RESPOSTA, limiteExcluidas, "respostas", function (t, x) { notificarModeracao(dados, loja.Id, null, t, x); });
    }
}

async function exclusaoAutomatica(dados) {
    dados.comentariosRemovidos = dados.comentariosRemovidos || [];
    var agora = agoraLocal();
    var alterou = false;
    dados.avaliacoes.forEach(function (av) {
        if (av.ExclusaoComentarioEm && av.ExclusaoComentarioEm <= agora) {
            alterou = true;
            atualizarAgendamento(dados, av, "Comentario");
            if (av.ExclusaoComentarioEm && av.Comentario && av.Comentario.trim() !== "") {
                removerComentarioDenunciado(dados, av, agora);
                return;
            }
            av.ExclusaoComentarioEm = null;
        }
        if (av.ExclusaoRespostaEm && av.ExclusaoRespostaEm <= agora) {
            alterou = true;
            atualizarAgendamento(dados, av, "Resposta");
            if (av.ExclusaoRespostaEm && av.Resposta && av.Resposta.trim() !== "") {
                removerRespostaDenunciada(dados, av, agora);
                return;
            }
            av.ExclusaoRespostaEm = null;
        }
    });
    if (alterou) {
        await Db.salvar(dados, ["avaliacoes", "denunciasComentario", "comentariosRemovidos", "notificacoes", "beneficiarios", "estabelecimentos"]);
    }
}

Rotas["POST Denuncias/DenunciarEstabelecimento"] = async function (c) {
    var negado = negar(c, ["Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await c.req.formData();
    var escolhidos = motivosValidos(corpo, MOTIVOS_LOJA);
    if (escolhidos.length === 0) {
        return recusa("Escolha ao menos um motivo.", 400);
    }
    var dados = c.dados;
    var id = Number(corpo.get("id"));
    var loja = dados.estabelecimentos.find(function (e) { return e.Id === id; });
    if (!loja) {
        return naoAchou();
    }
    var agora = agoraLocal();
    var inicio = desde(DIAS_JANELA);
    var jaDenunciou = dados.denunciasEstabelecimento.some(function (d) {
        return d.EstabelecimentoId === id && d.BeneficiarioId === c.User.Id && d.Data >= inicio;
    });
    if (jaDenunciou) {
        return recusa("Você já denunciou este estabelecimento nos últimos " + DIAS_JANELA + " dias.", 409);
    }
    dados.denunciasEstabelecimento.push({
        Id: proximoId(dados.denunciasEstabelecimento),
        EstabelecimentoId: id,
        BeneficiarioId: c.User.Id,
        Motivos: escolhidos.join(","),
        Data: agora
    });
    var recentes = dados.denunciasEstabelecimento.filter(function (d) { return d.EstabelecimentoId === id && d.Data >= inicio; });
    var atingido = Object.keys(MOTIVOS_LOJA).find(function (m) {
        return recentes.filter(function (d) { return temMotivo(d.Motivos, m); }).length >= MOTIVOS_LOJA[m].limite;
    });
    if (atingido) {
        var regra = MOTIVOS_LOJA[atingido];
        dados.denunciasEstabelecimento = dados.denunciasEstabelecimento.filter(function (d) { return recentes.indexOf(d) === -1; });
        loja.Suspensoes = (loja.Suspensoes || 0) + 1;
        if (loja.Suspensoes >= SUSPENSOES_PARA_BANIR) {
            loja.Banido = true;
            loja.SuspensoAte = "9999-12-31T00:00:00";
            notificarDenuncia(dados, id, "Sua conta foi banida", "Você atingiu " + SUSPENSOES_PARA_BANIR + " suspensões.");
        } else {
            loja.SuspensoAte = localDe(new Date(Date.now() + DIAS_SUSPENSAO * 24 * 3600 * 1000));
            notificarDenuncia(dados, id, "Sua conta foi suspensa por " + DIAS_SUSPENSAO + " dias", "Você recebeu " + regra.limite + " denúncias por " + regra.rotulo + " em " + DIAS_JANELA + " dias. Com " + SUSPENSOES_PARA_BANIR + " suspensões a conta é banida.");
        }
    }
    await Db.salvar(dados, ["denunciasEstabelecimento", "estabelecimentos", "notificacoes"]);
    return { html: "" };
};

Rotas["POST Denuncias/DenunciarAnuncio"] = async function (c) {
    var negado = negar(c, ["Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await c.req.formData();
    var escolhidos = motivosValidos(corpo, MOTIVOS_ANUNCIO);
    if (escolhidos.length === 0) {
        return recusa("Escolha ao menos um motivo.", 400);
    }
    var dados = c.dados;
    var id = Number(corpo.get("id"));
    var anuncio = dados.anuncios.find(function (a) { return a.Id === id; });
    if (!anuncio || statusEfetivo(anuncio) !== "Ativo") {
        return naoAchou();
    }
    var inicio = desde(DIAS_JANELA);
    var jaDenunciou = dados.denunciasAnuncio.some(function (d) {
        return d.AnuncioId === id && d.BeneficiarioId === c.User.Id && d.Data >= inicio;
    });
    if (jaDenunciou) {
        return recusa("Você já denunciou este anúncio nos últimos " + DIAS_JANELA + " dias.", 409);
    }
    dados.denunciasAnuncio.push({
        Id: proximoId(dados.denunciasAnuncio),
        AnuncioId: id,
        BeneficiarioId: c.User.Id,
        Motivos: escolhidos.join(","),
        Data: agoraLocal()
    });
    escolhidos.forEach(function (motivo) {
        var titulo = "Seu anúncio \"" + resumir(anuncio.Nome) + "\" foi denunciado: " + MOTIVOS_ANUNCIO[motivo];
        var jaNotificado = dados.notificacoes.some(function (n) {
            return n.EstabelecimentoId === anuncio.EstabelecimentoId && n.IdReferencia === id && n.Titulo === titulo;
        });
        if (jaNotificado) {
            return;
        }
        var grave = motivo === "fraudulento" || motivo === "ilegal";
        var texto = grave
            ? "Com " + LIMITE_ANUNCIO_GRAVE + " denúncias de anúncio fraudulento ou produto ilegal em " + DIAS_JANELA + " dias, o anúncio é suspenso automaticamente."
            : "Com " + LIMITE_ANUNCIO_LEVE + " denúncias de anúncio errado ou outro motivo em " + DIAS_JANELA + " dias, o anúncio é suspenso automaticamente.";
        notificarDenuncia(dados, anuncio.EstabelecimentoId, titulo, texto, id);
    });
    var recentes = dados.denunciasAnuncio.filter(function (d) { return d.AnuncioId === id && d.Data >= inicio; });
    var graves = recentes.filter(function (d) { return temMotivo(d.Motivos, "fraudulento") || temMotivo(d.Motivos, "ilegal"); }).length;
    var leves = recentes.filter(function (d) { return temMotivo(d.Motivos, "errado") || temMotivo(d.Motivos, "outro"); }).length;
    if (graves >= LIMITE_ANUNCIO_GRAVE || leves >= LIMITE_ANUNCIO_LEVE) {
        anuncio.Status = "Suspenso";
        notificarDenuncia(dados, anuncio.EstabelecimentoId, "Seu anúncio \"" + resumir(anuncio.Nome) + "\" foi suspenso", "Ele recebeu denúncias suficientes em 7 dias e saiu da Home. Veja em Meus anúncios, na Lista.", id);
    }
    await Db.salvar(dados, ["denunciasAnuncio", "anuncios", "notificacoes"]);
    return { html: "" };
};

Rotas["POST Denuncias/Denunciar"] = async function (c) {
    var negado = negar(c, ["Estabelecimento", "Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await c.req.formData();
    var alvo = textoDe(corpo.get("alvo"));
    if (alvo !== "Comentario" && alvo !== "Resposta") {
        return ruim();
    }
    var escolhidos = motivosValidos(corpo, LIMITES_COMENTARIO);
    if (escolhidos.length === 0) {
        return recusa("Escolha ao menos um motivo.", 400);
    }
    var dados = c.dados;
    var papel = papelDe(c);
    var usuarioId = c.User.Id;
    var id = Number(corpo.get("id"));
    var avaliacao = dados.avaliacoes.find(function (a) { return a.Id === id; });
    if (!avaliacao) {
        return naoAchou();
    }
    if (alvo === "Comentario") {
        if (vazio(avaliacao.Comentario)) {
            return naoAchou();
        }
        if (papel === "Beneficiario" && avaliacao.BeneficiarioId === usuarioId) {
            return ruim();
        }
        if (papel === "Estabelecimento" && avaliacao.EstabelecimentoId !== usuarioId) {
            return { status: 403, html: "" };
        }
    } else {
        if (vazio(avaliacao.Resposta)) {
            return naoAchou();
        }
        if (papel !== "Beneficiario") {
            return { status: 403, html: "" };
        }
    }
    var jaDenunciou = dados.denunciasComentario.some(function (d) {
        return d.AvaliacaoId === id && d.Alvo === alvo && d.Papel === papel && d.UsuarioId === usuarioId;
    });
    if (jaDenunciou) {
        return recusa("Você já denunciou este conteúdo.", 409);
    }
    dados.denunciasComentario.push({
        Id: proximoId(dados.denunciasComentario),
        AvaliacaoId: id,
        UsuarioId: usuarioId,
        Papel: papel,
        Alvo: alvo,
        Motivos: escolhidos.join(","),
        Data: agoraLocal()
    });
    atualizarAgendamento(dados, avaliacao, alvo);
    await Db.salvar(dados, ["denunciasComentario", "avaliacoes"]);
    return { json: { excluido: false } };
};

Rotas["POST Denuncias/Retirar"] = async function (c) {
    var negado = negar(c, ["Estabelecimento", "Beneficiario"]);
    if (negado) {
        return negado;
    }
    var corpo = await lerForm(c);
    var alvo = textoDe(corpo.alvo);
    if (alvo !== "Comentario" && alvo !== "Resposta") {
        return ruim();
    }
    var dados = c.dados;
    var papel = papelDe(c);
    var id = Number(corpo.id);
    var denuncia = dados.denunciasComentario.find(function (d) {
        return d.AvaliacaoId === id && d.Alvo === alvo && d.Papel === papel && d.UsuarioId === c.User.Id;
    });
    if (!denuncia) {
        return naoAchou();
    }
    dados.denunciasComentario = dados.denunciasComentario.filter(function (d) { return d !== denuncia; });
    var avaliacao = dados.avaliacoes.find(function (a) { return a.Id === id; });
    if (avaliacao) {
        atualizarAgendamento(dados, avaliacao, alvo);
    }
    await Db.salvar(dados, ["denunciasComentario", "avaliacoes"]);
    return { html: "" };
};

Rotas["GET Denuncias/Minhas"] = function (c) {
    var negado = negar(c, ["Estabelecimento", "Beneficiario"]);
    if (negado) {
        return negado;
    }
    var alvo = c.consulta.get("alvo");
    if (alvo !== "Comentario" && alvo !== "Resposta") {
        return ruim();
    }
    var papel = papelDe(c);
    var ids = c.dados.denunciasComentario
        .filter(function (d) { return d.Alvo === alvo && d.Papel === papel && d.UsuarioId === c.User.Id; })
        .map(function (d) { return d.AvaliacaoId; });
    return { json: ids };
};


Rotas["GET Home/Termos"] = function (c) {
    return { html: renderizarView(c, "Home/Termos", null) };
};

Rotas["GET Home/Privacy"] = function (c) {
    return { html: renderizarView(c, "Home/Privacy", null) };
};
