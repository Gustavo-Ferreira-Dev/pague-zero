function formatarCEP(campo) {
    const v = campo.value.replace(/\D/g, "").substring(0, 8);
    campo.value = v.replace(/^(\d{5})(\d)/, "$1-$2");
}

function mascaraCNPJ(campo) {
    let v = campo.value.replace(/\D/g, "").substring(0, 14);
    v = v.replace(/^(\d{2})(\d)/, "$1.$2");
    v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
    v = v.replace(/(\d{4})(\d)/, "$1-$2");
    campo.value = v;
}

document.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-usar-localizacao]");

    if (!botao) {
        return;
    }

    var form = botao.closest("form");
    var latitude = form.querySelector("[data-latitude]");
    var longitude = form.querySelector("[data-longitude]");
    var aviso = form.querySelector("[data-localizacao-status]");

    if (!navigator.geolocation) {
        aviso.textContent = "Seu navegador não permite obter a localização. Digite as coordenadas.";
        return;
    }

    botao.disabled = true;
    aviso.textContent = "Obtendo localização...";

    navigator.geolocation.getCurrentPosition(function (posicao) {
        latitude.value = posicao.coords.latitude.toFixed(6);
        longitude.value = posicao.coords.longitude.toFixed(6);
        latitude.dispatchEvent(new Event("input", { bubbles: true }));
        longitude.dispatchEvent(new Event("input", { bubbles: true }));
        aviso.textContent = "Localização obtida.";
        botao.disabled = false;
    }, function () {
        aviso.textContent = "Não foi possível obter a localização. Permita o acesso ou digite as coordenadas.";
        botao.disabled = false;
    }, { enableHighAccuracy: true, timeout: 15000 });
});