(function () {
    var formulario = document.getElementById('formFiltros');
    var menus = document.querySelectorAll('.pz-chip-menu');
    var botoesMenu = document.querySelectorAll('[data-menu]');
    var barraChips = document.querySelector('.pz-chips');

    menus.forEach(function (menu) {
        document.body.appendChild(menu);
    });

    function fecharMenus() {
        menus.forEach(function (menu) {
            menu.classList.remove('aberto');
        });
    }

    botoesMenu.forEach(function (botao) {
        botao.addEventListener('click', function (evento) {
            evento.stopPropagation();

            var menu = document.getElementById(botao.getAttribute('data-menu'));
            var estavaAberto = menu.classList.contains('aberto');

            fecharMenus();

            if (estavaAberto) {
                return;
            }

            menu.classList.add('aberto');

            var caixa = botao.getBoundingClientRect();
            var esquerda = Math.min(caixa.left, window.innerWidth - menu.offsetWidth - 8);

            menu.style.top = caixa.bottom + 6 + 'px';
            menu.style.left = Math.max(8, esquerda) + 'px';
        });
    });

    document.addEventListener('click', function (evento) {
        if (!evento.target.closest('.pz-chip-menu')) {
            fecharMenus();
        }
    });

    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape') {
            fecharMenus();
        }
    });

    window.addEventListener('scroll', function (evento) {
        var alvo = evento.target;

        if (alvo.closest && alvo.closest('.pz-chip-menu')) {
            return;
        }

        if (document.activeElement && document.activeElement.classList.contains('pz-chip-campo')) {
            return;
        }

        fecharMenus();
    }, true);

    if (barraChips) {
        barraChips.addEventListener('scroll', fecharMenus);
    }

    document.querySelectorAll('[data-campo]').forEach(function (opcao) {
        opcao.addEventListener('click', function () {
            document.getElementById(opcao.getAttribute('data-campo')).value = opcao.getAttribute('data-valor');
            formulario.submit();
        });
    });

    var setaDireita = document.getElementById('setaDestaques');
    var setaEsquerda = document.getElementById('setaDestaquesEsquerda');
    var lista = document.getElementById('listaDestaques');

    function atualizarSetas() {
        var inicio = lista.scrollLeft <= 1;
        var fim = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 1;

        setaEsquerda.classList.toggle('oculta', inicio);
        setaDireita.classList.toggle('oculta', fim);
    }

    if (setaDireita && setaEsquerda && lista) {
        setaDireita.addEventListener('click', function () {
            lista.scrollBy({ left: lista.clientWidth / 2, behavior: 'smooth' });
        });

        setaEsquerda.addEventListener('click', function () {
            lista.scrollBy({ left: -lista.clientWidth / 2, behavior: 'smooth' });
        });

        lista.addEventListener('scroll', atualizarSetas);
        window.addEventListener('resize', atualizarSetas);
        window.addEventListener('load', atualizarSetas);

        atualizarSetas();
    }

    var chipPerto = document.getElementById('chipPerto');
    var campoLatitude = document.getElementById('latitude');
    var chaveAtivo = 'pzPertoDeMim';
    var chaveRecusa = 'pzSemLocalizacao';
    var chavePosicao = 'pzPosicao';

    function pertoAtivo() {
        return localStorage.getItem(chaveAtivo) !== '0';
    }

    function irComPosicao(latitude, longitude) {
        var endereco = new URL(window.location.href);

        if (endereco.searchParams.has('latitude')) {
            return;
        }

        endereco.searchParams.set('latitude', latitude.toFixed(6));
        endereco.searchParams.set('longitude', longitude.toFixed(6));
        window.location.replace(endereco.toString());
    }

    function pedirPosicao() {
        if (!navigator.geolocation) {
            return;
        }

        var guardada = sessionStorage.getItem(chavePosicao);

        if (guardada) {
            var ponto = JSON.parse(guardada);
            irComPosicao(ponto.latitude, ponto.longitude);
            return;
        }

        navigator.geolocation.getCurrentPosition(function (posicao) {
            sessionStorage.setItem(chavePosicao, JSON.stringify({
                latitude: posicao.coords.latitude,
                longitude: posicao.coords.longitude
            }));

            irComPosicao(posicao.coords.latitude, posicao.coords.longitude);
        }, function () {
            sessionStorage.setItem(chaveRecusa, '1');
            chipPerto.title = 'Permita a localização no navegador para usar este filtro.';
        });
    }

    if (chipPerto && campoLatitude) {
        chipPerto.addEventListener('click', function () {
            if (campoLatitude.value) {
                var endereco = new URL(window.location.href);

                localStorage.setItem(chaveAtivo, '0');
                endereco.searchParams.delete('latitude');
                endereco.searchParams.delete('longitude');
                window.location.href = endereco.toString();
                return;
            }

            localStorage.setItem(chaveAtivo, '1');
            sessionStorage.removeItem(chaveRecusa);
            pedirPosicao();
        });

        if (!campoLatitude.value && !new URL(window.location.href).searchParams.has('latitude') && pertoAtivo() && !sessionStorage.getItem(chaveRecusa)) {
            pedirPosicao();
        }
    }
})();

(function () {
    var topo = document.querySelector('.pz-topo');
    var chips = document.querySelector('.pz-chips');

    if (!topo || !chips) {
        return;
    }

    function ajustar() {
        var posicao = getComputedStyle(topo).position;
        var base = posicao === 'fixed' || posicao === 'sticky' ? topo.getBoundingClientRect().bottom : 0;

        chips.style.setProperty('--pz-chips-top', Math.max(0, Math.round(base)) + 'px');
    }

    window.addEventListener('resize', ajustar);
    window.addEventListener('orientationchange', ajustar);
    window.addEventListener('load', ajustar);

    ajustar();
})();