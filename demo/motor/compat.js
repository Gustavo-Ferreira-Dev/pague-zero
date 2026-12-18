"use strict";

String.prototype.Substring = function (inicio, tamanho) {
    return tamanho === undefined ? this.substring(inicio) : this.substr(inicio, tamanho);
};
String.prototype.ToUpper = function () {
    return this.toUpperCase();
};
String.prototype.ToLower = function () {
    return this.toLowerCase();
};
Array.prototype.Any = function () {
    return this.length > 0;
};

var string = {
    IsNullOrEmpty: function (valor) {
        return valor === null || valor === undefined || valor === "";
    },
    IsNullOrWhiteSpace: function (valor) {
        return valor === null || valor === undefined || String(valor).trim() === "";
    }
};

var RegraRetiradaAnuncio = { Nenhuma: "Nenhuma", CPF: "CPF", CadUnico: "CadUnico", Receita: "Receita" };
