(function () {
    var painel = document.getElementById('painel');
    var coluna = document.querySelector('.pz-coluna-menu');
    var barra = document.getElementById('barraInferior');
    var botaoMenu = document.getElementById('botaoMenu');
    var botaoBusca = document.getElementById('botaoBusca');
    var botaoBuscaMenu = document.getElementById('botaoBuscaMenu');
    var botaoFecharBusca = document.getElementById('botaoFecharBusca');
    var campoBusca = document.getElementById('campoBuscaInferior');
    var buscaMenu = document.getElementById('buscaMenu');
    var abaBusca = document.getElementById('abaBusca');
    var conteudo = document.getElementById('conteudoPagina');
    var semResultado = document.getElementById('semResultado');
    var resultados = abaBusca.querySelectorAll('.pz-resultado');
    var retrato = window.matchMedia('(orientation: portrait), (max-width: 991.98px)');

    function normalizar(texto) {
        return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function aplicarLado() {
        var chave = retrato.matches ? 'ladoMenuRetrato' : 'ladoMenuPaisagem';
        var padrao = retrato.matches ? 'direita' : 'esquerda';
        painel.setAttribute('data-lado', localStorage.getItem(chave) || padrao);
    }

    function filtrar() {
        var termo = normalizar(buscaMenu.value.trim());
        var achou = 0;

        if (termo === '') {
            abaBusca.hidden = true;
            conteudo.hidden = false;
            return;
        }

        resultados.forEach(function (item) {
            var combina = normalizar(item.getAttribute('data-busca')).indexOf(termo) !== -1;
            item.hidden = !combina;

            if (combina) {
                achou++;
            }
        });

        semResultado.hidden = achou > 0;
        abaBusca.hidden = false;
        conteudo.hidden = true;
    }

    function abrirBusca() {
        painel.classList.add('busca-aberta');
        campoBusca.focus();
    }

    function fecharBusca() {
        painel.classList.remove('busca-aberta');
        campoBusca.value = '';
        buscaMenu.value = '';
        filtrar();
    }

    function irParaPrimeiro(e) {
        if (e.key !== 'Enter') {
            return;
        }

        var primeiro = abaBusca.querySelector('.pz-resultado:not([hidden])');

        if (primeiro && !abaBusca.hidden) {
            var destino = primeiro.href;
            fecharBusca();
            window.location.href = destino;
        }
    }

    window.aplicarLadoMenu = aplicarLado;

    aplicarLado();

    if (retrato.addEventListener) {
        retrato.addEventListener('change', aplicarLado);
    }

    if (sessionStorage.getItem('menuFechado') === '1') {
        painel.classList.add('menu-fechado');
    }

    botaoMenu.addEventListener('click', function () {
        var fechado = painel.classList.toggle('menu-fechado');
        sessionStorage.setItem('menuFechado', fechado ? '1' : '0');
    });

    botaoBusca.addEventListener('click', abrirBusca);
    botaoBuscaMenu.addEventListener('click', abrirBusca);
    botaoFecharBusca.addEventListener('click', fecharBusca);

    campoBusca.addEventListener('input', function () {
        buscaMenu.value = campoBusca.value;
        filtrar();
    });

    buscaMenu.addEventListener('input', filtrar);
    buscaMenu.addEventListener('keydown', irParaPrimeiro);
    campoBusca.addEventListener('keydown', irParaPrimeiro);

    abaBusca.addEventListener('click', function (e) {
        if (e.target.closest('.pz-resultado')) {
            setTimeout(fecharBusca, 0);
        }
    });

    document.addEventListener('click', function (e) {
        if (!retrato.matches) return;
        if (painel.classList.contains('menu-fechado')) return;
        if (coluna.contains(e.target) || barra.contains(e.target)) return;

        painel.classList.add('menu-fechado');
        sessionStorage.setItem('menuFechado', '1');
    });
})();