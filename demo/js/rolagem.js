(function () {
    var alvos = Array.prototype.slice.call(document.querySelectorAll('.pz-an-topo, .pz-i-topo, .pz-a-topo, .pz-titulo-aba, .pz-doa-linha > :first-child'));

    if (alvos.length === 0) {
        return;
    }

    var retrato = window.matchMedia('(max-width: 767.98px)');
    var cabecalho = document.querySelector('.pz-etopo');
    var ultimo = window.scrollY;

    alvos.forEach(function (alvo) {
        alvo.classList.add('pz-rolagem');
    });

    function posicionar() {
        var topo = cabecalho ? cabecalho.getBoundingClientRect().bottom : 0;

        alvos.forEach(function (alvo) {
            alvo.style.top = topo + 'px';
            topo += alvo.offsetHeight;
        });
    }

    function mostrar(sim) {
        alvos.forEach(function (alvo) {
            alvo.classList.toggle('pz-rolagem-oculto', !sim);
        });
    }

    function aoRolar() {
        var atual = window.scrollY;

        if (!retrato.matches || atual <= 0) {
            mostrar(true);
        } else if (atual > ultimo + 6 && atual > 60) {
            mostrar(false);
        } else if (atual < ultimo - 6) {
            mostrar(true);
        }

        ultimo = atual;
    }

    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', posicionar);
    window.addEventListener('load', posicionar);

    posicionar();
})();