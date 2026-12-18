"use strict";

importScripts("motor/compat.js", "motor/runtime.js", "motor/db.js", "motor/seed-produtos.js", "motor/seed.js", "motor/views.js", "motor/controladores.js", "reposicao-mensal.js");

var CAMINHOS_ABSOLUTOS = /(['"`])\/(Home|Anuncios|Avaliacoes|Beneficiarios|Carrinho|CodigoMestre|Conta|Denuncias|Doacao|Estabelecimentos|Historicos|Inatividade|Insights|Notas|Notificacao|Notificacoes|Perfil|Termo|uploads|img)(?=[\/?'"`])/g;

self.addEventListener("install", function () {
    self.skipWaiting();
});

self.addEventListener("activate", function (evento) {
    evento.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (evento) {
    var url = new URL(evento.request.url);
    if (url.origin !== self.location.origin || url.pathname.indexOf(BASE) !== 0) {
        return;
    }
    evento.respondWith(tratar(evento.request, url).catch(function (erro) {
        return criarResposta("Erro na demonstração: " + erro.message + "\n" + erro.stack, "text/plain; charset=utf-8", 500);
    }));
});

function criarResposta(corpo, tipo, status) {
    return new Response(corpo, { status: status || 200, headers: { "Content-Type": tipo } });
}

async function tratar(requisicao, url) {
    var caminho = decodeURIComponent(url.pathname.slice(BASE.length));
    var segmentos = caminho.split("/").filter(Boolean);
    var primeiro = segmentos[0] || "Home";
    var controlador = CONTROLADORES.find(function (n) { return n.toLowerCase() === primeiro.toLowerCase(); });

    if (!controlador) {
        return estatico(requisicao, caminho);
    }

    var rota = { controller: controlador, action: segmentos[1] || "Index" };
    var dados = await Db.carregar();
    await reposicaoMensal(dados);
    await exclusaoAutomatica(dados);
    var c = {
        req: requisicao,
        url: url,
        consulta: url.searchParams,
        id: segmentos[2] || null,
        rota: rota,
        dados: dados,
        sessao: dados.sessao
    };
    c.Url = criarUrl(rota);
    c.User = criarContexto(c).User;

    var manipulador = Rotas[requisicao.method + " " + controlador + "/" + rota.action];
    if (!manipulador) {
        return criarResposta("Esta tela ainda não foi implementada na demonstração.", "text/plain; charset=utf-8", 501);
    }

    await carregarTermo();
    var resultado = await manipulador(c);
    if (c.flashConsumido) {
        await Db.salvar(c.dados, ["sessao"]);
    }
    if (resultado.redirect) {
        return Response.redirect(new URL(resultado.redirect, url.origin).href, 302);
    }
    if (resultado.arquivo) {
        return new Response(resultado.html, { headers: { "Content-Type": resultado.arquivo.tipo, "Content-Disposition": 'attachment; filename="' + resultado.arquivo.nome + '"' } });
    }
    if (resultado.json !== undefined) {
        return criarResposta(JSON.stringify(resultado.json), "application/json; charset=utf-8", resultado.status);
    }
    return criarResposta(resultado.html, "text/html; charset=utf-8", resultado.status);
}

async function estatico(requisicao, caminho) {
    var resposta = await fetch(requisicao);
    var ehScript = /^js\/[^\/]+\.js$/.test(caminho) || caminho === "notificacoes.js";
    var ehManifesto = caminho === "manifest.json";
    if (!resposta.ok || (!ehScript && !ehManifesto)) {
        return resposta;
    }
    var texto = await resposta.text();
    var raiz = BASE.slice(0, -1);
    if (ehManifesto) {
        texto = texto.replace(/"\/(?!\/)/g, '"' + BASE).replace(/"scope": "[^"]*"/, '"scope": "' + BASE + '"');
    } else {
        texto = texto
            .replace(/register\((['"])\/service-worker\.js\1\)/g, "register('" + BASE + "sw-demo.js')")
            .replace(/href\s*=\s*'\/';/g, "href = '" + BASE + "';")
            .replace(CAMINHOS_ABSOLUTOS, "$1" + raiz + "/$2")
            .replace(/\.test\((window\.location|link)\.pathname\)/g, ".test($1.pathname.replace('" + raiz + "', ''))")
            .replace(/window\.location\.pathname\.toLowerCase\(\)/g, "window.location.pathname.replace('" + raiz + "', '').toLowerCase()");
    }
    return criarResposta(texto, resposta.headers.get("Content-Type") || "text/plain");
}
