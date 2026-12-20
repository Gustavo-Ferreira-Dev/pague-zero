<script id="pz-v44-larg-anuncio">
(function () {
    var raiz = document.documentElement;
    var pendente = false;

    function medir() {
        pendente = false;
        var anuncio = document.querySelector('#paginaPrincipal .grade-anuncios .pz-anuncio');
        var largura = anuncio ? anuncio.offsetWidth : 0;

        if (largura > 0) {
            raiz.style.setProperty('--pz-larg-anuncio', largura + 'px');
        }
    }

    function agendar() {
        if (!pendente) {
            pendente = true;
            requestAnimationFrame(medir);
        }
    }

    var pagina = document.getElementById('paginaPrincipal');

    window.addEventListener('resize', agendar);
    window.addEventListener('orientationchange', agendar);
    window.addEventListener('load', agendar);

    if (pagina) {
        if (window.MutationObserver) {
            new MutationObserver(agendar).observe(pagina, { childList: true, subtree: true });
        }

        if (window.ResizeObserver) {
            new ResizeObserver(agendar).observe(pagina);
        }
    }

    agendar();
})();
</script>
