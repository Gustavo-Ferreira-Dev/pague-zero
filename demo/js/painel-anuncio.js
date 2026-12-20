(function () {
    if (window.pzPainelAnuncioCarregado) {
        return;
    }

    window.pzPainelAnuncioCarregado = true;

    var atual = null;
    var lojaAtual = null;

    function retrato() {
        return window.matchMedia('(orientation: portrait)').matches;
    }

    function popupLoja() {
        return document.getElementById('popupEstabelecimento');
    }

    function atualizarLado() {
        var doisAbertos = !!document.getElementById('popupAnuncio') && !!popupLoja();

        document.body.classList.toggle('pz-lado-a-lado', doisAbertos);
    }

    function fechar() {
        var popup = document.getElementById('popupAnuncio');

        if (popup) {
            popup.remove();
        }

        atual = null;
        atualizarLado();
    }

    function fecharLoja() {
        var popup = popupLoja();

        if (!popup) {
            return;
        }

        var pagina = popup.getAttribute('data-pagina') === '1';

        popup.remove();
        document.body.style.overflow = '';
        lojaAtual = null;
        atualizarLado();

        if (pagina) {
            if (history.length > 1) {
                history.back();
            } else {
                window.location.href = '/';
            }
        }
    }

    function esconderSeNoCarrinho(popup) {
        var raiz = document.getElementById('carrinhoRaiz');

        if (!raiz || !popup) {
            return;
        }

        var ids = String(raiz.getAttribute('data-ids') || '').split(',');

        popup.querySelectorAll('.btn-adicionar-carrinho').forEach(function (botao) {
            botao.classList.toggle('d-none', ids.indexOf(String(botao.getAttribute('data-id'))) !== -1);
        });
    }

    function abrir(id) {
        fechar();
        atual = id;

        fetch('/Anuncios/Painel/' + id)
            .then(function (resposta) {
                if (!resposta.ok) {
                    throw new Error(resposta.status);
                }

                return resposta.text();
            })
            .then(function (html) {
                if (atual !== id) {
                    return;
                }

                document.body.insertAdjacentHTML('beforeend', html);
                esconderSeNoCarrinho(document.getElementById('popupAnuncio'));
                atualizarLado();
            })
            .catch(function () {
                fechar();
            });
    }

    function abrirLoja(endereco) {
        if (retrato()) {
            fechar();
        }

        if (popupLoja() && lojaAtual === endereco) {
            atualizarLado();
            return;
        }

        if (popupLoja()) {
            popupLoja().remove();
        }

        lojaAtual = endereco;

        fetch(endereco, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
            .then(function (resposta) {
                if (!resposta.ok) {
                    throw new Error(resposta.status);
                }

                return resposta.text();
            })
            .then(function (html) {
                if (lojaAtual !== endereco) {
                    return;
                }

                document.body.insertAdjacentHTML('beforeend', html);
                document.body.style.overflow = 'hidden';
                esconderSeNoCarrinho(popupLoja());
                atualizarLado();
            })
            .catch(function () {
                lojaAtual = null;
            });
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest('a[href]');

        if (link && /^\/Estabelecimentos\/Perfil(\/\d+)?\/?$/i.test(link.pathname)) {
            e.preventDefault();
            abrirLoja(link.pathname + link.search);
            return;
        }

        var botao = e.target.closest('.btn-detalhes-anuncio');

        if (botao && !e.target.closest('.btn-adicionar-carrinho')) {
            abrir(botao.getAttribute('data-id'));
            return;
        }

        if (e.target.closest('.btn-fechar-loja') || e.target.id === 'popupEstabelecimento') {
            fecharLoja();
            return;
        }

        if (e.target.closest('.btn-buscar-loja')) {
            var campo = document.getElementById('buscaLoja');

            if (campo) {
                campo.focus();
            }

            return;
        }

        if (e.target.closest('.btn-fechar-detalhes') || e.target.id === 'popupAnuncio') {
            fechar();
        }
    });

    document.addEventListener('input', function (e) {
        if (e.target.id !== 'buscaLoja') {
            return;
        }

        var termo = e.target.value.trim().toLowerCase();
        var total = 0;

        document.querySelectorAll('#popupEstabelecimento [data-busca]').forEach(function (item) {
            var visivel = item.getAttribute('data-busca').indexOf(termo) !== -1;

            item.classList.toggle('d-none', !visivel);

            if (visivel) {
                total++;
            }
        });

        var vazio = document.getElementById('lojaSemResultado');

        if (vazio) {
            vazio.classList.toggle('d-none', total !== 0);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || document.querySelector('.pz-confirmacao')) {
            return;
        }

        if (document.getElementById('popupAnuncio')) {
            fechar();
        } else if (popupLoja()) {
            fecharLoja();
        }
    });
})();