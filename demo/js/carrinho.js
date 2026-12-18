$(document).ready(function () {

    let termoCarrinho = "";

    function avisoSucesso(texto) {
        if (typeof Notyf === "undefined")
            return;

        new Notyf({
            duration: 2500,
            position: { x: "center", y: "top" },

            types: [{
                type: "success",
                background: "#03A057",
                icon: { className: "notyf__icon--success", tagName: "i" }
            }]
        }).success(texto);
    }

    window.pzAvisoSucesso = avisoSucesso;
    let telaAtual = "carrinho";

    function sincronizarBotoes() {
        const ids = String($("#carrinhoRaiz").attr("data-ids") || "").split(",");
        $(".btn-adicionar-carrinho").each(function () {
            $(this).toggleClass("d-none", ids.includes(String($(this).data("id"))));
        });
    }

    function filtrarCarrinho() {
        const perfil = $("input[name='filtroCarrinho']:checked").val();
        let visiveis = 0;
        let historicoVisiveis = 0;

        $(".carrinho-item").each(function () {
            const item = $(this);
            const mostrar = item.attr("data-busca").indexOf(termoCarrinho) !== -1
                && (perfil === "" || item.attr("data-perfil") === perfil);

            item.toggleClass("d-none", !mostrar);

            if (mostrar) visiveis++;
        });

        $(".historico-item").each(function () {
            const item = $(this);
            const mostrar = String(item.attr("data-busca") || "").indexOf(termoCarrinho) !== -1
                && (perfil === "" || item.attr("data-perfil") === perfil);

            item.toggleClass("d-none", !mostrar);

            if (mostrar) historicoVisiveis++;
        });

        $("#carrinhoVazio").toggleClass("d-none", visiveis > 0);
        $("#historicoVazio").toggleClass("d-none", historicoVisiveis > 0);
    }

    window.definirBuscaCarrinho = function (termo) {
        termoCarrinho = String(termo).toLowerCase().trim();
        filtrarCarrinho();
    };

    function aplicarTela(tela) {
        telaAtual = tela;

        $("#menuCarrinho .menu-opcao")
            .removeClass("ativo")
            .filter("[data-tela='" + tela + "']")
            .addClass("ativo");

        $("#menuCarrinho").toggleClass("historico", tela === "historico");
        $("#telaCarrinho").toggleClass("d-none", tela !== "carrinho");
        $("#telaHistorico").toggleClass("d-none", tela !== "historico");
    }

    function atualizarCarrinho(html) {
        $("#carrinhoConteudo").html(html);
        sincronizarBotoes();
        filtrarCarrinho();
        aplicarTela(telaAtual);

        if (window.sincronizarFiltrosCarrinho) {
            window.sincronizarFiltrosCarrinho();
        }
    }

    function fecharDoacao() {
        $("#modalDoacao").remove();
        $("body").css("overflow", "");
    }

    window.abrirDoacao = function (id) {
        $.get("/Carrinho/Doacao/" + id, function (html) {
            fecharDoacao();
            $("body").append(html).css("overflow", "hidden");
        });
    };

    if ($("#carrinhoConteudo").length) {
        $.get("/Carrinho/Painel", atualizarCarrinho);
    }



    function deslogado() {
        return document.querySelector(".pz-abrir-acesso") !== null;
    }

    function pedirLogin() {
        if (typeof Notyf !== "undefined") {
            new Notyf({
                duration: 3500,
                position: { x: "center", y: "top" }
            }).error("Entre na sua conta para adicionar produtos ao carrinho.");
        }

        const usuario = document.querySelector(".pz-usuario");

        if (!usuario || !usuario.classList.contains("ver-acesso")) {
            document.querySelector(".pz-abrir-acesso").click();
        }
    }

    $(document).on("click", ".btn-adicionar-carrinho", function () {
        if (deslogado()) {
            pedirLogin();
            return;
        }

        $.post("/Carrinho/Adicionar", { anuncioId: $(this).data("id") }, function (html) {
            atualizarCarrinho(html);
            avisoSucesso("Adicionado ao carrinho!");
        });
    });

    $(document).on("click", ".btn-remover-carrinho", function () {
        $.post("/Carrinho/Remover", { anuncioId: $(this).data("id") }, atualizarCarrinho);
    });

    $(document).on("click", "#btnTrocarCodigo", function () {
        $.post("/Carrinho/Trocar", atualizarCarrinho);
    });

    $(document).on("click", "#btnCopiarCodigo", function () {
        const botao = $(this);
        navigator.clipboard.writeText(botao.attr("data-codigo")).then(function () {
            botao.text("Copiado");
            setTimeout(function () {
                botao.text("Copiar");
            }, 1500);
        });
    });

    $(document).on("change", "input[name='filtroCarrinho']", filtrarCarrinho);

    $(document).on("click", "#menuCarrinho .menu-opcao", function () {
        aplicarTela($(this).data("tela"));
    });

    $(document).on("click", ".pz-doa-ver", function () {
        window.abrirDoacao($(this).data("id"));
    });

    $(document).on("click", ".pz-doa-fechar", fecharDoacao);

    $(document).on("click", ".pz-doa-fundo", function (e) {
        if (e.target === this) {
            fecharDoacao();
        }
    });

    $(document).on("keydown", function (e) {
        if (e.key === "Escape" && $("#modalDoacao").length) {
            fecharDoacao();
        }
    });

    $(document).on("click", ".pz-doa-estrela", function () {
        const grupo = $(this).closest(".pz-doa-estrelas");
        const valor = Number($(this).data("valor"));

        grupo.find(".pz-doa-nota").val(valor);
        grupo.find(".pz-doa-estrela").each(function () {
            $(this).toggleClass("ativa", Number($(this).data("valor")) <= valor);
        });
        grupo.find(".pz-doa-rotulo").remove();
        $(".pz-doa-verde").removeClass("erro");
    });

    $(document).on("keydown", ".pz-doa-comentario-campo", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
        }
    });

    $(document).on("click", ".pz-doa-comentario-lapis", function () {
        const campo = $(".pz-doa-comentario-campo");

        if (!campo.prop("readonly")) {
            campo.focus();
            return;
        }

        window.pzConfirmar("Editar comentário?", "Deseja alterar o comentário que você já enviou?", "Editar", function () {
            campo.prop("readonly", false).focus();
        });
    });

    $(document).on("click", ".pz-doa-comentario-lixeira", function () {
        const bloco = $(".pz-doa-comentario");
        const campo = $(".pz-doa-comentario-campo");

        if (bloco.attr("data-salvo") === "") {
            campo.val("").focus();
            return;
        }

        window.pzConfirmar("Excluir comentário?", "Deseja realmente excluir o seu comentário?", "Excluir", function () {
            $.post("/Avaliacoes/ExcluirComentario", {
                estabelecimentoId: bloco.attr("data-estabelecimento"),
                __RequestVerificationToken: $("#formAvaliacao input[name='__RequestVerificationToken']").val()
            })
                .done(function () {
                    bloco.attr("data-salvo", "");
                    campo.val("").prop("readonly", false);
                })
                .fail(function () {
                    alert("Não foi possível excluir o comentário.");
                });
        });
    });

    $(document).on("click", "#btnImprimirDoacao", function () {
        window.print();
    });

    $(document).on("click", ".pz-doa-concluir", function () {
        const formulario = $("#formAvaliacao");
        const notaLoja = Number(formulario.find("input[name='nota']").val());
        const temComentario = String(formulario.find("input[name='comentario']").val()).trim() !== "";
        const algumItem = formulario.find("input[name='notasItens']").filter(function () {
            return Number($(this).val()) > 0;
        }).length > 0;

        if (notaLoja === 0 && !algumItem && !temComentario) {
            fecharDoacao();
            return;
        }

        if (notaLoja === 0) {
            $(".pz-doa-verde").addClass("erro");
            return;
        }

        $.ajax({
            type: "POST",
            url: formulario.attr("action"),
            data: new FormData(formulario[0]),
            processData: false,
            contentType: false
        })
            .done(function() { 
                fecharDoacao();
                avisoSucesso("Avaliação enviada");
                })
            .fail(function () {
                alert("Não foi possível enviar a avaliação.");
            });
    });
});