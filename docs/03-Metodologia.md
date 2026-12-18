# Metodologia


A metodologia adotada neste projeto baseia-se em princípios ágeis, focando em entregas contínuas e na organização estruturada das tarefas. Utilizamos práticas de gestão à vista através de quadros Kanban, Google Documentos, controle de versão rigoroso para o desenvolvimento colaborativo e tags no Visual Studio para a marcação de ponto de retorno do código. O ambiente de trabalho é totalmente remoto via Teams e integrado por meio de plataformas digitais de comunicação, versionamento de código e prototipagem.

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o
[Git](https://git-scm.com/), sendo que o [Github](https://github.com)
foi utilizado para hospedagem do repositório.

O projeto segue a seguinte convenção para o nome de branches:

- `main`: versão testada e validada do software.
- `dev(nome)`: cada desenvolvedor tem sua branch individual para trabalhar na aplicação.

**Configuração e Fluxo de Trabalho (Workflow):**
A configuração do projeto no GitHub foi realizada a partir da criação de um repositório central. O fluxo de trabalho colaborativo baseia-se em ramificações (*branches*). Toda nova funcionalidade, correção ou documentação é iniciada a partir da branch `dev`do membro responsável. Os *commits* seguem um padrão descritivo para facilitar o rastreio das alterações (ex: "Adicionamento de botões").
O processo de *merge* (integração) para a branch `main` ocorre apenas após a validação do grupo (Code Review informal e verificação dos requisitos). 

## Gerenciamento de Projeto

### Divisão de Papéis

A equipe está organizada de forma multidisciplinar, dividindo as responsabilidades para cobrir todas as frentes (Documentação, Design, Dados, Front-end e Back-end). A divisão de papéis é a seguinte:

* **Emily Alves Costa:** Responsável por supervisionar e organizar a documentação do projeto, incluindo vídeos. Desenvolvedora e documentadora. 
* **Gustavo Henrique Carvalho Ferreira:** Responsável pela definição da lógica de negócio (Product Owner) e pelo desenvolvimento da proposta de solução. Desenvolvedor, documentador, designer de interface e coordenador da equipe durante o processo. 
* **Kaique Gabriel da Silva Paiva:** Responsável pela criação do modelo inicial da base de dados. Desenvolvedor, documentador, arquiteto de dados.
* **Kaique Silveira Sampaio:** Responsável por coordenar a implementação da proposta de solução e auxiliar com experiência técnica. Desenvolvedor, documentador e arquiteto de dados.
* **Kauan de Sousa Vilaça:** Responsável por coordenar a implementação da proposta de solução e projetar a experiência de usuário na aplicação. Desenvolvedor, documentador, designer ux.
* **Luiz Miguel de Lira Sá:** Responsável pela administração das atividades e prazos de entrega (Scrum master). Desenvolvedor, documentador e arquiteto de dados.

*(Nota: Como a metodologia ágil promove colaboração, todos os membros também atuam de forma cruzada em discussões gerais de codificação e escrita da documentação de contexto).*

### Processo

O grupo adotou práticas ágeis inspiradas no Scrum e organizadas através do **Kanban**, utilizando o **GitHub Projects** para o acompanhamento do andamento, a execução das tarefas e o status de desenvolvimento da solução.

O fluxo de trabalho foi estruturado em um quadro (board) com as seguintes colunas:
- **Backlog:** Coleção das etapas do processo, definidas previamente pela coordenação do curso (ex: Etapas 1 a 5). Reúne os macro-entregáveis que serão desenvolvidos ao longo do semestre.
- **Backlog da Sprint:** Enfoca a etapa de desenvolvimento em que a equipe está trabalhando atualmente (ex: Etapa 2).
- **A fazer:** Atividades específicas e priorizadas da etapa atual que estão prontas para serem iniciadas (ex: a escrita de Planos de Testes e Documentação da Metodologia).
- **Em progresso:** Atividades que os membros da equipe já assumiram e estão desenvolvendo no momento (ex: modelagem de Diagrama de Fluxo).
- **Pronto para validação:** Atividades que já foram desenvolvidas pelos seus responsáveis e estão prontas para serem avaliadas e validadas pelo resto da equipe (ex: Diagrama de classes, diagrama de fluxo). 
- **Pronto:** Atividades totalmente concluídas, validadas pela equipe e prontas para entrega (ex: Wireframes Interativos, Diagramas UML e Projeto da Base de Dados).

A equipe realiza reuniões de alinhamento semanalmente (ou com maior frequência, caso necessário) para discutir o progresso das tarefas no quadro, revisar diagramas e apontar possíveis impedimentos.

### Ferramentas

**Relação de ferramentas utilizadas:**
* **Editor de Código - Microsoft Visual Studio:** Escolhido por possuir as dependências necessárias para implementação do padrão MVC e a impedância dos dados utilizando o entity framework core (ORM)
* **Ferramentas de Comunicação - Teams e WhatsApp:** Utilizados para reuniões de alinhamento por áudio/vídeo, compartilhamento de tela para *pair programming* e decisões rápidas no dia a dia.
* **Desenho de Tela e Prototipagem - Figma:** Utilizado por permitir trabalho colaborativo simultâneo e em nuvem. Foi essencial para a construção do protótipo interativo de alta fidelidade.
* **Diagramação e Arquitetura - Lucidchart / Draw.io:** Escolhidos pela facilidade técnica na elaboração dos Diagramas de Fluxo, Diagrama de Classes UML e Modelo Entidade-Relacionamento (MER).
* **Gestão do Projeto - GitHub Projects:** Utilizado para concentrar o código (repositório) e a gestão das tarefas (Issues e Quadro Kanban) em uma única plataforma unificada, garantindo a rastreabilidade das entregas.
* **Banco de dados SQL Server:** Para definição e visualização das tabelas foi utilizado o SGBD do SQL Server Management Studio.
* **Serviço de hospedagem do Banco de dados em nuvem: - Azure**Utilizado para armazenar e gerenciar os dados da aplicação, proporcionando um ambiente centralizado, escalável e confiável para a persistência e consulta das informações.
* **Serviço de hospedagem da Aplicação Web:**  Responsável por hospedar e disponibilizar a aplicação web Pague Zero na internet, garantindo uma infraestrutura em nuvem para sua implantação e execução.


