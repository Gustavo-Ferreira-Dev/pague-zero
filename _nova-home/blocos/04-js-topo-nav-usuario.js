<script>(function () {
    var topo = document.querySelector('.pz-topo');
    var usuario = document.querySelector('.pz-usuario');
    var pilula = document.querySelector('.pz-pilula-central');
    var abas = document.getElementById('menuCarrinho');
    var campo = document.querySelector('.pz-busca-topo');
    var botaoBusca = document.querySelector('.pz-busca-topo-botao');
    var sinoTopo = document.querySelector('.pz-topo-sino');
    var itens = document.querySelectorAll('.pz-nav-item');
    var botoesModo = document.querySelectorAll('[data-menu-modo]');
    var botoesFiltro = document.querySelectorAll('.pz-filtro-opcao');
    var termoHome = new URLSearchParams(window.location.search).get('buscaNomeProduto') || '';
    var noCarrinho = false;
    var ultimoAtivo = null;
    var ultimoY = window.scrollY;

    function naHome() {
        return /^\/(Home(\/Index)?)?\/?$/i.test(window.location.pathname);
    }

    function carrinhoAberto() {
        return pilula.classList.contains('carrinho-aberto');
    }

    function noHistorico() {
        return !!abas && abas.classList.contains('historico');
    }

    function textoBusca() {
        if (!carrinhoAberto()) {
            return 'Buscar produtos e lojas';
        }

        return noHistorico() ? 'Pesquisar nas doações' : 'Pesquisar no carrinho';
    }

    function itemAtivo() {
        if (usuario.classList.contains('ver-notificacoes')) {
            return 'notificacoes';
        }

        if (usuario.classList.contains('ver-perfil') || usuario.classList.contains('ver-acesso')) {
            return 'voce';
        }

        if (carrinhoAberto()) {
            return noHistorico() ? 'recebidos' : 'carrinho';
        }

        return 'inicio';
    }

    function modoSalvo() {
        try {
            return localStorage.getItem('pzMenuModo') === 'fixo' ? 'fixo' : 'flutuante';
        } catch (e) {
            return 'flutuante';
        }
    }

    function aplicarModo(modo) {
        document.body.classList.toggle('menu-fixo', modo === 'fixo' && !!sinoTopo);

        botoesModo.forEach(function (botao) {
            var ativo = botao.getAttribute('data-menu-modo') === modo;

            botao.classList.toggle('bg-success', ativo);
            botao.classList.toggle('text-white', ativo);
            botao.classList.toggle('bg-transparent', !ativo);
        });
    }

    function definirOrigem(elemento, deCima) {
        var caixa = elemento.getBoundingClientRect();
        var raiz = document.documentElement.style;

        raiz.setProperty('--pz-origem-x', (caixa.left + caixa.width / 2) + 'px');
        raiz.setProperty('--pz-origem-y', deCima ? '0%' : '100%');
    }

    function animarPainel() {
        var painel = document.querySelector('.pz-usuario.aberto, .pz-pilula-central.carrinho-aberto');

        if (!painel) {
            return;
        }

        painel.style.animation = 'none';
        void painel.offsetWidth;
        painel.style.animation = '';
    }

    function sincronizarFiltros() {
        var marcado = document.querySelector('input[name="filtroCarrinho"]:checked');
        var valor = marcado ? marcado.value : '';

        botoesFiltro.forEach(function (botao) {
            botao.classList.toggle('ativo', botao.getAttribute('data-filtro') === valor);
        });
    }

    window.sincronizarFiltrosCarrinho = sincronizarFiltros;

    function atualizar() {
        var ativo = itemAtivo();
        var emCarrinho = carrinhoAberto();

        itens.forEach(function (item) {
            item.classList.toggle('ativo', item.getAttribute('data-nav') === ativo);
        });

        if (sinoTopo) {
            sinoTopo.classList.toggle('ativo', ativo === 'notificacoes');
        }

        document.body.classList.toggle('pz-em-carrinho', emCarrinho);
        document.body.classList.toggle('pz-em-voce', ativo === 'voce');

        if (ativo !== 'inicio') {
            document.body.classList.remove('pz-rolou');
        }

        if (!emCarrinho) {
            document.body.classList.remove('pz-filtros-abertos');
        }

        if (emCarrinho !== noCarrinho) {
            noCarrinho = emCarrinho;
            campo.value = noCarrinho ? '' : termoHome;

            if (window.definirBuscaCarrinho) {
                window.definirBuscaCarrinho('');
            }
        }

        if (ultimoAtivo !== null && ativo !== ultimoAtivo) {
            animarPainel();
        }

        ultimoAtivo = ativo;

        campo.classList.remove('erro');
        campo.placeholder = textoBusca();
    }

    function abrirCarrinho(tela) {
        if (!carrinhoAberto()) {
            document.getElementById('btnCarrinho').click();
        }

        abas.querySelector('[data-tela="' + tela + '"]').click();
    }

    var acoes = {
        inicio: function () {
            if (naHome()) {
                document.body.click();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            window.location.href = '/Home/Index';
        },
        carrinho: function () {
            abrirCarrinho('carrinho');
        },
        recebidos: function () {
            abrirCarrinho('historico');
        },
        voce: function () {
            if (usuario.classList.contains('ver-perfil') || usuario.classList.contains('ver-acesso')) {
                return;
            }

            (document.querySelector('.pz-abrir-perfil') || document.querySelector('.pz-abrir-acesso')).click();
        }
    };

    function pesquisar() {
        var termo = campo.value.trim();

        if (termo === '') {
            campo.value = '';
            campo.placeholder = 'Digite algo para pesquisar';
            campo.classList.add('erro');
            campo.focus();
            return;
        }

        if (carrinhoAberto()) {
            window.definirBuscaCarrinho(termo);
            return;
        }

        var parametros = new URLSearchParams(naHome() ? window.location.search : '');

        if (!parametros.has('categoriaEstabelecimento')) {
            parametros.set('categoriaEstabelecimento', document.querySelector('.pz-radio:checked').value);
        }

        parametros.set('buscaNomeProduto', termo);
        window.location.href = '/Home/Index?' + parametros.toString();
    }

    itens.forEach(function (item) {
        item.addEventListener('click', function () {
            var acao = acoes[item.getAttribute('data-nav')];

            definirOrigem(item, false);

            if (acao) {
                acao();
            }
        });
    });

    botoesModo.forEach(function (botao) {
        botao.addEventListener('click', function () {
            var modo = botao.getAttribute('data-menu-modo');

            try {
                localStorage.setItem('pzMenuModo', modo);
            } catch (e) {
            }

            aplicarModo(modo);
        });
    });

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener('click', function () {
            var radio = document.querySelector('input[name="filtroCarrinho"][value="' + botao.getAttribute('data-filtro') + '"]');

            if (radio) {
                radio.checked = true;
                radio.dispatchEvent(new Event('change', { bubbles: true }));
            }

            sincronizarFiltros();
        });
    });

    if (sinoTopo) {
        sinoTopo.addEventListener('click', function () {
            if (carrinhoAberto()) {
                document.body.classList.toggle('pz-filtros-abertos');
                return;
            }

            definirOrigem(sinoTopo, true);
            document.querySelector('.pz-sino').click();
        });
    }

    campo.addEventListener('input', function () {
        campo.classList.remove('erro');
        campo.placeholder = textoBusca();

        if (carrinhoAberto() && window.definirBuscaCarrinho) {
            window.definirBuscaCarrinho(campo.value);
        }
    });

    campo.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            pesquisar();
        }
    });

    botaoBusca.addEventListener('click', pesquisar);

    window.addEventListener('scroll', function () {
        var retrato = window.matchMedia('(orientation: portrait)').matches;

        if (!retrato || !naHome() || itemAtivo() !== 'inicio') {
            document.body.classList.remove('pz-rolou');
            return;
        }

        var y = Math.max(0, window.scrollY);

        if (Math.abs(y - ultimoY) < 6) {
            return;
        }

        document.body.classList.toggle('pz-rolou', y > ultimoY && y > 80);
        ultimoY = y;
    }, { passive: true });

    var observador = new MutationObserver(atualizar);

    [topo, usuario, pilula, abas].forEach(function (elemento) {
        if (elemento) {
            observador.observe(elemento, { attributes: true, attributeFilter: ['class'] });
        }
    });

    aplicarModo(modoSalvo());
    campo.value = termoHome;
    atualizar();
})();</script>
