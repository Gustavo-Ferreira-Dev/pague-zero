(function () {
    var raiz = document.getElementById('pzIntro');

    if (!raiz) {
        return;
    }

    var chave = 'pz_intro_visto';
    var imagens = Array.prototype.slice.call(raiz.querySelectorAll('.pz-intro-img'));
    var textos = Array.prototype.slice.call(raiz.querySelectorAll('.pz-intro-texto'));
    var pontos = Array.prototype.slice.call(raiz.querySelectorAll('.pz-intro-ponto'));
    var botao = document.getElementById('introProximo');
    var voltar = document.getElementById('introVoltar');
    var pular = document.getElementById('introPular');
    var ultimo = textos.length - 1;
    var atual = 0;
    var inicioX = null;

    function jaVista() {
        try {
            return !!localStorage.getItem(chave);
        } catch (e) {
            return false;
        }
    }

    function desenhar(arrasto) {
        var px = arrasto || 0;

        imagens.forEach(function (el, i) {
            el.style.transform = 'translateX(calc(' + ((atual - i) * 100) + '% + ' + (-px * 0.6) + 'px))';
        });

        textos.forEach(function (el, i) {
            el.style.transform = 'translateX(calc(' + ((i - atual) * 100) + '% + ' + px + 'px))';
            el.style.opacity = i === atual ? '1' : '0';
        });

        pontos.forEach(function (el, i) {
            el.classList.toggle('ativo', i === atual);
        });

        voltar.style.display = atual === 0 ? 'none' : '';
        botao.textContent = atual === ultimo ? 'Concluir' : 'Próximo';
    }

    function ir(indice) {
        atual = Math.max(0, Math.min(ultimo, indice));
        desenhar(0);
    }

    function abrir() {
        raiz.classList.remove('saindo');
        raiz.hidden = false;
    }

    function terminar() {
        try {
            localStorage.setItem(chave, '1');
        } catch (e) { }

        raiz.classList.add('saindo');

        setTimeout(function () {
            raiz.hidden = true;
            raiz.classList.remove('saindo');
            ir(0);
        }, 450);
    }

    botao.addEventListener('click', function () {
        if (atual === ultimo) {
            terminar();
        } else {
            ir(atual + 1);
        }
    });

    voltar.addEventListener('click', function () {
        ir(atual - 1);
    });

    pular.addEventListener('click', terminar);

    raiz.addEventListener('touchstart', function (e) {
        inicioX = e.touches[0].clientX;
        raiz.classList.add('arrastando');

        imagens.concat(textos).forEach(function (el) {
            el.style.transition = 'none';
        });
    }, { passive: true });

    raiz.addEventListener('touchmove', function (e) {
        if (inicioX === null) {
            return;
        }

        var dx = e.touches[0].clientX - inicioX;

        if ((atual === 0 && dx > 0) || (atual === ultimo && dx < 0)) {
            dx = dx * 0.25;
        }

        desenhar(dx);
    }, { passive: true });

    raiz.addEventListener('touchend', function (e) {
        if (inicioX === null) {
            return;
        }

        var dx = e.changedTouches[0].clientX - inicioX;

        inicioX = null;

        imagens.concat(textos).forEach(function (el) {
            el.style.transition = '';
        });

        if (dx < -50) {
            ir(atual + 1);
        } else if (dx > 50) {
            ir(atual - 1);
        } else {
            ir(atual);
        }
    });

    window.abrirIntroducao = abrir;

    desenhar(0);

    if (raiz.getAttribute('data-automatica') === '1' && !jaVista()) {
        abrir();
    }
})();