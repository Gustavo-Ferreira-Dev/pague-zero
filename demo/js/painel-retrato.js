(function () {
    var campo = document.getElementById('buscaTopo');

    if (!campo) {
        return;
    }

    var tela = campo.getAttribute('data-tela');

    function normalizar(texto) {
        return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }

    function criarAviso(pai, mensagem) {
        var aviso = document.getElementById('semResultadoAba');

        if (!aviso) {
            aviso = document.createElement('p');
            aviso.id = 'semResultadoAba';
            aviso.className = 'pz-sem-resultado';
            aviso.hidden = true;
        }

        aviso.textContent = mensagem;
        pai.appendChild(aviso);

        return aviso;
    }

    function filtrar(itens, termo, pai, pegarAlvo) {
        var achou = 0;

        itens.forEach(function (item) {
            var combina = termo === '' || normalizar(item.textContent).indexOf(termo) !== -1;
            var alvo = pegarAlvo ? pegarAlvo(item) : item;

            alvo.classList.toggle('pz-oculto-busca', !combina);

            if (combina) {
                achou++;
            }
        });

        var aviso = criarAviso(pai, 'Nada encontrado.');

        aviso.hidden = termo === '' || achou > 0 || itens.length === 0;
    }

    function repassar(idDoCampo) {
        var destino = document.getElementById(idDoCampo);

        if (!destino) {
            return;
        }

        destino.value = campo.value;
        destino.dispatchEvent(new Event('input', { bubbles: true }));
    }

    var buscas = {
        insights: function (termo) {
            if (document.getElementById('filtroBusca')) {
                repassar('filtroBusca');
                return;
            }

            var bloco = document.querySelector('.pz-i-bloco .card-body');

            if (!bloco) {
                return;
            }

            filtrar(document.querySelectorAll('.pz-i-bloco a.d-block'), termo, bloco, function (cartao) {
                return cartao.parentElement;
            });
        },

        cadastro: function (termo) {
            var lista = document.querySelector('.pz-an-historico .pz-an-lista');

            if (lista) {
                filtrar(lista.querySelectorAll('.pz-an-item'), termo, lista);
            }
        },

        doacao: function (termo) {
            var lista = document.querySelector('.pz-doa-lista');

            if (lista) {
                filtrar(lista.querySelectorAll('.list-group-item'), termo, lista.parentNode);
            }
        },

        meus: function (termo) {
            var painelInativos = document.getElementById('painelInativos');

            if (painelInativos && !painelInativos.classList.contains('d-none')) {
                var listaInativos = painelInativos.querySelector('.pz-an-lista');

                if (listaInativos) {
                    filtrar(painelInativos.querySelectorAll('.pz-an-item'), termo, listaInativos);
                }

                return;
            }

            var painelLista = document.getElementById('painelLista');
            var listaAberta = painelLista && !painelLista.classList.contains('d-none');

            if (listaAberta) {
                var lista = painelLista.querySelector('.pz-an-lista');

                if (lista) {
                    filtrar(painelLista.querySelectorAll('.pz-an-item'), termo, lista);
                }

                return;
            }

            repassar('buscaPerfil');
        },

        ajustes: function (termo) {
            var lateral = document.querySelector('.pz-a-lateral');

            if (!lateral) {
                return;
            }

            var achou = 0;

            lateral.querySelectorAll('.pz-a-opcao').forEach(function (opcao) {
                var secao = document.querySelector('.pz-a-secao[data-aba="' + opcao.getAttribute('data-aba') + '"]');
                var texto = opcao.textContent + ' ' + (secao ? secao.textContent : '');
                var combina = termo === '' || normalizar(texto).indexOf(termo) !== -1;

                opcao.classList.toggle('pz-oculto-busca', !combina);

                if (combina) {
                    achou++;
                }
            });

            var perfil = lateral.querySelector('.pz-a-perfil-bloco');

            if (perfil) {
                var secaoPerfil = document.querySelector('.pz-a-secao[data-aba="perfil"]');
                var textoPerfil = perfil.textContent + ' ' + (secaoPerfil ? secaoPerfil.textContent : '');
                var combinaPerfil = termo === '' || normalizar(textoPerfil).indexOf(termo) !== -1;

                perfil.classList.toggle('pz-oculto-busca', !combinaPerfil);

                if (combinaPerfil) {
                    achou++;
                }
            }

            lateral.querySelectorAll('.pz-a-card').forEach(function (cartao) {
                var visiveis = cartao.querySelectorAll('.pz-a-opcao:not(.pz-oculto-busca)').length;
                var ehDica = cartao.classList.contains('pz-a-dica');

                cartao.classList.toggle('pz-oculto-busca', termo !== '' && (ehDica || visiveis === 0));
            });

            var aviso = criarAviso(lateral, 'Nenhum ajuste encontrado.');

            aviso.hidden = termo === '' || achou > 0;
        },

        notas: function (termo) {
            if (window.pzNotasBuscar) {
                window.pzNotasBuscar(termo);
            }
        },

        notificacoes: function () {
            repassar('filtroBusca');
        }
    };

    function buscar() {
        var funcao = buscas[tela];

        if (funcao) {
            funcao(normalizar(campo.value));
        }
    }

    campo.addEventListener('input', buscar);
    campo.addEventListener('search', buscar);

    campo.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && tela !== 'notas') {
            campo.blur();
        }
    });

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-modo]')) {
            setTimeout(buscar, 0);
        }
    });
})();