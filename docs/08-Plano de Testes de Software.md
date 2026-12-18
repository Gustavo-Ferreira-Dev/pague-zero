# Plano de Testes de Software

Este documento detalha o plano de execução passo a passo para a validação sistêmica da aplicação. O objetivo principal é atestar o correto funcionamento das regras de negócio e garantir a integridade dos fluxos cruzados entre os diferentes tipos de usuários (Estabelecimentos e Beneficiarios).

---


# Plano de Testes de Software

Este documento detalha o plano de execução passo a passo para a validação sistêmica da aplicação. O objetivo principal é atestar o correto funcionamento das regras de negócio e garantir a integridade dos fluxos cruzados entre os diferentes tipos de usuários (Estabelecimentos e Beneficiarios).

# Requisitos Funcionais
 
## RF-01: A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis.
 
| Caso de Teste | CT-01 - Cadastro de beneficiário com dados válidos |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro de beneficiário PF com dados válidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Beneficiário<br>- Preencher os dados<br>- Confirmar |
| Critério de Êxito | - Conta criada, login automático efetuado, tour inicial exibido na tela. |
 
| Caso de Teste | CT-02 - Cadastro de beneficiário com dados inválidos |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro de beneficiário PF com dados inválidos |
| Passos | - Clicar em Criar Conta<br>- Preencher o CPF com um valor inválido<br>- Confirmar |
| Critério de Êxito | - A aplicação informa dados inválidos e rejeita o cadastro. |
 
| Caso de Teste | CT-03 - Edição de dados de perfil do beneficiário |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado como beneficiário<br>- Clicar em Perfil<br>- Clicar em "Editar"<br>- Preencher com novos dados<br>- Confirmar |
| Critério de Êxito | - A aplicação atualiza e exibe os dados editados. |
 
| Caso de Teste | CT-04 - Exclusão de conta do beneficiário com senha correta |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha correta |
| Passos | - **Pré-condição:** Estar logado como beneficiário<br>- Clicar em Conta<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar a senha correta<br>- Confirmar a exclusão |
| Critério de Êxito | - A aplicação exclui a conta com sucesso e encerra a sessão. |
 
## RF-02: Perfis de estabelecimentos comerciais
 
| Caso de Teste | CT-05 - Cadastro de estabelecimento com dados válidos |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro de estabelecimento com dados válidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Estabelecimento<br>- Preencher os dados e o CNPJ<br>- Confirmar |
| Critério de Êxito | - Conta criada, login automático efetuado, tour inicial exibido na tela. |
 
| Caso de Teste | CT-06 - Cadastro de estabelecimento com dados inválidos |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro de estabelecimento com dados inválidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Estabelecimento<br>- Preencher os dados com valores inválidos (ex.: CNPJ, e-mail ou senha fora do padrão)<br>- Confirmar |
| Critério de Êxito | - A aplicação informa os dados inválidos e impede a criação da conta. |
 
| Caso de Teste | CT-07 - Edição de dados de perfil do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em Ajustes<br>- Clicar em Perfil<br>- Preencher com novos dados<br>- Confirmar |
| Critério de Êxito | - A aplicação atualiza e exibe os dados editados. |
 
| Caso de Teste | CT-08 - Atualização da foto do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Envio da foto de identificação do estabelecimento |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em Ajustes e abrir o perfil<br>- Escolher uma imagem PNG ou JPG<br>- Salvar<br>- Recarregar a página |
| Critério de Êxito | - A foto é salva e exibida no perfil e no cabeçalho do menu lateral.<br>- Um arquivo em formato não permitido é rejeitado com mensagem de erro. |
 
## RF-03: Autenticação (login)
 
| Caso de Teste | CT-09 - Login com dados corretos como beneficiário |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema. |
| Objetivo do Teste | Verificar: Login com dados corretos como beneficiário |
| Passos | - **Pré-condição:** Conta de beneficiário cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação efetua o login com sucesso e exibe a Home. |
 
| Caso de Teste | CT-10 - Login com dados incorretos como beneficiário |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema. |
| Objetivo do Teste | Verificar: Login com dados incorretos como beneficiário |
| Passos | - **Pré-condição:** Conta de beneficiário cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados incorretos<br>- Confirmar |
| Critério de Êxito | - A aplicação impede o login e informa que os dados estão incorretos. |
 
| Caso de Teste | CT-11 - Login com dados corretos como estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema. |
| Objetivo do Teste | Verificar: Login com dados corretos como estabelecimento |
| Passos | - **Pré-condição:** Conta de estabelecimento cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação efetua o login com sucesso e direciona o estabelecimento para o seu painel (menu lateral do estabelecimento). |
 
| Caso de Teste | CT-12 - Encerrar a sessão (Sair) |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema. |
| Objetivo do Teste | Verificar: Encerramento da sessão |
| Passos | - **Pré-condição:** Estar logado (testar como beneficiário e como estabelecimento)<br>- Clicar em "Sair"<br>- Tentar voltar para a página anterior pelo navegador |
| Critério de Êxito | - A sessão é encerrada e a aplicação direciona para a tela inicial/login.<br>- Páginas restritas deixam de ser acessíveis sem novo login. |
 
| Caso de Teste | CT-13 - Acesso a página restrita sem estar logado |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema. |
| Objetivo do Teste | Verificar: Redirecionamento para o login ao acessar página restrita sem autenticação |
| Passos | - **Pré-condição:** Nenhum usuário logado<br>- Acessar diretamente o endereço de uma página restrita (ex.: /Anuncios, /Doacao) |
| Critério de Êxito | - A aplicação direciona para a tela de login e não exibe o conteúdo restrito. |
 
## RF-04: Divisão da Home em mercados e drogarias
 
| Caso de Teste | CT-14 - Home de mercados exibe apenas anúncios de mercados |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve dividir a Home em duas páginas, uma que exiba apenas anúncios de mercados e outra que exiba apenas anúncios de drogarias. |
| Objetivo do Teste | Verificar: A página de mercados exibe somente anúncios de estabelecimentos do tipo mercado |
| Passos | - **Pré-condição:** Existem anúncios ativos de mercados e de drogarias<br>- Logar como beneficiário<br>- Abrir a Home de mercados |
| Critério de Êxito | - Somente anúncios de mercados são exibidos.<br>- Nenhum anúncio de drogaria aparece. |
 
| Caso de Teste | CT-15 - Home de drogarias exibe apenas anúncios de drogarias |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve dividir a Home em duas páginas, uma que exiba apenas anúncios de mercados e outra que exiba apenas anúncios de drogarias. |
| Objetivo do Teste | Verificar: A página de drogarias exibe somente anúncios de estabelecimentos do tipo drogaria |
| Passos | - **Pré-condição:** Existem anúncios ativos de mercados e de drogarias<br>- Logar como beneficiário<br>- Abrir a Home de drogarias |
| Critério de Êxito | - Somente anúncios de drogarias são exibidos.<br>- Nenhum anúncio de mercado aparece. |
 
| Caso de Teste | CT-16 - Navegação entre as duas páginas da Home |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve dividir a Home em duas páginas, uma que exiba apenas anúncios de mercados e outra que exiba apenas anúncios de drogarias. |
| Objetivo do Teste | Verificar: Alternar entre a Home de mercados e a de drogarias |
| Passos | - **Pré-condição:** Beneficiário logado, com anúncios nas duas categorias<br>- Abrir a Home de mercados<br>- Acionar a opção para ir à Home de drogarias<br>- Voltar à Home de mercados |
| Critério de Êxito | - A aplicação troca de página sem erro, mostrando em cada uma apenas os anúncios da sua categoria. |
 
