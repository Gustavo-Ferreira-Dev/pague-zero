(function () {
    var grupos = {};

    document.querySelectorAll('input[type="radio"][data-chave]').forEach(function (radio) {
        var chave = radio.getAttribute('data-chave');

        if (!grupos[chave]) {
            grupos[chave] = [];
        }

        grupos[chave].push(radio);
    });

    Object.keys(grupos).forEach(function (chave) {
        var radios = grupos[chave];
        var salvo = localStorage.getItem(chave);

        var alvo = radios.filter(function (radio) { return radio.value === salvo; })[0]
            || radios.filter(function (radio) { return radio.hasAttribute('data-padrao'); })[0]
            || radios[0];

        alvo.checked = true;

        radios.forEach(function (radio) {
            radio.addEventListener('change', function () {
                if (!radio.checked) {
                    return;
                }

                localStorage.setItem(chave, radio.value);

                if (window.aplicarLadoMenu) {
                    window.aplicarLadoMenu();
                }
            });
        });
    });
})();