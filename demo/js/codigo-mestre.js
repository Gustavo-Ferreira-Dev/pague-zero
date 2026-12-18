(function () {
    var popup = document.getElementById('codigoMestre');

    if (!popup) {
        return;
    }

    var dadosTour = document.getElementById('tourDados');
    var chaveTour = dadosTour ? 'pzTourVisto_' + dadosTour.getAttribute('data-id') : null;
    var adiouTour = false;

    if (chaveTour && !localStorage.getItem(chaveTour)) {
        localStorage.setItem(chaveTour, '1');
        adiouTour = true;
        window.pzTourAdiado = true;
    }

    document.body.style.overflow = 'hidden';

    var passo1 = document.getElementById('mestrePasso1');
    var passo2 = document.getElementById('mestrePasso2');
    var caixaCodigo = document.getElementById('mestreCodigo');
    var botaoDispensar = document.getElementById('mestreDispensar');
    var botaoExigir = document.getElementById('mestreExigir');
    var botaoCopiar = document.getElementById('mestreCopiar');
    var botaoMostrar = document.getElementById('mestreMostrar');
    var botaoProximo = document.getElementById('mestreProximo');
    var codigo = '';
    var mostrando = false;

    function token() {
        var campo = document.querySelector('input[name="__RequestVerificationToken"]');

        if (campo) {
            return campo.value;
        }

        return '';
    }

    function enviar(url) {
        return fetch(url, {
            method: 'POST',
            headers: { 'RequestVerificationToken': token() }
        });
    }

    function atualizarCodigo() {
        if (mostrando) {
            caixaCodigo.textContent = codigo;
            botaoMostrar.textContent = 'Ocultar';
            return;
        }

        var estrelas = '*'.repeat(codigo.length - 3);
        var ultimos = codigo.slice(-3);

        caixaCodigo.textContent = estrelas + ultimos;
        botaoMostrar.textContent = 'Mostrar tudo';
    }

    function iniciarTour() {
        var botao = document.createElement('button');

        botao.setAttribute('data-tour', '');
        botao.hidden = true;
        document.body.appendChild(botao);
        botao.click();
        botao.remove();
    }

    function fecharPopup() {
        popup.remove();

        var termo = document.getElementById('termoAdesao');

        if (termo) {
            termo.style.display = '';
            return;
        }

        document.body.style.overflow = '';

        if (adiouTour) {
            localStorage.removeItem(chaveTour);
            iniciarTour();
        }
    }

    botaoDispensar.addEventListener('click', function () {
        botaoDispensar.disabled = true;

        enviar('/CodigoMestre/Dispensar').then(function (resposta) {
            if (!resposta.ok) {
                botaoDispensar.disabled = false;
                return;
            }

            fecharPopup();
        });
    });

    botaoExigir.addEventListener('click', function () {
        botaoExigir.disabled = true;

        enviar('/CodigoMestre/Gerar').then(function (resposta) {
            if (!resposta.ok) {
                botaoExigir.disabled = false;
                return null;
            }

            return resposta.json();
        }).then(function (dados) {
            if (!dados) {
                return;
            }

            codigo = dados.codigo;
            atualizarCodigo();
            passo1.hidden = true;
            passo2.hidden = false;
        });
    });

    botaoMostrar.addEventListener('click', function () {
        mostrando = !mostrando;
        atualizarCodigo();
        botaoProximo.disabled = false;
    });

    botaoCopiar.addEventListener('click', function () {
        function aoCopiar() {
            botaoCopiar.textContent = 'Copiado';
            botaoProximo.disabled = false;
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(codigo).then(aoCopiar);
            return;
        }

        var area = document.createElement('textarea');

        area.value = codigo;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        aoCopiar();
    });

    botaoProximo.addEventListener('click', function () {
        botaoProximo.disabled = true;

        enviar('/CodigoMestre/Confirmar').then(function (resposta) {
            if (!resposta.ok) {
                botaoProximo.disabled = false;
                return;
            }

            if (window.pzAvisoSucesso) {
                window.pzAvisoSucesso('Código mestre ativado.');
            }

            fecharPopup();
        });
    });
})();