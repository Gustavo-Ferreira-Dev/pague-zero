<script>(function () {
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
</script>
