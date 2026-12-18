(function () {
    var popup = document.getElementById('avisoInatividade');

    if (!popup) {
        return;
    }

    var botao = document.getElementById('avisoInatividadeOk');
    var campo = document.getElementById('avisoInatividadeToken');

    document.body.style.overflow = 'hidden';

    botao.addEventListener('click', function () {
        botao.disabled = true;

        fetch('/Inatividade/Visto', {
            method: 'POST',
            headers: { 'RequestVerificationToken': campo.value }
        }).then(function (resposta) {
            if (!resposta.ok) {
                botao.disabled = false;
                return;
            }

            popup.remove();

            if (!document.getElementById('codigoMestre') && !document.getElementById('termoAdesao')) {
                document.body.style.overflow = '';
            }
        });
    });
})();