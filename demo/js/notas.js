(function () {
    var campoToken = document.querySelector('input[name="__RequestVerificationToken"]');
    var token = campoToken ? campoToken.value : '';
    var icone = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" /><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" /></svg>';

    function pedir(url, metodo, corpo) {
        var opcoes = { method: metodo, headers: { 'RequestVerificationToken': token } };

        if (corpo) {
            opcoes.headers['Content-Type'] = 'application/json';
            opcoes.body = JSON.stringify(corpo);
        }

        return fetch(url, opcoes).then(function (resposta) {
            if (!resposta.ok) throw new Error('erro');
            return resposta.json();
        });
    }

    function forcar(elemento, estilos) {
        if (!elemento) return;

        for (var nome in estilos) {
            elemento.style.setProperty(nome, estilos[nome], 'important');
        }
    }

    function nomeDaNota(n) {
        if (n.titulo && n.titulo.trim()) return n.titulo;
        var linha = (n.texto || '').trim().split('\n')[0];
        return linha || 'Sem título';
    }

    function normalizar(texto) {
        return texto.replace(/[\u00c0-\u017f]/g, function (c) {
            var base = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return base.charAt(0) || c;
        }).toLowerCase();
    }

    function liberarCartao(campo) {
        var cartao = campo.closest('.card-anotacao');
        if (!cartao) return;

        cartao.classList.add('aberto');
        cartao.classList.remove('expandido');

        forcar(cartao, { 'pointer-events': 'auto' });

        forcar(campo, {
            'display': 'block',
            'visibility': 'visible',
            'opacity': '1',
            'pointer-events': 'auto',
            'flex': '1 1 auto',
            'height': 'auto',
            'max-height': 'none',
            'min-height': '0',
            'width': '100%',
            'position': 'static',
            'transform': 'none',
            'z-index': '2'
        });

        forcar(cartao.querySelector('.anotacao-expandir'), {
            'display': 'flex',
            'visibility': 'visible',
            'opacity': '1',
            'pointer-events': 'auto',
            'z-index': '3'
        });
    }

    function iniciarCartao() {
        var campo = document.getElementById('notaMenuCampo');
        var cartao = campo.closest('.card-anotacao');
        var botaoLista = document.getElementById('notaMenuLista');
        var itens = document.getElementById('notaMenuItens');

        if (cartao && cartao.classList.contains('pz-notas-aberta')) return;

        var tituloCabecalho = cartao.querySelector('.anotacao-titulo');
        var cabecalho = cartao.querySelector('.pz-notas-cabecalho');
        var notas = [];
        var atual = { id: 0, titulo: '' };
        var tempo = null;
        var fila = Promise.resolve();

        liberarCartao(campo);
        campo.disabled = true;

        function achar(id) {
            return notas.filter(function (n) { return n.id === id; })[0];
        }

        function mostrarTitulo() {
            var titulo = (atual.titulo || '').trim();
            tituloCabecalho.textContent = titulo ? titulo : 'Notas';
        }

        function ajustarAltura() {
            var menu = cartao.parentElement;
            var lado = cartao.getBoundingClientRect().width;

            if (!lado) return;

            var estiloMenu = getComputedStyle(menu);
            var espaco = parseFloat(estiloMenu.rowGap) || 0;
            var margens = parseFloat(estiloMenu.paddingTop) + parseFloat(estiloMenu.paddingBottom);
            var outros = 0;
            var contagem = 0;

            Array.prototype.forEach.call(menu.children, function (filho) {
                if (filho === cartao || getComputedStyle(filho).display === 'none') return;
                outros += filho.offsetHeight;
                contagem++;
            });

            var livre = menu.clientHeight - margens - outros - espaco * contagem;
            var altura = lado;

            if (itens.hidden) {
                forcar(campo, { 'flex': '0 0 auto', 'height': '0px' });
                var conteudo = campo.scrollHeight;
                forcar(campo, { 'flex': '1 1 auto', 'height': 'auto' });

                var estiloCartao = getComputedStyle(cartao);
                var extras = parseFloat(estiloCartao.paddingTop) + parseFloat(estiloCartao.paddingBottom)
                    + parseFloat(estiloCartao.borderTopWidth) + parseFloat(estiloCartao.borderBottomWidth)
                    + cabecalho.offsetHeight + 8;

                altura = Math.max(lado, Math.min(conteudo + extras, livre));
            }

            cartao.style.setProperty('height', altura + 'px', 'important');
        }

        function mostrarCampo(sim) {
            forcar(campo, { 'display': sim ? 'block' : 'none' });
            forcar(botaoLista, { 'display': 'flex' });
            itens.hidden = sim;
            ajustarAltura();
        }

        function salvar() {
            tempo = null;

            var sessao = atual;
            var texto = campo.value;

            if (sessao.id === 0 && texto === '') return;

            fila = fila.then(function () {
                return pedir('/Notas/Salvar', 'POST', { id: sessao.id, titulo: sessao.titulo, texto: texto })
                    .then(function (r) {
                        sessao.id = r.id;

                        var existente = achar(r.id);

                        if (!existente) {
                            existente = { id: r.id };
                            notas.unshift(existente);
                        }

                        existente.titulo = sessao.titulo;
                        existente.texto = texto;
                        existente.dataAtualizacao = r.dataAtualizacao;

                        notas.sort(function (a, b) {
                            return new Date(b.dataAtualizacao) - new Date(a.dataAtualizacao);
                        });
                    });
            }).catch(function () { });
        }

        function salvarAgora() {
            if (tempo) {
                clearTimeout(tempo);
                salvar();
            }
        }

        function desenharLista() {
            itens.innerHTML = '';

            var nova = document.createElement('button');
            nova.type = 'button';
            nova.className = 'pz-nm-nova';
            nova.textContent = '+ Nova nota';
            itens.appendChild(nova);

            if (notas.length === 0) {
                var aviso = document.createElement('p');
                aviso.className = 'pz-nm-vazio';
                aviso.textContent = 'Nenhuma nota ainda.';
                itens.appendChild(aviso);
            }

            notas.forEach(function (n) {
                var linha = document.createElement('div');
                linha.className = 'pz-nm-item';

                var abrir = document.createElement('button');
                abrir.type = 'button';
                abrir.className = 'pz-nm-abrir';
                abrir.setAttribute('data-id', n.id);
                abrir.textContent = nomeDaNota(n);

                var lixeira = document.createElement('button');
                lixeira.type = 'button';
                lixeira.className = 'pz-nm-lixeira';
                lixeira.setAttribute('data-id', n.id);
                lixeira.setAttribute('aria-label', 'Excluir nota');
                lixeira.innerHTML = icone;

                linha.appendChild(abrir);
                linha.appendChild(lixeira);
                itens.appendChild(linha);
            });
        }

        function abrirNota(id) {
            var nota = achar(id);
            if (!nota) return;

            salvarAgora();

            atual = { id: nota.id, titulo: nota.titulo || '' };
            campo.value = nota.texto || '';
            mostrarTitulo();
            mostrarCampo(true);
        }

        function nova() {
            salvarAgora();

            atual = { id: 0, titulo: '' };
            campo.value = '';
            mostrarTitulo();
            mostrarCampo(true);
            campo.focus();
        }

        function excluir(id) {
            window.pzConfirmar('Excluir nota?', 'Deseja realmente excluir esta nota?', 'Excluir', function () {
                if (atual.id === id) {
                    clearTimeout(tempo);
                    tempo = null;
                    atual = { id: 0, titulo: '' };
                    campo.value = '';
                    mostrarTitulo();
                }

                fila = fila.then(function () {
                    return pedir('/Notas/Excluir?id=' + id, 'POST').then(function () {
                        notas = notas.filter(function (n) { return n.id !== id; });
                        desenharLista();
                        ajustarAltura();
                    });
                }).catch(function () { });
            });
        }

        pedir('/Notas/Listar', 'GET').then(function (lista) {
            notas = lista;

            if (lista.length > 0) {
                atual = { id: lista[0].id, titulo: lista[0].titulo || '' };
                campo.value = lista[0].texto || '';
            }

            campo.disabled = false;
            mostrarTitulo();
            ajustarAltura();
        }).catch(function () {
            campo.disabled = false;
        });

        botaoLista.addEventListener('click', function () {
            if (itens.hidden) {
                salvarAgora();
                desenharLista();
                mostrarCampo(false);
            } else {
                mostrarCampo(true);
            }
        });

        itens.addEventListener('click', function (e) {
            var alvo = e.target.closest('button');

            if (!alvo) return;

            if (alvo.classList.contains('pz-nm-nova')) {
                nova();
            } else if (alvo.classList.contains('pz-nm-lixeira')) {
                excluir(Number(alvo.getAttribute('data-id')));
            } else if (alvo.classList.contains('pz-nm-abrir')) {
                abrirNota(Number(alvo.getAttribute('data-id')));
            }
        });

        cartao.addEventListener('click', function (e) {
            if (e.target.closest('.anotacao-expandir, .anotacao-lista, .pz-notas-itens')) return;
            campo.focus();
        });

        campo.addEventListener('input', function () {
            clearTimeout(tempo);
            tempo = setTimeout(salvar, 700);
            ajustarAltura();
        });

        window.addEventListener('resize', ajustarAltura);
        window.addEventListener('load', ajustarAltura);
        ajustarAltura();
    }

    function iniciarPagina() {
        var pagina = document.getElementById('notasPagina');
        var lista = document.getElementById('notasLista');
        var busca = document.getElementById('notasBusca');
        var pin = document.getElementById('notasPin');
        var topo = document.getElementById('buscaTopo');
        var contagem = document.getElementById('notasContagem');
        var botaoVoltar = document.getElementById('notasVoltar');
        var botoesNova = document.querySelectorAll('[data-nova-nota]');
        var campoTitulo = document.getElementById('notaTitulo');
        var campoTexto = document.getElementById('notaTexto');
        var editor = document.querySelector('.pz-nt-editor');
        var retrato = window.matchMedia('(orientation: portrait), (max-width: 991.98px)');

        var notas = [];
        var atual = { id: 0 };
        var tempo = null;
        var fila = Promise.resolve();
        var termoLista = '';
        var fixado = false;
        var emNota = false;
        var ocorrencias = [];
        var indice = 0;
        var tamanho = 0;

        function dataCurta(valor) {
            return new Date(valor).toLocaleDateString('pt-BR');
        }

        function textoBuscavel(n) {
            return retrato.matches ? nomeDaNota(n) : (n.titulo || '') + ' ' + (n.texto || '');
        }

        function desenhar() {
            var termo = normalizar(termoLista.trim());
            var achou = 0;

            lista.innerHTML = '';

            notas.forEach(function (n) {
                if (termo && normalizar(textoBuscavel(n)).indexOf(termo) === -1) return;

                achou++;

                var linha = document.createElement('div');
                linha.className = 'pz-nt-linha' + (!retrato.matches && n.id === atual.id ? ' ativo' : '');

                var item = document.createElement('button');
                item.type = 'button';
                item.className = 'pz-nt-item';

                var nome = document.createElement('strong');
                nome.textContent = nomeDaNota(n);

                var previa = document.createElement('span');
                previa.textContent = (n.texto || '').replace(/\s+/g, ' ').trim().slice(0, 80);

                var data = document.createElement('small');
                data.textContent = dataCurta(n.dataAtualizacao);

                item.appendChild(nome);
                item.appendChild(previa);
                item.appendChild(data);

                item.addEventListener('click', function () {
                    abrir(n.id);
                });

                var lixeira = document.createElement('button');
                lixeira.type = 'button';
                lixeira.className = 'pz-nt-lixeira';
                lixeira.setAttribute('aria-label', 'Excluir nota');
                lixeira.innerHTML = icone;

                lixeira.addEventListener('click', function () {
                    excluir(n.id);
                });

                linha.appendChild(item);
                linha.appendChild(lixeira);
                lista.appendChild(linha);
            });

            if (achou === 0) {
                var aviso = document.createElement('p');
                aviso.className = 'pz-nt-sem';
                aviso.textContent = termo ? 'Nenhuma nota encontrada.' : 'Nenhuma nota ainda.';
                lista.appendChild(aviso);
            }
        }

        function ajustarTextos() {
            busca.placeholder = fixado ? 'Buscar na nota' : 'Buscar nota';

            if (topo) {
                topo.placeholder = retrato.matches && emNota ? 'Buscar na nota' : 'Buscar nas notas';
            }
        }

        function limparBuscaNota() {
            ocorrencias = [];
            indice = 0;
            tamanho = 0;
            contagem.hidden = true;
        }

        function reiniciarBusca() {
            termoLista = '';
            busca.value = '';

            if (topo) {
                topo.value = '';
            }

            limparBuscaNota();
            ajustarTextos();
        }

        function mostrarContagem() {
            if (tamanho === 0) {
                contagem.hidden = true;
                return;
            }

            contagem.hidden = false;
            contagem.textContent = ocorrencias.length > 0 ? (indice + 1) + '/' + ocorrencias.length : 'Nada encontrado';
        }

        function selecionar() {
            var inicio = ocorrencias[indice];
            var origem = document.activeElement;

            campoTexto.focus();
            campoTexto.setSelectionRange(inicio, inicio + tamanho);

            if (origem && origem !== campoTexto && origem.focus) {
                origem.focus();
            }

            mostrarContagem();
        }

        function procurar(termo) {
            var procurado = normalizar(termo.trim());
            var texto = normalizar(campoTexto.value);

            limparBuscaNota();
            tamanho = procurado.length;

            if (tamanho > 0) {
                var posicao = texto.indexOf(procurado);

                while (posicao !== -1) {
                    ocorrencias.push(posicao);
                    posicao = texto.indexOf(procurado, posicao + tamanho);
                }
            }

            mostrarContagem();

            if (ocorrencias.length > 0) {
                selecionar();
            }
        }

        function proximo() {
            if (ocorrencias.length === 0) return;

            indice = (indice + 1) % ocorrencias.length;
            selecionar();
        }

        function mostrarNota(sim) {
            emNota = sim;
            pagina.classList.toggle('em-nota', sim);
            reiniciarBusca();
        }

        function salvar() {
            tempo = null;

            var sessao = atual;
            var titulo = campoTitulo.value;
            var texto = campoTexto.value;

            if (sessao.id === 0 && titulo === '' && texto === '') return;

            fila = fila.then(function () {
                return pedir('/Notas/Salvar', 'POST', { id: sessao.id, titulo: titulo, texto: texto })
                    .then(function (r) {
                        sessao.id = r.id;

                        var existente = notas.filter(function (n) { return n.id === r.id; })[0];

                        if (!existente) {
                            existente = { id: r.id };
                            notas.unshift(existente);
                        }

                        existente.titulo = titulo;
                        existente.texto = texto;
                        existente.dataAtualizacao = r.dataAtualizacao;

                        notas.sort(function (a, b) {
                            return new Date(b.dataAtualizacao) - new Date(a.dataAtualizacao);
                        });

                        desenhar();
                    });
            }).catch(function () { });
        }

        function salvarAgora() {
            if (tempo) {
                clearTimeout(tempo);
                salvar();
            }
        }

        function agendar() {
            clearTimeout(tempo);
            tempo = setTimeout(salvar, 600);
        }

        function abrir(id) {
            salvarAgora();

            var nota = notas.filter(function (n) { return n.id === id; })[0];
            if (!nota) return;

            atual = { id: nota.id };
            campoTitulo.value = nota.titulo || '';
            campoTexto.value = nota.texto || '';

            if (retrato.matches) {
                mostrarNota(true);
            } else if (fixado) {
                procurar(busca.value);
            }

            desenhar();
        }

        function nova() {
            salvarAgora();

            atual = { id: 0 };
            campoTitulo.value = '';
            campoTexto.value = '';

            if (retrato.matches) {
                mostrarNota(true);
            } else if (fixado) {
                procurar(busca.value);
            }

            desenhar();
            campoTitulo.focus();
        }

        function excluir(id) {
            window.pzConfirmar('Excluir nota?', 'Deseja realmente excluir esta nota?', 'Excluir', function () {
                if (atual.id === id) {
                    clearTimeout(tempo);
                    tempo = null;
                }

                fila = fila.then(function () {
                    return pedir('/Notas/Excluir?id=' + id, 'POST').then(function () {
                        notas = notas.filter(function (n) { return n.id !== id; });

                        if (atual.id !== id) {
                            desenhar();
                        } else if (retrato.matches) {
                            atual = { id: 0 };
                            campoTitulo.value = '';
                            campoTexto.value = '';
                            mostrarNota(false);
                            desenhar();
                        } else if (notas.length > 0) {
                            abrir(notas[0].id);
                        } else {
                            nova();
                        }
                    });
                }).catch(function () { });
            });
        }

        window.pzNotasBuscar = function (termo) {
            if (retrato.matches && emNota) {
                procurar(termo);
            } else {
                termoLista = termo;
                desenhar();
            }
        };

        campoTitulo.disabled = false;
        campoTitulo.readOnly = false;
        campoTexto.disabled = false;
        campoTexto.readOnly = false;

        editor.addEventListener('click', function (e) {
            if (e.target.closest('input, textarea, button')) return;
            campoTexto.focus();
        });

        campoTitulo.addEventListener('input', agendar);
        campoTexto.addEventListener('input', agendar);

        busca.addEventListener('input', function () {
            if (fixado) {
                procurar(busca.value);
            } else {
                termoLista = busca.value;
                desenhar();
            }
        });

        busca.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && fixado) {
                e.preventDefault();
                proximo();
            }
        });

        pin.addEventListener('click', function () {
            fixado = !fixado;
            pin.classList.toggle('ativo', fixado);
            pin.setAttribute('aria-pressed', fixado ? 'true' : 'false');

            if (fixado) {
                termoLista = '';
                desenhar();
                procurar(busca.value);
            } else {
                limparBuscaNota();
                termoLista = busca.value;
                desenhar();
            }

            ajustarTextos();
        });

        if (topo) {
            topo.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter') return;

                if (retrato.matches && emNota) {
                    e.preventDefault();
                    proximo();
                } else {
                    topo.blur();
                }
            });
        }

        botaoVoltar.addEventListener('click', function () {
            salvarAgora();
            mostrarNota(false);
            desenhar();
        });

        botoesNova.forEach(function (botao) {
            botao.addEventListener('click', nova);
        });

        if (retrato.addEventListener) {
            retrato.addEventListener('change', function () {
                reiniciarBusca();
                desenhar();
            });
        }

        ajustarTextos();

        pedir('/Notas/Listar', 'GET').then(function (resposta) {
            notas = resposta;

            if (notas.length > 0 && !retrato.matches) {
                abrir(notas[0].id);
            } else {
                desenhar();
            }
        }).catch(function () {
            desenhar();
        });
    }

    var pagina = document.getElementById('notasPagina');
    var campoMenu = document.getElementById('notaMenuCampo');

    if (campoMenu) {
        iniciarCartao();
    }

    if (pagina) {
        iniciarPagina();
    }
})();