var CACHE = 'paguezero-v3';
var ARQUIVOS = ['/offline.html', '/img/logo-pague-zero-animado.svg'];

self.addEventListener('install', function (evento) {
    evento.waitUntil(
        caches.open(CACHE).then(function (cache) {
            return cache.addAll(ARQUIVOS);
        })
    );

    self.skipWaiting();
});

self.addEventListener('activate', function (evento) {
    evento.waitUntil(
        caches.keys().then(function (nomes) {
            return Promise.all(
                nomes.filter(function (nome) {
                    return nome !== CACHE;
                }).map(function (nome) {
                    return caches.delete(nome);
                })
            );
        }).then(function () {
            return self.clients.claim();
        })
    );
});

self.addEventListener('fetch', function (evento) {
    var requisicao = evento.request;
    var caminho = new URL(requisicao.url).pathname;

    if (requisicao.mode === 'navigate') {
        evento.respondWith(
            fetch(requisicao).catch(function () {
                return caches.match('/offline.html');
            })
        );
        return;
    }

    if (ARQUIVOS.indexOf(caminho) !== -1) {
        evento.respondWith(
            caches.match(requisicao).then(function (guardado) {
                return guardado || fetch(requisicao);
            })
        );
    }
});