/* Nova Home: introdução, rolagem, hero, ilha de navegação e ajustes finais.
   Copiado de _nova-home/Pague_Zero_Nova_Home.original.html, sem o login de demonstração do protótipo. */
/*estado*/
window.pzEstado = (function () {
    var B = document.body;

    function tem(nome) {
        return B.classList.contains(nome);
    }

    function remedir() {
        window.dispatchEvent(new Event('resize'));
    }

    return {
        iniciar: function () {
            if (document.querySelector('.pz-pino')) {
                return true;
            }

            B.classList.remove('pz-so-intro');

            return false;
        },
        sistema: function () {
            return tem('pz-sistema');
        },
        soIntro: function () {
            return tem('pz-so-intro');
        },
        cookie: function () {
            return tem('pz-cookie-centro');
        },
        cookieAberto: function () {
            return tem('pz-cookie-aberto');
        },
        entrar: function () {
            var v = document.querySelector('.pz-vamos');

            B.classList.remove('pz-so-intro', 'pz-cookie-centro', 'pz-cookie-aberto');
            B.classList.add('pz-sistema', 'pz-mundo-solido', 'pz-depois-subida');

            if (v) {
                v.style.visibility = '';
            }

            window.scrollTo(0, 0);
            remedir();

            if (window.pzTingir) {
                window.pzTingir();
            }
        },
        voltar: function () {
            B.classList.remove('pz-sistema', 'pz-mundo-solido', 'pz-depois-subida');
            B.classList.add('pz-so-intro');
            window.scrollTo(0, 0);
            remedir();
        }
    };
})();
/*b10*/
(function () {
    var hero = document.getElementById('pzHero');

    if (!hero) {
        return;
    }

    var corpo = document.body;
    var areaDestaques = document.querySelector('.pz-destaques-area');

    if (!document.querySelector('.pz-usuario-login')) {
        var explicacao = document.querySelector('.pz-passos');

        if (explicacao) {
            explicacao.remove();
        }
    } else {
        corpo.classList.add('pz-anonimo');
    }

    corpo.classList.add('pz-hero-ativo');

    var cena = document.createElement('div');
    cena.className = 'pz-cena';
    cena.setAttribute('aria-hidden', 'true');
    cena.innerHTML = '<div class="pz-cena-fundo"><img src="' + hero.getAttribute('data-fundo') + '" alt="" /><div class="pz-cena-tinta"></div></div>';
    corpo.insertBefore(cena, corpo.firstChild);

    var camada = cena.firstChild;
    var imagem = camada.firstChild;
    var fundoRetrato = hero.getAttribute('data-fundo-retrato');
    var fundoPaisagem = hero.getAttribute('data-fundo');
    var mqRetrato = window.matchMedia('(orientation: portrait)');

    function trocarFundo() {
        imagem.src = (mqRetrato.matches && fundoRetrato) ? fundoRetrato : fundoPaisagem;
    }

    trocarFundo();
    window.addEventListener('resize', trocarFundo);

    var fundoPopup = document.createElement('div');
    fundoPopup.className = 'pz-popup-fundo';
    fundoPopup.setAttribute('aria-hidden', 'true');
    fundoPopup.innerHTML = '<img src="' + hero.getAttribute('data-fundo') + '" alt="" /><div class="pz-popup-tinta"></div>';
    corpo.appendChild(fundoPopup);

    function sincronizarPopup() {
        var pilula = document.querySelector('.pz-pilula-central');
        var usuario = document.querySelector('.pz-usuario');
        var aberto = (pilula && pilula.classList.contains('carrinho-aberto')) || (usuario && usuario.classList.contains('ver-notificacoes'));

        corpo.classList.toggle('pz-popup-aberto', !!aberto);
    }

    var observadorPopup = new MutationObserver(sincronizarPopup);

    ['.pz-pilula-central', '.pz-usuario'].forEach(function (seletor) {
        var elemento = document.querySelector(seletor);

        if (elemento) {
            observadorPopup.observe(elemento, { attributes: true, attributeFilter: ['class'] });
        }
    });

    sincronizarPopup();

    var botaoLogin = document.getElementById('pzHeroLogin');

    if (botaoLogin) {
        botaoLogin.addEventListener('click', function (e) {
            var acesso = document.querySelector('.pz-abrir-acesso');

            e.stopPropagation();

            if (acesso) {
                acesso.click();
            }
        });

        if (!document.querySelector('.pz-abrir-acesso')) {
            botaoLogin.hidden = true;
        }
    }


    function trecho(inicio, final, valor) {
        if (!(final - inicio > 1)) { return valor >= final ? 1 : 0; }

        return Math.min(1, Math.max(0, (valor - inicio) / (final - inicio)));
    }

    var P0 = 0, P1 = 0, P2 = 1;
    window.pzParadas = function () { return [P0, P1, P2]; };

    function medir() {
        var vh = window.innerHeight;
        var pino = document.querySelector('.pz-pino');
        var y = window.scrollY;
        var dest = areaDestaques ? areaDestaques.getBoundingClientRect().top + y - 96 : vh;
        var max = Math.max(0, document.documentElement.scrollHeight - vh);

        P2 = Math.max(1, Math.min(dest, max));
        if (pino) {
            P0 = pino.getBoundingClientRect().top + y;
            P1 = P0 + pino.offsetHeight - vh;
        } else {
            P0 = P1 = P2;
        }
    }

    function desenharCena() {
        if (pzEstado.sistema()) { return; }

        var y = window.scrollY;
        var pr = Math.min(1, Math.max(0, y / Math.max(1, P1)));
        var t = pzEstado.soIntro() ? 0 : trecho(P1, P2, y);
        var subida = t;
        var opacidade = 1 - trecho(0.88, 1, t);
        var mascara = 'none';

        var retrato = window.matchMedia('(orientation: portrait)').matches;
        corpo.classList.toggle('pz-mundo-solido', t >= (retrato ? 0.25 : 0.88));
        var zm = retrato ? 0.5 : 1.6;
        imagem.style.transform = 'scale(' + (1 + (pr || 0) * zm + (t || 0) * 0.4).toFixed(3) + ')';

        if (subida > 0) {
            var borda = subida * 122;
            mascara = 'linear-gradient(to top, transparent ' + (borda - 22).toFixed(1) + '%, #000 ' + borda.toFixed(1) + '%)';
        }

        if (retrato) {
            mascara = 'none';
            opacidade = 1 - trecho(0.05, 0.45, t);
            corpo.classList.toggle('pz-depois-subida', t > 0);
        }

        camada.style.webkitMaskImage = mascara;
        camada.style.maskImage = mascara;
        camada.style.opacity = opacidade;
        cena.style.visibility = opacidade <= 0 ? 'hidden' : 'visible';
    }

    var pendente = false;

    function atualizar() {
        desenharCena();
        corpo.classList.toggle('pz-topo-rolou', window.scrollY > 24);
    }

    window.addEventListener('scroll', function () {
        if (!pendente) {
            pendente = true;
            requestAnimationFrame(function () {
                pendente = false;
                atualizar();
            });
        }
    }, { passive: true });

    function remedir() {
        medir();
        atualizar();
    }

    window.addEventListener('resize', remedir);
    window.addEventListener('load', remedir);
    imagem.addEventListener('load', remedir);

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(remedir);
    }

    remedir();

    var carrossel = document.getElementById('pzCarrossel');

    if (carrossel) {
        var itens = Array.prototype.slice.call(carrossel.children);
        var total = itens.length;
        var posicao = 0;
        var destino = 0;
        var animando = false;
        var arrastando = false;
        var moveu = false;
        var inicioX = 0;
        var posicaoInicial = 0;
        var ultimoX = 0;
        var ultimoTempo = 0;
        var velocidade = 0;
        var passo = 1;

        function desenhar() {
            passo = itens[0].offsetWidth * 0.48;

            itens.forEach(function (item, i) {
                var d = i - posicao;
                d = d - Math.round(d / total) * total;

                var a = Math.abs(d);
                var escala = a <= 1 ? 1 - 0.22 * a : Math.max(0.45, 0.78 - 0.14 * (a - 1));
                var espaco = item.offsetWidth * 0.33;
                var x = (d < 0 ? -1 : 1) * (a <= 1 ? a * espaco : espaco * (1 + (a - 1) * 0.8));

                item.style.transform = 'translate(-50%, -50%) translateX(' + x.toFixed(1) + 'px) scale(' + escala.toFixed(3) + ')';
                item.style.zIndex = String(100 - Math.round(a * 10));
                item.style.opacity = a <= 1 ? '1' : String(Math.max(0, 1 - (a - 1) * 2.5));
                item.style.pointerEvents = a > 1.2 ? 'none' : '';
            });
        }

        function normalizar() {
            var volta = Math.floor(posicao / total) * total;
            posicao -= volta;
            destino -= volta;
        }

        function passar() {
            posicao += (destino - posicao) * 0.18;

            if (Math.abs(destino - posicao) < 0.002) {
                posicao = destino;
                normalizar();
                animando = false;
                desenhar();
                return;
            }

            desenhar();
            requestAnimationFrame(passar);
        }

        function ir(alvo) {
            destino = alvo;

            if (!animando) {
                animando = true;
                requestAnimationFrame(passar);
            }
        }

        function centro() {
            return ((Math.round(posicao) % total) + total) % total;
        }

        carrossel.addEventListener('pointerdown', function (e) {
            arrastando = true;
            moveu = false;
            inicioX = e.clientX;
            ultimoX = e.clientX;
            ultimoTempo = e.timeStamp;
            velocidade = 0;
            posicaoInicial = posicao;
            destino = posicao;
        });

        carrossel.addEventListener('pointermove', function (e) {
            if (!arrastando) {
                return;
            }

            var deslocamento = e.clientX - inicioX;

            if (!moveu && Math.abs(deslocamento) > 6) {
                moveu = true;
                carrossel.classList.add('arrastando');
                carrossel.setPointerCapture(e.pointerId);
            }

            if (e.timeStamp > ultimoTempo) {
                velocidade = (e.clientX - ultimoX) / (e.timeStamp - ultimoTempo);
                ultimoX = e.clientX;
                ultimoTempo = e.timeStamp;
            }

            if (moveu) {
                posicao = posicaoInicial - deslocamento / passo;
                destino = posicao;
                desenhar();
            }
        });

        function soltar() {
            if (!arrastando) {
                return;
            }

            arrastando = false;
            carrossel.classList.remove('arrastando');

            if (moveu) {
                ir(Math.round(posicao - velocidade * 220 / passo));
            }
        }

        carrossel.addEventListener('pointerup', soltar);
        carrossel.addEventListener('pointercancel', soltar);

        carrossel.addEventListener('click', function (e) {
            var item = e.target.closest('.pz-carrossel-item');

            if (moveu) {
                e.preventDefault();
                moveu = false;
                return;
            }

            if (!item) {
                return;
            }

            var indice = itens.indexOf(item);

            if (indice !== centro()) {
                e.preventDefault();
                var d = indice - posicao;
                ir(posicao + d - Math.round(d / total) * total);
            }
        });

        var temporizadorRoda = null;

        carrossel.addEventListener('wheel', function (e) {
            if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) {
                return;
            }

            e.preventDefault();
            posicao += e.deltaX / passo / 2;
            destino = posicao;
            desenhar();
            clearTimeout(temporizadorRoda);
            temporizadorRoda = setTimeout(function () {
                ir(Math.round(posicao));
            }, 120);
        }, { passive: false });

        carrossel.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') {
                ir(Math.round(destino) + 1);
            } else if (e.key === 'ArrowLeft') {
                ir(Math.round(destino) - 1);
            }
        });

        window.addEventListener('resize', desenhar);
        desenhar();
        setInterval(function () { if (!arrastando && !document.hidden) { ir(Math.round(destino) + 1); } }, 3000);
    }

    var revelar = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('on');
                revelar.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    function surgir(itensLista, ciclo) {
        itensLista.forEach(function (elemento, i) {
            elemento.style.setProperty('--pz-atraso', ((i % ciclo) * 0.08) + 's');
            elemento.classList.add('pz-surge');
            revelar.observe(elemento);
        });
    }

    surgir(Array.prototype.slice.call(document.querySelectorAll('.grade-anuncios > .col')), 4);

    (function () {
        var linha = document.getElementById('pzLinha');
        if (!linha) {
            return;
        }
        var palcoEl = linha.parentNode;
        var tela = document.createElement('div');
        tela.className = 'pz-tela';
        for (var c = 0; c < 4; c++) {
            var fr = document.createElement('iframe');
            fr.className = 'pz-anim';
            fr.setAttribute('data-cena', c);
            fr.setAttribute('scrolling', 'no');
            fr.tabIndex = -1;
            tela.appendChild(fr);
        }
        palcoEl.appendChild(tela);
        var quadros = Array.prototype.slice.call(document.querySelectorAll('.pz-anim'));
        var modelo = document.getElementById('pzAnim0');

        if (!linha || !modelo) {
            return;
        }

        var base = modelo.textContent.split('@@EC@@').join('<!--').split('@@ES@@').join('</script');

        function escalar() {
            quadros.forEach(function (q) {
                if (q.parentNode.classList.contains('pz-tela')) {
                    var w = q.parentNode.clientWidth, h = q.parentNode.clientHeight, k = h > w ? Math.min(w / 960, h / 540) * 0.98 * [1.5, 1.3, 1.12, 1.06][+q.getAttribute('data-cena') || 0] : Math.min(w / 960, h / 540) * 0.66;

                    q.style.transform = 'translate(' + ((w - 960 * k) / 2) + 'px,' + ((h - 540 * k) / 2 + h * 0.02) + 'px) scale(' + k + ')';
                    return;
                }

                var f = q.parentNode.clientWidth;
                var s = f / 700;

                q.style.transform = 'translate(' + ((f - 960 * s) / 2) + 'px,' + ((f - 540 * s) / 2) + 'px) scale(' + s + ')';
            });
        }

        var animacoesCarregadas = false;

        function carregarAnimacoes() {
            if (animacoesCarregadas) {
                return;
            }

            animacoesCarregadas = true;
            quadros.forEach(function (q) {
                var n = q.getAttribute('data-cena');
                var cod = '<scr' + 'ipt>(function(){try{var I=' + n + ',D=SCENES[I].duration,t=0,l=null;isPlaying=false;loop=function(ts){if(l===null){l=ts}t=(t+Math.max(0,Math.min(64,ts-l)))%D;l=ts;elapsed=0;for(var i=0;i<I;i++){elapsed+=SCENES[i].duration}elapsed+=t;setActiveScene(I);updateProgressPills(I,t/D);updateSceneAnimations(I,t/D);requestAnimationFrame(loop)}}catch(e){console.error(e)}})();</scr' + 'ipt>';
                var pos = base.lastIndexOf('</body>');

                q.srcdoc = base.slice(0, pos) + cod + base.slice(pos);
            });
        }

        function agendarAnimacoes() {
            if (window.requestIdleCallback) {
                window.requestIdleCallback(carregarAnimacoes, { timeout: 2000 });
            } else {
                setTimeout(carregarAnimacoes, 600);
            }
        }

        if (document.readyState === 'complete') {
            agendarAnimacoes();
        } else {
            window.addEventListener('load', agendarAnimacoes);
        }

        var mqV = window.matchMedia('(orientation: portrait)');

        function ajustar() {
            if (!mqV.matches) { linha.style.removeProperty('--aj'); return; }
            linha.style.setProperty('--aj', '1');
            var h = linha.offsetHeight, av = window.innerHeight - 28;
            linha.style.setProperty('--aj', Math.min(1, av / h).toFixed(3));
        }

        window.addEventListener('resize', function () { escalar(); ajustar(); desenhar(); ultimoN = -1; porScroll(); });
        escalar();

        var pontos = Array.prototype.slice.call(linha.querySelectorAll('.pz-ponto'));
        var curva = linha.querySelector('.pz-curva');
        var tracado = curva.querySelector('path');
        var pilula = linha.querySelector('.pz-fundo-pilula');

        function desenhar() {
            var ol = curva.parentNode;
            var w = ol.offsetWidth;
            var h = ol.offsetHeight;
            var d = '';

            curva.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
            curva.setAttribute('width', w);
            curva.setAttribute('height', h);

            pontos.forEach(function (p, i) {
                var bol = p.querySelector('.pz-bolinha');
                var x, y;

                if (mqV.matches) {
                    x = p.offsetLeft + bol.offsetLeft + 7;
                    y = p.offsetTop + bol.offsetTop + 7;

                    if (i === 0) {
                        d = 'M' + x + ' ' + y;
                    } else {
                        var mv = (y - py) / 2;

                        d += ' C' + px + ' ' + (py + mv) + ' ' + x + ' ' + (y - mv) + ' ' + x + ' ' + y;
                    }
                } else {
                    x = p.offsetLeft + p.offsetWidth / 2;
                    y = p.offsetTop + bol.offsetTop + 7;

                    if (i === 0) {
                        d = 'M' + x + ' ' + y;
                    } else {
                        var m = (x - px) / 2;

                        d += ' C' + (px + m) + ' ' + py + ' ' + (x - m) + ' ' + y + ' ' + x + ' ' + y;
                    }
                }

                px = x;
                py = y;
            });

            tracado.setAttribute('d', d);
        }

        var px = 0;
        var py = 0;

        function mostrar(n) {
            tracado.style.strokeDashoffset = String(3 - Math.max(0, n - 1));
            pilula.style.clipPath = 'inset(' + (100 - n / pontos.length * 100) + '% 0 0 0 round 90px)';
        }

        var pino = linha.closest('.pz-pino');
        var ultimoN = -1;
        var autoLigado = false;
        var tempoAuto = 0;
        var fimLigado = false;
        var tempoFim = 0;

        window.pzFase = function () {
            var r = pino.getBoundingClientRect();
            var T = Math.max(1, pino.offsetHeight - window.innerHeight);
            var sc = Math.min(T, Math.max(0, -r.top));
            var vert = mqV.matches;
            var seg = vert ? T / 4.5 : T / 5;
            var f = { vert: vert };

            if (vert) {
                f.x = Math.min(4, sc / seg);
                f.n = Math.min(5, 1 + Math.floor(sc / seg));
                f.pf = Math.min(1, Math.max(0, (sc - 4 * seg) / Math.max(1, T - 4 * seg)));
            } else {
                var p = sc / T;

                f.x = p / 0.2;
                f.n = 1 + Math.floor(p * 4.999);
                f.pf = f.n > 4 ? 1 : 0;
            }

            f.tudo = f.n > pontos.length;

            return f;
        };

        function porScroll() {
            if (pino.getBoundingClientRect().top < window.innerHeight) {
                carregarAnimacoes();
            }

            var f = window.pzFase();
            var tudo = f.tudo;
            var chave = f.n + '|' + f.vert;

            if (chave !== ultimoN) {
                var entrou = tudo && !/^5\|/.test(String(ultimoN));

                ultimoN = chave;
                Array.prototype.forEach.call(tela.children, function (q, k) { q.classList.toggle('ativa', !tudo && k === f.n - 1); });
                tela.classList.toggle('fora', tudo);
                linha.classList.toggle('tudo', tudo);
                linha.classList.toggle('vert', f.vert);

                if (!f.vert) {
                    pontos.forEach(function (pt) { pt.classList.toggle('on', tudo); });
                    mostrar(tudo ? pontos.length : 0);
                } else if (entrou) {
                    ajustar();
                    desenhar();
                }
            }

            if (f.vert) {
                if (tudo && !autoLigado) {
                    autoLigado = true;
                    clearTimeout(tempoAuto);
                    ajustar();
                    desenhar();
                    tracado.style.strokeDashoffset = '0';
                    pontos.forEach(function (pt) { pt.classList.add('on'); });
                } else if (!tudo && autoLigado) {
                    autoLigado = false;
                    clearTimeout(tempoAuto);
                    tracado.style.strokeDashoffset = '3';
                    pontos.forEach(function (pt) { pt.classList.remove('on'); });
                }
            }

            if (tudo && !fimLigado) {
                fimLigado = true;
                clearTimeout(tempoFim);
                linha.classList.remove('fimv');
                tempoFim = setTimeout(function () { linha.classList.add('fimv'); }, f.vert ? 3700 : 2100);
            } else if (!tudo && fimLigado) {
                fimLigado = false;
                clearTimeout(tempoFim);
                linha.classList.remove('fimv');
            }
        }

        window.addEventListener('scroll', porScroll, { passive: true });
        window.addEventListener('load', function () { escalar(); ajustar(); desenhar(); porScroll(); });
        setTimeout(function () { escalar(); ajustar(); desenhar(); porScroll(); }, 300);
        setTimeout(function () { ajustar(); desenhar(); porScroll(); }, 1500);
    })();
})();
/*b12*/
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
/*b13*/
(function() {
    var ilha = document.getElementById('pzIlha');
    if (!ilha) {
        return;
    }
    var ops = ilha.querySelectorAll('.pz-ilha-op');
    var perfis = document.querySelectorAll('.pz-perfis-item');
    var campo = ilha.querySelector('.pz-ilha-campo');
    var padrao = campo.placeholder;
    var visivel = false,
        agendado = false;
    ops.forEach(function(op, i) {
        var ref = perfis[i];
        if (ref) {
            op.setAttribute('href', ref.getAttribute('href'));
        }
        op.classList.toggle('ativo', ref ? ref.classList.contains('ativo') : i === 0);
    });

    function fechar() {
        ilha.classList.remove('buscando');
        campo.value = '';
        campo.classList.remove('erro');
        campo.placeholder = padrao;
    }

    function pesquisar() {
        var termo = campo.value.trim();
        if (termo === '') {
            campo.placeholder = 'Digite algo para pesquisar';
            campo.classList.add('erro');
            campo.focus();
            return;
        }
        var p = new URLSearchParams(window.location.search);
        if (!p.has('categoriaEstabelecimento')) {
            p.set('categoriaEstabelecimento', ops[1] && ops[1].classList.contains('ativo') ? '1' : '0');
        }
        p.set('buscaNomeProduto', termo);
        window.location.href = '/Home/Index?' + p.toString();
    }
    ilha.querySelector('.pz-ilha-esq').addEventListener('click', function() {
        if (ilha.classList.contains('buscando')) {
            fechar();
            return;
        }
        var carrinho = document.getElementById('btnCarrinho');
        var acesso = document.querySelector('.pz-abrir-acesso');
        if (carrinho) {
            carrinho.click();
        } else if (acesso) {
            acesso.click();
        }
    });
    ilha.querySelector('.pz-ilha-lupa').addEventListener('click', function() {
        if (ilha.classList.contains('buscando')) {
            pesquisar();
            return;
        }
        ilha.classList.add('buscando');
        campo.focus();
    });
    campo.addEventListener('input', function() {
        campo.classList.remove('erro');
        campo.placeholder = padrao;
    });
    campo.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            pesquisar();
        }
    });

    function checar() {
        agendado = false;
        var area = document.querySelector('.pz-destaques-area, .grade-anuncios');
        var ligar = !!area && area.getBoundingClientRect().top <= window.innerHeight * 0.85;
        if (ligar === visivel) {
            return;
        }
        visivel = ligar;
        ilha.classList.toggle('visivel', ligar);
        ilha.setAttribute('aria-hidden', ligar ? 'false' : 'true');
        if (!ligar) {
            fechar();
        }
    }
    window.addEventListener('scroll', function() {
        if (!agendado) {
            agendado = true;
            requestAnimationFrame(checar);
        }
    }, {
        passive: true
    });
    window.addEventListener('resize', checar);
    checar();
})();
(function() {
    var ilha = document.getElementById('pzIlha');
    var reDrog = /farm[aá]cia|drogaria|drogas|pharma/i;
    var grade = document.querySelector('.grade-anuncios');
    var secao = grade ? grade.closest('section') : null;
    var destaques = document.querySelector('.pz-destaques-area');
    var vazio = document.createElement('p');
    vazio.className = 'pz-vazio';
    vazio.textContent = 'Nenhum anúncio disponível no momento.';
    vazio.hidden = true;
    if (secao) {
        secao.parentNode.insertBefore(vazio, secao);
    }

    function filtrar(perfil) {
        var anuncios = 0,
            destaquesVisiveis = 0;
        document.querySelectorAll('.pz-anuncio, .pz-destaque').forEach(function(c) {
            var l = c.querySelector('.pz-anuncio-loja, .pz-destaque-loja');
            var drog = reDrog.test(l ? l.textContent : '');
            var mostrar = perfil === 1 ? drog : !drog;
            var alvo = c.classList.contains('pz-anuncio') ? (c.closest('.col') || c) : c;
            alvo.style.display = mostrar ? '' : 'none';
            if (mostrar) {
                if (c.classList.contains('pz-anuncio')) {
                    anuncios++;
                } else {
                    destaquesVisiveis++;
                }
            }
        });
        if (destaques) {
            destaques.style.display = destaquesVisiveis ? '' : 'none';
        }
        if (secao) {
            secao.style.display = anuncios ? '' : 'none';
        }
        vazio.hidden = anuncios > 0 || destaquesVisiveis > 0;
        document.querySelectorAll('.pz-radio').forEach(function(r) {
            r.checked = Number(r.value) === perfil;
        });
        if (ilha) {
            ilha.querySelectorAll('.pz-ilha-op').forEach(function(o, j) {
                o.classList.toggle('ativo', j === perfil);
            });
        }
        if (window.pzTingir) {
            window.pzTingir();
        }
    }
    window.pzFiltrarPerfil = filtrar;
    if (ilha) {
        ilha.querySelectorAll('.pz-ilha-op').forEach(function(op, i) {
            op.addEventListener('click', function(e) {
                e.preventDefault();
                filtrar(i);
            });
        });
    }
    var marcado = document.querySelector('.pz-radio:checked');
    filtrar(marcado ? Number(marcado.value) : 0);
})();
(function() {
    var mq = window.matchMedia('(orientation: portrait)');
    /* bloco "Parceiros" + botão Explorar */
    var hero = document.getElementById('pzHero'),
        car = hero && hero.querySelector('.pz-carrossel');
    if (hero && car) {
        var g = document.createElement('div');
        g.className = 'pz-parceiros';
        var h = document.createElement('h2');
        h.className = 'pz-parceiros-titulo';
        h.textContent = 'Parceiros';
        car.parentNode.insertBefore(g, car);
        g.appendChild(h);
        g.appendChild(car);
        var ex = document.createElement('button');
        ex.type = 'button';
        ex.className = 'pz-explorar';
        ex.innerHTML = 'Explorar <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
        ex.addEventListener('click', function() {
            var p = window.pzParadas && window.pzParadas();
            if (p && window.pzIr) window.pzIr(p[0]);
        });
        hero.appendChild(ex);
    }
    var palcoFim = document.querySelector('.pz-palco');
    if (palcoFim) {
        var ex2 = document.createElement('button');
        ex2.type = 'button';
        ex2.className = 'pz-explorar pz-explorar-fim';
        ex2.innerHTML = 'Explorar <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
        ex2.addEventListener('click', function() {
            if (window.pzVamos) window.pzVamos();
        });
        palcoFim.appendChild(ex2);
    }
    /* logo do retrato: círculo menor, ícone maior */
    var cache = {};

    function ajusta(im, por) {
        if (!im.dataset.orig) im.dataset.orig = im.src;
        var o = im.dataset.orig;
        if (!por) {
            im.src = o;
            return;
        }
        if (!cache[o]) {
            cache[o] = fetch(o).then(function (r) {
                return r.text();
            }).then(function (x) {
                x = x.replace('viewBox="-26.9 -26.9 153.8 153.8"', 'viewBox="-6 -6 112 112"').replace('r="76.9"', 'r="56"');
                return URL.createObjectURL(new Blob([x], { type: 'image/svg+xml' }));
            }).catch(function () {
                return o;
            });
        }
        cache[o].then(function (url) {
            if (mq.matches) {
                im.src = url;
            }
        });
    }

    function logos() {
        var por = mq.matches;
        document.querySelectorAll('.pz-hero-logo,.pz-logo img').forEach(function(im) {
            ajusta(im, por)
        });
    }
    logos();
    if (mq.addEventListener) mq.addEventListener('change', logos);
})();
(function() {
    var B = document.body,
        cookie = document.getElementById('cookieConsent');
    if (!pzEstado.iniciar()) return;

    function medirCookie() {
        var W = Math.min(window.innerWidth * .88, 340),
            w0 = cookie.style.width,
            h0 = cookie.style.height;
        cookie.style.transition = 'none';
        cookie.style.width = W + 'px';
        cookie.style.height = 'auto';
        var H = cookie.offsetHeight;
        cookie.style.width = w0;
        cookie.style.height = h0;
        void cookie.offsetWidth;
        cookie.style.transition = '';
        return [W, H];
    }

    function centralizarCookie() {
        var m = medirCookie(),
            b = document.querySelector('.pz-vamos'),
            r = b.getBoundingClientRect(),
            mg = 12,
            esq = r.left + r.width / 2 - m[0] / 2,
            topo = r.top + r.height / 2 - m[1] / 2;
        esq = Math.max(mg, Math.min(esq, window.innerWidth - m[0] - mg));
        topo = Math.max(mg, Math.min(topo, window.innerHeight - m[1] - mg));
        cookie.style.left = esq + 'px';
        cookie.style.top = topo + 'px';
        cookie.style.width = m[0] + 'px';
        cookie.style.height = m[1] + 'px';
        cookie.style.borderRadius = '24px';
    }

    function abrirCookie() {
        var b = document.querySelector('.pz-vamos'),
            r = b.getBoundingClientRect();
        cookie.style.left = r.left + 'px';
        cookie.style.top = r.top + 'px';
        cookie.style.width = r.width + 'px';
        cookie.style.height = r.height + 'px';
        cookie.style.borderRadius = '999px';
        B.classList.add('pz-cookie-centro');
        b.style.visibility = 'hidden';
        void cookie.offsetWidth;
        requestAnimationFrame(function() {
            B.classList.add('pz-cookie-aberto');
            centralizarCookie()
        });
    }
    window.pzCookieAjustar = centralizarCookie;
    window.pzEntrar = pzEstado.entrar;
    window.pzVamos = function() {
        if (pzEstado.cookie()) return;
        if (document.getElementById('cookieConsent')) abrirCookie();
        else pzEstado.entrar();
    };

    function travar(e) {
        if (pzEstado.cookie()) {
            e.stopImmediatePropagation();
            if (e.cancelable) e.preventDefault()
        }
    }
    window.addEventListener('wheel', travar, {
        passive: false,
        capture: true
    });
    window.addEventListener('touchmove', travar, {
        passive: false,
        capture: true
    });
    window.addEventListener('keydown', function(e) {
        if (pzEstado.cookie() && /^(ArrowDown|ArrowUp|PageDown|PageUp| |Home|End)$/.test(e.key)) {
            e.stopImmediatePropagation();
            e.preventDefault()
        }
    }, true);
    window.addEventListener('resize', function() {
        if (pzEstado.cookieAberto() && document.getElementById('cookieConsent')) centralizarCookie();
    });
    document.addEventListener('click', function(e) {
        if (!(e.target.closest && e.target.closest('#btnLogo'))) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (pzEstado.sistema()) pzEstado.voltar();
    }, true);
    var DURACAO = 22000,
        pos = 0,
        ultimo = 0,
        gravado = -1,
        liberar = 0;
    ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'].forEach(function(nome) {
        window.addEventListener(nome, function() {
            liberar = performance.now() + 900
        }, {
            passive: true,
            capture: true
        });
    });

    function passo(t) {
        requestAnimationFrame(passo);
        var p = window.pzParadas && window.pzParadas();
        if (!p || !pzEstado.soIntro() || pzEstado.cookie() || document.hidden) {
            ultimo = 0;
            gravado = -1;
            return
        }
        var y = window.scrollY,
            dt = ultimo ? Math.min(64, t - ultimo) : 0;
        ultimo = t;
        if (gravado < 0 || Math.abs(y - gravado) > 1.5) {
            pos = y;
            gravado = -1
        }
        if (t < liberar || y < p[0] - 1 || y >= p[1] - 1 || p[1] - p[0] < 10) {
            gravado = -1;
            return
        }
        pos += (p[1] - p[0]) / DURACAO * dt;
        window.scrollTo(0, pos);
        gravado = window.scrollY;
    }
    requestAnimationFrame(passo);
    (function() {
        var lista = document.getElementById('listaDestaques');
        if (!lista) return;
        var tinta = document.createElement('div');
        tinta.className = 'pz-tinta';
        document.body.appendChild(tinta);
        var tela = document.createElement('canvas');
        tela.width = tela.height = 24;
        var ctx = tela.getContext('2d', {
            willReadFrequently: true
        });
        var padrao = 'rgb(3,160,87)',
            agendado = false;

        function cor(img) {
            try {
                ctx.clearRect(0, 0, 24, 24);
                ctx.drawImage(img, 0, 0, 24, 24);
                var d = ctx.getImageData(0, 0, 24, 24).data,
                    r = 0,
                    g = 0,
                    b = 0,
                    w = 0;
                for (var i = 0; i < d.length; i += 4) {
                    var mx = Math.max(d[i], d[i + 1], d[i + 2]),
                        mn = Math.min(d[i], d[i + 1], d[i + 2]),
                        l = (mx + mn) / 2;
                    if (l > 235 || l < 25) continue;
                    var k = (mx - mn) + 8;
                    r += d[i] * k;
                    g += d[i + 1] * k;
                    b += d[i + 2] * k;
                    w += k;
                }
                if (!w) return padrao;
                r /= w;
                g /= w;
                b /= w;
                var m = Math.max(r, g, b),
                    f = 1;
                if (m > 200) f = 200 / m;
                r *= f;
                g *= f;
                b *= f;
                var gris = (r + g + b) / 3,
                    s = 1.25;
                r = Math.max(0, Math.min(255, gris + (r - gris) * s));
                g = Math.max(0, Math.min(255, gris + (g - gris) * s));
                b = Math.max(0, Math.min(255, gris + (b - gris) * s));
                return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')';
            } catch (e) {
                return padrao
            }
        }

        function atual() {
            var area = lista.getBoundingClientRect(),
                melhor = null,
                maior = 0;
            lista.querySelectorAll('.pz-destaque').forEach(function(c) {
                if (!c.offsetParent) return;
                var r = c.getBoundingClientRect(),
                    v = Math.min(r.right, area.right) - Math.max(r.left, area.left);
                if (v > maior) {
                    maior = v;
                    melhor = c
                }
            });
            return melhor && melhor.querySelector('.pz-destaque-foto');
        }

        function tingir() {
            agendado = false;
            var img = atual();
            if (!img) {
                tinta.style.setProperty('--pz-cor', padrao);
                return
            }
            if (!img.complete || !img.naturalWidth) {
                img.addEventListener('load', tingir, {
                    once: true
                });
                return
            }
            tinta.style.setProperty('--pz-cor', cor(img));
        }
        window.pzTingir = function() {
            if (!agendado) {
                agendado = true;
                requestAnimationFrame(tingir)
            }
        };
        lista.addEventListener('scroll', window.pzTingir, {
            passive: true
        });
        window.addEventListener('resize', window.pzTingir);
        window.pzTingir();
    })();
})();
/*b15*/
(function () {
    var raiz = document.documentElement;
    var pendente = false;

    function medir() {
        pendente = false;
        var anuncio = document.querySelector('#paginaPrincipal .grade-anuncios .pz-anuncio');
        var largura = anuncio ? anuncio.offsetWidth : 0;

        if (largura > 0) {
            raiz.style.setProperty('--pz-larg-anuncio', largura + 'px');
        }
    }

    function agendar() {
        if (!pendente) {
            pendente = true;
            requestAnimationFrame(medir);
        }
    }

    var pagina = document.getElementById('paginaPrincipal');

    window.addEventListener('resize', agendar);
    window.addEventListener('orientationchange', agendar);
    window.addEventListener('load', agendar);

    if (pagina) {
        if (window.MutationObserver) {
            new MutationObserver(agendar).observe(pagina, { childList: true, subtree: true });
        }

        if (window.ResizeObserver) {
            new ResizeObserver(agendar).observe(pagina);
        }
    }

    agendar();
})();
