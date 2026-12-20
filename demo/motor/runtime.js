"use strict";

var BASE = new URL(self.registration.scope).pathname;
var Views = self.Views || (self.Views = {});

var TROCAS_HTML = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" };

function HtmlString(texto) {
    return { __html: texto };
}

function __esc(valor) {
    if (valor === null || valor === undefined) {
        return "";
    }
    if (typeof valor === "object" && valor.__html !== undefined) {
        return valor.__html;
    }
    return String(valor).replace(/[&<>"']/g, function (c) {
        return TROCAS_HTML[c];
    });
}

function __attr(nome, valor) {
    if (valor === null || valor === undefined || valor === false) {
        return "";
    }
    if (valor === true) {
        return " " + nome + '="' + nome + '"';
    }
    return " " + nome + '="' + __esc(valor) + '"';
}

function Hoje() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
}

function ParseData(texto) {
    var partes = String(texto).slice(0, 10).split("-").map(Number);
    return new Date(partes[0], partes[1] - 1, partes[2]);
}

function FormatarData(texto) {
    var partes = String(texto).slice(0, 10).split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function DataHora(texto) {
    return texto ? FormatarData(texto) + " " + String(texto).slice(11, 16) : null;
}

function Dias(vencimento) {
    return Math.round((ParseData(vencimento) - Hoje()) / 86400000);
}

function Imagem(caminho) {
    if (caminho && caminho.charAt(0) === "/") {
        return BASE.slice(0, -1) + caminho;
    }
    return caminho;
}

function criarUrl(rota) {
    return {
        Content: function (caminho) {
            if (caminho.indexOf("~/") === 0) {
                return BASE + caminho.slice(2);
            }
            if (caminho.charAt(0) === "/" && caminho.charAt(1) !== "/" && caminho.indexOf(BASE) !== 0) {
                return Imagem(caminho);
            }
            return caminho;
        },
        Action: function (acao, controlador, valores) {
            controlador = controlador || rota.controller;
            acao = acao || rota.action;
            var extras = Object.assign({}, valores);
            var id = extras.id;
            delete extras.id;
            var caminho = "";
            if (!(controlador === "Home" && acao === "Index" && (id === undefined || id === null))) {
                caminho = controlador;
                if (acao !== "Index" || (id !== undefined && id !== null)) {
                    caminho += "/" + acao;
                }
                if (id !== undefined && id !== null) {
                    caminho += "/" + id;
                }
            }
            var consulta = Object.keys(extras)
                .filter(function (k) { return extras[k] !== null && extras[k] !== undefined; })
                .map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(extras[k]); })
                .join("&");
            return BASE + caminho + (consulta ? "?" + consulta : "");
        }
    };
}

var Modelos = {
    LoginViewModel: {
        Identificador: { display: "E-mail ou usuário", obrigatorio: "Informe o e-mail ou o nome de usuário", tipo: "text" },
        Senha: { display: "Senha", obrigatorio: "Informe a senha", tipo: "password" }
    },
    Beneficiario: {
        NomeCompleto: { display: "Nome completo", obrigatorio: "É obrigatório informar o seu nome completo", tipo: "text" },
        NomeUsuario: { display: "Nome de usuário", obrigatorio: "É obrigatório informar o nome de usuário", tipo: "text" },
        EmailUsuario: { display: "E-mail", obrigatorio: "É obrigatório informar o e-mail de usuário", tipo: "text" },
        SenhalUsuario: { display: "Senha", obrigatorio: "A senha é obrigatória", tipo: "password" }
    },
    Anuncio: {
        Id: { display: "Id", obrigatorio: "The Id field is required.", tipo: "hidden" },
        Nome: { display: "Nome do produto", obrigatorio: "O nome do produto é obrigatório", tipo: "text" },
        Categoria: { display: "Categoria", obrigatorio: "Informe a categoria", tipo: "hidden", extras: { "data-val-length": "A categoria deve ter no máximo 60 caracteres", "data-val-length-max": "60" } },
        DataVencimento: { display: "Vencimento", obrigatorio: "A data de vencimento é obrigatória", tipo: "hidden", padrao: "0001-01-01" },
        Observacoes: { display: "Observações", tipo: "text" },
        Imagem: { display: "Imagem", tipo: "file" }
    },
    Estabelecimento: {
        Perfil: { display: "Perfil", tipo: "radio" },
        NomeEstabelecimento: { display: "Nome do Estabelecimento", obrigatorio: "O nome é obrigatório", tipo: "text" },
        CNPJ: { display: "CNPJ", obrigatorio: "O CNPJ é obrigatório", tipo: "text" },
        Email: { display: "Email", obrigatorio: "O email é obrigatório", tipo: "text" },
        Telefone: { display: "Telefone", tipo: "text", extras: { "data-val-length": "The field Telefone must be a string with a maximum length of 20.", "data-val-length-max": "20" } },
        Cep: { display: "Cep", obrigatorio: "O CEP é obrigatório", tipo: "text" },
        Numero: { display: "Numero", obrigatorio: "O número é obrigatório", tipo: "number", extras: { "data-val-number": "The field Numero must be a number." } },
        Logradouro: { display: "Logradouro", obrigatorio: "O logradouro é obrigatório", tipo: "text" },
        Bairro: { display: "Bairro", obrigatorio: "O bairro é obrigatório", tipo: "text" },
        Cidade: { display: "Cidade", obrigatorio: "A cidade é obrigatório", tipo: "text" },
        Estado: { display: "Estado", tipo: "select" },
        Senha: {
            display: "Senha",
            obrigatorio: "A senha é obrigatória",
            tipo: "password",
            extras: {
                "data-val-minlength": "A senha deve ter no mínimo 4 caracteres.",
                "data-val-minlength-min": "4",
                "data-val-regex": "A senha deve conter pelo menos uma letra, um número e um caractere especial.",
                "data-val-regex-pattern": "^(?=.*[a-zA-Z])(?=.*\\d)(?=.*[@$!%*?&#.\\-_])[A-Za-z\\d@$!%*?&#.\\-_]{4,}$"
            }
        },
        SenhaConfirmacao: {
            display: "SenhaConfirmacao",
            obrigatorio: "A confirmação da senha é obrigatória.",
            tipo: "password",
            extras: { "data-val-equalto": "As senhas não coincidem.", "data-val-equalto-other": "*.Senha" }
        }
    }
};