| Caso de Teste | CT-17 - Anúncio publicado aparece na Home da categoria do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve dividir a Home em duas páginas, uma que exiba apenas anúncios de mercados e outra que exiba apenas anúncios de drogarias. |
| Objetivo do Teste | Verificar: Anúncio novo aparece somente na Home correspondente |
| Passos | - **Pré-condição:** Estabelecimento do tipo drogaria cadastrado<br>- Logar como esse estabelecimento e publicar um anúncio<br>- Logar como beneficiário<br>- Conferir as duas páginas da Home |
| Critério de Êxito | - O anúncio aparece na Home de drogarias e não aparece na Home de mercados. |
 
## RF-05: Cadastro e gestão de anúncios
 
| Caso de Teste | CT-18 - Cadastro de anúncio com dados válidos |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação. |
| Objetivo do Teste | Verificar: Cadastro de anúncio com dados válidos |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em "Cadastro" no menu lateral<br>- Anexar uma imagem PNG<br>- Preencher nome do produto, quantidade (ex.: 10), categoria, vencimento (a partir de amanhã), quantidade por beneficiário (ex.: 2), regra de retirada e observações<br>- Clicar em "Postar" |
| Critério de Êxito | - O anúncio é publicado com status "Ativo".<br>- O anúncio aparece na coluna da direita, sobrepondo o histórico, com imagem, categoria, quantidade, quantidade por beneficiário, vencimento, regra de retirada e local de retirada.<br>- Ao clicar em "Voltar", o histórico é exibido e inclui o novo anúncio. |
 
| Caso de Teste | CT-19 - Cadastro de anúncio com campos obrigatórios em branco |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação. |
| Objetivo do Teste | Verificar: Cadastro de anúncio com campos obrigatórios em branco |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em "Cadastro"<br>- Deixar nome e categoria sem preencher<br>- Clicar em "Postar" |
| Critério de Êxito | - A aplicação exibe a mensagem de campo obrigatório nos campos em branco.<br>- O anúncio não é publicado e o histórico permanece inalterado. |
 
| Caso de Teste | CT-20 - Cadastro de anúncio com quantidades inválidas |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação (quantidade deve ser maior que zero). |
| Objetivo do Teste | Verificar: Cadastro de anúncio com quantidade zero, negativa ou quantidade por beneficiário maior que a total |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em "Cadastro"<br>- Preencher os demais campos corretamente<br>- Informar quantidade 0 (e repetir com -1; depois com quantidade 5 e quantidade por beneficiário 8)<br>- Clicar em "Postar" |
| Critério de Êxito | - A aplicação informa que a quantidade deve ser maior que zero e que a quantidade por beneficiário não pode ser maior que a quantidade total.<br>- O anúncio não é publicado. |
 
| Caso de Teste | CT-21 - Cadastro de anúncio com vencimento hoje ou no passado |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação (data de vencimento). |
| Objetivo do Teste | Verificar: Cadastro de anúncio com vencimento hoje ou no passado |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em "Cadastro"<br>- Preencher os demais campos corretamente<br>- Informar como vencimento a data de hoje (e repetir com uma data passada)<br>- Clicar em "Postar" |
| Critério de Êxito | - A aplicação informa que o vencimento deve ser a partir de amanhã e não publica o anúncio. |
 
| Caso de Teste | CT-22 - Cadastro de anúncio sem os campos opcionais |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação (regra de retirada e observações opcionais). |
| Objetivo do Teste | Verificar: Cadastro de anúncio sem regra de retirada e sem observações |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em "Cadastro"<br>- Preencher somente os campos obrigatórios<br>- Deixar a regra de retirada e as observações em branco<br>- Clicar em "Postar" |
| Critério de Êxito | - O anúncio é publicado sem erro.<br>- O detalhe do anúncio não exibe exigência de documento nem observações. |
 
| Caso de Teste | CT-23 - Listar meus anúncios |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação. |
| Objetivo do Teste | Verificar: Listagem dos anúncios do estabelecimento |
| Passos | - **Pré-condição:** Estar logado como estabelecimento com anúncios em status diferentes<br>- Clicar em "Meus anúncios" |
| Critério de Êxito | - A aplicação exibe a tabela com os anúncios do estabelecimento e o status de cada um (Ativo, Doado, Vencido ou Cancelado).<br>- Anúncios ativos exibem as ações Ver, Editar e Cancelar.<br>- Anúncios de outros estabelecimentos não aparecem. |
 
| Caso de Teste | CT-24 - Edição de anúncio ativo |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação. |
| Objetivo do Teste | Verificar: Edição de um anúncio ativo |
| Passos | - **Pré-condição:** Estar logado como estabelecimento com um anúncio ativo<br>- Clicar em "Meus anúncios"<br>- Clicar em "Editar" no anúncio<br>- Alterar a quantidade e as observações<br>- Clicar em "Salvar" |
| Critério de Êxito | - Os dados alterados são salvos e exibidos no detalhe do anúncio.<br>- As mesmas validações do cadastro continuam valendo na edição. |
 
| Caso de Teste | CT-25 - Cancelamento de anúncio ativo |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação. |
| Objetivo do Teste | Verificar: Cancelamento de um anúncio ativo |
| Passos | - **Pré-condição:** Estar logado como estabelecimento com um anúncio ativo<br>- Clicar em "Meus anúncios"<br>- Clicar em "Cancelar" no anúncio e confirmar |
| Critério de Êxito | - O anúncio passa a constar como "Cancelado" em "Meus anúncios".<br>- O anúncio deixa de aparecer na Home para os beneficiários. |
 
## RF-06: Exibição do anúncio com informações de retirada
 
| Caso de Teste | CT-26 - Anúncio publicado aparece para o beneficiário com as informações de retirada |
| :--- | :--- |
| Requisito Associado | RF-06 - A aplicação deve exibir o anúncio (incluindo as informações de retirada) criado pelo estabelecimento. |
| Objetivo do Teste | Verificar: Anúncio publicado aparece para o beneficiário com as informações de retirada |
| Passos | - **Pré-condição:** Estabelecimento publicou um anúncio com regra de retirada "CPF" e observações<br>- Logar como beneficiário<br>- Localizar o anúncio na Home<br>- Clicar no anúncio |
| Critério de Êxito | - O detalhe exibe imagem, nome, categoria, quantidade disponível, quantidade por beneficiário e vencimento.<br>- A seção "Informações de retirada" mostra o local (endereço do estabelecimento), a regra "Apresentar CPF" e as observações. |
 
| Caso de Teste | CT-27 - Home exibe apenas anúncios disponíveis |
| :--- | :--- |
| Requisito Associado | RF-06 - A aplicação deve exibir o anúncio (incluindo as informações de retirada) criado pelo estabelecimento. |
| Objetivo do Teste | Verificar: Somente anúncios ativos, com estoque e dentro do prazo são exibidos na Home |
| Passos | - **Pré-condição:** Existem anúncios ativos, cancelados, vencidos e com quantidade zero<br>- Abrir a Home como beneficiário |
| Critério de Êxito | - Somente os anúncios ativos, com quantidade maior que zero e com vencimento a partir de hoje aparecem. |
 
## RF-07: Detalhes do anúncio para o beneficiário
 
| Caso de Teste | CT-28 - Visualização dos detalhes do anúncio |
| :--- | :--- |
| Requisito Associado | RF-07 - A aplicação deve permitir que o beneficiário visualize um anúncio e seus detalhes (produto, quantidade, validade, regra de retirada, endereço, contato e avaliação do estabelecimento). |
| Objetivo do Teste | Verificar: Visualização dos detalhes do anúncio |
| Passos | - **Pré-condição:** Existir anúncio criado e beneficiário logado<br>- Acessar a Home ou a categoria de anúncios<br>- Clicar em um anúncio |
| Critério de Êxito | - A aplicação exibe o produto, a quantidade disponível, a validade, a regra de retirada, o endereço, o contato e a avaliação do estabelecimento. |
 
