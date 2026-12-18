(function () {
    var popup = document.getElementById('termoAdesao');

    if (!popup) {
        return;
    }

    var dados = document.getElementById('tourDados');
    var chaveTour = dados ? 'pzTourVisto_' + dados.getAttribute('data-id') : null;
    var adiouTour = !!window.pzTourAdiado;

    if (chaveTour && !localStorage.getItem(chaveTour)) {
        localStorage.setItem(chaveTour, '1');
        adiouTour = true;
    }

    document.body.style.overflow = 'hidden';

    function token() {
        var campo = document.querySelector('input[name="__RequestVerificationToken"]');

        return campo ? campo.value : '';
    }

    function iniciarTour() {
        var gatilho = document.createElement('button');

        gatilho.setAttribute('data-tour', '');
        gatilho.hidden = true;
        document.body.appendChild(gatilho);
        gatilho.click();
        gatilho.remove();
    }

    document.getElementById('termoAceitar').addEventListener('click', function () {
        var botao = this;

        botao.disabled = true;

        fetch('/Termo/Aceitar', {
            method: 'POST',
            headers: { 'RequestVerificationToken': token() }
        }).then(function (resposta) {
            if (!resposta.ok) {
                botao.disabled = false;
                return;
            }

            popup.remove();
            document.body.style.overflow = '';

            if (window.pzAvisoSucesso) {
                window.pzAvisoSucesso('Você aceitou o Termo de Adesão.');
            }

            if (adiouTour) {
                localStorage.removeItem(chaveTour);
                iniciarTour();
            }
        });
    });
})();