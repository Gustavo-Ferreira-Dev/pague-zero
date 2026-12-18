(function () {
    if (window.pzDenuncias) {
        return;
    }

    window.pzDenuncias = true;

    var motivosAnuncio = [
        ['fraudulento', 'Anúncio fraudulento'],
        ['ilegal', 'Produto ilegal'],
        ['errado', 'Anúncio errado'],
        ['outro', 'Outro']
    ];

    var motivosLoja = [
        ['golpe', 'Golpe ou fraude'],
        ['pagamento', 'Exigiu pagamento para liberar doação'],
        ['nao_estabelecimento', 'Não é um estabelecimento'],
        ['se_passando', 'Está se passando por um estabelecimento'],
        ['mau_tratamento', 'Mau tratamento aos beneficiários']
    ];

    function token() {
        var campo = document.querySelector('input[name="__RequestVerificationToken"]');

        return campo ? campo.value : '';
    }

    function aviso(texto, erro) {
        if (typeof Notyf === 'undefined') {
            alert(texto);
            return;
        }

        var notificador = new Notyf({ duration: 3000, position: { x: 'center', y: 'top' } });

        if (erro) {
            notificador.error(texto);
        } else {
            notificador.success(texto);
        }
    }

    function escolher(titulo, motivos, aoConfirmar) {
        var fundo = document.createElement('div');
        var html = '<div class="pz-den-caixa" role="dialog" aria-modal="true"><h5 class="pz-den-titulo"></h5><p class="pz-den-texto">Escolha ao menos um motivo.</p>';

        motivos.forEach(function (motivo) {
            html += '<label class="pz-den-opcao"><input type="checkbox" value="' + motivo[0] + '">' + motivo[1] + '</label>';
        });

        html += '<div class="pz-den-botoes"><button type="button" class="pz-den-botao pz-den-cancelar">Cancelar</button><button type="button" class="pz-den-botao pz-den-enviar" disabled>Denunciar</button></div></div>';

        fundo.className = 'pz-den-fundo';
        fundo.innerHTML = html;
        fundo.querySelector('.pz-den-titulo').textContent = titulo;

        var botao = fundo.querySelector('.pz-den-enviar');
        var campos = fundo.querySelectorAll('input[type="checkbox"]');

        function marcados() {
            return Array.prototype.filter.call(campos, function (campo) {
                return campo.checked;
            }).map(function (campo) {
                return campo.value;
            });
        }

        function sair() {
            document.removeEventListener('keydown', aoTeclar, true);
            fundo.remove();
        }

        function aoTeclar(e) {
            if (e.key === 'Escape') {
                e.stopPropagation();
                sair();
            }
        }

        fundo.addEventListener('change', function () {
            botao.disabled = marcados().length === 0;
        });

        fundo.addEventListener('click', function (e) {
            if (e.target === fundo || e.target.closest('.pz-den-cancelar')) {
                sair();
            }
        });

        botao.addEventListener('click', function () {
            var escolhidos = marcados();

            if (escolhidos.length === 0) {
                return;
            }

            sair();
            aoConfirmar(escolhidos);
        });

        document.addEventListener('keydown', aoTeclar, true);
        document.body.appendChild(fundo);
    }

    function enviar(url, id, escolhidos, aoConcluir) {
        var corpo = new URLSearchParams();

        corpo.append('id', id);

        escolhidos.forEach(function (motivo) {
            corpo.append('motivos', motivo);
        });

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'RequestVerificationToken': token() },
            body: corpo.toString()
        }).then(function (resposta) {
            return resposta.json().catch(function () { return {}; }).then(function (dados) {
                if (!resposta.ok) {
                    aviso(dados.mensagem || 'Não foi possível enviar a denúncia.', true);
                    return;
                }

                aviso('Denúncia enviada.', false);
                aoConcluir();
            });
        });
    }

    document.addEventListener('click', function (e) {
        var anuncio = e.target.closest('.pz-popup-denunciar');

        if (anuncio) {
            escolher('Denunciar anúncio?', motivosAnuncio, function (escolhidos) {
                enviar('/Denuncias/DenunciarAnuncio', anuncio.getAttribute('data-id'), escolhidos, function () {
                    anuncio.disabled = true;
                    anuncio.setAttribute('title', 'Anúncio denunciado');
                });
            });

            return;
        }

        var loja = e.target.closest('.pz-loja-denunciar');

        if (loja) {
            e.stopPropagation();

            escolher('Denunciar estabelecimento?', motivosLoja, function (escolhidos) {
                enviar('/Denuncias/DenunciarEstabelecimento', loja.getAttribute('data-id'), escolhidos, function () {
                    loja.disabled = true;
                    loja.setAttribute('title', 'Estabelecimento denunciado');
                });
            });
        }
    }, true);
})();