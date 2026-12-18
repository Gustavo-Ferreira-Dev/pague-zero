(function () {
    let confirmado = false;

    function abrir(titulo, texto, rotulo, aoConfirmar) {
        const fundo = document.createElement('div');
        fundo.className = 'pz-confirmacao';
        fundo.innerHTML =
            '<div class="pz-confirmacao-caixa" role="dialog" aria-modal="true">' +
            '<h5></h5>' +
            '<p></p>' +
            '<div class="pz-confirmacao-acoes">' +
            '<button type="button" class="pz-confirmacao-cancelar">Cancelar</button>' +
            '<button type="button" class="pz-confirmacao-ok"></button>' +
            '</div>' +
            '</div>';

        fundo.querySelector('h5').textContent = titulo;
        fundo.querySelector('p').textContent = texto;
        fundo.querySelector('.pz-confirmacao-ok').textContent = rotulo;

        function fechar() {
            document.removeEventListener('keydown', aoTeclar);
            fundo.remove();
        }

        function aoTeclar(evento) {
            if (evento.key === 'Escape') {
                fechar();
            }
        }

        fundo.addEventListener('click', function (evento) {
            if (evento.target === fundo) {
                fechar();
            }
        });

        fundo.querySelector('.pz-confirmacao-cancelar').addEventListener('click', fechar);

        fundo.querySelector('.pz-confirmacao-ok').addEventListener('click', function () {
            fechar();
            aoConfirmar();
        });

        document.addEventListener('keydown', aoTeclar);
        document.body.appendChild(fundo);
        fundo.querySelector('.pz-confirmacao-cancelar').focus();
    }

    function pedirSenha(titulo, texto, rotulo, aoConfirmar) {
        const fundo = document.createElement('div');
        fundo.className = 'pz-confirmacao';
        fundo.innerHTML =
            '<div class="pz-confirmacao-caixa" role="dialog" aria-modal="true">' +
            '<h5></h5>' +
            '<p></p>' +
            '<input type="text" name="usuario" autocomplete="username" tabindex="-1" aria-hidden="true" style="position:absolute;width:0;height:0;padding:0;border:0;opacity:0;pointer-events:none">' +
            '<input type="password" class="pz-confirmacao-campo" placeholder="Senha atual" autocomplete="current-password">' +
            '<div class="pz-confirmacao-acoes">' +
            '<button type="button" class="pz-confirmacao-cancelar">Cancelar</button>' +
            '<button type="button" class="pz-confirmacao-ok"></button>' +
            '</div>' +
            '</div>';

        fundo.querySelector('h5').textContent = titulo;
        fundo.querySelector('p').textContent = texto;
        fundo.querySelector('.pz-confirmacao-ok').textContent = rotulo;

        const campo = fundo.querySelector('.pz-confirmacao-campo');

        function fechar() {
            document.removeEventListener('keydown', aoTeclar);
            fundo.remove();
        }

        function aoTeclar(evento) {
            if (evento.key === 'Escape') {
                fechar();
            }
        }

        function confirmar() {
            if (campo.value === '') {
                campo.classList.add('erro');
                campo.focus();
                return;
            }

            const senha = campo.value;
            fechar();
            aoConfirmar(senha);
        }

        fundo.addEventListener('click', function (evento) {
            if (evento.target === fundo) {
                fechar();
            }
        });

        campo.addEventListener('input', function () {
            campo.classList.remove('erro');
        });

        campo.addEventListener('keydown', function (evento) {
            if (evento.key === 'Enter') {
                confirmar();
            }
        });

        fundo.querySelector('.pz-confirmacao-cancelar').addEventListener('click', fechar);
        fundo.querySelector('.pz-confirmacao-ok').addEventListener('click', confirmar);

        document.addEventListener('keydown', aoTeclar);
        document.body.appendChild(fundo);
        campo.focus();
    }

    window.pzConfirmar = abrir;
    window.pzPedirSenha = pedirSenha;

    document.addEventListener('click', function (evento) {
        const botao = evento.target.closest('.pz-limpar, [data-confirmar]');

        if (!botao) {
            return;
        }

        if (confirmado) {
            confirmado = false;
            return;
        }

        evento.preventDefault();
        evento.stopImmediatePropagation();

        const titulo = botao.dataset.confirmarTitulo || 'Limpar notificações?';
        const texto = botao.dataset.confirmarTexto || 'Deseja realmente limpar suas notificações?';
        const rotulo = botao.dataset.confirmarBotao || 'Limpar';

        abrir(titulo, texto, rotulo, function () {
            confirmado = true;
            botao.click();
        });
    }, true);
})();