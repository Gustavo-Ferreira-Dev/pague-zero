(function () {
    var todas = document.getElementById('filtroTodas');
    var situacoes = document.querySelectorAll('.filtro-situacao');
    var categorias = document.querySelectorAll('.filtro-categoria');
    var data = document.getElementById('filtroData');
    var linhas = document.querySelectorAll('.notif-linha');
    var total = document.getElementById('totalNotificacoes');
    var vazio = document.getElementById('semNotificacoes');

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
        var situacao = marcados(situacoes);
        var categoria = marcados(categorias);
        var visiveis = 0;

        linhas.forEach(function (linha) {
            var okSituacao = situacao.length === 0 || situacao.indexOf(linha.dataset.lida) !== -1;
            var okCategoria = categoria.length === 0 || categoria.indexOf(linha.dataset.categoria) !== -1;
            var okData = !data.value || linha.dataset.data === data.value;
            var mostrar = okSituacao && okCategoria && okData;

            linha.hidden = !mostrar;

            if (mostrar) {
                visiveis++;
            }
        });

        total.textContent = visiveis;
        vazio.hidden = visiveis > 0;
        todas.checked = situacao.length === 0 && categoria.length === 0 && !data.value;
        todas.parentElement.classList.toggle('ativa', todas.checked);
    }

    function limpar(lista) {
        lista.forEach(function (item) {
            item.checked = false;
        });
    }

    todas.addEventListener('change', function () {
        limpar(situacoes);
        limpar(categorias);
        data.value = '';
        filtrar();
    });

    situacoes.forEach(function (item) {
        item.addEventListener('change', filtrar);
    });

    categorias.forEach(function (item) {
        item.addEventListener('change', filtrar);
    });

    data.addEventListener('change', filtrar);
})();