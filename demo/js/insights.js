(function () {
    var pagina = document.querySelector(".pz-i-pagina");
    if (!pagina) return;

    var aba = pagina.dataset.aba;
    var periodoAtual = pagina.dataset.periodo;
    var validos = ["24h", "7d", "1m", "1a"];

    function periodoSalvo(nome) {
        var valor = localStorage.getItem("periodoInsights_" + nome);
        return validos.indexOf(valor) !== -1 ? valor : "7d";
    }

    if (aba !== "avaliacoes") {
        var endereco = new URL(window.location.href);

        if (!endereco.searchParams.has("periodo") && periodoSalvo(aba) !== periodoAtual) {
            endereco.searchParams.set("periodo", periodoSalvo(aba));
            window.location.replace(endereco.toString());
            return;
        }
    }

    document.querySelectorAll(".pz-i-aba").forEach(function (link) {
        var destino = link.dataset.aba;
        if (destino === "avaliacoes") return;

        var url = new URL(link.href);
        url.searchParams.set("periodo", periodoSalvo(destino));
        link.href = url.toString();
    });

    var raiz = document.getElementById("pzComentarios");
    if (!raiz) return;

    var token = document.querySelector("input[name='__RequestVerificationToken']").value;
    var lista = document.getElementById("listaComentarios");
    var busca = document.getElementById("filtroBusca");
    var todas = document.getElementById("filtroTodas");
    var situacoes = document.querySelectorAll(".filtro-situacao");
    var notas = document.querySelectorAll(".filtro-nota");
    var total = document.getElementById("totalComentarios");
    var vazio = document.getElementById("semComentarios");
    var botaoFiltros = document.getElementById("botaoFiltros");
    var painelFiltros = document.getElementById("painelFiltros");
    var campoTopo = document.getElementById("buscaTopo");
    var barraTopo = document.querySelector(".pz-etopo-busca");
    var botaoTopo = null;

    function retrato() {
        return window.matchMedia("(max-width: 767.98px)").matches;
    }

    function alternarFiltros(abrir) {
        var aberto = typeof abrir === "boolean" ? abrir : !painelFiltros.classList.contains("aberto");

        painelFiltros.classList.toggle("aberto", aberto);
        botaoFiltros.classList.toggle("ativo", aberto);
        botaoFiltros.setAttribute("aria-expanded", aberto ? "true" : "false");
        document.body.classList.toggle("pz-popup-filtros", aberto);

        if (botaoTopo) {
            botaoTopo.classList.toggle("ativo", aberto);
        }
    }

    if (campoTopo) {
        campoTopo.placeholder = "Buscar comentários";
    }

    if (barraTopo) {
        botaoTopo = document.createElement("button");
        botaoTopo.type = "button";
        botaoTopo.className = "pz-etopo-filtros";
        botaoTopo.setAttribute("aria-label", "Filtros");
        botaoTopo.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z" /></svg>';
        barraTopo.appendChild(botaoTopo);

        botaoTopo.addEventListener("click", function () {
            alternarFiltros();
        });
    }

    var botaoFechar = document.createElement("button");
    botaoFechar.type = "button";
    botaoFechar.className = "pz-f-fechar";
    botaoFechar.textContent = "Fechar";
    painelFiltros.appendChild(botaoFechar);

    botaoFechar.addEventListener("click", function () {
        alternarFiltros(false);
    });

    document.addEventListener("click", function (evento) {
        if (evento.target === document.body && retrato() && painelFiltros.classList.contains("aberto")) {
            alternarFiltros(false);
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && retrato() && painelFiltros.classList.contains("aberto")) {
            alternarFiltros(false);
        }
    });

    function marcados(campos) {
        return Array.from(campos)
            .filter(function (campo) { return campo.checked; })
            .map(function (campo) { return campo.value; });
    }

    function filtrar() {
        var texto = busca.value.trim().toLowerCase();
        var situacaoMarcada = marcados(situacoes);
        var notaMarcada = marcados(notas);
        var visiveis = 0;

        lista.querySelectorAll(".pz-i-comentario").forEach(function (item) {
            var situacao = item.dataset.respondida === "1" ? "respondida" : "pendente";

            var mostrar = item.dataset.busca.toLowerCase().includes(texto)
                && (situacaoMarcada.length === 0 || situacaoMarcada.includes(situacao))
                && (notaMarcada.length === 0 || notaMarcada.includes(item.dataset.nota));

            item.hidden = !mostrar;

            if (mostrar) visiveis++;
        });

        total.textContent = visiveis;
        vazio.hidden = visiveis > 0;
    }

    function sincronizarTodas() {
        todas.checked = marcados(situacoes).length + marcados(notas).length === 0;
    }

    function enviar(url, dados) {
        var corpo = new URLSearchParams(dados);
        corpo.append("__RequestVerificationToken", token);

        return fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: corpo
        });
    }

    function lerJson(resposta) {
        return resposta.ok ? resposta.json() : null;
    }

    function reagir(item, positiva) {
        enviar(raiz.dataset.urlReagir, { id: item.dataset.id, positiva: positiva })
            .then(lerJson)
            .then(function (dados) {
                if (!dados) return;

                if (dados.excluida) {
                    location.reload();
                    return;
                }

                var botaoPositivo = item.querySelector("[data-reacao='true']");
                var botaoNegativo = item.querySelector("[data-reacao='false']");

                botaoPositivo.querySelector(".pz-i-contagem").textContent = dados.positivas;
                botaoNegativo.querySelector(".pz-i-contagem").textContent = dados.negativas;
                botaoPositivo.classList.toggle("ativo-positiva", dados.minha === 1);
                botaoNegativo.classList.toggle("ativo-negativa", dados.minha === -1);
            });
    }

    function responder(item) {
        var campo = item.querySelector(".pz-i-form-resposta textarea");
        var texto = campo.value.trim();

        if (!texto) return;

        enviar(raiz.dataset.urlResponder, { id: item.dataset.id, texto: texto })
            .then(lerJson)
            .then(function (dados) {
                if (!dados) return;

                item.querySelector(".pz-i-resposta-texto").textContent = dados.resposta;
                item.querySelector(".pz-i-resposta-data").textContent = dados.data;
                item.querySelector(".pz-i-resposta").hidden = false;
                item.querySelector(".pz-i-responder").hidden = true;
                item.querySelector(".pz-i-form-resposta").hidden = true;
                item.dataset.respondida = "1";
                campo.value = "";
                filtrar();
            });
    }

    function excluirResposta(item) {
        enviar(raiz.dataset.urlExcluirResposta, { id: item.dataset.id })
            .then(function (resposta) {
                if (!resposta.ok) return;

                item.querySelector(".pz-i-resposta").hidden = true;
                item.querySelector(".pz-i-responder").hidden = false;
                item.dataset.respondida = "0";
                filtrar();
            });
    }

    lista.addEventListener("click", function (evento) {
        var item = evento.target.closest(".pz-i-comentario");
        if (!item) return;

        var reacao = evento.target.closest("[data-reacao]");

        if (reacao) {
            reagir(item, reacao.dataset.reacao === "true");
        } else if (evento.target.closest(".pz-i-responder")) {
            item.querySelector(".pz-i-form-resposta").hidden = false;
        } else if (evento.target.closest(".pz-i-cancelar")) {
            item.querySelector(".pz-i-form-resposta").hidden = true;
        } else if (evento.target.closest(".pz-i-enviar")) {
            responder(item);
        } else if (evento.target.closest(".pz-i-excluir-resposta")) {
            window.pzConfirmar("Excluir resposta?", "Deseja realmente excluir a sua resposta a este comentário?", "Excluir", function () {
                excluirResposta(item);
            });
        }
    });

    botaoFiltros.addEventListener("click", function () {
        alternarFiltros();
    });

    todas.addEventListener("change", function () {
        Array.from(situacoes).concat(Array.from(notas)).forEach(function (campo) {
            campo.checked = false;
        });

        todas.checked = true;
        filtrar();
    });

    Array.from(situacoes).concat(Array.from(notas)).forEach(function (campo) {
        campo.addEventListener("change", function () {
            sincronizarTodas();
            filtrar();
        });
    });

    busca.addEventListener("input", filtrar);
})();