(function () {
    var meta = document.querySelector('meta[name="theme-color"]');

    function atualizarBarra() {
        if (!meta) {
            return;
        }

        var corpo = document.body;
        var temCabecalhoVerde = !!document.querySelector('.pz-topo') && !corpo.classList.contains('cabecalho-claro');
        var escuro = corpo.classList.contains('dark-mode');
        var cor = temCabecalhoVerde ? '#03A057' : (escuro ? '#121212' : '#F8F9FA');

        meta.setAttribute('content', cor);
    }

    new MutationObserver(atualizarBarra).observe(document.body, { attributes: true, attributeFilter: ['class'] });

    atualizarBarra();
})();

(function () {
    if (!document.querySelector('.pz-enav')) {
        return;
    }

    function aplicarModo() {
        var modo = 'flutuante';

        try {
            modo = localStorage.getItem('pzMenuModo') === 'fixo' ? 'fixo' : 'flutuante';
        } catch (e) { }

        document.body.classList.toggle('menu-fixo', modo === 'fixo');
    }

    document.addEventListener('change', function (e) {
        if (e.target.matches && e.target.matches('[data-chave="pzMenuModo"]')) {
            try {
                localStorage.setItem('pzMenuModo', e.target.value);
            } catch (erro) { }

            aplicarModo();
        }
    });

    aplicarModo();
})();

(function () {
    if (!document.querySelector('.pz-menu')) {
        return;
    }

    var estilo = document.createElement('style');

    estilo.textContent = [
        '.pz-menu .pz-botao-notas .pz-texto{display:none}',
        'body.dark-mode .pz-menu .pz-botao-notas:not(.ativo) img{filter:brightness(0) invert(1)}',
        '@media (min-width:992px) and (orientation:landscape){',
        'body.notas-botao .pz-menu .card-anotacao{display:none}',
        'body.notas-botao .pz-menu .pz-botao-notas{display:flex;align-items:center;justify-content:flex-start;gap:.5rem;width:100%;height:auto;margin-top:auto;padding:.5rem 1rem;border:0;border-radius:999px;background-color:transparent;color:#222222}',
        'body.notas-botao .pz-menu .pz-botao-notas .pz-texto{display:inline}',
        'body.notas-botao .pz-menu .pz-botao-notas.ativo{background-color:#03a057;color:#ffffff}',
        'body.dark-mode.notas-botao .pz-menu .pz-botao-notas:not(.ativo){background-color:transparent;border:0;color:#eeeeee}',
        '}',
        'body.notas-oculta .pz-menu .card-anotacao,body.notas-oculta .pz-menu .pz-botao-notas{display:none !important}'
    ].join('');

    document.head.appendChild(estilo);

    function aplicar() {
        var modo = 'card';

        try {
            modo = localStorage.getItem('pzNotasModo') || 'card';
        } catch (e) { }

        document.body.classList.toggle('notas-botao', modo === 'botao');
        document.body.classList.toggle('notas-oculta', modo === 'oculto');
    }

    document.addEventListener('change', function (e) {
        if (e.target.matches && e.target.matches('[data-chave="pzNotasModo"]')) {
            try {
                localStorage.setItem('pzNotasModo', e.target.value);
            } catch (erro) { }

            aplicar();
        }
    });

    aplicar();
})();