## RF-08: Página do estabelecimento (por anúncio ou pela barra de pesquisa da Home)
 
| Caso de Teste | CT-29 - Acessar a página do estabelecimento por um anúncio |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário acesse a página do estabelecimento comercial (que deve conter imagem de perfil, informações de contato, endereço, horário de funcionamento, catálogo de produtos ativos e nota de avaliação) a partir de um anúncio ou pela barra de pesquisa da home. |
| Objetivo do Teste | Verificar: Acessar a página do estabelecimento por um anúncio |
| Passos | - **Pré-condição:** Existir estabelecimento e anúncio<br>- Selecionar um anúncio<br>- Clicar no ícone/nome do estabelecimento |
| Critério de Êxito | - A aplicação direciona o beneficiário para a página do estabelecimento correspondente ao anúncio. |
 
| Caso de Teste | CT-30 - Acessar a página do estabelecimento pela barra de pesquisa da Home |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário acesse a página do estabelecimento comercial (que deve conter imagem de perfil, informações de contato, endereço, horário de funcionamento, catálogo de produtos ativos e nota de avaliação) a partir de um anúncio ou pela barra de pesquisa da home. |
| Objetivo do Teste | Verificar: Acessar a página do estabelecimento pela barra de pesquisa da Home |
| Passos | - **Pré-condição:** Beneficiário logado e estabelecimento cadastrado<br>- Na Home, digitar o nome do estabelecimento na barra de pesquisa<br>- Clicar na opção exibida |
| Critério de Êxito | - A aplicação direciona o beneficiário para a página do estabelecimento escolhido. |
 
| Caso de Teste | CT-31 - Exibição do conteúdo da página do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário acesse a página do estabelecimento comercial (que deve conter imagem de perfil, informações de contato, endereço, horário de funcionamento, catálogo de produtos ativos e nota de avaliação) a partir de um anúncio ou pela barra de pesquisa da home. |
| Objetivo do Teste | Verificar: Exibição da página do estabelecimento |
| Passos | - **Pré-condição:** Estabelecimento cadastrado com anúncios ativos<br>- Acessar a página do estabelecimento (por um anúncio ou pela barra de pesquisa) |
| Critério de Êxito | - A página exibe imagem de perfil, informações de contato, endereço, horário de funcionamento, catálogo de produtos ativos e nota de avaliação. |
 
## RF-09: Carrinho (adicionar e remover itens)
 
| Caso de Teste | CT-32 - Adicionar item ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o beneficiário adicione e remova itens em um carrinho. |
| Objetivo do Teste | Verificar: Adicionar item ao carrinho |
| Passos | - **Pré-condição:** Beneficiário logado e item disponível<br>- Escolher o anúncio<br>- Clicar em "+" do mesmo anúncio |
| Critério de Êxito | - A aplicação adiciona o item e ele fica disponível para visualização no carrinho. |
 
| Caso de Teste | CT-33 - Remover item do carrinho |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o beneficiário adicione e remova itens em um carrinho. |
| Objetivo do Teste | Verificar: Remover item do carrinho |
| Passos | - **Pré-condição:** Beneficiário logado e com itens no carrinho<br>- Acessar o carrinho<br>- Clicar no ícone da lixeira do item |
| Critério de Êxito | - O item selecionado é removido do carrinho e os demais permanecem. |
 
## RF-10: Código individual do carrinho e troca do código
 
| Caso de Teste | CT-34 - Código do carrinho individual por usuário |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um código individual do carrinho para cada usuário e possibilitar a troca do mesmo. |
| Objetivo do Teste | Verificar: Código do carrinho individual por usuário |
| Passos | - **Pré-condição:** Dois beneficiários com itens no carrinho<br>- Acessar o carrinho do beneficiário A e anotar o código<br>- Acessar o carrinho do beneficiário B e anotar o código |
| Critério de Êxito | - Os códigos são diferentes entre os usuários.<br>- Cada código tem 8 caracteres (4 letras seguidas de 4 números). |
 
| Caso de Teste | CT-35 - Trocar o código do carrinho |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um código individual do carrinho para cada usuário e possibilitar a troca do mesmo. |
| Objetivo do Teste | Verificar: Troca do código do carrinho |
| Passos | - **Pré-condição:** Beneficiário logado com itens no carrinho<br>- Anotar o código atual<br>- Clicar em "Trocar"<br>- No estabelecimento, clicar em "Doação" e verificar o código antigo |
| Critério de Êxito | - Um novo código diferente do anterior (8 caracteres) é exibido e os itens do carrinho são mantidos.<br>- O código antigo deixa de ser aceito ("Código não encontrado."). |
 
## RF-11: Confirmação de retirada pelo código do carrinho
 
| Caso de Teste | CT-36 - Confirmar retirada com código de carrinho válido |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Confirmar retirada com código de carrinho válido |
| Passos | - **Pré-condição:** Beneficiário com 2 produtos do estabelecimento no carrinho; estabelecimento logado em outra janela<br>- Anotar o código do carrinho (8 caracteres)<br>- No estabelecimento, clicar em "Doação"<br>- Digitar o código e clicar em "Verificar"<br>- Clicar em "Selecionar" em um produto<br>- Clicar em "Doar"<br>- Clicar em "Confirmar doação" |
| Critério de Êxito | - Após "Verificar", a coluna da esquerda exibe "Produtos no carrinho" e a da direita o nome do beneficiário, o código e a contagem de selecionados.<br>- O botão do produto escolhido muda de azul "Selecionar" para verde "Selecionado".<br>- Ao clicar em "Doar", é exibido o aviso "Confirmar a doação de 1 produto(s) para (nome)?".<br>- Ao confirmar, a doação é concluída e exibida ("Doação confirmada!").<br>- A retirada fica registrada (item com status "Resgatado" e data/hora da retirada). |
 
| Caso de Teste | CT-37 - Confirmar retirada com código de carrinho inexistente |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Confirmar retirada com código de carrinho inexistente |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Clicar em "Doação"<br>- Digitar um código inexistente com 8 caracteres (ex.: ZZZZ9999)<br>- Clicar em "Verificar" |
| Critério de Êxito | - A aplicação exibe o aviso "Código não encontrado." e não lista nenhum produto. |
 
| Caso de Teste | CT-38 - Confirmar retirada com o campo de código em branco |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Confirmar retirada com o campo de código em branco |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Clicar em "Doação"<br>- Deixar o campo de código em branco<br>- Clicar em "Verificar" |
| Critério de Êxito | - A aplicação exibe o aviso "Informe o código de 8 caracteres do carrinho." e não avança. |
 
| Caso de Teste | CT-39 - Carrinho com produtos de outro estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Estabelecimento não confirma retirada de produtos de outro estabelecimento |
| Passos | - **Pré-condição:** Carrinho que contém apenas produtos do estabelecimento B; estabelecimento A logado<br>- Clicar em "Doação"<br>- Digitar o código desse carrinho<br>- Clicar em "Verificar" |
| Critério de Êxito | - A aplicação exibe "Esse carrinho não tem produtos do seu estabelecimento disponíveis para retirada." e não permite doar.<br>- Nenhum item do carrinho é alterado. |
 
| Caso de Teste | CT-40 - Retirada parcial dos produtos do carrinho |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Somente os produtos selecionados são dados baixa |
| Passos | - **Pré-condição:** Beneficiário com 2 produtos do estabelecimento no carrinho<br>- Clicar em "Doação", digitar o código e clicar em "Verificar"<br>- Selecionar apenas o primeiro produto e confirmar a doação<br>- Digitar novamente o mesmo código e clicar em "Verificar" |
| Critério de Êxito | - Apenas o produto selecionado é dado baixa.<br>- Na nova verificação, a lista exibe somente o produto que não foi selecionado.<br>- No carrinho do beneficiário permanece somente o produto não retirado. |
 
