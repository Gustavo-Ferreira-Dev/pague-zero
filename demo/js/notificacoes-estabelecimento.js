(function () {
    var todas = document.getElementById('filtroTodas');
    var busca = document.getElementById('filtroBusca');
    var categorias = document.querySelectorAll('.filtro-categoria');
    var data = document.getElementById('filtroData');
    var linhas = document.querySelectorAll('.pz-n-linha');
    var total = document.getElementById('totalNotificacoes');
    var vazio = document.getElementById('semNotificacoes');
    var botaoFiltros = document.getElementById('botaoFiltros');
    var painelFiltros = document.getElementById('painelFiltros');

    function marcados(lista) {
        var valores = [];

        lista.forEach(function (item) {
            if (item.checked) {
                valores.push(item.value);
            }
        });

        return valores;
    }

    function filtrar() {
        var categoria = marcados(categorias);
        var termo = busca.value.trim().toLowerCase();
        var visiveis = 0;

        linhas.forEach(function (linha) {
            var okBusca = termo === '' || linha.textContent.toLowerCase().indexOf(termo) !== -1;
            var okCategoria = categoria.length === 0 || categoria.indexOf(linha.dataset.categoria) !== -1;
            var okData = !data.value || linha.dataset.data === data.value;
            var mostrar = okBusca && okCategoria && okData;

            linha.hidden = !mostrar;

            if (mostrar) {
                visiveis++;
            }
        });

        total.textContent = visiveis;
        vazio.hidden = visiveis > 0;
        todas.checked = categoria.length === 0 && !data.value && termo === '';
    }

    botaoFiltros.addEventListener('click', function () {
        var aberto = painelFiltros.classList.toggle('aberto');
        botaoFiltros.classList.toggle('ativo', aberto);
        botaoFiltros.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });

    todas.addEventListener('change', function () {
        categorias.forEach(function (item) {
            item.checked = false;
        });

        data.value = '';
        busca.value = '';
        filtrar();
    });

    categorias.forEach(function (item) {
        item.addEventListener('change', filtrar);
    });

    busca.addEventListener('input', filtrar);
    data.addEventListener('change', filtrar);
})();