(function () {
    var pilula = document.querySelector('.pz-pilula-central');
    var barra = pilula ? pilula.querySelector('.pz-barra-normal') : null;
    var botaoCarrinho = document.getElementById('btnCarrinho');
    var abas = document.getElementById('menuCarrinho');

    if (!pilula || !barra || !botaoCarrinho || !abas) {
        return;
    }

    var largo = window.matchMedia('(min-width: 768px)');
    var estilo = document.createElement('style');

    estilo.textContent = [
        '@media (min-width:768px){',
        '.pz-filtro-paisagem-btn{display:none}',
        '.pz-pilula-central.carrinho-aberto .pz-filtro-paisagem-btn{display:flex}',
        '.pz-pilula-central.carrinho-aberto #btnCarrinho{display:none}',
        '.pz-filtro-paisagem-btn .pzf-x{display:none}',
        'body.pz-filtros-paisagem .pz-filtro-paisagem-btn .pzf-funil{display:none}',
        'body.pz-filtros-paisagem .pz-filtro-paisagem-btn .pzf-x{display:block}',
        'div.pz-filtros-paisagem{display:none}',
        'body.pz-filtros-paisagem .pz-pilula-central.carrinho-aberto #menuCarrinho{display:none}',
        'body.pz-filtros-paisagem .pz-pilula-central.carrinho-aberto .pz-filtros-paisagem{display:grid}',
        'div.pz-filtros-paisagem{grid-template-columns:repeat(3,1fr);flex:1;min-width:0;margin-right:.75rem;padding:4px;border-radius:50px;background:#e8f0eb}',
        '.pz-filtro-paisagem-opcao{min-width:0;padding:10px 8px;border:0;border-radius:50px;background:transparent;color:#24553d;font-weight:500;white-space:nowrap;cursor:pointer;transition:background-color .25s ease,color .25s ease}',
        '.pz-filtro-paisagem-opcao.ativo{background:#03A057;color:#ffffff}',
        'body.dark-mode .pz-filtros-paisagem{background:#2a2a2a}',
        'body.dark-mode .pz-filtro-paisagem-opcao{color:#b0b0b0}',
        'body.dark-mode .pz-filtro-paisagem-opcao.ativo{background:#03A057;color:#ffffff}',
        '.carrinho-filtros{display:none !important}',
        '}'
    ].join('');

    document.head.appendChild(estilo);

    var botao = document.createElement('button');

    botao.type = 'button';
    botao.id = 'btnFiltrosPaisagem';
    botao.className = 'pz-circulo pz-filtro-paisagem-btn';
    botao.setAttribute('aria-label', 'Filtros');
    botao.setAttribute('aria-expanded', 'false');
    botao.innerHTML = '<svg class="pzf-funil" xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16"><path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z"/></svg>'
        + '<svg class="pzf-x" xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16"><path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/></svg>';
    barra.insertBefore(botao, botaoCarrinho);

    var filtros = document.createElement('div');

    filtros.className = 'pz-filtros-paisagem';
    filtros.setAttribute('role', 'group');
    filtros.setAttribute('aria-label', 'Filtros');
    filtros.innerHTML = '<button type="button" class="pz-filtro-paisagem-opcao ativo" data-filtro="">Todos</button>'
        + '<button type="button" class="pz-filtro-paisagem-opcao" data-filtro="0">Mercados</button>'
        + '<button type="button" class="pz-filtro-paisagem-opcao" data-filtro="1">Drogarias</button>';
    abas.insertAdjacentElement('afterend', filtros);

    function sincronizar() {
        var marcado = document.querySelector('input[name="filtroCarrinho"]:checked');
        var valor = marcado ? marcado.value : '';

        filtros.querySelectorAll('.pz-filtro-paisagem-opcao').forEach(function (opcao) {
            opcao.classList.toggle('ativo', opcao.getAttribute('data-filtro') === valor);
        });
    }

    var anterior = window.sincronizarFiltrosCarrinho;

    window.sincronizarFiltrosCarrinho = function () {
        if (anterior) {
            anterior();
        }

        sincronizar();
    };

    document.addEventListener('change', function (e) {
        if (e.target.name === 'filtroCarrinho') {
            sincronizar();
        }
    });

    botao.addEventListener('click', function (e) {
        e.stopPropagation();

        var aberto = document.body.classList.toggle('pz-filtros-paisagem');

        botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
        sincronizar();
    });

    filtros.addEventListener('click', function (e) {
        e.stopPropagation();

        var opcao = e.target.closest('.pz-filtro-paisagem-opcao');

        if (!opcao) {
            return;
        }

        var radio = document.querySelector('input[name="filtroCarrinho"][value="' + opcao.getAttribute('data-filtro') + '"]');

        if (radio) {
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
        }

        sincronizar();
    });

    function fecharCarrinho() {
        if (pilula.classList.contains('carrinho-aberto')) {
            botaoCarrinho.click();
        }
    }

    new MutationObserver(function () {
        if (!pilula.classList.contains('carrinho-aberto')) {
            document.body.classList.remove('pz-filtros-paisagem');
            botao.setAttribute('aria-expanded', 'false');
        }
    }).observe(pilula, { attributes: true, attributeFilter: ['class'] });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !largo.matches) {
            return;
        }

        if (document.querySelector('.pz-doa-fundo, .pz-confirmar, .pz-confirmacao, .pz-popup, .pz-loja-popup')) {
            return;
        }

        setTimeout(fecharCarrinho, 0);
    });

    document.addEventListener('click', function (e) {
        if (!largo.matches || !pilula.classList.contains('carrinho-aberto')) {
            return;
        }

        if (e.target.closest('a, button, input, textarea, select, label, .pz-anuncio, .pz-destaque, .pz-loja, .pz-popup, .pz-loja-popup, .pz-topo, .pz-doa-fundo, .pz-confirmar, .pz-confirmacao, .pz-chip-menu, .modal')) {
            return;
        }

        setTimeout(fecharCarrinho, 0);
    });

    var historico = abas.querySelector('[data-tela="historico"]');

    if (historico) {
        historico.textContent = 'Recebidos';
    }

    var campo = document.querySelector('.pz-busca-topo');

    if (campo) {
        var trocar = function () {
            var texto = campo.getAttribute('placeholder') || '';

            if (texto.indexOf('doações') !== -1) {
                campo.setAttribute('placeholder', texto.replace('doações', 'recebidos'));
            }
        };

        new MutationObserver(trocar).observe(campo, { attributes: true, attributeFilter: ['placeholder'] });
        trocar();
    }

    sincronizar();
})();

