$(document).ready(function () {
    function atualizarSelo(total) {
        $(".pz-selo").text(total > 99 ? "99+" : total).toggleClass("d-none", total === 0);
    }

    function carregarNotificacoes() {
        $.get("/Notificacao/Painel", function (html) {
            $(".pz-notif-corpo").html(html);
            atualizarSelo(parseInt($(".pz-lista").first().attr("data-nao-lidas")) || 0);
        });
    }

    $(document).on("click", ".pz-sino", function () {
        if ($(".pz-usuario").hasClass("ver-notificacoes") && !$(".pz-selo").first().hasClass("d-none")) {
            $.post("/Notificacao/Visualizar", function () {
                atualizarSelo(0);
            });
        }
    });

    $(document).on("click", ".pz-limpar", function () {
        $.post("/Notificacao/Limpar", carregarNotificacoes);
    });

    $(document).on("click", ".pz-notificacao[data-destino]", function () {
        const destino = $(this).attr("data-destino");
        const referencia = $(this).attr("data-referencia");

        if (destino === "Doacao" && window.abrirDoacao) {
            window.abrirDoacao(referencia);
        }

        if (destino === "Perfil") {
            const botaoPerfil = document.querySelector(".pz-abrir-perfil");

            if (botaoPerfil) {
                botaoPerfil.click();
            }
        }
    });

    if ($(".pz-notif-corpo").length) {
        carregarNotificacoes();
    }
});