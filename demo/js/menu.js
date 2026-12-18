(function () {
    var cabecalhos = { 'X-Requested-With': 'XMLHttpRequest' };
    var topo = document.querySelector('.pz-topo');
    var usuario = document.querySelector('.pz-usuario');
    var pilula = document.querySelector('.pz-pilula-central');
    var campoBusca = pilula.querySelector('.pz-busca-input');
    var abasCarrinho = document.getElementById('menuCarrinho');
    var botaoLogo = document.getElementById('btnLogo');

    function aplicarTema() {
        var tema = localStorage.getItem('tema_paguezero') === 'dark' ? 'dark' : 'light';
        var botao = document.getElementById('btn-theme-' + tema);

        if (botao) {
            botao.click();
        }
    }

    function atualizarEdicao() {
        var campos = usuario.querySelector('.pz-perfil-corpo .pz-campos');
        var aparencia = usuario.querySelector('.pz-perfil-corpo .pz-tema');
        var editando = !!campos && !campos.disabled;

        usuario.classList.toggle('editando', editando);

        if (aparencia) {
            aparencia.classList.toggle('d-none', editando);
        }
    }

    function houveAlteracao(formulario) {
        if (formulario.dataset.alterado === 'sim') {
            return true;
        }

        var mudou = Array.prototype.some.call(
            formulario.querySelectorAll('[name="NomeCompleto"], [name="EmailUsuario"]'),
            function (campo) {
                return campo.value !== campo.defaultValue;
            });

        var novaSenha = formulario.querySelector('[name="novaSenha"]');
        var foto = formulario.querySelector('[name="Imagem"]');

        return mudou
            || (!!novaSenha && novaSenha.value !== '')
            || (!!foto && foto.files.length > 0);
    }

    function atualizarSalvar(formulario) {
        var botao = formulario.querySelector('.pz-salvar');

        if (botao) {
            botao.disabled = !houveAlteracao(formulario);
        }
    }

    function prepararFormularios(raiz) {
        raiz.querySelectorAll('.pz-form-perfil').forEach(function (formulario) {
            var campos = formulario.querySelector('.pz-campos');

            if (campos && !campos.disabled) {
                formulario.dataset.alterado = 'sim';
            }

            atualizarSalvar(formulario);
        });
    }

    function mostrar(corpo, html) {
        corpo.innerHTML = html;
        aplicarTema();
        atualizarEdicao();
        prepararFormularios(corpo);
    }

    function carregarPerfil(corpo, depois) {
        fetch('/Perfil/Index', { headers: cabecalhos })
            .then(function (resposta) {
                return resposta.text();
            })
            .then(function (html) {
                mostrar(corpo, html);

                if (depois) {
                    depois();
                }
            });
    }

    function carrinhoAberto() {
        return pilula.classList.contains('carrinho-aberto');
    }

    function textoBusca() {
        if (!carrinhoAberto()) {
            return 'Pesquisar produtos ou estabelecimentos';
        }

        return abasCarrinho.classList.contains('historico') ? 'Pesquisar nas doações' : 'Pesquisar no carrinho';
    }

    function limparErro() {
        campoBusca.classList.remove('erro');
        campoBusca.placeholder = textoBusca();
    }

    function fecharBusca() {
        pilula.classList.remove('pesquisando');
        campoBusca.value = '';
        limparErro();

        if (window.definirBuscaCarrinho) {
            window.definirBuscaCarrinho('');
        }
    }

    function fecharUsuario() {
        usuario.classList.remove('aberto', 'ver-notificacoes', 'ver-perfil', 'ver-acesso', 'editando');
        topo.classList.remove('usuario-aberto');
    }

    function fecharCarrinho() {
        if (!carrinhoAberto()) {
            return;
        }

        fecharBusca();
        pilula.classList.remove('carrinho-aberto');
    }

    function abrirCarrinho() {
        fecharUsuario();
        fecharBusca();
        pilula.classList.add('carrinho-aberto');
    }

    function abrirUsuario(painel) {
        fecharCarrinho();
        fecharBusca();
        fecharUsuario();
        usuario.classList.add('aberto', 'ver-' + painel);
        topo.classList.add('usuario-aberto');
    }

    function alternarUsuario(painel) {
        if (usuario.classList.contains('ver-' + painel)) {
            fecharUsuario();
        } else {
            abrirUsuario(painel);
        }
    }

    function abrirBusca() {
        fecharUsuario();
        pilula.classList.add('pesquisando');
        campoBusca.placeholder = textoBusca();
        campoBusca.focus();
    }

    function pesquisar() {
        var termo = campoBusca.value.trim();

        if (termo === '') {
            campoBusca.value = '';
            campoBusca.placeholder = 'Digite algo para pesquisar';
            campoBusca.classList.add('erro');
            campoBusca.focus();
            return;
        }

        if (carrinhoAberto()) {
            window.definirBuscaCarrinho(termo);
            return;
        }

        var naHome = /^\/(Home(\/Index)?)?\/?$/i.test(window.location.pathname);
        var parametros = new URLSearchParams(naHome ? window.location.search : '');

        if (!parametros.has('categoriaEstabelecimento')) {
            parametros.set('categoriaEstabelecimento', document.querySelector('.pz-radio:checked').value);
        }

        parametros.set('buscaNomeProduto', termo);
        window.location.href = '/Home/Index?' + parametros.toString();
    }

    function iniciarEdicao(formulario) {
        formulario.querySelector('.pz-campos').disabled = false;

        formulario.querySelectorAll('.pz-edicao').forEach(function (campo) {
            campo.classList.remove('d-none');
        });

        formulario.querySelector('.pz-editar').classList.add('d-none');
        formulario.querySelector('.pz-salvar').classList.remove('d-none');
        formulario.querySelector('.pz-cancelar').classList.remove('d-none');

        atualizarEdicao();
        atualizarSalvar(formulario);
    }

    function alternarNovaSenha(formulario) {
        var bloco = formulario.querySelector('.pz-nova-senha');
        var confirmar = formulario.querySelector('.pz-confirmar-senha');
        var abrir = bloco.classList.contains('d-none');

        bloco.classList.toggle('d-none', !abrir);

        if (abrir) {
            bloco.querySelector('input').focus();
            return;
        }

        bloco.querySelector('input').value = '';
        confirmar.querySelector('input').value = '';
        confirmar.classList.add('d-none');
        atualizarSalvar(formulario);
    }

    function escolherFoto(campo) {
        var formulario = campo.closest('.pz-form-perfil');
        var erro = formulario.querySelector('.pz-foto-erro');
        var imagem = formulario.querySelector('.pz-foto-img');
        var inicial = formulario.querySelector('.pz-foto-inicial');
        var arquivo = campo.files[0];

        erro.hidden = true;
        erro.textContent = '';

        if (!arquivo) {
            atualizarSalvar(formulario);
            return;
        }

        var extensao = arquivo.name.split('.').pop().toLowerCase();
        var mensagem = '';

        if (['png', 'jpg', 'jpeg'].indexOf(extensao) === -1) {
            mensagem = 'A imagem deve ser PNG ou JPG.';
        } else if (arquivo.size > 2 * 1024 * 1024) {
            mensagem = 'A imagem deve ter no máximo 2 MB.';
        }

        if (mensagem !== '') {
            campo.value = '';
            erro.textContent = mensagem;
            erro.hidden = false;
            atualizarSalvar(formulario);
            return;
        }

        imagem.src = URL.createObjectURL(arquivo);
        imagem.classList.remove('d-none');
        inicial.classList.add('d-none');
        atualizarSalvar(formulario);
    }

    function pedirSenha(aoConfirmar) {
        var fundo = document.createElement('div');
        fundo.className = 'pz-confirmacao';
        fundo.innerHTML =
            '<div class="pz-confirmacao-caixa" role="dialog" aria-modal="true">' +
            '<h5>Confirme sua senha</h5>' +
            '<p>Digite sua senha atual para salvar as alterações.</p>' +
            '<input type="text" name="usuario" autocomplete="username" tabindex="-1" aria-hidden="true" style="position:absolute;width:0;height:0;padding:0;border:0;opacity:0;pointer-events:none">' +
            '<input type="password" class="pz-confirmacao-campo" autocomplete="current-password" />' +
            '<div class="pz-confirmacao-acoes">' +
            '<button type="button" class="pz-confirmacao-cancelar">Cancelar</button>' +
            '<button type="button" class="pz-confirmacao-ok verde">Confirmar</button>' +
            '</div>' +
            '</div>';

        var campo = fundo.querySelector('.pz-confirmacao-campo');

        function fechar() {
            fundo.remove();
        }

        function confirmar() {
            if (campo.value === '') {
                campo.classList.add('erro');
                campo.focus();
                return;
            }

            var senha = campo.value;
            fechar();
            aoConfirmar(senha);
        }

        campo.addEventListener('input', function () {
            campo.classList.remove('erro');
        });

        campo.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                confirmar();
            }

            if (e.key === 'Escape') {
                fechar();
            }
        });

        fundo.addEventListener('click', function (e) {
            if (e.target.closest('.pz-confirmacao-cancelar')) {
                fechar();
            } else if (e.target.closest('.pz-confirmacao-ok')) {
                confirmar();
            }
        });

        document.body.appendChild(fundo);
        campo.focus();
    }

    function enviarPerfil(formulario) {
        var corpo = formulario.closest('.pz-perfil-corpo');

        if (!corpo) {
            formulario.submit();
            return;
        }

        fetch(formulario.action, { method: 'POST', body: new FormData(formulario), headers: cabecalhos })
            .then(function (resposta) {
                return resposta.text();
            })
            .then(function (html) {
                mostrar(corpo, html);
            });
    }

    botaoLogo.addEventListener('click', function () {
        window.abrirIntroducao();
    });

    document.querySelectorAll('.pz-radio').forEach(function (radio) {
        radio.addEventListener('change', function () {
            var naHome = /^\/(Home(\/Index)?)?\/?$/i.test(window.location.pathname);
            var parametros = new URLSearchParams(naHome ? window.location.search : '');

            parametros.set('categoriaEstabelecimento', radio.value);
            window.location.href = '/Home/Index?' + parametros.toString();
        });
    });

    var botaoCarrinho = document.getElementById('btnCarrinho');

    if (botaoCarrinho) {
        botaoCarrinho.addEventListener('click', function () {
            if (carrinhoAberto()) {
                fecharCarrinho();
            } else {
                abrirCarrinho();
            }
        });
    }

    pilula.querySelector('.pz-lupa').addEventListener('click', abrirBusca);
    pilula.querySelector('.pz-fechar-busca').addEventListener('click', fecharBusca);
    pilula.querySelector('.pz-buscar').addEventListener('click', pesquisar);
    campoBusca.addEventListener('input', limparErro);

    campoBusca.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            pesquisar();
        }

        if (e.key === 'Escape') {
            fecharBusca();
        }
    });

    var sino = document.querySelector('.pz-sino');

    if (sino) {
        sino.addEventListener('click', function () {
            alternarUsuario('notificacoes');
        });
    }

    var botaoAcesso = document.querySelector('.pz-abrir-acesso');

    if (botaoAcesso) {
        botaoAcesso.addEventListener('click', function () {
            alternarUsuario('acesso');
        });
    }

    var botaoPerfil = document.querySelector('.pz-abrir-perfil');

    if (botaoPerfil) {
        botaoPerfil.addEventListener('click', function (e) {
            e.preventDefault();

            if (usuario.classList.contains('ver-perfil')) {
                fecharUsuario();
                return;
            }

            carregarPerfil(usuario.querySelector('.pz-perfil-corpo'), function () {
                abrirUsuario('perfil');
            });
        });
    }

    document.addEventListener('click', function (e) {
        if (!e.target.closest('.pz-pilula, .pz-usuario, .pz-logo, .pz-confirmacao, .modal')) {
            fecharUsuario();
            fecharCarrinho();
        }

        var formulario = e.target.closest('.pz-form-perfil');

        if (!formulario) {
            return;
        }

        if (e.target.closest('.pz-editar')) {
            iniciarEdicao(formulario);
        }

        if (e.target.closest('.pz-foto-lapis')) {
            formulario.querySelector('[name="Imagem"]').click();
        }

        if (e.target.closest('.pz-alterar-senha')) {
            alternarNovaSenha(formulario);
        }

        if (e.target.closest('.pz-cancelar')) {
            var corpo = formulario.closest('.pz-perfil-corpo');

            if (corpo) {
                carregarPerfil(corpo);
            } else {
                window.location.reload();
            }
        }
    });

    document.addEventListener('input', function (e) {
        var formulario = e.target.closest('.pz-form-perfil');

        if (!formulario) {
            return;
        }

        if (e.target.name === 'novaSenha') {
            formulario.querySelector('.pz-confirmar-senha').classList.toggle('d-none', e.target.value === '');
        }

        formulario.dataset.alterado = '';
        atualizarSalvar(formulario);
    });

    document.addEventListener('change', function (e) {
        if (e.target.matches && e.target.matches('.pz-form-perfil [name="Imagem"]')) {
            escolherFoto(e.target);
        }
    });

    document.addEventListener('submit', function (e) {
        var formulario = e.target.closest('.pz-form-perfil');

        if (!formulario) {
            return;
        }

        e.preventDefault();

        if (!houveAlteracao(formulario)) {
            return;
        }

        pedirSenha(function (senha) {
            formulario.querySelector('[name="senhaAtual"]').value = senha;
            enviarPerfil(formulario);
        });
    });

    prepararFormularios(document);
})();