﻿(function () {
    if (window.pzAvaliacoes) {
        return;
    }

    window.pzAvaliacoes = true;

    var motivos = [
        ['falsa', 'Informação falsa'],
        ['assedio', 'Assédio ou Bullying'],
        ['violencia', 'Violência, ameaça ou discurso de ódio'],
        ['automutilacao', 'Automutilação ou Suicídio'],
        ['golpe', 'Golpe, spam ou links suspeitos'],
        ['privacidade', 'Invasão de privacidade'],
        ['outro', 'Outro motivo']
    ];

    var estilo = document.createElement('style');
    estilo.textContent = [
        '.pz-i-denunciar,.pz-i-retirar{padding:2px 10px;border:0;border-radius:30px;background:transparent;font-size:.85rem;font-weight:600}',
        '.pz-i-denunciar{color:#e5383b}',
        '.pz-i-retirar{color:#777777}',
        '.pz-loja-denunciar:disabled{opacity:.6}',
        '.pz-den-fundo{position:fixed;inset:0;z-index:2200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.45)}',
        '.pz-den-caixa{width:100%;max-width:380px;max-height:100%;overflow-y:auto;padding:22px 20px 18px;border-radius:24px;background:#ffffff;color:#222222;box-shadow:0 12px 32px rgba(0,0,0,.25)}',
        '.pz-den-titulo{margin:0 0 4px;font-size:1.15rem;font-weight:800;text-align:center}',
        '.pz-den-texto{margin:0 0 14px;font-size:.9rem;text-align:center;color:#555555}',
        '.pz-den-opcao{display:flex;align-items:center;gap:10px;margin:0 0 6px;padding:9px 14px;border-radius:30px;background:#f1f1f1;font-size:.9rem;font-weight:600;cursor:pointer}',
        '.pz-den-opcao input{width:18px;height:18px;flex-shrink:0;accent-color:#e5383b}',
        '.pz-den-opcao:has(input:checked){background:#fdeaea;color:#e5383b}',
        '.pz-den-botoes{display:flex;gap:10px;margin-top:14px}',
        '.pz-den-botao{flex:1;padding:10px;border:0;border-radius:30px;font-weight:700}',
        '.pz-den-cancelar{background:#ececec;color:#222222}',
        '.pz-den-enviar{background:#ff3b3b;color:#ffffff}',
        '.pz-den-enviar:disabled{opacity:.45}',
        'body.dark-mode .pz-den-caixa{background:#2b2b2b;color:#eeeeee}',
        'body.dark-mode .pz-den-texto{color:#bbbbbb}',
        'body.dark-mode .pz-den-opcao{background:#383838}',
        'body.dark-mode .pz-den-opcao:has(input:checked){background:#3a2626;color:#ff6b6b}',
        'body.dark-mode .pz-den-cancelar{background:#4d4d4d;color:#eeeeee}'
    ].join('');
    document.head.appendChild(estilo);

    function quadro() {
        return document.getElementById('quadroAvaliacoes');
    }

    function token() {
        var campo = document.querySelector('input[name="__RequestVerificationToken"]');

        return campo ? campo.value : '';
    }

    function aviso(texto, tipo) {
        if (window.pzToast) {
            window.pzToast(texto, tipo);
            return;
        }

        if (typeof Notyf !== 'undefined') {
            var notificador = new Notyf({ duration: 3000, position: { x: 'center', y: 'top' } });

            if (tipo === 'erro') {
                notificador.error(texto);
            } else {
                notificador.success(texto);
            }

            return;
        }

        alert(texto);
    }

    function carregar() {
        var area = quadro();

        return fetch('/Avaliacoes/Quadro?estabelecimentoId=' + area.getAttribute('data-id'), { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
            .then(function (resposta) {
                return resposta.text();
            })
            .then(function (html) {
                area.innerHTML = html;
            });
    }

    function enviar(url, dados, mensagem) {
        var campo = quadro().querySelector('input[name="__RequestVerificationToken"]');

        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'RequestVerificationToken': campo.value },
            body: new URLSearchParams(dados).toString()
        }).then(function (resposta) {
            if (mensagem && resposta.ok) {
                avisoSucesso(mensagem);
            }

            return carregar();
        });
    }

    // Mesmo aviso verde do "Adicionado ao carrinho!" (definido em carrinho.js)
    function avisoSucesso(texto) {
        if (window.pzAvisoSucesso) {
            window.pzAvisoSucesso(texto);
        } else {
            aviso(texto, 'sucesso');
        }
    }

    function postar(url, corpo) {
        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'RequestVerificationToken': token() },
            body: corpo.toString()
        }).then(function (resposta) {
            return resposta.json().catch(function () { return {}; }).then(function (dados) {
                return { ok: resposta.ok, dados: dados };
            });
        });
    }

    function concluir(url, corpo, mensagem, depois) {
        postar(url, corpo).then(function (resultado) {
            if (!resultado.ok) {
                aviso(resultado.dados.mensagem || 'Não foi possível concluir a ação.', 'erro');
                return;
            }

            aviso(mensagem, 'sucesso');

            if (depois) {
                depois(resultado.dados);
            }
        });
    }

    function denunciarLoja(id, depois) {
        concluir('/Denuncias/DenunciarEstabelecimento', new URLSearchParams({ id: id }), 'Denúncia enviada.', depois);
    }

    function denunciarItem(id, alvo, escolhidos, depois) {
        var corpo = new URLSearchParams();

        corpo.append('id', id);
        corpo.append('alvo', alvo);

        escolhidos.forEach(function (motivo) {
            corpo.append('motivos', motivo);
        });

        concluir('/Denuncias/Denunciar', corpo, 'Denúncia enviada.', depois);
    }

    function retirarItem(id, alvo, depois) {
        concluir('/Denuncias/Retirar', new URLSearchParams({ id: id, alvo: alvo }), 'Denúncia retirada.', depois);
    }

    function escolherMotivos(titulo, aoConfirmar) {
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

    function alternar(botao) {
        var area = quadro();
        var anuncios = document.querySelector('.pz-loja-anuncios');

        if (area.classList.contains('d-none')) {
            carregar().then(function () {
                area.classList.remove('d-none');
                anuncios.classList.add('d-none');
                botao.textContent = 'Ver anúncios';
            });
        } else {
            area.classList.add('d-none');
            anuncios.classList.remove('d-none');
            botao.textContent = 'Ver avaliações';
        }
    }

    function editarComentario(item) {
        var texto = item.querySelector('.pz-av-texto');
        var linha = document.createElement('div');

        linha.className = 'pz-av-edicao';
        linha.innerHTML = '<input type="text" class="pz-av-campo" maxlength="100"><button type="button" class="pz-av-salvar-comentario">Salvar</button>';
        linha.querySelector('input').value = texto.textContent;

        texto.replaceWith(linha);
        linha.querySelector('input').focus();
    }

    function marcarDenunciado(botao, denunciado) {
        botao.classList.toggle('pz-i-denunciar', !denunciado);
        botao.classList.toggle('pz-i-retirar', denunciado);
        botao.textContent = denunciado ? 'Retirar denúncia' : '🚩 Denunciar';
    }

    var botoesPainel = [];

    document.querySelectorAll('.pz-i-reacao[data-reacao="false"]').forEach(function (botao) {
        var novo = document.createElement('button');

        novo.type = 'button';
        novo.className = 'pz-i-denunciar';
        novo.textContent = '🚩 Denunciar';
        botao.replaceWith(novo);
        botoesPainel.push(novo);
    });

    if (botoesPainel.length > 0) {
        fetch('/Denuncias/Minhas?alvo=Comentario')
            .then(function (resposta) {
                return resposta.ok ? resposta.json() : [];
            })
            .then(function (ids) {
                botoesPainel.forEach(function (botao) {
                    var artigo = botao.closest('.pz-i-comentario');

                    if (artigo && ids.indexOf(parseInt(artigo.getAttribute('data-id'), 10)) !== -1) {
                        marcarDenunciado(botao, true);
                    }
                });
            });
    }

    document.addEventListener('click', function (e) {
        var ver = e.target.closest('.pz-loja-ver-avaliacoes');

        if (ver) {
            alternar(ver);
            return;
        }

        var loja = e.target.closest('.pz-loja-denunciar');

        if (loja) {
            window.pzConfirmar('Denunciar estabelecimento?', 'Use somente para problemas reais. A denúncia é registrada e analisada automaticamente.', 'Denunciar', function () {
                denunciarLoja(loja.getAttribute('data-id'), function () {
                    loja.disabled = true;
                    loja.setAttribute('title', 'Estabelecimento denunciado');
                });
            });
            return;
        }

        var painel = e.target.closest('.pz-i-denunciar');

        if (painel) {
            var artigo = painel.closest('.pz-i-comentario');

            escolherMotivos('Denunciar comentário?', function (escolhidos) {
                denunciarItem(artigo.getAttribute('data-id'), 'Comentario', escolhidos, function () {
                    marcarDenunciado(painel, true);
                });
            });
            return;
        }

        var retirada = e.target.closest('.pz-i-retirar');

        if (retirada) {
            var artigoRetirada = retirada.closest('.pz-i-comentario');

            retirarItem(artigoRetirada.getAttribute('data-id'), 'Comentario', function () {
                marcarDenunciado(retirada, false);
            });
            return;
        }

        var area = quadro();

        if (!area || !area.contains(e.target)) {
            return;
        }

        var estabelecimento = area.getAttribute('data-id');
        var item = e.target.closest('.pz-av-item');
        var minha = area.querySelector('.pz-av-minha');
        var alvo = e.target.closest('.pz-av-editar');

        if (alvo) {
            minha.classList.toggle('editando');
            alvo.textContent = minha.classList.contains('editando') ? 'Cancelar' : 'Editar';
            return;
        }

        alvo = e.target.closest('.pz-av-estrela');

        if (alvo) {
            if (minha.classList.contains('editando')) {
                enviar('/Avaliacoes/Avaliar', { estabelecimentoId: estabelecimento, nota: alvo.getAttribute('data-valor') }, 'Avaliação enviada!');
            }

            return;
        }

        alvo = e.target.closest('.pz-av-reacao');

        if (alvo) {
            enviar('/Avaliacoes/Reagir', { id: item.getAttribute('data-id'), positiva: alvo.getAttribute('data-positiva') });
            return;
        }

        alvo = e.target.closest('.pz-av-denunciar');

        if (alvo) {
            var tipo = alvo.getAttribute('data-alvo');

            escolherMotivos(tipo === 'Resposta' ? 'Denunciar resposta?' : 'Denunciar comentário?', function (escolhidos) {
                denunciarItem(item.getAttribute('data-id'), tipo, escolhidos, function () {
                    carregar();
                });
            });
            return;
        }

        alvo = e.target.closest('.pz-av-retirar');

        if (alvo) {
            retirarItem(item.getAttribute('data-id'), alvo.getAttribute('data-alvo'), function () {
                carregar();
            });
            return;
        }

        alvo = e.target.closest('.pz-av-editar-comentario');

        if (alvo) {
            window.pzConfirmar('Editar comentário?', 'Deseja alterar o comentário que você já enviou?', 'Editar', function () {
                editarComentario(item);
            });
            return;
        }

        alvo = e.target.closest('.pz-av-salvar-comentario');

        if (alvo) {
            var texto = item.querySelector('.pz-av-campo').value.trim();

            if (texto === '') {
                return;
            }

            enviar('/Avaliacoes/Avaliar', { estabelecimentoId: estabelecimento, nota: minha.getAttribute('data-nota'), comentario: texto }, 'Avaliação enviada!');
            return;
        }

        alvo = e.target.closest('.pz-av-excluir-comentario');

        if (alvo) {
            window.pzConfirmar('Excluir comentário?', 'Deseja realmente excluir o seu comentário?', 'Excluir', function () {
                enviar('/Avaliacoes/ExcluirComentario', { estabelecimentoId: estabelecimento });
            });
            return;
        }

        alvo = e.target.closest('.pz-av-enviar-resposta');

        if (alvo) {
            var resposta = item.querySelector('.pz-av-campo-resposta').value.trim();

            if (resposta === '') {
                return;
            }

            enviar('/Avaliacoes/Responder', { id: item.getAttribute('data-id'), texto: resposta });
            return;
        }

        alvo = e.target.closest('.pz-av-excluir-resposta');

        if (alvo) {
            window.pzConfirmar('Excluir resposta?', 'Deseja realmente excluir a sua resposta?', 'Excluir', function () {
                enviar('/Avaliacoes/ExcluirResposta', { id: item.getAttribute('data-id') });
            });
        }
    });
})();