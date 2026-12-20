<script>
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
    filtrar(0);
    /* login de demonstração: mostra o perfil no botão do topo */
    var form = document.getElementById('formLogin');

    function botao() {
        return document.querySelector('.pz-usuario .pz-abrir-acesso');
    }
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            e.stopImmediatePropagation();
            var campo = form.querySelector('input:not([type=hidden]):not([type=password])');
            var bruto = (campo && campo.value.trim()) || 'Usuário';
            var nome = bruto.split('@')[0].replace(/[._-]+/g, ' ');
            nome = nome.charAt(0).toUpperCase() + nome.slice(1);
            var b = botao();
            if (b && document.querySelector('.pz-usuario.aberto')) {
                b.click();
            }
            document.body.classList.add('pz-logado-demo');
            b.dataset.nome = nome;
            b.innerHTML = '<span class="pz-avatar-demo">' + nome.charAt(0) + '</span><span>' + nome.split(' ')[0] + '</span>';
            b.setAttribute('aria-label', 'Perfil de ' + nome);
        }, true);
        document.addEventListener('click', function(e) {
            var b = botao();
            var antigo = document.querySelector('.pz-menu-demo');
            if (antigo && !e.target.closest('.pz-menu-demo')) {
                antigo.remove();
            }
            if (!b || !document.body.classList.contains('pz-logado-demo') || !e.target.closest('.pz-abrir-acesso')) {
                return;
            }
            e.preventDefault();
            e.stopImmediatePropagation();
            if (antigo) {
                return;
            }
            var m = document.createElement('div');
            m.className = 'pz-menu-demo';
            m.innerHTML = '<div>' + b.dataset.nome + '</div><button type="button">Sair</button>';
            m.querySelector('button').addEventListener('click', function() {
                document.body.classList.remove('pz-logado-demo');
                b.innerHTML = '<span class="pz-texto-login">Login</span>';
                m.remove();
            });
            b.parentNode.appendChild(m);
        }, true);
    }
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
        if (!por) {
            im.src = im.dataset.orig;
            return;
        }
        var o = im.dataset.orig;
        if (o.indexOf('data:image/svg+xml;base64,') !== 0) return;
        if (!cache[o]) {
            try {
                var x = atob(o.split(',')[1]).replace('viewBox="-26.9 -26.9 153.8 153.8"', 'viewBox="-6 -6 112 112"').replace('r="76.9"', 'r="56"');
                cache[o] = 'data:image/svg+xml;base64,' + btoa(x);
            } catch (e) {
                cache[o] = o;
            }
        }
        im.src = cache[o];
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
</script>
