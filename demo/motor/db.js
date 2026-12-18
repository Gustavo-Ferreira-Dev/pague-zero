"use strict";

var Db = {
    abrir: function () {
        return new Promise(function (resolve, reject) {
            var pedido = indexedDB.open("pz-demo", 1);
            pedido.onupgradeneeded = function () {
                pedido.result.createObjectStore("tabelas", { keyPath: "nome" });
            };
            pedido.onsuccess = function () {
                resolve(pedido.result);
            };
            pedido.onerror = function () {
                reject(pedido.error);
            };
        });
    },

    lerTudo: async function () {
        var banco = await Db.abrir();
        return new Promise(function (resolve, reject) {
            var pedido = banco.transaction("tabelas").objectStore("tabelas").getAll();
            pedido.onsuccess = function () {
                var dados = {};
                pedido.result.forEach(function (linha) {
                    dados[linha.nome] = linha.valor;
                });
                banco.close();
                resolve(dados);
            };
            pedido.onerror = function () {
                reject(pedido.error);
            };
        });
    },

    salvar: async function (dados, nomes) {
        var banco = await Db.abrir();
        return new Promise(function (resolve, reject) {
            var transacao = banco.transaction("tabelas", "readwrite");
            var tabela = transacao.objectStore("tabelas");
            (nomes || Object.keys(dados)).forEach(function (nome) {
                tabela.put({ nome: nome, valor: dados[nome] });
            });
            transacao.oncomplete = function () {
                banco.close();
                resolve();
            };
            transacao.onerror = function () {
                reject(transacao.error);
            };
        });
    },

    carregar: async function () {
        var dados = await Db.lerTudo();
        if (dados.versao !== SEED_VERSAO) {
            dados = criarDadosIniciais();
            await Db.salvar(dados);
        }
        return dados;
    }
};