(function () {
    var ignorar = '.pz-intro, #pzIntro, .pz-topo, .pz-nav, .pz-etopo, .pz-enav, .pz-menu, .pz-coluna-menu, .pz-barra-inferior, .pz-destaques, .pz-chips, .pz-lojas, .pz-chip-menu, .pz-usuario, .pz-pilula-central, .pz-sobre, .pz-popup, .pz-doa-fundo, .pz-confirmar, .pz-confirmacao, .pz-i-periodos, .pz-toast, .modal, input, textarea, select';
    var inicioX = null;
    var inicioY = null;
    var valido = false;
    var arrastando = false;
    var destinoAtual = null;

    function areaMovel() {
        return document.querySelector('main[role="main"]') || document.getElementById('conteudoPagina');
    }

    function mover(area, deslocamento, animar) {
        area.style.transition = animar ? 'transform 0.22s ease, opacity 0.22s ease' : 'none';
        area.style.transform = deslocamento === 0 ? '' : 'translateX(' + deslocamento + 'px)';
        area.style.opacity = deslocamento === 0 ? '' : String(1 - Math.min(Math.abs(deslocamento) / (window.innerWidth * 1.2), 0.5));
    }

    function restaurar(area) {
        area.style.transition = '';
        area.style.transform = '';
        area.style.opacity = '';
        document.documentElement.style.overflowX = '';
    }

    function destinoHome(direcao) {
        var mercado = document.querySelector('.pz-perfis-mercado');
        var drogaria = document.querySelector('.pz-perfis-drogaria');

        if (!mercado || !drogaria) {
            return null;
        }

        var emDrogaria = drogaria.classList.contains('ativo');

        if (direcao === 'proximo' && !emDrogaria) {
            return drogaria.href;
        }

        if (direcao === 'anterior' && emDrogaria) {
            return mercado.href;
        }

        return null;
    }

    function destinoInsights(direcao) {
        var abas = Array.prototype.slice.call(document.querySelectorAll('.pz-i-aba'));

        if (abas.length === 0) {
            return null;
        }

        var indice = abas.findIndex(function (a) {
            return a.classList.contains('ativo');
        });

        var alvo = abas[indice + (direcao === 'proximo' ? 1 : -1)];

        return alvo ? alvo.href : null;
    }

    function destinoDaDirecao(direcao) {
        return destinoHome(direcao) || destinoInsights(direcao);
    }

    document.addEventListener('touchstart', function (e) {
        var alvo = e.target;

        valido = e.touches.length === 1 && !(alvo.closest && alvo.closest(ignorar)) && !document.body.classList.contains('pz-em-carrinho');
        arrastando = false;
        destinoAtual = null;
        inicioX = e.touches[0].clientX;
        inicioY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
        if (!valido) {
            return;
        }

        var area = areaMovel();

        if (!area) {
            return;
        }

        var dx = e.touches[0].clientX - inicioX;
        var dy = e.touches[0].clientY - inicioY;

        if (!arrastando && (Math.abs(dx) < 12 || Math.abs(dy) > Math.abs(dx))) {
            return;
        }

        destinoAtual = destinoDaDirecao(dx < 0 ? 'proximo' : 'anterior');

        if (!destinoAtual) {
            if (arrastando) {
                mover(area, 0, false);
            }

            return;
        }

        if (!arrastando) {
            arrastando = true;
            document.documentElement.style.overflowX = 'hidden';
        }

        mover(area, dx, false);
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
        if (!valido) {
            return;
        }

        valido = false;

        var area = areaMovel();
        var dx = e.changedTouches[0].clientX - inicioX;
        var dy = e.changedTouches[0].clientY - inicioY;
        var passou = destinoAtual && Math.abs(dx) >= 80 && Math.abs(dy) <= Math.abs(dx) * 0.5;
        var destino = destinoAtual;

        arrastando = false;
        destinoAtual = null;

        if (!area) {
            if (passou) {
                window.location.href = destino;
            }

            return;
        }

        if (!passou) {
            mover(area, 0, true);
            setTimeout(function () {
                restaurar(area);
            }, 240);

            return;
        }

        var direcao = dx < 0 ? 'proximo' : 'anterior';

        try {
            sessionStorage.setItem('pzDeslizar', direcao);
        } catch (erro) { }

        mover(area, dx < 0 ? -window.innerWidth : window.innerWidth, true);

        setTimeout(function () {
            window.location.href = destino;
        }, 200);
    }, { passive: true });

    document.addEventListener('touchcancel', function () {
        var area = areaMovel();

        valido = false;
        arrastando = false;
        destinoAtual = null;

        if (area) {
            mover(area, 0, true);
            setTimeout(function () {
                restaurar(area);
            }, 240);
        }
    }, { passive: true });

    window.addEventListener('pageshow', function (e) {
        var area = areaMovel();

        if (e.persisted && area) {
            restaurar(area);
        }
    });

    var entrada = null;

    try {
        entrada = sessionStorage.getItem('pzDeslizar');
        sessionStorage.removeItem('pzDeslizar');
    } catch (erro) { }

    var areaEntrada = areaMovel();

    if (entrada && areaEntrada && areaEntrada.animate) {
        document.documentElement.style.overflowX = 'hidden';

        var animacao = areaEntrada.animate([
            { transform: 'translateX(' + (entrada === 'proximo' ? '100%' : '-100%') + ')', opacity: 0.4 },
            { transform: 'translateX(0)', opacity: 1 }
        ], { duration: 240, easing: 'ease-out' });

        animacao.onfinish = function () {
            document.documentElement.style.overflowX = '';
        };
    }
})();

