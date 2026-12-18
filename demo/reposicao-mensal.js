"use strict";

var ATIVO = true;

function proximoVencimento(vencimento, diaOriginal) {
    var data = ParseData(vencimento);
    var hoje = Hoje();
    var ano = data.getFullYear();
    var mes = data.getMonth();
    while (new Date(ano, mes, Math.min(diaOriginal, new Date(ano, mes + 1, 0).getDate())) < hoje) {
        mes++;
        if (mes > 11) {
            mes = 0;
            ano++;
        }
    }
    var ultimoDia = new Date(ano, mes + 1, 0).getDate();
    var resultado = new Date(ano, mes, Math.min(diaOriginal, ultimoDia));
    var m = String(resultado.getMonth() + 1).padStart(2, "0");
    var d = String(resultado.getDate()).padStart(2, "0");
    return resultado.getFullYear() + "-" + m + "-" + d;
}

async function reposicaoMensal(dados) {
    if (!ATIVO) {
        return;
    }
    var hoje = Hoje();
    var alterou = false;
    dados.anuncios.forEach(function (a) {
        if (!a.Exemplo || ParseData(a.DataVencimento) >= hoje) {
            return;
        }
        a.DataVencimento = proximoVencimento(a.DataVencimento, Number(a.DiaVencimentoOriginal.slice(8, 10)));
        a.Status = "Ativo";
        a.Quantidade = a.QuantidadeInicial;
        alterou = true;
    });
    if (alterou) {
        await Db.salvar(dados, ["anuncios"]);
    }
}