var PerfilItens = [{ Value: "0", Text: "Mercado" }, { Value: "1", Text: "Drogaria" }];

var TermoAdesao = { Versao: "2026-11-09" };

var ESTADOS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];

var EstadoItens = ESTADOS.map(function (nome, i) {
    return { Value: String(i), Text: nome };
});

function __classeValidacao(estado, campo) {
    return estado && estado[campo] ? "field-validation-error" : "field-validation-valid";
}

function __mensagensResumo(estado, modo) {
    var lista = [];
    Object.keys(estado || {}).forEach(function (chave) {
        if (modo === "All" || chave === "") {
            lista = lista.concat(estado[chave]);
        }
    });
    return lista;
}

function __classeResumo(estado, modo) {
    return __mensagensResumo(estado, modo).length > 0 ? "validation-summary-errors" : "validation-summary-valid";
}

function __classeCampo(estado, campo) {
    return estado && estado[campo] ? " input-validation-error" : "";
}

function __resumoValidacao(estado, modo) {
    var mensagens = __mensagensResumo(estado, modo);
    if (mensagens.length === 0) {
        return '<ul><li style="display:none"></li></ul>';
    }
    return "<ul>" + mensagens.map(function (m) { return "<li>" + __esc(m) + "</li>"; }).join("") + "</ul>";
}

var Campos = {
    input: function (tipoModelo, modelo, campo, existentes) {
        var meta = Modelos[tipoModelo][campo];
        var saida = "";
        if (existentes.indexOf("type") === -1) {
            saida += ' type="' + meta.tipo + '"';
        }
        var regras = Object.assign({}, meta.extras);
        if (meta.obrigatorio) {
            regras["data-val-required"] = meta.obrigatorio;
        }
        var nomes = Object.keys(regras).sort();
        if (nomes.length) {
            saida += ' data-val="true"';
            nomes.forEach(function (nome) {
                saida += " " + nome + '="' + __esc(regras[nome]) + '"';
            });
        }
        if (existentes.indexOf("id") === -1) {
            saida += ' id="' + campo + '"';
        }
        saida += ' name="' + campo + '"';
        if (existentes.indexOf("value") === -1 && meta.tipo !== "password" && meta.tipo !== "file") {
            var valor = modelo && modelo[campo] !== undefined && modelo[campo] !== null && modelo[campo] !== "" ? modelo[campo] : (meta.padrao !== undefined ? meta.padrao : "");
            saida += ' value="' + __esc(valor) + '"';
        }
        return saida;
    },
    select: function (tipoModelo, modelo, campo) {
        return ' id="' + campo + '" name="' + campo + '"';
    },
    opcoes: function (itens, modelo, campo) {
        var atual = modelo && modelo[campo] !== undefined && modelo[campo] !== null ? String(modelo[campo]) : "";
        return itens.map(function (item) {
            var marcado = item.Value === atual || item.Text === atual ? ' selected="selected"' : "";
            return '<option' + marcado + ' value="' + __esc(item.Value) + '">' + __esc(item.Text) + "</option>\n";
        }).join("");
    },
    rotulo: function (tipoModelo, campo) {
        return Modelos[tipoModelo][campo].display;
    }
};

var Antiforgery = {
    GetAndStoreTokens: function () {
        return { RequestToken: "demo" };
    }
};