(function () {
    var pagina = document.getElementById('conteudoPagina');

    if (!pagina) {
        return;
    }

    var estilo = document.createElement('style');
    estilo.textContent =
        '.pz-toasts{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:0;right:0;z-index:2200;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 12px;pointer-events:none}' +
        '.pz-toast{max-width:min(92vw,360px);padding:9px 18px;border-radius:30px;box-shadow:0 6px 18px rgba(0,0,0,.25);color:#ffffff;font-size:.88rem;font-weight:600;line-height:1.3;text-align:center;pointer-events:auto;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab;animation:pz-toast-entrada .3s ease;transition:transform .25s ease,opacity .25s ease}' +
        '.pz-toast.arrastando{transition:none;cursor:grabbing}' +
        '.pz-toast-sucesso{background-color:#03a057}' +
        '.pz-toast-erro{background-color:#e5383b}' +
        '.pz-toast-info{background-color:#3d5afe}' +
        '@keyframes pz-toast-entrada{from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:translateY(0)}}';
    document.head.appendChild(estilo);

    var caixa = document.createElement('div');
    caixa.className = 'pz-toasts';
    document.body.appendChild(caixa);

    function fechar(toast, direcao) {
        if (toast.fechado) {
            return;
        }

        toast.fechado = true;
        clearTimeout(toast.timer);
        toast.style.transform = direcao === 0 ? 'translateY(-150%)' : 'translateX(' + (direcao * 130) + '%)';
        toast.style.opacity = '0';

        setTimeout(function () {
            toast.remove();
        }, 260);
    }

    function agendar(toast) {
        clearTimeout(toast.timer);
        toast.timer = setTimeout(function () {
            fechar(toast, 0);
        }, 3000);
    }

    window.pzToast = function (texto, tipo) {
        var toast = document.createElement('div');
        var inicio = null;
        var classe = tipo === 'erro' ? 'pz-toast-erro' : tipo === 'info' ? 'pz-toast-info' : 'pz-toast-sucesso';

        toast.className = 'pz-toast ' + classe;
        toast.setAttribute('role', 'status');
        toast.textContent = texto;

        toast.addEventListener('pointerdown', function (e) {
            inicio = e.clientX;
            clearTimeout(toast.timer);
            toast.classList.add('arrastando');
            toast.setPointerCapture(e.pointerId);
        });

        toast.addEventListener('pointermove', function (e) {
            if (inicio === null) {
                return;
            }

            var dx = e.clientX - inicio;

            toast.style.transform = 'translateX(' + dx + 'px)';
            toast.style.opacity = String(1 - Math.min(Math.abs(dx) / 300, 0.7));
        });

        function soltar(e) {
            if (inicio === null) {
                return;
            }

            var dx = e.clientX - inicio;

            inicio = null;
            toast.classList.remove('arrastando');

            if (Math.abs(dx) > 70) {
                fechar(toast, dx > 0 ? 1 : -1);
                return;
            }

            toast.style.transform = '';
            toast.style.opacity = '';
            agendar(toast);
        }

        toast.addEventListener('pointerup', soltar);
        toast.addEventListener('pointercancel', soltar);

        caixa.appendChild(toast);
        agendar(toast);
    };

    pagina.querySelectorAll('.alert-success, .alert-danger, .alert-info').forEach(function (alerta) {
        var texto = alerta.textContent.replace(/\s+/g, ' ').trim();
        var tipo = alerta.classList.contains('alert-danger') ? 'erro' : alerta.classList.contains('alert-info') ? 'info' : 'sucesso';

        alerta.remove();

        if (texto) {
            window.pzToast(texto, tipo);
        }
    });
})();