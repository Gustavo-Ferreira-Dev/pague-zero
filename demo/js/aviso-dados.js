(function () {
    var caixa = document.getElementById("avisoDados");
    if (!caixa) return;

    var visto = false;
    try {
        visto = localStorage.getItem("avisoDadosVisto") === "1";
    } catch (e) { }

    if (visto) return;

    caixa.hidden = false;

    document.getElementById("avisoDadosOk").addEventListener("click", function () {
        try {
            localStorage.setItem("avisoDadosVisto", "1");
        } catch (e) { }
        caixa.hidden = true;
    });
})();