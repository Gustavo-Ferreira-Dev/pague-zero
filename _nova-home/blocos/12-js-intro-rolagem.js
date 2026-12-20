<script>
(function() {
    var anim = false,
        trava = 0,
        ty = 0,
        feito = false;

    function par() {
        return window.pzParadas ? window.pzParadas() : null
    }

    function alvo(d, y) {
        var p = par();
        if (!p || pzEstado.sistema()) return null;
        var p0 = p[0],
            p1 = p[1],
            p2 = p[2];
        if (d > 0) {
            if (y < p0 - 2) return p0;
            if (pzEstado.soIntro() && y >= p1 - 2) {
                if (!pzEstado.cookie() && window.pzVamos) window.pzVamos();
                return -1
            }
            if (y >= p1 - 2 && y < p2 - 2) {
                if (document.getElementById('cookieConsent')) {
                    if (window.pzVamos) window.pzVamos();
                    return -1
                }
                window.scrollTo(0, p2);
                return -1
            }
            return null
        }
        if (y <= p0 + 2 && y > 2) return 0;
        if (y > p1 + 2 && y <= p2 + 2) return p1;
        return null
    }

    function ir(to) {
        var de = window.scrollY,
            t0 = null,
            dur = Math.min(1100, 500 + Math.abs(to - de) * 0.45);
        anim = true;
        (function f(t) {
            if (t0 === null) t0 = t;
            var k = Math.min(1, (t - t0) / dur),
                e = 1 - Math.pow(1 - k, 4);
            window.scrollTo(0, de + (to - de) * e);
            if (k < 1) requestAnimationFrame(f);
            else {
                anim = false;
                trava = performance.now() + 350
            }
        })(performance.now())
    }
    window.pzIr = ir;
    var bl = document.getElementById('pzHeroLogin');
    if (bl) bl.addEventListener('click', function() {
        var B = document.body,
            y0 = window.scrollY;
        B.classList.add('pz-login-forcado');

        function f() {
            if (Math.abs(window.scrollY - y0) > 10) {
                B.classList.remove('pz-login-forcado');
                window.removeEventListener('scroll', f)
            }
        }
        window.addEventListener('scroll', f, {
            passive: true
        })
    }, true);

    function livre() {
        return anim || performance.now() < trava
    }
    window.addEventListener('wheel', function(e) {
        if (e.ctrlKey || Math.abs(e.deltaY) < 2) return;
        if (livre()) {
            e.preventDefault();
            return
        }
        var a = alvo(e.deltaY > 0 ? 1 : -1, window.scrollY);
        if (a !== null) {
            e.preventDefault();
            if (a >= 0) ir(a)
        }
    }, {
        passive: false
    });
    window.addEventListener('touchstart', function(e) {
        ty = e.touches[0].clientY;
        feito = false
    }, {
        passive: true
    });
    window.addEventListener('touchmove', function(e) {
        var dy = ty - e.touches[0].clientY;
        if (livre() || feito) {
            if (e.cancelable) e.preventDefault();
            return
        }
        if (Math.abs(dy) < 4) return;
        var a = alvo(dy > 0 ? 1 : -1, window.scrollY);
        if (a !== null) {
            feito = true;
            if (e.cancelable) e.preventDefault();
            if (a >= 0) ir(a)
        }
    }, {
        passive: false
    });
    window.addEventListener('keydown', function(e) {
        if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
        var d = ({
            ArrowDown: 1,
            PageDown: 1,
            ' ': e.shiftKey ? -1 : 1,
            ArrowUp: -1,
            PageUp: -1
        })[e.key];
        if (!d) return;
        if (livre()) {
            e.preventDefault();
            return
        }
        var a = alvo(d, window.scrollY);
        if (a !== null) {
            e.preventDefault();
            if (a >= 0) ir(a)
        }
    });
})();
(function() {
    var linha = document.getElementById('pzLinha'),
        pino = document.querySelector('.pz-pino'),
        palco = document.querySelector('.pz-palco');
    if (linha && pino && palco) {
        var D = ['Faça seu cadastro ou entre na sua conta.', 'Escolha o produto que você precisa.', 'Vá até o estabelecimento e informe o código do carrinho.', 'Receba a doação, avalie e acesse o comprovante.'];
        Array.prototype.forEach.call(linha.querySelectorAll('.pz-ponto'), function(li, i) {
            li.style.setProperty('--i', i);
            var p = document.createElement('p');
            p.className = 'pz-desc';
            p.textContent = D[i] || '';
            li.appendChild(p)
        });
        var fr = linha.querySelector('.pz-frase');
        if (fr) fr.textContent = 'Produtos perto do vencimento viram doação, não lixo.';
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pz-vamos';
        b.textContent = 'Vamos lá';
        b.addEventListener('click', function() {
            if (window.pzVamos) window.pzVamos()
        });
        linha.appendChild(b);
        var T = ['1. Login', '2. Escolher Produto', '3. Retirar no estabelecimento', '4. Avaliar'];
        var g = document.createElement('div');
        g.className = 'pz-guia';
        g.innerHTML = T.map(function(t) {
            return '<div class="pz-pill"><span class="pz-pl">' + t + '</span><span class="pz-pf"><span>' + t + '</span></span></div>'
        }).join('');
        palco.appendChild(g);
        var tp = document.createElement('div');
        tp.className = 'pz-topotxt';
        tp.innerHTML = '<small></small><b></b>';
        palco.appendChild(tp);
        var fills = g.querySelectorAll('.pz-pf'),
            tpS = tp.firstChild,
            tpB = tp.lastChild,
            ult = -1;

        function guia() {
            var F = window.pzFase ? window.pzFase() : {
                    x: 0,
                    tudo: false
                },
                x = F.x,
                k = Math.min(3, Math.floor(x));
            Array.prototype.forEach.call(fills, function(f, i) {
                f.style.width = (Math.min(1, Math.max(0, x - i)) * 100) + '%'
            });
            var tela = palco.querySelector('.pz-tela'),
                larg = tela.clientWidth,
                alt = tela.clientHeight,
                meia = alt > larg ? Math.ceil(540 * Math.min(larg / 960, alt / 540) * 0.98 * 1.5 / 2) : 102;
            palco.style.setProperty('--meia', meia + 'px');
            var fim = F.tudo;
            g.classList.toggle('some', fim);
            g.classList.toggle('antes', pino.getBoundingClientRect().top > window.innerHeight * 0.3);
            tp.classList.toggle('some', fim);
            if (k !== ult) {
                ult = k;
                tp.classList.remove('on');
                setTimeout(function() {
                    tpS.textContent = 'Passo ' + (k + 1) + ' de 4';
                    tpB.textContent = D[k];
                    tp.classList.add('on')
                }, 60)
            }
        }
        window.addEventListener('scroll', guia, {
            passive: true
        });
        window.addEventListener('resize', guia);
        guia();
    }
})();
</script>