function criarComponente(c) {
    return {
        InvokeAsync: function (nome) {
            var saida = '<script src="https://cdnjs.cloudflare.com/ajax/libs/notyf/3.10.0/notyf.min.js"></script>\n' +
                '<script>var notyf = new Notyf({ duration: 10000, dismissible: true, position: { x: "right", y: "top" } });</script>\n';
            var aviso = c.dados.sessao.flash;
            if (aviso) {
                saida += "<script>window.addEventListener(\"load\", function () { if (window.notyf) { notyf." + aviso.tipo + "(" + JSON.stringify(aviso.mensagem).replace(/</g, "\\u003c") + "); } });</script>\n";
                delete c.dados.sessao.flash;
                c.flashConsumido = true;
            }
            return saida;
        }
    };
}

function __partial(nome, modelo, ctx) {
    var chave = nome;
    if (nome.indexOf("~/Views/") === 0) {
        chave = nome.slice(8).replace(/\.cshtml$/, "");
    } else if (!Views[ctx.rota.controller + "/" + nome]) {
        chave = "Shared/" + nome;
    } else {
        chave = ctx.rota.controller + "/" + nome;
    }
    if (!Views[chave]) {
        return "";
    }
    return Views[chave](modelo, ctx).html;
}

function criarContexto(c) {
    var papeis = [];
    var nomeLogado = "";
    if (c.sessao && c.sessao.tipo === "Beneficiario") {
        papeis = ["Beneficiario"];
        var pessoaLogada = c.dados.beneficiarios.find(function (b) { return b.Id === c.sessao.id; });
        nomeLogado = pessoaLogada ? pessoaLogada.NomeCompleto : "";
    } else if (c.sessao && c.sessao.tipo === "Estabelecimento") {
        var loja = c.dados.estabelecimentos.find(function (e) { return e.Id === c.sessao.id; });
        papeis = ["Estabelecimento", loja && loja.Perfil === 1 ? "Drogaria" : "Mercado"];
        nomeLogado = loja ? loja.NomeEstabelecimento : "";
    }
    var consulta = c.consulta;
    return {
        rota: c.rota,
        ViewData: {},
        ViewBag: {},
        Dados: c.dados,
        Url: criarUrl(c.rota),
        Antiforgery: Antiforgery,
        Component: criarComponente(c),
        ModelState: c.modelState || {},
        TempData: {},
        ViewContext: { RouteData: { Values: { controller: c.rota.controller, action: c.rota.action } } },
        Context: {
            Request: {
                Headers: new Proxy({}, {
                    get: function (_, chave) {
                        return (c.req && c.req.headers && c.req.headers.get(chave)) || "";
                    }
                }),
                Query: new Proxy({}, {
                    get: function (_, chave) {
                        return { ToString: function () { return consulta.get(chave) || ""; } };
                    }
                })
            }
        },
        User: {
            Identity: { IsAuthenticated: papeis.length > 0, Name: nomeLogado },
            IsInRole: function (papel) { return papeis.indexOf(papel) !== -1; },
            Id: c.sessao ? c.sessao.id : null
        },
        RenderBody: function () { return ""; },
        RenderSection: function () { return ""; }
    };
}

function renderizarView(c, nome, modelo, viewBag, viewData) {
    var ctx = criarContexto(c);
    Object.assign(ctx.ViewBag, viewBag || {});
    Object.assign(ctx.ViewData, viewData || {});
    if (c.dados.sessao && c.dados.sessao.tempData) {
        Object.assign(ctx.TempData, c.dados.sessao.tempData);
        delete c.dados.sessao.tempData;
        c.flashConsumido = true;
    }
    var resultado = Views[nome](modelo, ctx);
    var html = resultado.html;
    var layout = resultado.layout === undefined ? "_Layout" : resultado.layout;
    var secoes = resultado.secoes;
    while (layout) {
        var corpo = html;
        var anteriores = secoes;
        ctx.RenderBody = function () { return corpo; };
        ctx.RenderSection = function (nomeSecao) { return anteriores[nomeSecao] || ""; };
        var pagina = Views["Shared/" + layout](undefined, ctx);
        html = pagina.html;
        layout = pagina.layout;
        secoes = pagina.secoes;
    }
    return html;
}

function renderizarParcial(c, nome, modelo, viewData, modelState, viewBag) {
    c.modelState = modelState || {};
    var ctx = criarContexto(c);
    Object.assign(ctx.ViewData, viewData || {});
    Object.assign(ctx.ViewBag, viewBag || {});
    if (c.dados.sessao && c.dados.sessao.tempData) {
        var guardado = c.dados.sessao.tempData;
        ctx.TempData = new Proxy({}, {
            get: function (alvo, chave) {
                if (c.dados.sessao.tempData) {
                    delete c.dados.sessao.tempData;
                    c.flashConsumido = true;
                }
                return guardado[chave];
            }
        });
    }
    return Views[nome](modelo, ctx).html;
}
