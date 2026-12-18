(function () {
    var pagina = document.querySelector('.pz-a-pagina');
    var opcoes = document.querySelectorAll('.pz-a-opcao[data-aba]');
    var secoes = document.querySelectorAll('.pz-a-secao');
    var voltar = document.getElementById('ajustesVoltar');
    var blocoPerfil = document.querySelector('[data-abrir-perfil]');
    var paisagem = window.matchMedia('(orientation: landscape) and (min-width: 992px)');
    var baseEstatico = pagina.getAttribute('data-estatico');
    var baseAnimado = pagina.getAttribute('data-animado');

    function atualizarIcones() {
        opcoes.forEach(function (opcao) {
            var imagem = opcao.querySelector('.pz-a-opcao-icone');

            if (!imagem) {
                return;
            }

            var caminho = opcao.getAttribute('data-icone');
            var animado = baseAnimado + caminho;
            var alvo = opcao.classList.contains('ativa') && paisagem.matches ? animado : baseEstatico + caminho;

            if (imagem.getAttribute('data-src') === alvo) {
                return;
            }

            imagem.setAttribute('data-src', alvo);
            imagem.onerror = function () {
                imagem.onerror = null;
                imagem.src = animado;
            };
            imagem.src = alvo;
        });
    }

    function abrirAba(nome, marcar) {
        var existe = false;

        secoes.forEach(function (secao) {
            var alvo = secao.getAttribute('data-aba') === nome;
            secao.hidden = !alvo;

            if (alvo) {
                existe = true;
            }
        });

        if (!existe) {
            return false;
        }

        opcoes.forEach(function (opcao) {
            opcao.classList.toggle('ativa', opcao.getAttribute('data-aba') === nome);
        });

        atualizarIcones();
        pagina.classList.add('em-aba');

        if (marcar) {
            history.replaceState(null, '', window.location.pathname + window.location.search + '#' + nome);
        }

        return true;
    }

    function abrirPadrao() {
        if (paisagem.matches && !document.querySelector('.pz-a-secao:not([hidden])')) {
            abrirAba('perfil', false);
        }

        atualizarIcones();
    }

    opcoes.forEach(function (opcao) {
        opcao.addEventListener('click', function () {
            abrirAba(opcao.getAttribute('data-aba'), true);
        });
    });

    if (blocoPerfil) {
        blocoPerfil.addEventListener('click', function () {
            abrirAba('perfil', true);
        });
    }

    voltar.addEventListener('click', function () {
        pagina.classList.remove('em-aba');
        history.replaceState(null, '', window.location.pathname + window.location.search);
    });

    window.addEventListener('hashchange', function () {
        if (!abrirAba(window.location.hash.slice(1), false)) {
            abrirPadrao();
        }
    });

    paisagem.addEventListener('change', abrirPadrao);

    if (!abrirAba(window.location.hash.slice(1), false)) {
        abrirPadrao();
    }

    document.querySelectorAll('form[data-editavel]').forEach(function (form) {
        var conjunto = form.querySelector('fieldset');
        var editar = form.querySelector('[data-editar]');
        var cancelar = form.querySelector('[data-cancelar]');
        var salvar = form.querySelector('[data-salvar]');
        var lapis = form.querySelector('[data-lapis]');
        var imagem = form.querySelector('#perfilImagem');
        var erro = form.querySelector('#perfilErro');
        var campoSenha = form.querySelector('input[name="senhaAtual"]');
        var ocultar = form.hasAttribute('data-ocultar-ate-editar');
        var comErro = !!form.querySelector('.validation-summary-errors');
        var editando = false;

        function alterado() {
            var campos = form.elements;

            for (var i = 0; i < campos.length; i++) {
                var campo = campos[i];

                if (!campo.name || campo.name === 'senhaAtual' || campo.type === 'hidden' || campo.type === 'submit' || campo.type === 'button' || campo.hasAttribute('data-ignorar')) {
                    continue;
                }

                if (campo.type === 'file') {
                    if (campo.files && campo.files.length > 0) {
                        return true;
                    }
                } else if (campo.type === 'checkbox' || campo.type === 'radio') {
                    if (campo.checked !== campo.defaultChecked) {
                        return true;
                    }
                } else if (campo.value !== campo.defaultValue) {
                    return true;
                }
            }

            return false;
        }

        function atualizarSalvar() {
            salvar.disabled = !editando || !(comErro || alterado());
        }

        function ligar(valor) {
            editando = valor;
            conjunto.disabled = !valor;
            editar.hidden = valor;
            cancelar.hidden = !valor;
            salvar.hidden = !valor;

            if (ocultar) {
                conjunto.hidden = !valor;
            }

            if (lapis) {
                lapis.disabled = !valor;
            }

            atualizarSalvar();
        }

        editar.addEventListener('click', function () {
            ligar(true);
        });

        cancelar.addEventListener('click', function () {
            form.reset();
            comErro = false;

            if (imagem) {
                imagem.src = imagem.getAttribute('data-original');
                erro.hidden = true;
            }

            ligar(false);
        });

        form.addEventListener('input', atualizarSalvar);
        form.addEventListener('change', atualizarSalvar);

        form.addEventListener('submit', function (e) {
            if (!campoSenha || campoSenha.value !== '') {
                return;
            }

            e.preventDefault();

            window.pzPedirSenha(
                form.getAttribute('data-senha-titulo') || 'Confirmar alterações?',
                form.getAttribute('data-senha-texto') || 'Digite sua senha atual para continuar.',
                'Confirmar',
                function (senha) {
                    campoSenha.value = senha;
                    form.submit();
                }
            );
        });

        ligar(comErro);
    });

    document.querySelectorAll('form[data-habilitar-ao-mudar]').forEach(function (form) {
        var botao = form.querySelector('[data-salvar]');

        function atualizar() {
            var mudou = false;

            Array.prototype.forEach.call(form.elements, function (campo) {
                if ((campo.type === 'checkbox' || campo.type === 'radio') && campo.checked !== campo.defaultChecked) {
                    mudou = true;
                }
            });

            botao.disabled = !mudou;
        }

        form.addEventListener('change', atualizar);
        atualizar();
    });

    var foto = document.getElementById('perfilFoto');
    var arquivo = document.getElementById('perfilArquivo');
    var lapisPerfil = document.querySelector('[data-lapis]');
    var imagemPerfil = document.getElementById('perfilImagem');
    var erroPerfil = document.getElementById('perfilErro');

    function abrirVisor(origem) {
        var fundo = document.createElement('div');
        fundo.className = 'pz-visor';
        fundo.innerHTML = '<img alt="Foto do estabelecimento">';
        fundo.querySelector('img').src = origem;

        function fechar() {
            document.removeEventListener('keydown', aoTeclar);
            fundo.remove();
        }

        function aoTeclar(e) {
            if (e.key === 'Escape') {
                fechar();
            }
        }

        fundo.addEventListener('click', fechar);
        document.addEventListener('keydown', aoTeclar);
        document.body.appendChild(fundo);
    }

    if (foto) {
        foto.addEventListener('click', function () {
            if (foto.getAttribute('data-tem') === '1') {
                abrirVisor(imagemPerfil.src);
            }
        });

        lapisPerfil.addEventListener('click', function () {
            arquivo.click();
        });

        arquivo.addEventListener('change', function () {
            var escolhido = arquivo.files[0];

            if (!escolhido) {
                return;
            }

            var nome = escolhido.name.toLowerCase();
            var formatoOk = /\.(png|jpg|jpeg)$/.test(nome);

            if (!formatoOk || escolhido.size > 2 * 1024 * 1024) {
                arquivo.value = '';
                erroPerfil.textContent = formatoOk ? 'A imagem deve ter no máximo 2 MB.' : 'A imagem deve ser PNG ou JPG.';
                erroPerfil.hidden = false;
                return;
            }

            erroPerfil.hidden = true;
            imagemPerfil.src = URL.createObjectURL(escolhido);
            foto.setAttribute('data-tem', '1');
        });
    }

    document.querySelectorAll('[data-telefone]').forEach(function (campo) {
        campo.addEventListener('input', function () {
            var d = campo.value.replace(/\D/g, '').slice(0, 11);
            var t = d;

            if (d.length > 10) {
                t = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
            } else if (d.length > 6) {
                t = '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
            } else if (d.length > 2) {
                t = '(' + d.slice(0, 2) + ') ' + d.slice(2);
            } else if (d.length > 0) {
                t = '(' + d;
            }

            campo.value = t;
        });
    });

    var botaoExcluir = document.querySelector('[data-excluir-conta]');
    var formExcluir = document.getElementById('formExcluirConta');

    if (botaoExcluir) {
        botaoExcluir.addEventListener('click', function () {
            var exigeMestre = botaoExcluir.getAttribute('data-exige-mestre') === '1';
            var textoBotao = exigeMestre ? 'Continuar' : 'Excluir';

            window.pzPedirSenha(
                'Excluir conta?',
                'Esta ação não pode ser desfeita. Digite sua senha para confirmar.',
                textoBotao,
                function (senha) {
                    formExcluir.querySelector('input[name="senhaAtual"]').value = senha;

                    if (!exigeMestre) {
                        formExcluir.submit();
                        return;
                    }

                    setTimeout(function () {
                        window.pzPedirSenha(
                            'Código mestre',
                            'Digite o código mestre para excluir a conta.',
                            'Excluir',
                            function (codigo) {
                                formExcluir.querySelector('input[name="codigoMestre"]').value = codigo;
                                formExcluir.submit();
                            }
                        );
                    }, 150);
                }
            );
        });
    }
})();