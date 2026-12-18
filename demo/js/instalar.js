(function () {
    var evento = null;

    function instalado() {
        return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    }

    function esconderBotoes() {
        document.querySelectorAll('[data-instalar]').forEach(function (botao) {
            botao.hidden = true;
        });
    }

    function ehIphone() {
        var agente = window.navigator.userAgent;
        return /iPhone|iPad|iPod/i.test(agente) || (agente.indexOf('Macintosh') !== -1 && window.navigator.maxTouchPoints > 1);
    }

    function ligarManifesto() {
        if (document.querySelector('link[rel="manifest"]')) {
            return;
        }

        var link = document.createElement('link');
        link.rel = 'manifest';
        link.href = '/manifest.json';
        document.head.appendChild(link);
    }

    function registrarServico() {
        if (!('serviceWorker' in navigator)) {
            return;
        }

        window.addEventListener('load', function () {
            navigator.serviceWorker.register('/service-worker.js');
        });
    }

    function aviso(titulo, texto) {
        var fundo = document.createElement('div');
        fundo.className = 'pz-confirmacao';
        fundo.innerHTML =
            '<div class="pz-confirmacao-caixa" role="dialog" aria-modal="true">' +
            '<h5></h5>' +
            '<p></p>' +
            '<div class="pz-confirmacao-acoes">' +
            '<button type="button" class="pz-confirmacao-cancelar">Entendi</button>' +
            '</div>' +
            '</div>';

        fundo.querySelector('h5').textContent = titulo;
        fundo.querySelector('p').textContent = texto;

        fundo.addEventListener('click', function (e) {
            if (e.target === fundo || e.target.closest('.pz-confirmacao-cancelar')) {
                fundo.remove();
            }
        });

        document.body.appendChild(fundo);
    }

    function instalar() {
        if (evento) {
            evento.prompt();

            evento.userChoice.then(function () {
                evento = null;
            });

            return;
        }

        if (ehIphone()) {
            aviso('Instalar no iPhone', 'Toque em Compartilhar > Adicionar à Tela de Início.');
            return;
        }

        aviso('Instalação indisponível', 'Seu navegador não liberou a instalação agora. Abra o menu do navegador e escolha Instalar aplicativo.');
    }

    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        evento = e;
    });

    window.addEventListener('appinstalled', function () {
        evento = null;
        esconderBotoes();
    });

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-instalar]')) {
            instalar();
        }
    });

    ligarManifesto();
    registrarServico();

    if (instalado()) {
        esconderBotoes();
    }
})();