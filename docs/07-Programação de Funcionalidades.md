# Programação de Funcionalidades

Nesta seção está descrita a implementação do **Pague Zero**, plataforma web que conecta estabelecimentos comerciais (mercados e drogarias) a beneficiários, permitindo a doação de produtos próximos do vencimento. Cada requisito funcional é relacionado aos artefatos de código produzidos, à explicação do que foi feito em cada um deles e ao(à) aluno(a) responsável pelo desenvolvimento, conforme o Relatório de Participação e Contribuição da Etapa 4.

## Tecnologias utilizadas

- Microsoft Visual Studio (IDE de codificação)
- HTML, CSS e JavaScript (frontend) com Bootstrap (template responsivo)
- C# com ASP.NET Core MVC e Entity Framework Core (backend)
- SQL Server (base de dados), com versionamento do esquema por *migrations*
- Microsoft Azure (hospedagem do servidor, do banco de dados e do web app)
- GitHub (documentação e controle de versão)

## Estrutura do código-fonte

| Pasta | Conteúdo |
|-------|----------|
| `Controllers/` | Regras de negócio e rotas da aplicação (C#) |
| `Models/` | Entidades e `AppDbContext` (acesso ao banco) |
| `Views/` | Páginas e componentes Razor (HTML) |
| `Views/Shared/` | Layouts, menus e componentes reutilizados em várias telas |
| `Services/` | Serviços em segundo plano (resumos automáticos e exclusão automática) |
| `Classes/` | Criptografia, migração de segurança e enumerações globais |
| `Migrations/` | Histórico de alterações do banco de dados |
| `wwwroot/css`, `wwwroot/js` | Estilos e scripts do frontend |
| `wwwroot/manifest.json`, `service-worker.js` | Instalação como aplicativo (PWA) |

## Equipe

| Aluno(a) |
|----------|
| Emily Alves Costa |
| Gustavo Henrique Carvalho Ferreira |
| Kaique Gabriel da Silva Paiva |
| Kaique Silveira Sampaio |
| Kauan de Sousa Vilaça |
| Luiz Miguel de Lira Sá |

## Requisitos funcionais

<table width="100%">
<thead>
<tr>
<th width="8%">ID</th>
<th width="20%">Descrição do Requisito</th>
<th width="28%">Artefatos produzidos</th>
<th width="32%">O que foi feito em cada artefato</th>
<th width="12%">Aluno(a) responsável</th>
</tr>
</thead>
<tbody>
<tr>
<td>RF-01</td>
<td>A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis.</td>
<td><code>Controllers/<wbr>BeneficiariosController.cs</code><br><code>Controllers/<wbr>PerfilController.cs</code><br><code>Models/<wbr>Beneficiario.cs</code><br><code>Views/<wbr>Beneficiarios/<wbr>Create.cshtml</code><br><code>Views/<wbr>Perfil/<wbr>_FormPerfil.cshtml</code></td>
<td>Cadastro do beneficiário, com confirmação de senha.<br>Edição dos dados do perfil e exclusão da conta.<br>Entidade do beneficiário e seus atributos.<br>Formulário de cadastro.<br>Formulário de edição do perfil, exibido na aba Ajustes.</td>
<td>Kaique Silveira Sampaio</td>
</tr>
<tr>
<td>RF-02</td>
<td>A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis.</td>
<td><code>Controllers/<wbr>EstabelecimentosController.cs</code><br><code>Models/<wbr>Estabelecimento.cs</code><br><code>Views/<wbr>Estabelecimentos/<wbr>Create.cshtml</code><br><code>Views/<wbr>Estabelecimentos/<wbr>Ajustes.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>mascaras.js</code></td>
<td>Cadastro, edição, alteração de senha e exclusão da conta do estabelecimento.<br>Entidade do estabelecimento (CNPJ, endereço, tipo mercado/drogaria, imagem, localização).<br>Formulário de cadastro do estabelecimento.<br>Tela de ajustes, onde o estabelecimento gerencia os próprios dados.<br>Máscaras de preenchimento dos campos dos formulários.</td>
<td>Kauan de Sousa Vilaça</td>
</tr>
<tr>
<td>RF-03</td>
<td>A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema.</td>
<td><code>Controllers/<wbr>ContaController.cs</code><br><code>Models/<wbr>LoginViewModel.cs</code><br><code>Views/<wbr>Conta/<wbr>Login.cshtml</code><br><code>Views/<wbr>Beneficiarios/<wbr>Login.cshtml</code><br><code>Views/<wbr>Estabelecimentos/<wbr>Login.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>auth.js</code></td>
<td>Login e logout (<code>Login</code>, <code>Sair</code>) com autenticação por cookie.<br>Dados recebidos do formulário de login.<br>Telas de login (entrada geral, beneficiário e estabelecimento).<br>Scripts da tela de autenticação.</td>
<td>Kauan de Sousa Vilaça</td>
</tr>
<tr>
<td>RF-04</td>
<td>A aplicação deve dividir a Home em duas páginas, uma que exiba apenas anúncios de mercados e outra que exiba apenas anúncios de drogarias.</td>
<td><code>Controllers/<wbr>HomeController.cs</code><br><code>Models/<wbr>HomeViewModel.cs</code><br><code>Classes/<wbr>Global.cs</code><br><code>Views/<wbr>Home/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>home.css</code><br><code>wwwroot/<wbr>js/<wbr>home.js</code></td>
<td>Monta a Home com os anúncios ativos do tipo de estabelecimento escolhido (mercado ou drogaria).<br>Modelo com os dados exibidos na Home.<br>Enumerações globais (tipo Mercado/Drogaria e estados).<br>Página da Home com a alternância entre mercados e drogarias.<br>Estilos da Home.<br>Comportamento da Home (troca de aba, filtros).</td>
<td>Emily Alves Costa</td>
</tr>
<tr>
<td>RF-05</td>
<td>A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação com os campos obrigatórios definidos (produto, quantidade, categoria, vencimento, local de retirada, imagem, regra de retirada, quantidade por beneficiário e observações).</td>
<td><code>Controllers/<wbr>AnunciosController.cs</code><br><code>Models/<wbr>Anuncio.cs</code><br><code>Views/<wbr>Anuncios/<wbr>Create.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>Edit.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>Delete.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_FormAnuncio.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_FormAnuncioScripts.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>anuncio-form.js</code><br><code>wwwroot/<wbr>css/<wbr>anuncio.css</code></td>
<td>Criação, edição e exclusão de anúncios, com validação dos campos (ex.: data de vencimento).<br>Entidade do anúncio, com status e regras de retirada.<br>Tela de criação.<br>Tela de edição.<br>Tela de exclusão.<br>Formulário reutilizado nas telas de criar e editar.<br>Scripts de validação do formulário.<br>Comportamento do formulário (imagem, campos dinâmicos).<br>Estilos dos anúncios.</td>
<td>Emily Alves Costa</td>
</tr>
<tr>
<td>RF-06</td>
<td>A aplicação deve exibir o anúncio (incluindo as informações de retirada) criado pelo estabelecimento.</td>
<td><code>Views/<wbr>Shared/<wbr>_CardAnuncio.cshtml</code><br><code>Views/<wbr>Home/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>home.css</code></td>
<td>Cartão do anúncio minimizado, com as informações principais.<br>Grade que lista os cartões na Home.<br>Estilos dos cartões.</td>
<td>Emily Alves Costa</td>
</tr>
<tr>
<td>RF-07</td>
<td>A aplicação deve permitir que o beneficiário visualize um anúncio e seus detalhes (produto, quantidade, validade, regra de retirada, endereço, contato e avaliação do estabelecimento).</td>
<td><code>Views/<wbr>Anuncios/<wbr>_AnuncioExpandido.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>Details.cshtml</code><br><code>Controllers/<wbr>AnunciosController.cs</code> (<code>Details</code>)<br><code>wwwroot/<wbr>js/<wbr>painel-anuncio.js</code></td>
<td>Anúncio expandido, com todos os detalhes.<br>Página de detalhes do anúncio.<br>Busca os dados do anúncio selecionado.<br>Abertura e fechamento do painel do anúncio.</td>
<td>Luiz Miguel de Lira Sá</td>
</tr>
<tr>
<td>RF-08</td>
<td>A aplicação deve permitir que o beneficiário acesse a página do estabelecimento (imagem de perfil, contato, endereço, horário, catálogo de produtos ativos e nota) a partir de um anúncio ou pela barra de pesquisa da Home.</td>
<td><code>Controllers/<wbr>EstabelecimentosController.cs</code> (<code>Perfil</code>)<br><code>Views/<wbr>Estabelecimentos/<wbr>Perfil.cshtml</code><br><code>Views/<wbr>Estabelecimentos/<wbr>_FotoEstabelecimento.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_PerfilEmbutido.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_BarraBusca.cshtml</code></td>
<td>Carrega a loja com seus anúncios ativos e a nota de avaliação.<br>Página da loja do estabelecimento.<br>Componente da foto de perfil do estabelecimento.<br>Perfil da loja exibido dentro do popup do anúncio.<br>Barra de pesquisa por anúncios e estabelecimentos.</td>
<td>Luiz Miguel de Lira Sá</td>
</tr>
<tr>
<td>RF-09</td>
<td>A aplicação deve permitir que o beneficiário adicione e remova itens em um carrinho.</td>
<td><code>Controllers/<wbr>CarrinhoController.cs</code> (<code>Adicionar</code>, <code>Remover</code>, <code>Painel</code>)<br><code>Models/<wbr>Carrinho.cs</code><br><code>Models/<wbr>CarrinhoItem.cs</code><br><code>Models/<wbr>StatusItemCarrinho.cs</code><br><code>Views/<wbr>Carrinho/<wbr>_Carrinho.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>carrinho.js</code><br><code>wwwroot/<wbr>css/<wbr>carrinho.css</code></td>
<td>Adiciona e remove itens e exibe o painel do carrinho.<br>Entidade do carrinho.<br>Entidade dos itens do carrinho.<br>Situação de cada item do carrinho.<br>Tela do carrinho.<br>Comportamento do carrinho no navegador.<br>Estilos do carrinho.</td>
<td>Gustavo Henrique Carvalho Ferreira</td>
</tr>
<tr>
<td>RF-10</td>
<td>A aplicação deve gerar um código individual do carrinho para cada usuário e possibilitar a troca do mesmo.</td>
<td><code>Controllers/<wbr>CarrinhoController.cs</code> (<code>Trocar</code>, <code>GerarCodigoAsync</code>)<br><code>Models/<wbr>Carrinho.cs</code></td>
<td>Gera o código do carrinho e permite trocá-lo por um novo.<br>Campo que guarda o código do carrinho.</td>
<td>Gustavo Henrique Carvalho Ferreira</td>
</tr>
<tr>
<td>RF-11</td>
<td>A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário.</td>
<td><code>Controllers/<wbr>DoacaoController.cs</code> (<code>Index</code>, <code>Confirmar</code>)<br><code>Views/<wbr>Doacao/<wbr>Index.cshtml</code><br><code>Views/<wbr>Doacao/<wbr>_Doar.cshtml</code></td>
<td>Busca o carrinho pelo código informado e confirma a retirada dos itens.<br>Aba Doação do estabelecimento.<br>Tela de confirmação da doação.</td>
<td>Emily Alves Costa</td>
</tr>
<tr>
<td>RF-12</td>
<td>A aplicação deve atualizar a quantidade disponível do anúncio após a retirada do produto.</td>
<td><code>Controllers/<wbr>DoacaoController.cs</code> (<code>Confirmar</code>)<br><code>Models/<wbr>Anuncio.cs</code></td>
<td>Desconta do anúncio a quantidade retirada ao confirmar a doação.<br>Campo de quantidade disponível do anúncio.</td>
<td>Emily Alves Costa</td>
</tr>
<tr>
<td>RF-13</td>
<td>A aplicação deve remover automaticamente da aplicação os anúncios de produtos cuja data de validade tenha sido atingida.</td>
<td><code>Controllers/<wbr>AnunciosController.cs</code> (marcação de vencidos)<br><code>Controllers/<wbr>HistoricosController.cs</code> (<code>LimparAsync</code>)<br><code>Models/<wbr>Anuncio.cs</code></td>
<td>Marca como vencidos os anúncios ativos com validade expirada e os oculta das listagens.<br>Exclui anúncios vencidos ou cancelados antigos, conforme o prazo configurado.<br>Status do anúncio (ativo, vencido etc.).</td>
<td>Kauan de Sousa Vilaça</td>
</tr>
<tr>
<td>RF-14</td>
<td>A aplicação deve enviar notificações aos usuários sobre eventos relevantes (doações, avaliações, segurança da conta e alteração de dados de perfil).</td>
<td><code>Controllers/<wbr>NotificacaoController.cs</code><br><code>Controllers/<wbr>NotificacoesController.cs</code><br><code>Models/<wbr>Notificacao.cs</code><br><code>Views/<wbr>Notificacoes/<wbr>Index.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_Notificacoes.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_PainelNotificacoes.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>notificacoes.js</code><br><code>wwwroot/<wbr>css/<wbr>notificacoes.css</code></td>
<td>Notificações do beneficiário (painel, marcar como lida, limpar).<br>Notificações do estabelecimento (lista e prazo de exclusão).<br>Entidade da notificação (categoria, destino, prazo).<br>Tela de notificações do estabelecimento.<br>Lista de notificações reutilizável.<br>Painel de notificações aberto pelo cabeçalho.<br>Comportamento do painel de notificações.<br>Estilos das notificações.</td>
<td>Gustavo Henrique Carvalho Ferreira</td>
</tr>
<tr>
<td>RF-15</td>
<td>A aplicação deve disponibilizar uma aba de relatórios individuais das ações do estabelecimento, com mecanismo de filtro.</td>
<td><code>Controllers/<wbr>NotificacoesController.cs</code><br><code>Views/<wbr>Notificacoes/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>notificacoes-estabelecimento.js</code></td>
<td>Reúne o histórico de ações do estabelecimento.<br>Tela com o histórico e seus filtros.<br>Filtragem das ações na tela.</td>
<td>Luiz Miguel de Lira Sá</td>
</tr>
<tr>
<td>RF-16</td>
<td>A aplicação deve permitir que os beneficiários filtrem anúncios por categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada na Home, e por tipo de estabelecimento no carrinho e nas doações recebidas.</td>
<td><code>Controllers/<wbr>HomeController.cs</code><br><code>Views/<wbr>Home/<wbr>Index.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_BarraBusca.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>filtros.css</code><br><code>wwwroot/<wbr>js/<wbr>home.js</code><br><code>wwwroot/<wbr>js/<wbr>carrinho.js</code><br><code>Views/<wbr>Doacao/<wbr>Index.cshtml</code></td>
<td>Aplica no servidor os filtros recebidos (categoria, vencimento, regra de retirada e localização).<br>Interface dos filtros na Home.<br>Campo de pesquisa por nome.<br>Estilos dos filtros.<br>Comportamento dos filtros da Home.<br>Filtros do carrinho e das doações recebidas.<br>Filtros na tela de doações.</td>
<td>Kaique Silveira Sampaio</td>
</tr>
<tr>
<td>RF-17</td>
<td>A aplicação deve ter uma tela para que o estabelecimento visualize o gráfico dos itens doados.</td>
<td><code>Controllers/<wbr>InsightsController.cs</code> (<code>Index</code>)<br><code>Views/<wbr>Insights/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>insights.js</code><br><code>wwwroot/<wbr>css/<wbr>insights.css</code></td>
<td>Calcula os dados dos gráficos por aba e período.<br>Aba Insights, com os gráficos.<br>Desenho e atualização dos gráficos.<br>Estilos da aba Insights.</td>
<td>Kaique Gabriel da Silva Paiva</td>
</tr>
<tr>
<td>RF-18</td>
<td>A aplicação deve permitir que beneficiários avaliem o estabelecimento após a confirmação da retirada, com nota de 1 a 5 estrelas e mensagem de texto.</td>
<td><code>Controllers/<wbr>AvaliacoesController.cs</code> (<code>Avaliar</code>)<br><code>Models/<wbr>Avaliacao.cs</code><br><code>Models/<wbr>AvaliacaoProduto.cs</code><br><code>wwwroot/<wbr>js/<wbr>avaliacoes.js</code><br><code>wwwroot/<wbr>css/<wbr>avaliacoes.css</code></td>
<td>Registra a nota e o comentário do beneficiário, e as notas dos produtos.<br>Entidade da avaliação do estabelecimento.<br>Entidade da avaliação de cada produto.<br>Seleção de estrelas e envio da avaliação.<br>Estilos das avaliações.</td>
<td>Kaique Gabriel da Silva Paiva</td>
</tr>
<tr>
<td>RF-19</td>
<td>A aplicação deve exibir as avaliações individuais para o estabelecimento.</td>
<td><code>Controllers/<wbr>AvaliacoesController.cs</code> (<code>Quadro</code>)<br><code>Models/<wbr>QuadroAvaliacoes.cs</code><br><code>Views/<wbr>Avaliacoes/<wbr>_Quadro.cshtml</code></td>
<td>Carrega as avaliações do estabelecimento.<br>Modelo com as avaliações e a nota média.<br>Quadro que exibe as avaliações.</td>
<td>Kaique Gabriel da Silva Paiva</td>
</tr>
<tr>
<td>RF-20</td>
<td>A aplicação deve permitir que estabelecimentos utilizem dados de anúncios anteriores para cadastrar novos anúncios por meio de um histórico.</td>
<td><code>Controllers/<wbr>AnunciosController.cs</code> (<code>Create</code> com <code>copiarDe</code>)<br><code>Views/<wbr>Anuncios/<wbr>_FormAnuncio.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>anuncio-form.js</code></td>
<td>Pré-preenche o novo anúncio com os dados (e a imagem) de um anúncio anterior.<br>Formulário que recebe os dados copiados.<br>Preenchimento dos campos no navegador.</td>
<td>Kauan de Sousa Vilaça</td>
</tr>
<tr>
<td>RF-21</td>
<td>A aplicação deve permitir que o estabelecimento gere relatórios de doações por período, com total de anúncios cadastrados, doações efetivadas e produtos vencidos (exportação em PDF, disponível somente nos gráficos de Doações da aba Insights).</td>
<td><code>Controllers/<wbr>InsightsController.cs</code> (<code>GerarRelatorio</code>)<br><code>Views/<wbr>Insights/<wbr>Index.cshtml</code></td>
<td>Gera o relatório do período escolhido, com totais e lista de doações.<br>Botão Exportar, exibido somente na sub-aba Doações, que abre o relatório em outra janela.</td>
<td>Kaique Silveira Sampaio</td>
</tr>
<tr>
<td>RF-22</td>
<td>A aplicação deve exibir um histórico de anúncios doados.</td>
<td><code>Controllers/<wbr>DoacaoController.cs</code> (<code>Index</code>)<br><code>Views/<wbr>Doacao/<wbr>Index.cshtml</code><br><code>Models/<wbr>CarrinhoItem.cs</code></td>
<td>Carrega os itens já doados pelo estabelecimento.<br>Lista do histórico de doações, com detalhe de cada item.<br>Registro de cada item doado.</td>
<td>Kaique Silveira Sampaio</td>
</tr>
<tr>
<td>RF-23</td>
<td>A aplicação deve disponibilizar um tour inicial de orientação de uso para todos os usuários recém-cadastrados.</td>
<td><code>Views/<wbr>Shared/<wbr>_Introducao.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>tour.js</code><br><code>wwwroot/<wbr>js/<wbr>introducao.js</code><br><code>wwwroot/<wbr>css/<wbr>tour.css</code><br><code>wwwroot/<wbr>css/<wbr>introducao.css</code></td>
<td>Tela de introdução exibida aos novos usuários.<br>Passos guiados do tour, destacando cada parte da interface.<br>Controle de exibição da introdução.<br>Estilos do tour.<br>Estilos da introdução.</td>
<td>Gustavo Henrique Carvalho Ferreira</td>
</tr>
<tr>
<td>RF-24</td>
<td>A aplicação deve ter uma tela para que o usuário repita o tour inicial.</td>
<td><code>Views/<wbr>Estabelecimentos/<wbr>Ajustes.cshtml</code> <code>Views/<wbr>Beneficiarios/<wbr>Ajustes.cshtml</code> <br><code>wwwroot/<wbr>js/<wbr>ajustes.js</code><br><code>wwwroot/<wbr>js/<wbr>tour.js</code></td>
<td>Aba Guia, com o botão para refazer o tour.<br>Navegação entre as abas de Ajustes.<br>Execução do tour.</td>
<td>Gustavo Henrique Carvalho Ferreira</td>
</tr>
<tr>
<td>RF-25</td>
<td>A aplicação deve destacar anúncios em ordem crescente de vencimento.</td>
<td><code>Views/<wbr>Shared/<wbr>_CardDestaque.cshtml</code><br><code>Controllers/<wbr>HomeController.cs</code> (<code>Destaques</code>)<br><code>Views/<wbr>Home/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>setas.css</code></td>
<td>Cartão de destaque do anúncio.<br>Seleciona os anúncios em destaque, ordenados pelo vencimento.<br>Carrossel de destaques no topo da Home.<br>Setas de navegação do carrossel.</td>
<td>Luiz Miguel de Lira Sá</td>
</tr>
<tr>
<td>RF-26</td>
<td>A aplicação deve ter uma tela de ajustes para que o usuário modifique a exibição da interface (modos claro e escuro).</td>
<td><code>Views/<wbr>Estabelecimentos/<wbr>Ajustes.cshtml</code> <code>Views/<wbr>Beneficiarios/<wbr>Ajustes.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>tema-barra.js</code><br><code>wwwroot/<wbr>js/<wbr>ajustes.js</code><br><code>wwwroot/<wbr>css/<wbr>ajustes.css</code></td>
<td>Aba Aparência, com o seletor de modo claro e escuro.<br>Aplica e guarda o tema escolhido.<br>Comportamento da tela de ajustes.<br>Estilos da tela de ajustes.</td>
<td>Kauan de Sousa Vilaça</td>
</tr>
<tr>
<td>RF-27</td>
<td>A aplicação deve exibir no menu do Dashboard do estabelecimento um bloco de notas para anotações rápidas.</td>
<td><code>Controllers/<wbr>NotasController.cs</code><br><code>Models/<wbr>Nota.cs</code><br><code>Views/<wbr>Notas/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>notas.js</code><br><code>wwwroot/<wbr>css/<wbr>notas.css</code></td>
<td>Lista, salva e exclui notas (<code>Listar</code>, <code>Salvar</code>, <code>Excluir</code>).<br>Entidade da nota.<br>Quadro de notas.<br>Criação e edição das notas na tela.<br>Estilos do quadro de notas.</td>
<td>Kaique Gabriel da Silva Paiva</td>
</tr>
<tr>
<td>RF-28</td>
<td>A aplicação deve exibir para o beneficiário o histórico de produtos recebidos.</td>
<td><code>Controllers/<wbr>CarrinhoController.cs</code> (<code>Doacao</code>)<br><code>Views/<wbr>Carrinho/<wbr>_DoacaoDetalhe.cshtml</code></td>
<td>Carrega uma doação recebida pelo beneficiário.<br>Detalhe da doação, na aba Doações do carrinho.</td>
<td>Kaique Silveira Sampaio</td>
</tr>
<tr>
<td>RF-29</td>
<td>A aplicação deve ter integração com uma API para obter a localização atual do beneficiário para o filtro de local dos anúncios na Home, sempre requisitando a permissão do usuário.</td>
<td><code>Controllers/<wbr>HomeController.cs</code> (<code>Distancia</code>)<br><code>wwwroot/<wbr>js/<wbr>home.js</code><br><code>Views/<wbr>Home/<wbr>Index.cshtml</code><br><code>Models/<wbr>Estabelecimento.cs</code></td>
<td>Calcula a distância entre o beneficiário e cada loja e ordena os anúncios.<br>Pede permissão e obtém a localização pelo navegador.<br>Campo de localização no filtro da Home.<br>Latitude e longitude do estabelecimento.</td>
<td>Luiz Miguel de Lira Sá</td>
</tr>
<tr>
<td>RF-30</td>
<td>A aplicação deve gerar um comprovante de doação e exibir para o estabelecimento e para o beneficiário.</td>
<td><code>Views/<wbr>Shared/<wbr>_Comprovante.cshtml</code><br><code>Controllers/<wbr>DoacaoController.cs</code></td>
<td>Comprovante com estabelecimento, data, hora, ID da transação e itens.<br>Abre o comprovante após a confirmação da doação.</td>
<td>Gustavo Henrique Carvalho Ferreira</td>
</tr>
<tr>
<td>RF-31</td>
<td>A aplicação deve possibilitar o compartilhamento ou impressão do comprovante de doação.</td>
<td><code>Views/<wbr>Shared/<wbr>_Comprovante.cshtml</code> (botões)<br><code>wwwroot/<wbr>js/<wbr>carrinho.js</code></td>
<td>Botões de compartilhar e imprimir o comprovante.<br>Chamada de impressão do comprovante.</td>
<td>Emily Alves Costa</td>
</tr>
<tr>
<td>RF-32</td>
<td>A aplicação deve exibir um gráfico de anúncios ativos permitindo filtrar a exibição por período.</td>
<td><code>Controllers/<wbr>InsightsController.cs</code><br><code>Views/<wbr>Insights/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>insights.js</code></td>
<td>Calcula os anúncios ativos por período.<br>Gráfico e seletor de período.<br>Atualização do gráfico.</td>
<td>Kaique Gabriel da Silva Paiva</td>
</tr>
</tbody>
</table>

## Requisitos não funcionais

<table width="100%">
<thead>
<tr>
<th width="10%">ID</th>
<th width="30%">Descrição do requisito</th>
<th width="30%">Artefatos produzidos</th>
<th width="30%">Como foi atendido</th>
</tr>
</thead>
<tbody>
<tr>
<td>RNF-01</td>
<td>A aplicação deverá ser desenvolvida utilizando a linguagem C#.</td>
<td><code>Controllers/</code><br><code>Models/</code><br><code>Services/</code><br><code>Classes/</code><br><code>Program.cs</code></td>
<td>Aplicação foi desenvolvida majoritariamente usando C# .Net 10 e ASP.NET Core MVC</td>
</tr>
<tr>
<td>RNF-02</td>
<td>A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais.</td>
<td><code>wwwroot/<wbr>css/<wbr>paisagem.css</code><br><code>wwwroot/<wbr>css/<wbr>menu-retrato.css</code><br><code>wwwroot/<wbr>css/<wbr>painel-retrato.css</code><br><code>wwwroot/<wbr>css/<wbr>painel-tela.css</code><br><code>wwwroot/<wbr>js/<wbr>menu-retrato.js</code><br><code>wwwroot/<wbr>js/<wbr>painel-retrato.js</code></td>
<td>Arquivos de estilos foram criados com medidas dinâmicas e seção @media separada para o layout mobile.</td>
</tr>
<tr>
<td>RNF-03</td>
<td>As senhas dos usuários devem ser armazenadas de forma segura no banco de dados, utilizando algoritmo de hash adequado, sendo proibido o armazenamento em texto puro.</td>
<td><code>Controllers/<wbr>ContaController.cs</code> (BCrypt)<br><code>Controllers/<wbr>BeneficiariosController.cs</code> (BCrypt)<br><code>Controllers/<wbr>EstabelecimentosController.cs</code> (BCrypt)<br><code>Controllers/<wbr>PerfilController.cs</code> (BCrypt)<br><code>Controllers/<wbr>CodigoMestreController.cs</code> (BCrypt)<br><code>Classes/<wbr>MigracaoSeguranca.cs</code><br><code>Migrations/<wbr>20261108014749_Hash-Senha-Confirmada.cs</code></td>
<td>Todas as senhas de usuários (beneficiários e estabelecimentos) passam por um hash da extensão BCrypt antes de serem armazenadas no banco de dados.</td>
</tr>
<tr>
<td>RNF-04</td>
<td>A aplicação deve restringir o acesso aos dados pessoais aos usuários autorizados e garantir o anonimato da identidade do beneficiário no momento da avaliação perante o estabelecimento comercial.</td>
<td><code>Controllers/</code> (<code>[Authorize(Roles = ...)]</code> nos controllers restritos)<br><code>Views/<wbr>AccessDenied.cshtml</code><br><code>Classes/<wbr>Criptografia.cs</code><br><code>Migrations/<wbr>20261108173419_CriptografiaDados.cs</code></td>
<td>Telas são restritas por tipo de conta e por login e dados sensíveis também passam por criptografia</td>
</tr>
<tr>
<td>RNF-05</td>
<td>A aplicação deverá utilizar banco de dados relacional para persistência de todas as informações do sistema.</td>
<td><code>Models/<wbr>AppDbContext.cs</code><br><code>Migrations/</code></td>
<td>O banco de dados da aplicação foi desenvolvida com SQL Server, usando o Entity Framework Core para integrar com o código.</td>
</tr>
<tr>
<td>RNF-06</td>
<td>A interface da aplicação deve manter níveis adequados de contraste e legibilidade em todas as telas, contemplando tanto o tema claro quanto o tema escuro.</td>
<td><code>wwwroot/<wbr>css/<wbr>site.css</code><br><code>wwwroot/<wbr>css/<wbr>Fontes.css</code><br><code>wwwroot/<wbr>js/<wbr>site.js</code><br><code>wwwroot/<wbr>js/<wbr>tema-barra.js</code><br><code>Views/<wbr>Shared/<wbr>_LayoutPainel.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>*.css</code></td>
<td>Todas as cores e fontes são definidas em arquivos css, assim como as cores alternativas no modo escuro. Elas seguem o padrão de legibilidade e bom contraste.</td>
</tr>
<tr>
<td>RNF-07</td>
<td>A aplicação deve notificar o usuário de forma visual e textual sobre os estados das operações processadas (sucesso, erro, carregamento, expiração e indisponibilidade).</td>
<td><code>Program.cs</code> (Notyf)<br><code>wwwroot/<wbr>js/<wbr>carrinho.js</code> (<code>pzAvisoSucesso</code>)<br><code>wwwroot/<wbr>js/<wbr>tema-barra.js</code> (<code>pzToast</code>)<br><code>wwwroot/<wbr>css/<wbr>popups.css</code><br><code>wwwroot/<wbr>js/<wbr>confirmar-limpar.js</code><br><code>wwwroot/<wbr>offline.html</code><br><code>wwwroot/<wbr>service-worker.js</code></td>
<td>Ações no sistema geram respostas visuais no formato de popup ou como alerta em formulários.</td>
</tr>
<tr>
<td>RNF-08</td>
<td>A aplicação deve gerar relatórios para o estabelecimento comercial em formato PDF</td>
<td><code>Controllers/<wbr>InsightsController.cs</code> (<code>GerarRelatorio</code>)<br><code>Views/<wbr>Insights/<wbr>Index.cshtml</code> (botão Exportar)</td>
<td>A aplicação permite que o estabelecimento imprima como PDF os relatórios do gráfico de doações.</td>
</tr>
</tbody>
</table>

## Funcionalidades extras

Funcionalidades propostas e implementadas além do escopo inicial da especificação, ou que alteraram requisitos existentes e não estão descritas nos requisitos funcionais acima.

<table width="100%">
<thead>
<tr>
<th width="8%">ID</th>
<th width="18%">Funcionalidade</th>
<th width="10%">Requisito de referência</th>
<th width="28%">Artefatos produzidos</th>
<th width="36%">O que foi feito em cada artefato</th>
</tr>
</thead>
<tbody>
<tr>
<td>FE-01</td>
<td>Tela de introdução (tour) ao abrir a aplicação e acesso pela logo</td>
<td>RF-23 / RF-24</td>
<td><code>Views/<wbr>Shared/<wbr>_Introducao.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>introducao.js</code><br><code>wwwroot/<wbr>js/<wbr>tour.js</code><br><code>wwwroot/<wbr>css/<wbr>introducao.css</code></td>
<td>Tela de boas-vindas.<br>Controle de exibição da introdução e reabertura pela logo.<br>Passos guiados do tour.<br>Estilos da introdução.</td>
</tr>
<tr>
<td>FE-02</td>
<td>Aviso de cookies e aba institucional (Política de Privacidade, LGPD e contato)</td>
<td>-</td>
<td><code>Views/<wbr>Shared/<wbr>_CookieConsentPartial.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_Privacidade.cshtml</code><br><code>Views/<wbr>Home/<wbr>Privacy.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>aviso-dados.js</code><br><code>wwwroot/<wbr>css/<wbr>aviso-dados.css</code></td>
<td>Banner de consentimento de cookies.<br>Conteúdo da política de privacidade e LGPD.<br>Página de privacidade.<br>Exibição e aceite do aviso.<br>Estilos do aviso.</td>
</tr>
<tr>
<td>FE-03</td>
<td>Agrupamento de doações por transação efetivada</td>
<td>RF-28</td>
<td><code>Controllers/<wbr>CarrinhoController.cs</code><br><code>Views/<wbr>Carrinho/<wbr>_DoacaoDetalhe.cshtml</code></td>
<td>Agrupamento dos itens por doação efetivada.<br>Exibição de cada bloco de transação.</td>
</tr>
<tr>
<td>FE-04</td>
<td>Comentários em avaliações (editar, responder e reagir com "Gostei")</td>
<td>RF-18 / RF-19</td>
<td><code>Controllers/<wbr>AvaliacoesController.cs</code><br><code>Models/<wbr>ReacaoAvaliacao.cs</code><br><code>Views/<wbr>Avaliacoes/<wbr>_Quadro.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>avaliacoes.js</code></td>
<td>Responder, excluir resposta e reagir a avaliações.<br>Registro das reações.<br>Interface de respostas e reações.<br>Comportamento no navegador.</td>
</tr>
<tr>
<td>FE-05</td>
<td>Denúncias e penalidades (exclusão automática, suspensão de 7 dias e banimento)</td>
<td>-</td>
<td><code>Controllers/<wbr>DenunciasController.cs</code><br><code>Services/<wbr>ExclusaoAutomaticaService.cs</code><br><code>Models/<wbr>DenunciaComentario.cs</code><br><code>Models/<wbr>DenunciaEstabelecimento.cs</code><br><code>Models/<wbr>ComentarioRemovido.cs</code></td>
<td>Denunciar, retirar denúncia e listar as denúncias do usuário.<br>Serviço em segundo plano que aplica as penalidades por acúmulo de denúncias.<br>Registro de denúncias de comentários.<br>Registro de denúncias de estabelecimentos.<br>Registro dos comentários removidos.</td>
</tr>
<tr>
<td>FE-06</td>
<td>Filtros de avaliações (respondidas/não respondidas e por nota)</td>
<td>RF-19</td>
<td><code>Controllers/<wbr>AvaliacoesController.cs</code><br><code>Models/<wbr>QuadroAvaliacoes.cs</code><br><code>Views/<wbr>Avaliacoes/<wbr>_Quadro.cshtml</code></td>
<td>Filtragem das avaliações.<br>Modelo do quadro filtrado.<br>Controles de filtro no quadro.</td>
</tr>
<tr>
<td>FE-07</td>
<td>Sub-abas de Insights (Doações, Anúncios, Acessos e Avaliações) com período padrão configurável</td>
<td>RF-04 / RF-17</td>
<td><code>Controllers/<wbr>InsightsController.cs</code><br><code>Views/<wbr>Insights/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>insights.js</code><br><code>wwwroot/<wbr>css/<wbr>insights.css</code></td>
<td>Dados de cada sub-aba e período (24h, 7d, 1m, 1a).<br>Sub-abas e seletor de período.<br>Troca de aba e atualização dos gráficos.<br>Estilos das sub-abas.</td>
</tr>
<tr>
<td>FE-08</td>
<td>Layout "Meus Anúncios" alternável entre Perfil e Lista</td>
<td>-</td>
<td><code>Views/<wbr>Anuncios/<wbr>Index.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_PainelAnuncio.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>anuncio.css</code></td>
<td>Tela Meus Anúncios, com a alternância entre Perfil e Lista.<br>Painel de gerenciamento de cada anúncio.<br>Estilos das duas visualizações.</td>
</tr>
<tr>
<td>FE-09</td>
<td>Notas com sub-notas e criptografia de dados sensíveis</td>
<td>RF-27 / RNF-03</td>
<td><code>Controllers/<wbr>NotasController.cs</code><br><code>Classes/<wbr>Criptografia.cs</code><br><code>Classes/<wbr>MigracaoSeguranca.cs</code><br><code>Migrations/<wbr>20261108173419_CriptografiaDados.cs</code><br><code>Migrations/<wbr>20261108014749_Hash-Senha-Confirmada.cs</code></td>
<td>Salvamento e listagem das notas.<br>Criptografia e descriptografia dos dados.<br>Migração dos dados já existentes para a versão protegida.<br>Alteração do banco para dados criptografados.<br>Alteração do banco para senha em hash.</td>
</tr>
<tr>
<td>FE-10</td>
<td>Geolocalização dinâmica (navegador e preenchimento manual de latitude e longitude)</td>
<td>RF-29</td>
<td><code>Controllers/<wbr>HomeController.cs</code><br><code>wwwroot/<wbr>js/<wbr>home.js</code><br><code>Views/<wbr>Estabelecimentos/<wbr>Create.cshtml</code><br><code>Views/<wbr>Estabelecimentos/<wbr>Ajustes.cshtml</code></td>
<td>Recebe a posição e ordena os anúncios por distância.<br>Obtém a localização pelo navegador.<br>Campos de latitude e longitude no cadastro.<br>Campos de latitude e longitude nos ajustes.</td>
</tr>
<tr>
<td>FE-11</td>
<td>Confirmação de senha para editar dados do perfil</td>
<td>-</td>
<td><code>Controllers/<wbr>PerfilController.cs</code><br><code>Controllers/<wbr>EstabelecimentosController.cs</code><br><code>Views/<wbr>Perfil/<wbr>_FormPerfil.cshtml</code></td>
<td>Exige a senha atual para salvar alterações do beneficiário.<br>Exige a senha atual para salvar alterações do estabelecimento.<br>Campo de senha atual no formulário.</td>
</tr>
<tr>
<td>FE-12</td>
<td>Configurações avançadas de menu (fixo/flutuante, esquerda/direita e quadro de notas)</td>
<td>RF-26</td>
<td><code>Views/<wbr>Shared/<wbr>_Menu.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_LayoutPainel.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>menu.js</code><br><code>wwwroot/<wbr>js/<wbr>menu-ajustes.js</code><br><code>wwwroot/<wbr>js/<wbr>menu-retrato.js</code><br><code>wwwroot/<wbr>css/<wbr>menu.css</code><br><code>wwwroot/<wbr>css/<wbr>paisagem.css</code></td>
<td>Menu principal da aplicação.<br>Layout do painel (dashboard) com menu lateral e abas.<br>Comportamento do menu.<br>Opções de menu na tela de ajustes.<br>Comportamento do menu no modo retrato.<br>Estilos do menu.<br>Estilos do modo paisagem.</td>
</tr>
<tr>
<td>FE-13</td>
<td>Resumos automáticos (diário, semanal, mensal e anual) em notificações</td>
<td>-</td>
<td><code>Services/<wbr>ResumoInsightsService.cs</code></td>
<td>Serviço em segundo plano que gera os balanços e os envia como notificações.</td>
</tr>
<tr>
<td>FE-14</td>
<td>Instalação multiplataforma (PWA e executável para Windows)</td>
<td>-</td>
<td><code>wwwroot/<wbr>manifest.json</code><br><code>wwwroot/<wbr>service-worker.js</code><br><code>wwwroot/<wbr>offline.html</code><br><code>wwwroot/<wbr>js/<wbr>instalar.js</code><br><code>wwwroot/<wbr>downloads/<wbr>PagueZero.exe</code></td>
<td>Dados do aplicativo instalável (nome, ícones).<br>Cache e funcionamento como aplicativo.<br>Página exibida sem conexão.<br>Botões de instalação.<br>Executável para download no Windows.</td>
</tr>
<tr>
<td>FE-15</td>
<td>Pesquisa global em todas as abas (modo paisagem)</td>
<td>-</td>
<td><code>Views/<wbr>Shared/<wbr>_LayoutPainel.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>painel.js</code></td>
<td>Campo "Buscar em todas as abas" no cabeçalho do painel.<br>Comportamento do painel e da pesquisa.</td>
</tr>
<tr>
<td>FE-16</td>
<td>Hospedagem e integração com o Microsoft Azure</td>
<td>-</td>
<td><code>Dockerfile</code><br><code>Program.cs</code><br><code>appsettings.json</code></td>
<td>Imagem de execução da aplicação.<br>Configuração do sistema (banco, autenticação, serviços e execução das migrações).<br>Configurações de ambiente.</td>
</tr>
<tr>
<td>FE-17</td>
<td>Alertas em pop-ups visuais para notificações e ações críticas</td>
<td>RNF-07</td>
<td><code>Program.cs</code> (Notyf)<br><code>wwwroot/<wbr>css/<wbr>popups.css</code><br><code>wwwroot/<wbr>js/<wbr>confirmar-limpar.js</code></td>
<td>Configuração das mensagens flutuantes.<br>Estilos dos pop-ups.<br>Confirmação antes de ações críticas.</td>
</tr>
<tr>
<td>FE-18</td>
<td>Ações rápidas externas (endereço abre o Google Maps e telefone abre o discador)</td>
<td>-</td>
<td><code>Views/<wbr>Estabelecimentos/<wbr>Perfil.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_PerfilEmbutido.cshtml</code></td>
<td>Endereço e telefone clicáveis na página da loja.<br>Endereço e telefone clicáveis no perfil embutido no anúncio.</td>
</tr>
<tr>
<td>FE-19</td>
<td>Foto de perfil para beneficiários</td>
<td>RF-01</td>
<td><code>Models/<wbr>Beneficiario.cs</code><br><code>Controllers/<wbr>PerfilController.cs</code><br><code>Views/<wbr>Perfil/<wbr>_FormPerfil.cshtml</code></td>
<td>Campos da imagem de perfil.<br>Envio da imagem.<br>Seleção da foto no formulário.</td>
</tr>
<tr>
<td>FE-20</td>
<td>Login e cadastro com Google</td>
<td>RF-01 / RF-02 / RF-03</td>
<td><code>Program.cs</code><br><code>Controllers/<wbr>ContaController.cs</code><br><code>Classes/<wbr>Sessao.cs</code><br><code>Views/<wbr>Conta/<wbr>CompletarCadastro.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_BotaoGoogle.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_PainelAcesso.cshtml</code></td>
<td>Configuração da autenticação Google e do cookie temporário.<br>Entrada, retorno e conclusão do cadastro com Google.<br>Criação da sessão de login.<br>Tela para completar os dados que o Google não fornece.<br>Botão "Entrar/Cadastrar com o Google".<br>Painel de acesso com o botão.</td>
</tr>
<tr>
<td>FE-21</td>
<td>Login automático após o cadastro</td>
<td>RF-03</td>
<td><code>Controllers/<wbr>BeneficiariosController.cs</code><br><code>Controllers/<wbr>EstabelecimentosController.cs</code><br><code>Classes/<wbr>Sessao.cs</code></td>
<td>Entra na conta do beneficiário logo após criá-la.<br>Entra na conta do estabelecimento logo após criá-la.<br>Criação reutilizável da sessão.</td>
</tr>
<tr>
<td>FE-22</td>
<td>Inativar anúncio e aba Inativos</td>
<td>RF-05</td>
<td><code>Controllers/<wbr>AnunciosController.cs</code><br><code>Models/<wbr>Anuncio.cs</code><br><code>Views/<wbr>Anuncios/<wbr>Index.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_AnuncioExpandido.cshtml</code></td>
<td>Ações Inativar e Reativar.<br>Novos status Inativo e Suspenso.<br>Aba Inativos e lista de anúncios suspensos.<br>Botão Inativar no anúncio.</td>
</tr>
<tr>
<td>FE-23</td>
<td>Carrinho para visitantes (pedido de login)</td>
<td>RF-09</td>
<td><code>wwwroot/<wbr>js/<wbr>carrinho.js</code><br><code>Views/<wbr>Shared/<wbr>_CardAnuncio.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_CardDestaque.cshtml</code><br><code>Views/<wbr>Anuncios/<wbr>_PainelAnuncio.cshtml</code></td>
<td>Abre o login com aviso ao tentar adicionar sem estar logado.<br>Botões "+" visíveis para visitantes.<br>Botão "Adicionar" visível para visitantes.</td>
</tr>
<tr>
<td>FE-24</td>
<td>Denúncia de anúncios e suspensão automática</td>
<td>-</td>
<td><code>Controllers/<wbr>DenunciasController.cs</code> (<code>DenunciarAnuncio</code>)<br><code>Models/<wbr>DenunciaAnuncio.cs</code><br><code>Views/<wbr>Anuncios/<wbr>_PainelAnuncio.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>denuncias.js</code><br><code>wwwroot/<wbr>css/<wbr>denuncias.css</code></td>
<td>Registra a denúncia, notifica o estabelecimento e suspende o anúncio ao atingir o limite em 7 dias.<br>Registro das denúncias de anúncio.<br>Botão de denúncia ao lado do X.<br>Pop-up de motivos e envio.<br>Estilos do botão e do termo.</td>
</tr>
<tr>
<td>FE-25</td>
<td>Denúncia de estabelecimento com motivos, suspensão e banimento</td>
<td>-</td>
<td><code>Controllers/<wbr>DenunciasController.cs</code> (<code>DenunciarEstabelecimento</code>)<br><code>Models/<wbr>DenunciaEstabelecimento.cs</code><br><code>wwwroot/<wbr>js/<wbr>denuncias.js</code></td>
<td>Aplica limites por motivo em 7 dias, suspensão de 7 dias e banimento com 3 suspensões.<br>Campo dos motivos da denúncia.<br>Pop-up de motivos da loja.</td>
</tr>
<tr>
<td>FE-26</td>
<td>Termo de adesão versionado</td>
<td>-</td>
<td><code>Controllers/<wbr>TermoController.cs</code><br><code>Classes/<wbr>TermoAdesao.cs</code><br><code>Views/<wbr>Shared/<wbr>_TermoAdesao.cshtml</code><br><code>wwwroot/<wbr>termos/<wbr>termo-adesao.html</code><br><code>wwwroot/<wbr>js/<wbr>termo.js</code><br><code>Models/<wbr>Estabelecimento.cs</code></td>
<td>Registra o aceite, gera a notificação e permite baixar o termo.<br>Versão e data da última atualização do termo.<br>Pop-up do termo exibido antes do tour.<br>Texto do termo, em arquivo separado.<br>Aceite do termo e início do tour.<br>Versão aceita e data do aceite.</td>
</tr>
<tr>
<td>FE-27</td>
<td>Ajustes de interface (introdução ondulada, menu compacto, "un." adaptativo)</td>
<td>RF-06 / RF-23</td>
<td><code>wwwroot/<wbr>css/<wbr>visual.css</code><br><code>Views/<wbr>Shared/<wbr>_Introducao.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>painel-retrato.js</code></td>
<td>Estilos dos ajustes visuais.<br>Divisória ondulada em paisagem.<br>Busca nos anúncios inativos em retrato.</td>
</tr>
<tr>
<td>FE-28</td>
<td>Código mestre para excluir estabelecimento</td>
<td>RF-02</td>
<td><code>Controllers/<wbr>CodigoMestreController.cs</code><br><code>Models/<wbr>Estabelecimento.cs</code><br><code>Views/<wbr>Shared/<wbr>_TermoAdesao.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>codigo-mestre.js</code><br><code>wwwroot/<wbr>js/<wbr>termo.js</code><br><code>wwwroot/<wbr>css/<wbr>denuncias.css</code><br><code>Controllers/<wbr>EstabelecimentosController.cs</code> (<code>DeleteConfirmed</code>)<br><code>Views/<wbr>Estabelecimentos/<wbr>Ajustes.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>ajustes.js</code></td>
<td>Dispensa o código, gera o código de 12 caracteres (guardado em hash) e confirma a ativação com notificação.<br>Campos que indicam se o código foi definido e seu hash.<br>Pop-up Código mestre exibido antes do termo e do tour.<br>Código parcialmente oculto, com Copiar, Mostrar tudo e Próximo liberado só após uma das duas.<br>Ordem dos pop-ups: código mestre, termo e tour.<br>Estilos do pop-up e do código.<br>Exige o código, além da senha atual, ao excluir a conta.<br>Botão e formulário de exclusão com o campo do código.<br>Segundo pop-up pedindo o código na exclusão.</td>
</tr>
<tr>
<td>FE-29</td>
<td>Termos de uso públicos e links legais</td>
<td>-</td>
<td><code>Controllers/<wbr>HomeController.cs</code> (<code>Termos</code>)<br><code>Views/<wbr>Home/<wbr>Termos.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_Acesso.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_PainelPerfil.cshtml</code><br><code>wwwroot/<wbr>css/<wbr>menu.css</code></td>
<td>Rota pública dos Termos de uso.<br>Página com o Termo de Adesão e a data da última atualização.<br>Links "Termos de uso" e "Privacidade" na tela de login.<br>Links no rodapé do painel de perfil.<br>Estilos dos links legais.</td>
</tr>
<tr>
<td>FE-30</td>
<td>Ajustes de interface (ícones de Notificações e Termo de uso, botão de Notas e popup de cadastro em paisagem)</td>
<td>RF-26</td>
<td><code>Views/<wbr>Estabelecimentos/<wbr>Ajustes.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_LayoutPainel.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>tema-barra.js</code><br><code>Views/<wbr>Shared/<wbr>_PainelAcesso.cshtml</code></td>
<td>Ícone de "Termo de uso" nos Ajustes.<br>Ícone de sino na aba Notificações do menu.<br>Botão de Notas do menu em paisagem.<br>Estilos do botão de Notas.<br>Popup de criar conta compactado em paisagem.</td>
</tr>
<tr>
<td>FE-31</td>
<td>Exclusão automática por inatividade (1 ano, 3 ou 6 meses)</td>
<td>-</td>
<td><code>Models/<wbr>Inatividade.cs</code><br><code>Classes/<wbr>RegistroAtividade.cs</code><br><code>Services/<wbr>InatividadeService.cs</code><br><code>Controllers/<wbr>InatividadeController.cs</code><br><code>Views/<wbr>Shared/<wbr>_AvisoInatividade.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>aviso-inatividade.js</code><br><code>Models/<wbr>AppDbContext.cs</code><br><code>Program.cs</code><br><code>Views/<wbr>Shared/<wbr>_Layout.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_TermoAdesao.cshtml</code><br><code>Views/<wbr>Shared/<wbr>_Privacidade.cshtml</code></td>
<td>Entidade com a última atividade, o prazo em meses e o aviso visto.<br>Registra o último acesso de cada usuário logado.<br>Serviço em segundo plano que exclui perfis inativos com todos os dados.<br>Salva o aviso visto e o prazo escolhido pelo estabelecimento, com notificação.<br>Pop-up de aviso exibido antes dos demais pop-ups.<br>Envio da confirmação do aviso.<br>Tabela de inatividades.<br>Registro do serviço e do registro de atividade.<br>Aviso exibido no layout do beneficiário.<br>Aviso exibido no painel do estabelecimento.<br>Texto sobre inatividade e escolha do prazo em Ajustes &gt; Privacidade.</td>
</tr>
<tr>
<td>FE-32</td>
<td>Gráfico de acessos ao perfil do estabelecimento</td>
<td>RF-17</td>
<td><code>Models/<wbr>VisitaPerfil.cs</code><br><code>Controllers/<wbr>InsightsController.cs</code><br><code>Views/<wbr>Insights/<wbr>Index.cshtml</code><br><code>wwwroot/<wbr>js/<wbr>insights.js</code></td>
<td>Registro de cada acesso ao perfil do estabelecimento.<br>Calcula os acessos por período.<br>Gráfico na sub-aba Acessos, no mesmo formato dos gráficos de cadastros.<br>Desenho e atualização do gráfico.</td>
</tr>
<tr>
<td>FE-33</td>
<td>Limpeza automática de históricos (30 dias, 90 dias ou nunca)</td>
<td>RF-13 / RF-14</td>
<td><code>Controllers/<wbr>HistoricosController.cs</code><br><code>Controllers/<wbr>NotificacoesController.cs</code> (<code>SalvarPrazo</code>)</td>
<td>Salva o prazo e apaga anúncios vencidos ou cancelados antigos.<br>Salva o prazo e apaga notificações antigas.</td>
</tr>
</tbody>
</table>

## Arquivos de base e compartilhados

Arquivos que sustentam toda a aplicação e são usados por vários requisitos.

| Artefato | O que faz |
|----------|-----------|
| `Program.cs` | Ponto de entrada: configura banco SQL Server, autenticação por cookie, criptografia, notificações em pop-up, serviços em segundo plano e roteamento. |
| `Models/AppDbContext.cs` | Contexto do Entity Framework: define as tabelas e os relacionamentos do banco. |
| `Migrations/` | Histórico das alterações do banco de dados, aplicadas automaticamente ao iniciar a aplicação. |
| `Views/Shared/_Layout.cshtml` | Layout base das páginas públicas (login, cadastro, privacidade). |
| `Views/Shared/_LayoutPainel.cshtml` | Layout do painel (dashboard), com cabeçalho, menu lateral, abas e pesquisa. |
| `Views/Shared/_Menu.cshtml` | Menu de navegação principal. |
| `Views/Shared/_Acesso.cshtml` e `_PainelAcesso.cshtml` | Painel de acesso (entrar e cadastrar) exibido no cabeçalho. |
| `Views/Shared/_PainelPerfil.cshtml` | Painel de perfil aberto pelo cabeçalho. |
| `wwwroot/css/site.css` e `wwwroot/js/site.js` | Estilos e scripts globais usados em toda a aplicação. |
| `Dockerfile` | Receita de empacotamento da aplicação para execução em contêiner. |

# Instruções de acesso

**Link da aplicação:** https://paguezero.azurewebsites.net

**Usuários de teste**

| Perfil | Usuário (login) | Senha |
|--------|-----------------|-------|
| Estabelecimento (Supermercados Brasil) | doacao@supermercadosbrasil.com | abc.1234 |
| Estabelecimento (Farmácia Mineira) | doacao@farmaciamineira.com | abc.1234 |
| Beneficiário (Usuário Teste) | usuarioteste ou teste@usuario.com | 1234 |