| Caso de Teste | CT-41 - Reutilizar o código de uma retirada já concluída |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Um produto já retirado não pode ser retirado novamente |
| Passos | - **Pré-condição:** Retirada concluída de todos os produtos de um carrinho<br>- Clicar em "Doação"<br>- Digitar o mesmo código<br>- Clicar em "Verificar" |
| Critério de Êxito | - A aplicação exibe "Esse carrinho não tem produtos do seu estabelecimento disponíveis para retirada." e não permite nova baixa. |
 
| Caso de Teste | CT-42 - Comprovante da doação |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Comprovante gerado após a confirmação da doação |
| Passos | - **Pré-condição:** Código de carrinho válido verificado e produtos selecionados<br>- Clicar em "Doar"<br>- Clicar em "Confirmar doação"<br>- Conferir a coluna da esquerda |
| Critério de Êxito | - O comprovante é exibido na mesma tela, sobrepondo a lista de produtos.<br>- Ele traz a data e a hora da doação, o estabelecimento, o nome do beneficiário, o código do carrinho e somente os produtos doados.<br>- O botão "Voltar ao histórico" retorna ao estado inicial da aba. |
 
| Caso de Teste | CT-43 - Acesso restrito à aba Doação |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Beneficiário e usuário não logado não acessam a aba Doação |
| Passos | - **Pré-condição:** Beneficiário cadastrado<br>- Sem estar logado, acessar o endereço /Doacao<br>- Logar como beneficiário e acessar novamente o mesmo endereço |
| Critério de Êxito | - Sem login, a aplicação direciona para a tela de login.<br>- Como beneficiário, a aplicação nega o acesso e não exibe a aba Doação. |
 
## RF-12: Atualização da quantidade do anúncio
 
| Caso de Teste | CT-44 - Atualização da quantidade do anúncio após a retirada |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve atualizar a quantidade disponível do anúncio após a retirada do produto. |
| Objetivo do Teste | Verificar: Atualização da quantidade do anúncio após a retirada |
| Passos | - **Pré-condição:** Anúncio com quantidade conhecida e beneficiário com item desse anúncio no carrinho<br>- Beneficiário obtém o código do carrinho<br>- Estabelecimento confirma a retirada com o código<br>- Consultar a quantidade disponível do anúncio |
| Critério de Êxito | - A quantidade disponível diminui exatamente na quantidade retirada. |
 
| Caso de Teste | CT-45 - Anúncio com quantidade zerada deixa de constar como ativo |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve atualizar a quantidade disponível do anúncio após a retirada do produto. |
| Objetivo do Teste | Verificar: Anúncio com quantidade zerada deixa de constar como ativo |
| Passos | - **Pré-condição:** Anúncio com 1 unidade e retirada dessa unidade concluída<br>- Consultar a listagem de anúncios ativos<br>- Consultar o histórico do estabelecimento |
| Critério de Êxito | - O anúncio não aparece mais como disponível e consta no histórico como "Doado". |
 
## RF-13: Remoção automática de anúncios vencidos
 
| Caso de Teste | CT-46 - Remoção de anúncio vencido da aplicação |
| :--- | :--- |
| Requisito Associado | RF-13 - A aplicação deve remover automaticamente da aplicação os anúncios de produtos cuja data de validade tenha sido atingida. |
| Objetivo do Teste | Verificar: Remoção de anúncio vencido da listagem |
| Passos | - **Pré-condição:** Anúncio criado com validade a vencer<br>- Aguardar a data de validade ser atingida (ou ajustar a data no banco para o teste)<br>- Consultar a listagem de doações na Home<br>- Consultar o histórico do estabelecimento |
| Critério de Êxito | - O anúncio não aparece mais na listagem de doações.<br>- O anúncio continua no histórico do estabelecimento como "Vencido". |
 
## RF-14: Notificações
 
| Caso de Teste | CT-47 - Notificação de doação confirmada (Beneficiario) |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Objetivo do Teste | Verificar: Notificação ao beneficiário quando o estabelecimento confirma a retirada |
| Passos | - **Pré-condição:** Beneficiário com produto no carrinho e estabelecimento logado em outra janela<br>- Estabelecimento confirma a retirada pelo código<br>- Na janela do beneficiário, consultar as notificações |
| Critério de Êxito | - A aplicação notifica o beneficiário de que a retirada foi confirmada. |
 
