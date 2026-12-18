$(document).ready(function () {

    const TEMA_KEY = "tema_paguezero";

    function aplicarTemaVisual(ehEscuro) {
        if (ehEscuro) {
            $("body").addClass("dark-mode");
            $("#btn-theme-light")
                .removeClass("bg-success text-white ignore-dark-mode")
                .addClass("bg-transparent");
            $("#btn-theme-dark")
                .removeClass("bg-transparent")
                .addClass("bg-success text-white");
        } else {
            $("body").removeClass("dark-mode");
            $("#btn-theme-light")
                .removeClass("bg-transparent")
                .addClass("bg-success text-white ignore-dark-mode");
            $("#btn-theme-dark")
                .removeClass("bg-success text-white")
                .addClass("bg-transparent");
        }
    }

    const temaSalvo = localStorage.getItem(TEMA_KEY);
    aplicarTemaVisual(temaSalvo === "dark");

    $(document).on("click", "#btn-theme-light", function () {
        localStorage.setItem(TEMA_KEY, "light");
        aplicarTemaVisual(false);
    });

    $(document).on("click", "#btn-theme-dark", function () {
        localStorage.setItem(TEMA_KEY, "dark");
        aplicarTemaVisual(true);
    });

    $(document).on('input', '.mascara-cnpj', function () {
        var v = $(this).val();
        v = v.replace(/\D/g, "");

        if (v.length > 14) v = v.substring(0, 14);

        v = v.replace(/^(\d{2})(\d)/, "$1.$2");
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
        v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
        v = v.replace(/(\d{4})(\d)/, "$1-$2");

        $(this).val(v);
    });

    document.querySelectorAll('.item-menu').forEach(function (item) {
        item.addEventListener('click', function () {
            document.querySelectorAll('.item-menu.ativo').forEach(function (i) {
                i.classList.remove('ativo');
            });

            item.classList.add('ativo');
        });
    });

    document.querySelectorAll('.card-notas').forEach(function (item) {
        item.addEventListener('click', function () {
            item.classList.add('ativo');
        });
    });

});