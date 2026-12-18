(function () {
    var dados = document.getElementById('tourDados');

    if (!dados) {
        return;
    }

    var nome = dados.getAttribute('data-nome') || 'estabelecimento';
    var logo = dados.getAttribute('data-logo');
    var chaveVisto = 'pzTourVisto_' + dados.getAttribute('data-id');
    var chavePasso = 'pzTourPasso';
    var painel = document.getElementById('painel');
    var retrato = window.matchMedia('(orientation: portrait), (max-width: 991.98px)');

    var enderecos = {
        insights: dados.getAttribute('data-insights'),
        cadastro: dados.getAttribute('data-cadastro'),
        doacao: dados.getAttribute('data-doacao'),
        meus: dados.getAttribute('data-meus'),
        notas: dados.getAttribute('data-notas'),
        notificacoes: dados.getAttribute('data-notificacoes'),
        ajustes: dados.getAttribute('data-ajustes')
    };

    var paginas = {
        insights: /\/insights(\/index)?\/?$/,
        cadastro: /\/anuncios\/create\/?$/,
        doacao: /\/doacao(\/index)?\/?$/,
        meus: /\/anuncios(\/index(\/\d+)?)?\/?$/,
        notas: /\/notas(\/index)?\/?$/,
        notificacoes: /\/notificacoes(\/index)?\/?$/,
        ajustes: /\/estabelecimentos\/ajustes\/?$/
    };

    var passos = [
        {
            pagina: null,
            seletor: null,
            logo: true,
            titulo: 'Que bom ter você aqui, {nome}!',
            texto: 'Sua loja agora faz parte do Pague Zero, onde o que sobraria vira doação. Em poucos minutos mostramos onde anunciar, como entregar cada doação e como acompanhar seus resultados.'
        },
        {
            pagina: null,
            seletor: ['.pz-menu'],
            menu: true,
            titulo: 'Seu menu',
            texto: 'Todas as telas ficam aqui. Ajustes e Notificações no topo; Insights, Cadastro, Doação e Meus anúncios logo abaixo. Em telas estreitas, o menu abre e fecha pelo botão de três linhas da barra de baixo.'
        },
        {
            pagina: null,
            seletor: ['#buscaMenu', '#botaoBuscaMenu'],
            menu: true,
            titulo: 'Busca rápida',
            texto: 'Digite o nome de uma tela ou de um ajuste, como "senha", "tema" ou "doação", e vá direto até ela.'
        },
        {
            pagina: null,
            seletor: ['.card-anotacao', '.pz-botao-notas'],
            menu: true,
            titulo: 'Quadro de notas',
            texto: 'Um bloco de anotações privado e só seu. Escreva direto no quadro, use o botão de lista para ver todas as notas e abrir uma ali mesmo, ou o botão de expandir para abrir a tela completa de Notas.'
        },
        {
            pagina: 'cadastro',
            seletor: ['.pz-an-grade > :first-child'],
            titulo: 'Cadastro de anúncio',
            texto: 'Aqui você publica um produto para doação: nome, categoria, quantidade, validade, quantidade por beneficiário, regra de retirada (sem exigência, CPF ou CAD Único), observações e foto. Depois de salvo, ele aparece na Home para os beneficiários.'
        },
        {
            pagina: 'cadastro',
            seletor: ['.pz-an-historico'],
            titulo: 'Histórico para reaproveitar',
            texto: 'Clique em um anúncio antigo para copiar os dados e a foto para um novo cadastro. Só falta informar a nova validade.'
        },
        {
            pagina: 'doacao',
            seletor: ['#codigo', '#formDoar'],
            titulo: 'Confirmar uma doação',
            texto: 'Quando o beneficiário chegar para retirar, peça o código do carrinho dele, com 8 caracteres. Digite aqui e clique em Verificar.'
        },
        {
            pagina: 'doacao',
            seletor: ['.pz-doa-linha > :last-child'],
            titulo: 'Histórico de doações',
            texto: 'Esta área mostra as doações já confirmadas, somente para consulta. Clique em uma doação para ver os detalhes: produto, beneficiário e data da confirmação.'
        },
        {
            pagina: 'doacao',
            seletor: ['#btnVerificar'],
            titulo: 'Escolher o que foi entregue',
            texto: 'Depois de verificar o código, os produtos do carrinho aparecem no lugar do histórico. Marque o que foi entregue ao beneficiário, clique em Doar e confirme. Só então a doação passa a constar no histórico.'
        },
        {
            pagina: 'meus',
            seletor: ['#menuModoAnuncios'],
            titulo: 'Perfil ou Lista',
            texto: 'Use estes botões para alternar entre o Perfil, que mostra sua loja como o público vê, e a Lista, com todos os seus anúncios e o status de cada um: Ativo, Doado, Vencido ou Cancelado.'
        },
        {
            pagina: 'meus',
            seletor: ['.pz-an-grade > :first-child'],
            titulo: 'Detalhes do anúncio',
            texto: 'O anúncio selecionado fica neste lado, e dele você pode editar ou excluir. Para trocar de anúncio, escolha outro na Lista.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=doacoes',
            seletor: ['.pz-i-abas'],
            titulo: 'Insights',
            texto: 'Quatro abas mostram o desempenho do seu estabelecimento: Doações, Anúncios, Acessos ao perfil e Avaliações.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=doacoes',
            seletor: ['.pz-i-pagina > .card'],
            titulo: 'Quadros do período',
            texto: 'Cada quadro traz o total de um período. A seta mostra se o número subiu, caiu ou ficou igual ao período anterior. Nas abas Doações, Anúncios e Acessos, clique em um quadro para ver aquele período no gráfico.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=doacoes',
            seletor: ['.pz-i-grafico'],
            titulo: 'Gráfico',
            texto: 'O gráfico mostra a evolução ao longo do tempo. Os botões 24 horas, 7 dias, 1 mês e 1 ano mudam o período exibido.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=doacoes',
            seletor: ['form[action*="GerarRelatorio"]'],
            titulo: 'Exportar relatório',
            texto: 'Na aba Doações, o botão Exportar abre, em outra janela, um relatório do período escolhido, com totais de anúncios e a lista de doações confirmadas. Para gerar o PDF, escolha "Salvar como PDF" na janela de impressão.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=avaliacoes',
            seletor: ['.pz-i-pagina > .card'],
            titulo: 'Avaliações',
            texto: 'Aqui você vê quantas avaliações recebeu em cada período, a nota média e a quantidade de cada estrela. As notas são anônimas.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=avaliacoes',
            seletor: ['.pz-i-coment-lado', '.pz-i-coment-card'],
            titulo: 'Comentários',
            texto: 'Os comentários dos beneficiários aparecem aqui, com nome, nota e data. Eles são públicos para quem visita o seu perfil.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=avaliacoes',
            seletor: ['.pz-i-filtros-caixa'],
            titulo: 'Pesquisa e filtros',
            texto: 'Busque por palavras e filtre por situação (respondidas ou não) e por nota. Em telas estreitas, os filtros ficam atrás do botão de funil.'
        },
        {
            pagina: 'insights',
            consulta: 'aba=avaliacoes',
            seletor: ['.pz-i-comentario', '#listaComentarios'],
            titulo: 'Reações e respostas',
            texto: 'Reaja a cada comentário com curtir ou não curtir. Comentários com mais de 10 reações negativas são excluídos. Clique em Responder para escrever até 500 caracteres; a resposta fica visível no comentário e pode ser excluída depois.'
        },
        {
            pagina: 'notas',
            seletor: ['.pz-nt-lateral'],
            titulo: 'Tela de Notas',
            texto: 'Aqui ficam todas as suas notas. Busque pelo nome ou pelo texto, use o botão verde para criar uma nova e a lixeira ao lado de cada nota para excluí-la.'
        },
        {
            pagina: 'notas',
            seletor: ['.pz-nt-editor'],
            titulo: 'Escrever uma nota',
            texto: 'Dê um título e escreva o texto. Tudo é salvo automaticamente enquanto você digita. As notas são privadas, só o seu estabelecimento vê.'
        },
        {
            pagina: 'notificacoes',
            seletor: ['.pz-n-conteudo'],
            titulo: 'Suas notificações',
            texto: 'Aqui ficam os avisos do sistema: mudanças no perfil e na segurança, anúncios, doações e os resumos automáticos de insights.'
        },
        {
            pagina: 'notificacoes',
            seletor: ['.pz-n-lateral'],
            titulo: 'Pesquisa e filtros',
            texto: 'Busque por texto, filtre por categoria ou escolha uma data para encontrar um aviso antigo.'
        },
        {
            pagina: 'ajustes',
            seletor: ['.pz-a-lateral', '.pz-a-topo'],
            titulo: 'Ajustes',
            texto: 'Tudo o que você pode personalizar fica organizado em Conta, Exibição e Ajuda. Vamos ver as principais opções.'
        },
        {
            pagina: 'ajustes',
            aba: 'perfil',
            seletor: ['.pz-a-secao[data-aba="perfil"]'],
            titulo: 'Perfil',
            texto: 'Clique em Editar para mudar foto, nome, contato, endereço e localização. A localização define a distância que os beneficiários veem: use "Usar minha localização" ou digite as coordenadas. O botão Salvar só libera depois de uma alteração, e o sistema pede sua senha atual ao salvar.'
        },
        {
            pagina: 'ajustes',
            aba: 'seguranca',
            seletor: ['.pz-a-secao[data-aba="seguranca"]'],
            titulo: 'Segurança',
            texto: 'Troque sua senha (mínimo de 6 caracteres) confirmando a senha atual, ou exclua a conta. A exclusão apaga todos os seus dados e não pode ser desfeita.'
        },
        {
            pagina: 'ajustes',
            aba: 'aparencia',
            seletor: ['.pz-a-secao[data-aba="aparencia"]'],
            titulo: 'Aparência',
            texto: 'Escolha entre o tema claro e o escuro. A escolha fica salva neste aparelho.'
        },
        {
            pagina: 'ajustes',
            aba: 'menu',
            seletor: ['.pz-a-secao[data-aba="menu"]'],
            titulo: 'Posição do menu',
            texto: 'Defina se o menu fica à esquerda ou à direita, separadamente para telas estreitas (retrato) e para telas largas (paisagem).'
        },
        {
            pagina: 'ajustes',
            aba: 'insights',
            seletor: ['.pz-a-secao[data-aba="insights"]'],
            titulo: 'Período dos Insights',
            texto: 'Escolha o período que cada aba de Insights mostra ao abrir: 24 horas, 7 dias, 1 mês ou 1 ano.'
        },
        {
            pagina: 'ajustes',
            aba: 'notificacoes',
            seletor: ['.pz-a-secao[data-aba="notificacoes"]'],
            titulo: 'Notificações',
            texto: 'Decida depois de quantos dias as notificações são excluídas (30, 90 ou nunca) e ative ou desative os resumos automáticos do dia, da semana, do mês e do ano.'
        },
        {
            pagina: 'ajustes',
            aba: 'suporte',
            seletor: ['.pz-a-secao[data-aba="suporte"]'],
            titulo: 'Precisa de ajuda?',
            texto: 'Fale com a equipe por e-mail, telefone ou WhatsApp.'
        },
        {
            pagina: 'ajustes',
            aba: 'privacidade',
            seletor: ['.pz-a-secao[data-aba="privacidade"]'],
            titulo: 'Privacidade',
            texto: 'Leia como o Pague Zero trata os dados do seu estabelecimento e dos beneficiários.'
        },
        {
            pagina: 'ajustes',
            aba: 'instalacao',
            seletor: ['.pz-a-secao[data-aba="instalacao"]'],
            titulo: 'Instalação',
            texto: 'Instale o Pague Zero como aplicativo no seu dispositivo, direto do navegador.'
        },
        {
            pagina: null,
            seletor: null,
            titulo: 'Tudo pronto, {nome}!',
            texto: 'Agora é com você: publique seu primeiro anúncio e acompanhe as doações. Quando quiser rever este passo a passo, abra Ajustes, Guia e toque em Iniciar tour.'
        }
    ];

    var atual = 0;
    var alvo = null;
    var fundo = null;
    var destaque = null;
    var balao = null;
    var espaco = null;

    function criar(tag, classe, texto) {
        var elemento = document.createElement(tag);
        elemento.className = classe;

        if (texto) {
            elemento.textContent = texto;
        }

        return elemento;
    }

    function trocarNome(texto) {
        return texto.split('{nome}').join(nome);
    }

    function botao(rotulo, acao, classe) {
        var elemento = criar('button', 'pz-tour-botao ' + classe, rotulo);
        elemento.type = 'button';
        elemento.setAttribute('data-acao', acao);
        return elemento;
    }

    function paginaAtual() {
        var caminho = window.location.pathname.toLowerCase();

        for (var chave in paginas) {
            if (paginas[chave].test(caminho)) {
                return chave;
            }
        }

        return null;
    }

    function naPaginaDoPasso(passo) {
        if (!passo.pagina) {
            return true;
        }

        if (passo.pagina !== paginaAtual()) {
            return false;
        }

        return !passo.consulta || window.location.search.indexOf(passo.consulta) !== -1;
    }

    function acharAlvo(seletores) {
        if (!seletores) {
            return null;
        }

        for (var i = 0; i < seletores.length; i++) {
            var elemento = document.querySelector(seletores[i]);

            if (elemento && elemento.offsetWidth > 0 && elemento.offsetHeight > 0) {
                return elemento;
            }
        }

        return null;
    }

    function ajustarMenu(abrir) {
        if (!retrato.matches) {
            return;
        }

        painel.classList.toggle('menu-fechado', !abrir);
        sessionStorage.setItem('menuFechado', abrir ? '0' : '1');
    }

    function prepararPagina(passo) {
        ajustarMenu(!!passo.menu);

        var pagina = document.querySelector('.pz-a-pagina');

        if (!pagina) {
            return;
        }

        if (passo.aba) {
            var opcao = document.querySelector('.pz-a-opcao[data-aba="' + passo.aba + '"]');

            if (opcao) {
                opcao.click();
            }
        } else if (pagina.classList.contains('em-aba')) {
            document.getElementById('ajustesVoltar').click();
        }
    }

    function desenharBalao(passo, indice) {
        balao.innerHTML = '';

        if (passo.logo && logo) {
            var imagem = criar('img', 'pz-tour-logo');
            imagem.src = logo;
            imagem.alt = '';
            balao.appendChild(imagem);
        }

        if (passo.seletor) {
            balao.appendChild(criar('p', 'pz-tour-contador', 'Passo ' + indice + ' de ' + (passos.length - 2)));
        }

        balao.appendChild(criar('h5', 'pz-tour-titulo', trocarNome(passo.titulo)));
        balao.appendChild(criar('p', 'pz-tour-texto', trocarNome(passo.texto)));

        var acoes = criar('div', 'pz-tour-acoes');

        if (indice === 0) {
            acoes.appendChild(botao('Agora não', 'sair', 'pz-tour-secundario'));
            acoes.appendChild(botao('Começar o tour', 'proximo', 'pz-tour-principal'));
        } else {
            var direita = criar('div', 'pz-tour-direita');
            var ultimo = indice === passos.length - 1;

            direita.appendChild(botao('Voltar', 'voltar', 'pz-tour-secundario'));
            direita.appendChild(botao(ultimo ? 'Concluir' : 'Próximo', 'proximo', 'pz-tour-principal'));

            acoes.appendChild(botao('Sair', 'sair', 'pz-tour-sair'));
            acoes.appendChild(direita);
        }

        balao.appendChild(acoes);
    }

    function modoBase() {
        return retrato.matches;
    }

    function paiRolavel(elemento) {
        var pai = elemento.parentElement;

        while (pai && pai !== document.body && pai !== document.documentElement) {
            var estilo = window.getComputedStyle(pai);
            var rola = estilo.overflowY === 'auto' || estilo.overflowY === 'scroll';

            if (rola && pai.scrollHeight > pai.clientHeight) {
                return pai;
            }

            pai = pai.parentElement;
        }

        return null;
    }

    function rolarPor(elemento, delta) {
        var pai = paiRolavel(elemento);

        if (pai) {
            pai.scrollTo({ top: pai.scrollTop + delta, behavior: 'instant' });
        } else {
            window.scrollBy({ top: delta, behavior: 'instant' });
        }
    }

    function rolarAlvo(passo) {
        if (!alvo || passo.menu) {
            espaco.style.height = '0px';
            return;
        }

        if (!modoBase()) {
            espaco.style.height = '0px';
            alvo.scrollIntoView({ block: 'center' });
            return;
        }

        balao.classList.remove('pz-tour-central', 'pz-tour-topo');
        balao.classList.add('pz-tour-base');

        var folga = 8;
        var altura = balao.offsetHeight;
        var inicio = 12;
        var fim = window.innerHeight - altura - 24;
        var zona = fim - inicio;
        var caixa = alvo.getBoundingClientRect();
        var total = caixa.height + folga * 2;
        var desejado = total <= zona ? inicio + (zona - total) / 2 : inicio;
        var delta = (caixa.top - folga) - desejado;

        espaco.style.height = (altura + 24) + 'px';

        if (Math.abs(delta) > 1) {
            rolarPor(alvo, delta);
        }
    }

    function posicionar() {
        if (!fundo) {
            return;
        }

        balao.classList.remove('pz-tour-central');
        balao.classList.remove('pz-tour-base');
        balao.classList.remove('pz-tour-topo');
        balao.style.top = '';
        balao.style.left = '';

        if (!alvo) {
            destaque.style.display = 'none';
            fundo.classList.add('pz-tour-escuro');
            balao.classList.add('pz-tour-central');
            return;
        }

        fundo.classList.remove('pz-tour-escuro');

        var folga = 8;
        var caixa = alvo.getBoundingClientRect();

        destaque.style.display = 'block';
        destaque.style.top = (caixa.top - folga) + 'px';
        destaque.style.left = (caixa.left - folga) + 'px';
        destaque.style.width = (caixa.width + folga * 2) + 'px';
        destaque.style.height = (caixa.height + folga * 2) + 'px';

        if (modoBase()) {
            balao.classList.add('pz-tour-base');

            var alturaBase = balao.offsetHeight;
            var cobre = caixa.bottom + folga > window.innerHeight - alturaBase - 24;

            if (cobre && caixa.top - folga >= alturaBase + 24) {
                balao.classList.add('pz-tour-topo');
            }

            return;
        }

        var margem = 12;
        var largura = balao.offsetWidth;
        var altura = balao.offsetHeight;
        var janelaLargura = window.innerWidth;
        var janelaAltura = window.innerHeight;
        var topo;
        var esquerda;

        if (janelaLargura - caixa.right >= largura + margem * 2) {
            esquerda = caixa.right + margem + folga;
            topo = caixa.top;
        } else if (caixa.left >= largura + margem * 2) {
            esquerda = caixa.left - largura - margem - folga;
            topo = caixa.top;
        } else if (janelaAltura - caixa.bottom >= altura + margem * 2) {
            esquerda = caixa.left;
            topo = caixa.bottom + margem + folga;
        } else if (caixa.top >= altura + margem * 2) {
            esquerda = caixa.left;
            topo = caixa.top - altura - margem - folga;
        } else {
            esquerda = (janelaLargura - largura) / 2;
            topo = janelaAltura - altura - margem;
        }

        topo = Math.max(margem, Math.min(topo, janelaAltura - altura - margem));
        esquerda = Math.max(margem, Math.min(esquerda, janelaLargura - largura - margem));

        balao.style.top = topo + 'px';
        balao.style.left = esquerda + 'px';
    }

    function mostrar(indice, retomando) {
        var passo = passos[indice];
        var naPagina = retomando ? (!passo.pagina || passo.pagina === paginaAtual()) : naPaginaDoPasso(passo);

        atual = indice;
        localStorage.setItem(chavePasso, indice);

        if (!naPagina && !retomando) {
            window.location.href = enderecos[passo.pagina] + (passo.consulta ? '?' + passo.consulta : '');
            return;
        }

        prepararPagina(passo);
        desenharBalao(passo, indice);

        alvo = naPagina ? acharAlvo(passo.seletor) : null;

        rolarAlvo(passo);
        posicionar();

        setTimeout(function () {
            if (!fundo || atual !== indice) {
                return;
            }

            alvo = naPagina ? acharAlvo(passo.seletor) : null;
            rolarAlvo(passo);
            posicionar();
        }, 350);
    }

    function proximo() {
        if (atual >= passos.length - 1) {
            encerrar();
            return;
        }

        mostrar(atual + 1, false);
    }

    function voltar() {
        if (atual > 0) {
            mostrar(atual - 1, false);
        }
    }

    function aoTeclar(e) {
        if (e.key === 'Escape') {
            encerrar();
        } else if (e.key === 'ArrowRight') {
            proximo();
        } else if (e.key === 'ArrowLeft') {
            voltar();
        }
    }

    function encerrar() {
        localStorage.removeItem(chavePasso);

        document.removeEventListener('keydown', aoTeclar);
        window.removeEventListener('resize', posicionar);
        window.removeEventListener('scroll', posicionar, true);

        if (fundo) {
            fundo.remove();
            destaque.remove();
            balao.remove();
            espaco.remove();
        }

        fundo = null;
        destaque = null;
        balao = null;
        espaco = null;
        alvo = null;

        ajustarMenu(false);
    }

    function criarElementos() {
        fundo = criar('div', 'pz-tour-fundo');
        destaque = criar('div', 'pz-tour-destaque');
        balao = criar('div', 'pz-tour-balao');
        espaco = criar('div', 'pz-tour-espaco');
        balao.setAttribute('role', 'dialog');

        fundo.addEventListener('click', function (e) {
            e.stopPropagation();
        });

        balao.addEventListener('click', function (e) {
            e.stopPropagation();

            var clicado = e.target.closest('[data-acao]');

            if (!clicado) {
                return;
            }

            var acao = clicado.getAttribute('data-acao');

            if (acao === 'proximo') {
                proximo();
            } else if (acao === 'voltar') {
                voltar();
            } else {
                encerrar();
            }
        });

        document.body.appendChild(espaco);
        document.body.appendChild(fundo);
        document.body.appendChild(destaque);
        document.body.appendChild(balao);

        document.addEventListener('keydown', aoTeclar);
        window.addEventListener('resize', posicionar);
        window.addEventListener('scroll', posicionar, true);
    }

    function iniciar(indice, retomando) {
        if (isNaN(indice) || indice < 0 || indice >= passos.length) {
            localStorage.removeItem(chavePasso);
            return;
        }

        localStorage.setItem(chaveVisto, '1');
        criarElementos();
        mostrar(indice, retomando);
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-tour]') && !fundo) {
            iniciar(0, false);
        }
    });

    window.addEventListener('load', function () {
        var andamento = localStorage.getItem(chavePasso);

        if (andamento !== null) {
            iniciar(parseInt(andamento, 10), true);
            return;
        }

        if (!localStorage.getItem(chaveVisto)) {
            iniciar(0, false);
        }
    });
})();