| Caso de Teste | CT-48 - Notificação de alteração de senha (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Objetivo do Teste | Verificar: Notificação ao estabelecimento quando a senha da conta é alterada |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Acessar Ajustes e alterar a senha da conta<br>- Confirmar a alteração<br>- Consultar as notificações |
| Critério de Êxito | - A aplicação notifica o estabelecimento de que a senha da conta foi alterada. |
 
| Caso de Teste | CT-49 - Notificação de doação confirmada (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Objetivo do Teste | Verificar: Notificação ao estabelecimento quando uma doação é confirmada |
| Passos | - **Pré-condição:** Beneficiário com produto no carrinho e estabelecimento logado em outra janela<br>- Estabelecimento confirma a retirada pelo código do carrinho na tela de Doação<br>- Na janela do estabelecimento, consultar as notificações |
| Critério de Êxito | - A aplicação notifica o estabelecimento de que a doação foi confirmada. |
 
| Caso de Teste | CT-50 - Notificação de alteração de perfil (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Objetivo do Teste | Verificar: Notificação ao estabelecimento quando os dados do perfil são alterados |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Acessar Ajustes, clicar em Editar e alterar um dado do perfil (por exemplo, telefone ou foto)<br>- Salvar as alterações<br>- Consultar as notificações |
| Critério de Êxito | - A aplicação notifica o estabelecimento de que os dados do perfil foram alterados. |
 
| Caso de Teste | CT-51 - Notificação de novo anúncio (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Objetivo do Teste | Verificar: Notificação ao estabelecimento quando um novo anúncio é cadastrado |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Acessar Cadastro e preencher os dados do novo anúncio<br>- Salvar o anúncio<br>- Consultar as notificações |
| Critério de Êxito | - A aplicação notifica o estabelecimento de que o anúncio foi cadastrado com sucesso. |
 
## RF-15: Relatórios individuais das ações do estabelecimento
 
| Caso de Teste | CT-52 - Estabelecimento acessa a aba de relatórios das suas ações |
| :--- | :--- |
| Requisito Associado | RF-15 - A aplicação deve disponibilizar uma aba de relatórios individuais das ações do estabelecimento dentro do sistema com mecanismo para filtro das mesmas. |
| Objetivo do Teste | Verificar: Acesso à aba de relatórios individuais das ações |
| Passos | - **Pré-condição:** Estabelecimento logado com ações realizadas (anúncios criados, editados ou cancelados e doações confirmadas)<br>- Clicar em "Relatórios" no menu lateral |
| Critério de Êxito | - A aplicação exibe a lista das ações do estabelecimento, com tipo da ação e data/hora.<br>- Somente ações do estabelecimento logado são exibidas. |
 
| Caso de Teste | CT-53 - Filtrar as ações na aba de relatórios |
| :--- | :--- |
| Requisito Associado | RF-15 - A aplicação deve disponibilizar uma aba de relatórios individuais das ações do estabelecimento dentro do sistema com mecanismo para filtro das mesmas. |
| Objetivo do Teste | Verificar: Mecanismo de filtro das ações |
| Passos | - **Pré-condição:** Estabelecimento logado com ações de tipos e datas diferentes<br>- Acessar a aba de relatórios<br>- Aplicar o filtro por tipo de ação e por período<br>- Limpar o filtro |
| Critério de Êxito | - Somente as ações correspondentes ao filtro são exibidas.<br>- Ao limpar o filtro, a lista completa volta a ser exibida.<br>- Sem correspondência, a aplicação informa que nenhuma ação foi encontrada. |
 
## RF-16: A aplicação deve permitir que os beneficiários filtrem anúncios
 
| Caso de Teste | CT-54 - Filtrar anúncios por localização |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada. |
| Objetivo do Teste | Verificar: Filtrar anúncios por localização |
| Passos | - **Pré-condição:** Existirem anúncios em localizações diferentes<br>- Abrir o filtro de localização<br>- Selecionar uma localização |
| Critério de Êxito | - Somente anúncios da localização selecionada são exibidos. |
 
| Caso de Teste | CT-55 - Filtrar anúncios por categoria do produto |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada. |
| Objetivo do Teste | Verificar: Filtrar anúncios por categoria do produto |
| Passos | - **Pré-condição:** Existirem anúncios de categorias de produto diferentes<br>- Abrir o filtro de categoria do produto<br>- Selecionar uma categoria |
| Critério de Êxito | - Somente anúncios da categoria de produto selecionada são exibidos. |
 
| Caso de Teste | CT-56 - Filtrar anúncios por nome do produto |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada. |
| Objetivo do Teste | Verificar: Filtrar anúncios por nome do produto |
| Passos | - **Pré-condição:** Existirem anúncios cadastrados<br>- Pesquisar o nome de um produto |
| Critério de Êxito | - Somente anúncios cujo produto corresponde ao nome pesquisado são exibidos. |
 
| Caso de Teste | CT-57 - Filtrar anúncios por vencimento próximo |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada. |
| Objetivo do Teste | Verificar: Filtrar anúncios por vencimento próximo |
| Passos | - **Pré-condição:** Existirem anúncios com datas de vencimento diferentes<br>- Selecionar o filtro de vencimento próximo |
| Critério de Êxito | - Os anúncios com vencimento mais próximo são exibidos ou priorizados conforme o filtro. |
 
| Caso de Teste | CT-58 - Filtrar anúncios por requisito de retirada |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada. |
| Objetivo do Teste | Verificar: Filtrar anúncios por requisito de retirada |
| Passos | - **Pré-condição:** Existirem anúncios com regras de retirada diferentes (ex.: CPF, CAD Único)<br>- Abrir o filtro de requisito de retirada<br>- Selecionar um requisito |
| Critério de Êxito | - Somente anúncios que exigem o requisito selecionado são exibidos. |
 
## RF-17: Gráfico dos itens doados
 
| Caso de Teste | CT-59 - Visualizar gráfico dos itens doados |
| :--- | :--- |
| Requisito Associado | RF-17 - A aplicação deve ter uma tela para que o estabelecimento visualize o gráfico dos itens doados. |
| Objetivo do Teste | Verificar: Visualizar gráfico dos itens doados |
| Passos | - **Pré-condição:** Estabelecimento logado com doações efetivadas<br>- Acessar a aba "Início"<br>- Aplicar os diferentes filtros de tempo na aba "Doação" |
| Critério de Êxito | - A aplicação exibe o gráfico com os itens doados, coerente com as doações registradas e o período de tempo selecionado. |
 
## RF-18: Avaliação do estabelecimento
 
| Caso de Teste | CT-60 - Avaliar estabelecimento pela notificação |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve permitir que beneficiários avaliem o estabelecimento comercial, APÓS a confirmação da retirada, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Avaliar estabelecimento |
| Passos | - **Pré-condição:** Retirada confirmada pelo estabelecimento (beneficiário obteve código e estabelecimento confirmou)<br>- Começar na aba Home<br>- Abrir as notificações<br>- Clicar na notificação de avaliação<br>- Escolher na nota desejada (ícone de estrela, de 1 a 5) e escrever um comentário<br>- Concluir |
| Critério de Êxito | - O sistema registra a nota e atualiza a nota geral do estabelecimento. |
 
| Caso de Teste | CT-61 - Avaliar estabelecimento pela aba de "recebidos" |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve permitir que beneficiários avaliem o estabelecimento comercial, APÓS a confirmação da retirada, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Avaliar estabelecimento |
| Passos | - **Pré-condição:** Retirada confirmada pelo estabelecimento (beneficiário obteve código e estabelecimento confirmou)<br>- Começar na aba Home<br>- Abrir o carrinho<br>- Abrir a aba de "recebidos"<br>- Clicar uma doação confirmada<br>- Escolher a nota desejada (ícone de estrela, de 1 a 5) e escrever um comentário<br>- Concluir |
| Critério de Êxito | - O sistema registra a nota e atualiza a nota geral do estabelecimento. |
 
| Caso de Teste | CT-62 - Editar uma avaliação |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve permitir que beneficiários avaliem o estabelecimento comercial, APÓS a confirmação da retirada, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Editar avaliação |
| Passos | - **Pré-condição:** Avaliação sobre um estabelecimento já realizada previamente<br>- Tentar avaliar um estabelecimento que o usuário já avaliou<br>- Alterar o número de estrelas<br>- Clicar em editar<br>- Escrever um novo comentário<br>- Concluir |
| Critério de Êxito | - O sistema registra a alteração e atualiza tanto a nota geral do estabelecimento como o valor e o comentário da avaliação. |
 
| Caso de Teste | CT-63 - Excluir o comentário em uma avaliação |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve permitir que beneficiários avaliem o estabelecimento comercial, APÓS a confirmação da retirada, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Excluir comentário de avaliação |
| Passos | - **Pré-condição:** Avaliação sobre o estabelecimento já realizada previamente<br>- Tentar avaliar um estabelecimento que o usuário já avaliou<br>- Clicar em excluir comentário<br>- Concluir |
| Critério de Êxito | - O sistema registra a atualização e remove o comentário do usuário, mas não a nota. |
 
## RF-19: Avaliações individuais
 
| Caso de Teste | CT-64 - Estabelecimento visualiza as avaliações recebidas |
| :--- | :--- |
| Requisito Associado | RF-19 - A aplicação deve exibir as avaliações individuais para o estabelecimento. |
| Objetivo do Teste | Verificar: Estabelecimento visualiza as suas avaliações recebidas |
| Passos | - **Pré-condição:** Estabelecimento logado com avaliações recebidas<br>- Acessar a aba "Início"<br>- Acessar a tela de avaliações<br>- Usar os filtros de nota |
| Critério de Êxito | - A aplicação exibe a nota geral e as avaliações recebidas, de acordo com o filtro aplicado |
 
## RF-20: Reutilização de dados de anúncios
 
| Caso de Teste | CT-65 - Reutilização de dados de anúncios para novos cadastros |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios. |
| Objetivo do Teste | Verificar: Reutilização de dados de anúncios para novos cadastramentos |
| Passos | - **Pré-condição:** Login como estabelecimento e ter cadastrado um ou mais anúncios<br>- Clicar em "Cadastro"<br>- Na seção "Histórico", escolher o anúncio cujos dados serão reutilizados |
| Critério de Êxito | - A aplicação adiciona a foto de capa do anúncio e preenche automaticamente os campos do novo cadastro, exceto a data de validade. |
 
## RF-21: A aplicação deve permitir que o estabelecimento comercial gere relatórios de doações
 
| Caso de Teste | CT-66 - Gerar relatório em PDF |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial gere relatórios de doações, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos. |
| Objetivo do Teste | Verificar: Gerar relatório em PDF |
| Passos | - **Pré-condição:** Estabelecimento logado com doações e produtos<br>- Acessar a aba "Insights"<br>- Clicar em "Exportar" |
| Critério de Êxito | - A aplicação fornece o relatório do período selecionado em PDF. |
 
| Caso de Teste | CT-67 - Verificar o conteúdo do relatório |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial gere relatórios de doações, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos. |
| Objetivo do Teste | Verificar: Verificar o conteúdo do relatório |
| Passos | - **Pré-condição:** Estabelecimento com anúncios, doações e produtos vencidos<br>- Acessar a aba "Insights"<br>- Clicar em "Exportar"<br>- Abrir o PDF na pasta "Downloads" |
| Critério de Êxito | - O PDF exibe o total de anúncios cadastrados no período.<br>- O PDF exibe o total de doações efetivadas no período.<br>- O PDF exibe o total de produtos vencidos no período. |
 
| Caso de Teste | CT-68 - Trocar o período do relatório |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial gere relatórios de doações, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos. |
| Objetivo do Teste | Verificar: Trocar o período do relatório |
| Passos | - **Pré-condição:** Estabelecimento com dados em períodos diferentes<br>- Acessar a aba "Insights"<br>- Clicar em "Exportar"<br>- Trocar o período padrão "1 mês" para "1 ano" |
| Critério de Êxito | - A aplicação gera ou atualiza o relatório no novo período selecionado. |
 
## RF-22: Histórico de anúncios doados
 
| Caso de Teste | CT-69 - Consultar o histórico de doações |
| :--- | :--- |
| Requisito Associado | RF-22 - A aplicação deve exibir um histórico de anúncios doados. |
| Objetivo do Teste | Verificar: Consultar o histórico de anúncios |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios ativos, doados e vencidos e retiradas confirmadas<br>- Acessar a aba "Doação" |
| Critério de Êxito | - O sistema apresenta o histórico, incluindo as retiradas confirmadas pelo estabelecimento.<br>- Somente dados do estabelecimento logado são exibidos. |
 
## RF-23: Tour inicial
 
| Caso de Teste | CT-70 - Exibir tour inicial (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-23 - A aplicação deve disponibilizar um tour inicial de orientação de uso para todos os usuários recém-cadastrados. |
| Objetivo do Teste | Verificar: Exibir tour inicial para o estabelecimento recém-cadastrado |
| Passos | - **Pré-condição:** Estabelecimento realiza o primeiro acesso<br>- Nenhum, o tour aparece automaticamente |
| Critério de Êxito | - A aplicação apresenta um tour inicial para o estabelecimento. |
 
## RF-24: Repetir o tour
 
| Caso de Teste | CT-71 - Repetir o tour inicial (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve ter uma tela para que o usuário repita o tour inicial. |
| Objetivo do Teste | Verificar: Repetir o tour inicial |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Acessar a aba "Ajustes"<br>- Clicar em "Guia"<br>- Clicar em "Repetir tour" |
| Critério de Êxito | - A aplicação exibe novamente o tour inicial. |
 
## RF-25: Destaque e ordenação por vencimento
 
| Caso de Teste | CT-72 - Anúncios em ordem crescente de vencimento |
| :--- | :--- |
| Requisito Associado | RF-25 - A aplicação deve destacar anúncios em ordem crescente para vencimento. |
| Objetivo do Teste | Verificar: Ordenação dos anúncios por vencimento |
| Passos | - **Pré-condição:** Existem anúncios ativos com datas de vencimento diferentes<br>- Abrir a Home |
| Critério de Êxito | - Os anúncios aparecem do vencimento mais próximo para o mais distante. |
 
| Caso de Teste | CT-73 - Destacar anúncio com validade inferior a três dias |
| :--- | :--- |
| Requisito Associado | RF-25 - A aplicação deve destacar anúncios em ordem crescente para vencimento. |
| Objetivo do Teste | Verificar: Destacar anúncio com validade inferior a três dias |
| Passos | - **Pré-condição:** Existe anúncio com validade menor que 3 dias<br>- Visualizar o anúncio (Home, card do anúncio ou página do estabelecimento) |
| Critério de Êxito | - O anúncio é destacado (topo da tela, em vermelho) e informa o prazo restante. |
 
| Caso de Teste | CT-74 - Não destacar anúncio com validade superior a três dias |
| :--- | :--- |
| Requisito Associado | RF-25 - A aplicação deve destacar anúncios em ordem crescente para vencimento. |
| Objetivo do Teste | Verificar: Não destacar anúncio com validade superior a três dias |
| Passos | - **Pré-condição:** Existe anúncio com validade maior que 3 dias<br>- Visualizar o anúncio (Home, card do anúncio ou página do estabelecimento) |
| Critério de Êxito | - O anúncio não recebe destaque. |
 
## RF-26: Ajustes da interface (modo claro e escuro)
 
| Caso de Teste | CT-75 - Alternar entre modo claro e escuro |
| :--- | :--- |
| Requisito Associado | RF-26 - A aplicação deve ter uma tela de ajustes para que o usuário modifique a exibição da interface (modos claro e escuro). |
| Objetivo do Teste | Verificar: Alternância dos modos claro e escuro em toda a interface |
| Passos | - **Pré-condição:** Usuário logado (testar com beneficiário e estabelecimento)<br>- Alternar para o modo escuro<br>- Navegar pelas principais telas (Home, anúncio, carrinho, conta)<br>- Alternar para o modo claro e repetir a navegação |
| Critério de Êxito | - Todas as telas principais acompanham o modo selecionado, sem elementos que permaneçam no modo anterior. |
 
| Caso de Teste | CT-76 - Persistência do modo claro ou escuro |
| :--- | :--- |
| Requisito Associado | RF-26 - A aplicação deve ter uma tela de ajustes para que o usuário modifique a exibição da interface (modos claro e escuro). |
| Objetivo do Teste | Verificar: Modo escolhido mantido após recarregar a página e após novo login |
| Passos | - **Pré-condição:** Usuário logado com ajustes alterados<br>- Recarregar a página<br>- Sair e entrar novamente |
| Critério de Êxito | - O modo escolhido (claro ou escuro) continua aplicado. |
 
## RF-27: Bloco de notas
 
| Caso de Teste | CT-77 - Escrever uma anotação no bloco de notas |
| :--- | :--- |
| Requisito Associado | RF-27 - A aplicação deve exibir no menu do Dashboard do estabelecimento um bloco de notas para anotações rápidas. |
| Objetivo do Teste | Verificar: Escrever e salvar uma anotação |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar no bloco "Faça anotações privadas e individuais" do menu lateral<br>- Digitar um texto no campo de notas |
| Critério de Êxito | - O campo aceita a digitação e salva o texto automaticamente. |
 
| Caso de Teste | CT-78 - Anotações privadas por usuário |
| :--- | :--- |
| Requisito Associado | RF-27 - A aplicação deve exibir no menu do Dashboard do estabelecimento um bloco de notas para anotações rápidas. |
| Objetivo do Teste | Verificar: Anotações são individuais |
| Passos | - **Pré-condição:** Estabelecimento A com anotação salva; segundo estabelecimento B cadastrado<br>- Sair da conta A e entrar na conta B no mesmo navegador<br>- Abrir o bloco de notas |
| Critério de Êxito | - O bloco de notas da conta B não exibe a anotação da conta A. |
 
## RF-28: A aplicação deve exibir para o beneficiário o histórico de produtos recebidos
 
| Caso de Teste | CT-79 - Produto retirado aparece no histórico do beneficiário |
| :--- | :--- |
| Requisito Associado | RF-28 - A aplicação deve exibir para o beneficiário o histórico de produtos recebidos. |
| Objetivo do Teste | Verificar: Retirada confirmada é refletida no histórico |
| Passos | - **Pré-condição:** Beneficiário com produto no carrinho<br>- Estabelecimento confirma a retirada pelo código<br>- Beneficiário acessa o histórico de produtos recebidos |
| Critério de Êxito | - O produto retirado aparece no histórico e deixa de constar no carrinho. |
 
| Caso de Teste | CT-80 - Histórico vazio para beneficiário sem retiradas |
| :--- | :--- |
| Requisito Associado | RF-28 - A aplicação deve exibir para o beneficiário o histórico de produtos recebidos. |
| Objetivo do Teste | Verificar: Beneficiário sem retiradas |
| Passos | - **Pré-condição:** Beneficiário recém-cadastrado sem retiradas<br>- Acessar a área de histórico de produtos recebidos |
| Critério de Êxito | - A aplicação exibe uma mensagem informando que ainda não há produtos recebidos, sem erro na tela. |
 
## RF-29: Localização atual do beneficiário (API)
 
| Caso de Teste | CT-81 - Solicitação de permissão antes de obter a localização |
| :--- | :--- |
| Requisito Associado | RF-29 - A aplicação deve ter integração com uma api para obter a localização atual do beneficiário para o filtro de local dos anúncios na Home, sempre requisitando a permissão do usuário antes de obtê-la. |
| Objetivo do Teste | Verificar: A permissão do usuário é solicitada antes de obter a localização |
| Passos | - **Pré-condição:** Beneficiário logado e permissão de localização ainda não concedida<br>- Abrir a Home<br>- Acionar o filtro de localização (uso da localização atual) |
| Critério de Êxito | - A aplicação solicita a permissão do usuário antes de obter a localização.<br>- Nenhuma localização é obtida antes da resposta do usuário. |
 
| Caso de Teste | CT-82 - Filtrar anúncios pela localização atual com permissão concedida |
| :--- | :--- |
| Requisito Associado | RF-29 - A aplicação deve ter integração com uma api para obter a localização atual do beneficiário para o filtro de local dos anúncios na Home, sempre requisitando a permissão do usuário antes de obtê-la. |
| Objetivo do Teste | Verificar: Filtro de local usando a localização atual |
| Passos | - **Pré-condição:** Beneficiário logado e anúncios em localizações diferentes<br>- Acionar o filtro de localização<br>- Permitir o acesso à localização |
| Critério de Êxito | - A aplicação obtém a localização atual e exibe na Home os anúncios do local do beneficiário. |
 
| Caso de Teste | CT-83 - Permissão de localização negada |
| :--- | :--- |
| Requisito Associado | RF-29 - A aplicação deve ter integração com uma api para obter a localização atual do beneficiário para o filtro de local dos anúncios na Home, sempre requisitando a permissão do usuário antes de obtê-la. |
| Objetivo do Teste | Verificar: Comportamento quando o usuário nega a permissão |
| Passos | - **Pré-condição:** Beneficiário logado<br>- Acionar o filtro de localização<br>- Negar o acesso à localização |
| Critério de Êxito | - A aplicação não obtém a localização e informa que não foi possível usá-la.<br>- A Home continua funcionando e permite filtrar a localização manualmente. |
 
## RF-30: Comprovante de doação
 
| Caso de Teste | CT-84 - Comprovante de doação exibido ao estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-30 - A aplicação deve gerar um comprovante de doação e exibir para o estabelecimento e para o beneficiário. |
| Objetivo do Teste | Verificar: Geração e exibição do comprovante ao estabelecimento após confirmar a doação |
| Passos | - **Pré-condição:** Beneficiário com produto no carrinho e estabelecimento logado<br>- Acessar a aba "Doação"<br>- Informar o código do carrinho do beneficiário<br>- Selecionar os produtos a resgatar<br>- Confirmar a doação |
| Critério de Êxito | - A aplicação exibe o comprovante da doação com estabelecimento, data e hora, código do carrinho, beneficiário que retirou e produtos doados. |
 
| Caso de Teste | CT-85 - Comprovante de doação exibido ao beneficiário |
| :--- | :--- |
| Requisito Associado | RF-30 - A aplicação deve gerar um comprovante de doação e exibir para o estabelecimento e para o beneficiário. |
| Objetivo do Teste | Verificar: Exibição do comprovante ao beneficiário após o estabelecimento confirmar a doação |
| Passos | - **Pré-condição:** Estabelecimento confirmou a doação de um produto do carrinho do beneficiário<br>- Logar como beneficiário<br>- Abrir o carrinho e acessar a aba "Doações"<br>- Clicar em "Ver Comprovante e Avaliar" |
| Critério de Êxito | - A aplicação exibe o comprovante da doação ("Doação efetivada") com estabelecimento, data, ID da transação e itens doados. |
 
## RF-31: Compartilhamento e impressão do comprovante
 
| Caso de Teste | CT-86 - Imprimir o comprovante de doação (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-31 - A aplicação deve possibilitar o compartilhamento ou impressão do comprovante de doação. |
| Objetivo do Teste | Verificar: Impressão do comprovante após confirmar a doação |
| Passos | - **Pré-condição:** Estabelecimento logado, com doação confirmada e comprovante exibido<br>- Clicar em "Imprimir" |
| Critério de Êxito | - A aplicação abre a pré-visualização de impressão contendo somente o comprovante, em uma página. |
 
| Caso de Teste | CT-87 - Compartilhar o comprovante de doação (estabelecimento) |
| :--- | :--- |
| Requisito Associado | RF-31 - A aplicação deve possibilitar o compartilhamento ou impressão do comprovante de doação. |
| Objetivo do Teste | Verificar: Compartilhamento do comprovante após confirmar a doação |
| Passos | - **Pré-condição:** Estabelecimento logado, com doação confirmada e comprovante exibido<br>- Clicar em "Compartilhar" |
| Critério de Êxito | - A aplicação abre as opções de compartilhamento do dispositivo com o texto do comprovante.<br>- Quando o dispositivo não oferece compartilhamento, o texto é copiado e a aplicação informa "Copiado!". |
 
| Caso de Teste | CT-88 - Compartilhar o comprovante de doação (beneficiário) |
| :--- | :--- |
| Requisito Associado | RF-31 - A aplicação deve possibilitar o compartilhamento ou impressão do comprovante de doação. |
| Objetivo do Teste | Verificar: Compartilhamento do comprovante pelo beneficiário |
| Passos | - **Pré-condição:** Beneficiário logado, com doação confirmada<br>- Abrir o carrinho, acessar a aba "Doações" e clicar em "Ver Comprovante e Avaliar"<br>- Clicar em "Compartilhar Comprovante (PDF)" |
| Critério de Êxito | - A aplicação abre a impressão/geração do PDF contendo o comprovante da doação. |
 
## RF-32: Gráfico de anúncios ativos
 
| Caso de Teste | CT-89 - Visualizar o gráfico de anúncios ativos |
| :--- | :--- |
| Requisito Associado | RF-32 - A aplicação deve exibir um gráfico de anúncios ativos permitindo filtrar a exibição por período. |
| Objetivo do Teste | Verificar: Visualizar o gráfico de anúncios ativos |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios ativos<br>- Acessar a aba "Insights"<br>- Abrir a aba "Anúncios" |
| Critério de Êxito | - A aplicação exibe o gráfico com os anúncios ativos, coerente com os anúncios cadastrados. |
 
| Caso de Teste | CT-90 - Filtrar o gráfico de anúncios ativos por período |
| :--- | :--- |
| Requisito Associado | RF-32 - A aplicação deve exibir um gráfico de anúncios ativos permitindo filtrar a exibição por período. |
| Objetivo do Teste | Verificar: Filtro por período no gráfico de anúncios ativos |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios criados em períodos diferentes<br>- Acessar a aba "Insights" e abrir a aba "Anúncios"<br>- Trocar o período exibido (ex.: 24 horas e 7 dias) |
| Critério de Êxito | - O gráfico é atualizado e exibe apenas os dados do período selecionado. |
 

---
 
# Requisitos Não Funcionais
 
## RNF-01: Linguagem C#
 
| Caso de Teste | CT-82 - Verificar desenvolvimento da aplicação em C# |
| :--- | :--- |
| Requisito Associado | RNF-01 - A aplicação deverá ser desenvolvida utilizando a linguagem C#. |
| Objetivo do Teste | Verificar: Verificar desenvolvimento da aplicação em C# |
| Passos | - **Pré-condição:** Acesso ao código-fonte<br>- Abrir o projeto no ambiente de desenvolvimento<br>- Verificar a linguagem dos arquivos e da estrutura do projeto |
| Critério de Êxito | - O código-fonte utiliza C#. |
 
## RNF-02: Interface responsiva
 
| Caso de Teste | CT-83 - Responsividade em dispositivo móvel no modo retrato |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. |
| Objetivo do Teste | Verificar: Responsividade em dispositivo móvel no modo retrato |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar em dispositivo móvel no modo retrato<br>- Navegar pelas principais telas<br>- Verificar a disposição dos elementos e a disponibilidade das funcionalidades |
| Critério de Êxito | - Sem sobreposição, corte ou perda de funcionalidades essenciais. |
 
| Caso de Teste | CT-84 - Responsividade em dispositivo móvel no modo paisagem |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. |
| Objetivo do Teste | Verificar: Responsividade em dispositivo móvel no modo paisagem |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar em dispositivo móvel no modo paisagem<br>- Navegar pelas principais telas<br>- Verificar a disposição dos elementos e a disponibilidade das funcionalidades |
| Critério de Êxito | - Sem sobreposição, corte ou perda de funcionalidades essenciais. |
 
| Caso de Teste | CT-85 - Responsividade em desktop |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. |
| Objetivo do Teste | Verificar: Responsividade em desktop |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar em um desktop<br>- Navegar pelas principais telas<br>- Verificar a disposição dos elementos e a disponibilidade das funcionalidades |
| Critério de Êxito | - Sem sobreposição, corte ou perda de funcionalidades essenciais. |
 
## RNF-03: Armazenamento seguro de senhas
 
| Caso de Teste | CT-86 - Armazenamento seguro das senhas |
| :--- | :--- |
| Requisito Associado | RNF-03 - As senhas dos usuários devem ser armazenadas de forma segura no banco de dados, utilizando algoritmo de hash adequado, sendo proibido o armazenamento em texto puro. |
| Objetivo do Teste | Verificar: Armazenamento seguro das senhas |
| Passos | - **Pré-condição:** Acesso ao banco de dados e usuário cadastrado<br>- Cadastrar novo usuário com senha<br>- Acessar o registro no banco de dados<br>- Verificar o campo de senha |
| Critério de Êxito | - A senha não está em texto puro.<br>- A senha está armazenada com algoritmo de hash adequado (BCrypt). |
 
## RNF-04: Dados pessoais e anonimato
 
| Caso de Teste | CT-87 - Restrição de acesso aos dados pessoais |
| :--- | :--- |
| Requisito Associado | RNF-04 - A aplicação deve restringir o acesso aos dados pessoais aos usuários autorizados e garantir o anonimato da identidade do beneficiário no momento da avaliação perante o estabelecimento comercial. |
| Objetivo do Teste | Verificar: Restrição de acesso aos dados pessoais |
| Passos | - **Pré-condição:** Usuários com níveis de acesso diferentes<br>- Acessar dados pessoais com usuário autorizado<br>- Tentar acessar os mesmos dados com usuário não autorizado |
| Critério de Êxito | - Somente usuários autorizados acessam os dados pessoais. |
 
| Caso de Teste | CT-88 - Anonimato do beneficiário na avaliação |
| :--- | :--- |
| Requisito Associado | RNF-04 - A aplicação deve restringir o acesso aos dados pessoais aos usuários autorizados e garantir o anonimato da identidade do beneficiário no momento da avaliação perante o estabelecimento comercial. |
| Objetivo do Teste | Verificar: Anonimato do beneficiário na avaliação |
| Passos | - **Pré-condição:** Avaliação registrada por um beneficiário<br>- Logar como estabelecimento<br>- Consultar a avaliação e a notificação recebidas |
| Critério de Êxito | - A identidade do beneficiário não é apresentada ao estabelecimento na avaliação. |
 
## RNF-05: Banco de dados relacional
 
| Caso de Teste | CT-89 - Utilização de banco de dados relacional |
| :--- | :--- |
| Requisito Associado | RNF-05 - A aplicação deverá utilizar banco de dados relacional para persistência de todas as informações do sistema. |
| Objetivo do Teste | Verificar: Utilização de banco de dados relacional |
| Passos | - **Pré-condição:** Acesso ao banco de dados<br>- Cadastrar ou alterar informações na aplicação<br>- Verificar onde foram armazenadas |
| Critério de Êxito | - As informações são armazenadas em banco de dados relacional (SQL Server). |
 
## RNF-06: Contraste e legibilidade
 
| Caso de Teste | CT-90 - Contraste e legibilidade nos temas claro e escuro |
| :--- | :--- |
| Requisito Associado | RNF-06 - A interface da aplicação deve manter níveis adequados de contraste e legibilidade em todas as telas, contemplando tanto o tema claro quanto o tema escuro. |
| Objetivo do Teste | Verificar: Contraste e legibilidade nos temas claro e escuro |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar as principais telas no tema claro e medir o contraste de textos e componentes (ferramenta: Lighthouse, axe ou WebAIM Contrast Checker)<br>- Alterar para o tema escuro e repetir a medição nas mesmas telas |
| Critério de Êxito | - Texto normal com razão de contraste mínima de 4,5:1 e texto grande/componentes de interface com no mínimo 3:1 (WCAG 2.1 AA), nos dois temas.<br>- Nenhuma informação ilegível em qualquer tela. |
 
## RNF-07: Notificação de estados das operações
 
| Caso de Teste | CT-91 - Notificação visual e textual dos estados das operações |
| :--- | :--- |
| Requisito Associado | RNF-07 - A aplicação deve notificar o usuário de forma visual e textual sobre os estados das operações processadas (sucesso, erro, carregamento, expiração e indisponibilidade). |
| Objetivo do Teste | Verificar: Notificação visual e textual dos estados das operações |
| Passos | - **Pré-condição:** Usuário logado<br>- Realizar uma operação com sucesso<br>- Realizar uma operação que resulte em erro (ex.: login inválido ou código de carrinho inexistente)<br>- Executar uma operação com carregamento (ex.: gerar PDF)<br>- Acessar um anúncio ou item expirado<br>- Tentar usar um item indisponível (ex.: anúncio sem estoque) |
| Critério de Êxito | - Notificação visual e textual de sucesso após operação concluída.<br>- Notificação visual e textual de erro quando a operação falha.<br>- Indicação visual de carregamento durante o processamento.<br>- Informa que o item/anúncio está expirado.<br>- Informa que a funcionalidade/item está indisponível. |
 
## RNF-08: Relatórios em PDF
 
| Caso de Teste | CT-92 - Relatório disponibilizado em formato PDF |
| :--- | :--- |
| Requisito Associado | RNF-08 - A aplicação deve gerar relatórios para o estabelecimento comercial em formato PDF. |
| Objetivo do Teste | Verificar: Relatório disponibilizado em formato PDF |
| Passos | - **Pré-condição:** Estabelecimento logado com doações e produtos<br>- Acessar a aba "Insights"<br>- Clicar em "Exportar"<br>- Abrir a pasta "Downloads" do dispositivo<br>- Verificar a extensão do arquivo e abri-lo em um leitor de PDF |
| Critério de Êxito | - O arquivo baixado tem extensão .pdf e abre normalmente em um leitor de PDF. |
