$(function () {
    var olhoAberto = '<path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/>';
    var olhoFechado = '<path d="M10.79 12.912l-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7 7 0 0 0 2.79-.588M5.21 3.088A7 7 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474z"/><path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829zm4.95.708l-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6-12-12 .708-.708 12 12z"/>';

    function definirEtapa(etapa) {
        var corpo = $(".pz-acesso-corpo");

        if (!corpo.length) {
            return;
        }

        corpo.attr("data-etapa", etapa);
        $("body").toggleClass("pz-acesso-inicial", etapa === "boasvindas");
    }

    function enviar(evento, formulario, aoFalhar, mensagem) {
        evento.preventDefault();
        $.ajax({
            type: "POST",
            url: formulario.attr("action"),
            data: new FormData(formulario[0]),
            processData: false,
            contentType: false,
            success: function (resposta) {
                if (resposta.success) {
                    setTimeout(function () {
                        window.location.href = resposta.redirectUrl;
                    }, 1000);
                } else {
                    if (typeof notyf !== 'undefined') {
                        notyf.error('Por favor, verifique os campos do formulário.');
                    }
                    aoFalhar(resposta);
                }
            },
            error: function () {
                if (typeof notyf !== 'undefined') {
                    notyf.error(mensagem);
                } else {
                    alert(mensagem);
                }
            }
        });
    }

    function mostrarVista(exibir, ocultar) {
        $(ocultar).addClass("d-none");
        $(exibir).removeClass("d-none");
        $(".pz-acesso-corpo").scrollTop(0);
    }

    $(document).on("submit", "#vistaCadastro form", function (e) {
        const formulario = $(this);
        enviar(e, formulario, function (html) {
            formulario.closest(".pane-conta").html(html);
        }, "Não foi possível criar a conta.");
    });

    $(document).on("submit", "#formLogin", function (e) {
        const formulario = $(this);
        enviar(e, formulario, function (html) {
            formulario.closest(".login-conteudo").replaceWith(html);
        }, "Não foi possível realizar o login.");
    });

    $(document).on("click", "[data-trocar-conta]", function (e) {
        e.preventDefault();
        const alvo = $(this).data("trocar-conta");
        $(".grupo-conta").addClass("d-none");
        $('.grupo-conta[data-grupo="' + alvo + '"]').removeClass("d-none");
        $(".pz-acesso-corpo").scrollTop(0);
    });

    $(document).on("click", "[data-abrir-cadastro]", function (e) {
        e.preventDefault();
        mostrarVista("#vistaCadastro", "#vistaLogin");
    });

    $(document).on("click", "[data-mostrar-login]", function (e) {
        e.preventDefault();
        mostrarVista("#vistaLogin", "#vistaCadastro");
    });

    $(document).on("click", "[data-abrir-login-inicial]", function () {
        mostrarVista("#vistaLogin", "#vistaCadastro");
        definirEtapa("formulario");
    });

    $(document).on("click", "[data-abrir-cadastro-inicial]", function () {
        mostrarVista("#vistaCadastro", "#vistaLogin");
        definirEtapa("formulario");
    });

    $(document).on("click", "[data-mostrar-boasvindas]", function () {
        definirEtapa("boasvindas");
    });

    $(document).on("click", "#btnToggleSenha", function () {
        const campo = $("#inputSenha");
        const mostrar = campo.attr("type") === "password";

        campo.attr("type", mostrar ? "text" : "password");
        $("#iconeOlho").html(mostrar ? olhoFechado : olhoAberto);
    });

    definirEtapa("boasvindas");
});