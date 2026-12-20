# Arquitetura da Solução

## Diagrama de Classes

O diagrama de classes é o artefato fundamental que dita a estrutura orientada a objetos do sistema. A construção deste diagrama seguiu um processo iterativo e validado pela equipe:

1. **Análise e Extração:** Inicialmente, extraímos as entidades principais a partir da leitura e interpretação dos Requisitos Funcionais, delegando quais classes, métodos e atributos seriam o núcleo da aplicação.
2. **Modelagem:** Utilizamos o Lucidchart para transpor essas ideias para a notação UML, adicionando atributos e comportamentos complementares visando facilitar o desenvolvimento das regras de negócio.
3. **Validação de Relacionamentos:** Após a primeira versão, fizemos um repasse crítico de todas as classes. Interligamos as entidades e questionamos a necessidade real de cada método/atributo, refinando o modelo para que ficasse enxuto, preciso e livre de ambiguidades.

Abaixo, apresentamos o resultado final desta modelagem:


```mermaid
classDiagram
    class Beneficiario {
        -id : int
        -cpf : string
        -nome : string
        -email : string  
        -senha : string
        -endereco : Endereco
        -telefone : string
        
        +CadastrarBeneficiario() void
        +AlterarBeneficiario() void
        +ExcluirBeneficiario() void
        +VisualizarBeneficiario() void
        +Login() void
        +Logout() void
    }

    class Endereco <<ValueObject>>{
        -Logradouro : string
        -Bairro : string
        -Numero : int 
        -Cidade : string
        -Estado : string 
}

    class Carrinho {
        -id : int
        -codigo : string

        +CriarCarrinho() void
        +ExcluirCarrinho() void
        +VisualizarCarrinho() void
        +AdicionarProduto() void
        +RemoverProduto() void
        +AtualizarCodigo() string
}

    class Estabelecimento {
        -id : int
        -cnpj : string
        -nome: string
        -perfil : PerfilEstabelecimento
        -email : string
        -senha : string
        -endereco : Endereco
        -telefone : string
        -nota : double

        +CadastrarEstabelecimento() void
        +AlterarEstabelecimento() void
        +ExcluirEstabelecimento() void
        +VisualizarEstabelecimento() void
        +Login() void
        +Logout() void
        +ReceberAvaliacao() double
}

    class PerfilEstabelecimento <<enum>> {
        Mercado : string
        Drogaria : string
}

    class Anuncio {
        -id : int
        -nome : string
        -descricao : string
        -status : StatusAnuncio
        -dataVencimento : Date
        -dataCadastro : Date
        -categoria : string
        -quantidade : int
        -limiteRetirada : int 
        -regraRetirada : string
        -imagem : string

        +CadastrarAnuncio() void
        +AlterarAnuncio()void
        +ExcluirAnuncio()void
        +VisualizarAnuncio() void
        +ConferirValidade() Date
        +BaixarEstoque() int
    }

    class StatusAnuncio <<enum>>{
        ATIVO : string
        DOADO : string
        VENCIDO : string
        CANCELADO : string
}

    class Produto {
        -id : int
        -quantidade : int
        -status : StatusProduto
        -dataResgatado : Date

        +CriarProduto() void
        +ExcluirProduto() void
        +VisualizarProduto() void    
        +AlterarProduto() void
        +ConfirmarResgate() void  
}

    class StatusProduto <<enum>>{
        SELECIONADO : string
        REMOVIDO : string
        VENCIDO : string
        RESGATADO : string
}

    class Notificacao {
        -id : string
        -titulo : string
        -texto : string
        -destinatarioBeneficiario? : Beneficiario
        -destinatarioEstabelecimento? : Estabelecimento
        -dataNotificacao : Date
        -visualizada: bool

        +CriarNotificacao() void
        +ExcluirNotificacao() void
        +VisualizarNotificacao() void
        +Notificar() void
    }

    class Avaliacao {
        -id : string
        -texto : string
        -nota : int
        -dataAvaliado : Date

        +CriarAvaliacao() void
        +EditarAvaliacao() void
        +ExcluirAvlaiacao() void
        +VisualizarAvaliacao() void
}    

    Beneficiario "1" *-- "1" Endereco : Compõe
    Beneficiario "1" *-- "1" Carrinho : Compõe
    Estabelecimento "1" *-- "1" Endereco : Compõe
    Estabelecimento "1" *-- "1" PerfilEstabelecimento : Compõe
    Anuncio "1" *-- "1" StatusAnuncio : Compõe
    Produto "1" *-- "1" StatusProduto : Compõe
    Estabelecimento "1" *-- "0..*" Anuncio : Possui/Pertence
    Anuncio "1" .. "0..*" Produto : Referência
    Carrinho "1" -- "0..*" Produto : Possui/Pertence
    Avaliacao "0..*" -- "1" Beneficiario : Escreve
    Avaliacao "0..*" -- "1" Estabelecimento : Recebe
    Avaliacao "0..*" -- "1" Anuncio : Referência
    Beneficiario "1" *-- "0..*" Notificacao : Recebe
    Estabelecimento "1" *-- "0..*" Notificacao : Recebe
```


## Modelo ER (Projeto Conceitual)

O Diagrama ER representa como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa, como guia para a criação do Banco de Dados.

```mermaid

erDiagram
    BENEFICIARIO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--o{ ANUNCIO : possui
    PRODUTO }o..|| ANUNCIO : referência
    BENEFICIARIO ||..o{ CARRINHO : possui
    PRODUTO }o..|| CARRINHO : contém
    BENEFICIARIO ||--o{ NOTIFICACAO : recebe
    ESTABELECIMENTO ||--o{ NOTIFICACAO : recebe
    AVALIACAO }o--|| BENEFICIARIO : escreve
    AVALIACAO }o--|| ESTABELECIMENTO : recebe
    AVALIACAO }o--|| ANUNCIO : referência

    BENEFICIARIO {
        int id PK
        string nome
        string cpf
        string email
        string senha
        string telefone
    }

    ESTABELECIMENTO {
        int id PK
        string cnpj
        string nome
        string perfil
        string email
        string senha
        string telefone
        double nota
}

    ENDERECO {
        int id PK
        string cep
        string logradouro
        string bairro
        string cidade
        string estado
        int numero
    }

    ANUNCIO {
        int id PK
        string nome
        string descricao
        string status
        Date dataVencimento
        Date dataCadastro 
        string categoria
        int quantidade
        int limiteRetirada
        string regraRetirada
        string imagem
    }

    PRODUTO {
        int id PK
        int quantidade
        string status
        Date dataResgatado
        
}

    CARRINHO {
        int id
        int codigo
    }

    NOTIFICACAO {
        string id PK
        string titulo
        string texto
        Date data
        bool visualizada
        
    }

    AVALIACAO {
        int id PK
        string texto
        int nota
        Date dataAvaliado
}
```

## Projeto da Base de Dados (Projeto Lógico)

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificadas no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

```mermaid

erDiagram
    BENEFICIARIO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--|| ENDERECO : possui
    BENEFICIARIO ||--|| CARRINHO : possui
    ESTABELECIMENTO ||--o{ ANUNCIO : anuncia
    PRODUTO }o--|| ANUNCIO : referência
    CARRINHO ||--o{ PRODUTO : contém
    BENEFICIARIO ||--o{ NOTIFICACAO : recebe
    ESTABELECIMENTO ||--o{ NOTIFICACAO : recebe
    BENEFICIARIO ||--o{ AVALIACAO : escreve
    ESTABELECIMENTO ||--o{ AVALIACAO : recebe
    ANUNCIO ||--o{ AVALIACAO : referência

    BENEFICIARIO {
        int id_beneficiario PK
        string nome
        string cpf
        string email
        string senha
        string telefone
        int id_endereco FK
    }

    ESTABELECIMENTO {
        int id_estabelecimento PK
        string cnpj
        string nome
        string perfil
        string email
        string senha
        string telefone
        double nota
        int id_endereco FK
}

    ENDERECO {
        int id_endereco PK
        string cep
        string logradouro
        string bairro
        string cidade
        string estado
        int numero
    }

    ANUNCIO {
        int id_anuncio PK
        string nome
        string descricao
        date data_vencimento
        date data_cadastrado
        string categoria
        int quantidade
        int limite_retirada
        string regraRetirada
        string imagem
        int id_estabelecimento FK
    }

    PRODUTO {
        int id_produto PK
        int quantidade_produto
        string status
        date data_resgatado
        int id_anuncio FK
        int id_carrinho FK
}

    CARRINHO {
        int id_carrinho PK
        string codigo
        int id_beneficiario FK
    }

    NOTIFICACAO {
        int id_notificacao PK
        string titulo
        string texto
        bool visualizada
        int id_beneficiario FK
        int id_estabelecimento FK
    }

    AVALIACAO {
        int id_avaliacao PK
        string texto
        itn nota
        date data_avaliado
        int id_beneficiario FK
        int id_estabelecimento FK
        int id_anuncio FK
}
```


## Lógica da Arquitetura

Os diagramas foram desenvolvidos com o objetivo de definir o funcionamento da lógica de negócio do projeto dentro da aplicação. Cada classe representa um elemento fundamental do sistema, incluindo suas características (atributos) e ações (métodos). 

- A classe Beneficiario acessa os itens doados através de Carrinho, que a compõe em uma relação de um para um: cada beneficiário possui um único carrinho, criado junto com ele. O Carrinho reúne uma coleção de objetos Produto, manipulada pelos métodos AdicionarProduto() e RemoverProduto(), e possui um código único que identifica a retirada no estabelecimento. Esse código pode ser renovado a qualquer momento pelo método AtualizarCodigo().
- Produto não é um item de catálogo, e sim a reserva de uma parte de um Anuncio feita por um beneficiário. Ele faz referência ao Anuncio de origem e guarda a quantidade selecionada, a data de resgate e um status próprio. Dessa forma, um mesmo anúncio pode ser referenciado por vários produtos em carrinhos diferentes, sem que o anúncio deixe de pertencer ao estabelecimento.
- Produtos possuem 4 estados possíveis: selecionado, removido, vencido e resgatado. Todo produto nasce como selecionado ao entrar no carrinho, passa a removido se o beneficiário desistir dele, a vencido se o anúncio de origem expirar antes da retirada, e a resgatado quando o estabelecimento confirma a entrega pelo método ConfirmarResgate(), que também registra a data de resgate.
- Quando um resgate é confirmado, a aplicação dispara BaixarEstoque() no Anuncio correspondente, decrementando sua quantidade disponível de acordo com a quantidade do Produto resgatado. O limiteRetirada e a regraRetirada do anúncio definem quanto cada beneficiário pode retirar e qual documento é exigido (CPF ou CadÚnico, por exemplo).
- Anúncios possuem 4 estados possíveis: ativo, doado, vencido e cancelado. Apenas anúncios ativos, com quantidade disponível e dentro da validade podem ser adicionados a um carrinho. A validade é periodicamente avaliada pelo método ConferirValidade(): caso a data de vencimento tenha passado, o anúncio muda para vencido e os produtos ainda não resgatados que o referenciam passam também para vencido. Quando todo o estoque é retirado, o anúncio passa para doado.
- Cada Estabelecimento possui um perfil fixo (mercado ou drogaria), definido pela enumeração PerfilEstabelecimento, e é dono de seus anúncios: um anúncio só existe vinculado ao estabelecimento que o cadastrou.
- Os tipos de beneficiário ONG e pessoa física foram consolidados em uma única classe Beneficiario, identificada pelo CPF, o que simplifica o cadastro, o login e o carrinho, já que todos os beneficiários seguem o mesmo fluxo.
- Endereco é definido como um objeto de valor (ValueObject) usado para composição tanto de Beneficiario como de Estabelecimento e está totalmente ligado a eles. No banco de dados ele é armazenado em uma tabela própria, referenciada por chave estrangeira (id_endereco) a partir das duas entidades.
- Quando uma notificação é criada ela está ligada a um Beneficiario ou a um Estabelecimento, nunca aos dois, por isso seus dois destinatários são opcionais. Quando um Produto é resgatado, o método Notificar() envia uma notificação tanto ao Estabelecimento quanto ao Beneficiario e permite que o Beneficiario faça uma avaliação.
- Uma Avaliacao é escrita por um Beneficiario, recebida por um Estabelecimento e faz referência ao Anuncio que originou a doação, guardando um texto, uma nota inteira e a data. A cada nova avaliação o Estabelecimento atualiza sua nota média através do método ReceberAvaliacao().

## Tecnologias Utilizadas

### Linguagens
C#, HTML, CSS, Java Script, SQL

### Serviços Web
Lucid Chart, Pinterest, Azure, Google Imagens, IA`s (Gemini e ChatGPT para documentação)

### Frameworks
Bootstrap, ASP.NET Core MVC, Entity Framework Core

### Bibliotecas
Chart.js, Notyf

### Banco de Dados
SQL Server

### Infraestrutura
Docker, Microsoft Azure

### IDEs de Desenvolvimento
Visual Studio

### Ferramentas
VS Code, Figma, Canvas e Google Vids

## Fluxo de Interação e Integração das Tecnologias

A figura abaixo mostra como as tecnologias do projeto se relacionam e por onde passa uma interação do usuário até a resposta voltar para a tela.

```mermaid
flowchart TD
    U["Usuário<br/>Beneficiário ou Estabelecimento"]

    subgraph CLIENTE["Cliente"]
        N["Navegador, PWA ou PagueZero.exe"]
        F["HTML, CSS, JavaScript<br/>Bootstrap e Chart.js"]
        SW["Service Worker<br/>cache e modo offline"]
        GEO["API de Geolocalização<br/>do navegador"]
    end

    subgraph AZURE["Microsoft Azure"]
        subgraph APP["Web App em contêiner Docker"]
            MW["Middleware<br/>autenticação por cookie e roteamento"]
            C["Controllers<br/>regras de negócio em C#"]
            M["Models e Entity Framework Core<br/>AppDbContext"]
            V["Views Razor<br/>geram o HTML da resposta"]
            BG["Serviços em segundo plano<br/>resumos automáticos e penalidades"]
            CR["Criptografia e hash de dados sensíveis"]
        end
        DB[("SQL Server<br/>banco de dados com migrations")]
    end

    U -->|"1. interage com a tela"| N
    N --- F
    N --- SW
    F -.->|"permissão e localização"| GEO
    N -->|"2. requisição HTTPS"| MW
    MW -->|"3. usuário autenticado e rota válida"| C
    C -->|"4. consulta ou grava"| M
    M <-->|"5. comandos SQL"| DB
    C --- CR
    C -->|"6. envia o modelo com os dados"| V
    V -->|"7. HTML, CSS e JS"| N
    N -->|"8. exibe a resposta"| U
    BG -->|"lê e grava notificações"| M
```

### Exemplo: retirada de um produto

O diagrama de sequência acompanha um fluxo completo do sistema, do carrinho do beneficiário até o comprovante da doação.

```mermaid
sequenceDiagram
    actor B as Beneficiário
    participant W as Navegador
    participant S as ASP.NET Core MVC
    participant D as SQL Server
    actor E as Estabelecimento

    B->>W: Adiciona o anúncio ao carrinho
    W->>S: POST /Carrinho/Adicionar
    S->>D: Valida o anúncio e grava o item
    D-->>S: Item registrado
    S-->>W: Painel do carrinho atualizado
    W-->>B: Exibe o carrinho com o código

    B->>E: Apresenta o código do carrinho
    E->>W: Informa o código na aba Doação
    W->>S: POST /Doacao/Confirmar
    S->>D: Marca os itens como retirados e desconta a quantidade do anúncio
    S->>D: Cria as notificações
    D-->>S: Dados gravados
    S-->>W: Comprovante da doação
    W-->>E: Exibe o comprovante
    W-->>B: Notificação e opção de avaliar
```

### Descrição do fluxo

1. **Interface:** o usuário usa a aplicação pelo navegador, instalada como PWA ou pelo executável do Windows. A tela é montada com HTML, CSS, JavaScript e Bootstrap, e os gráficos de Insights usam Chart.js. O Service Worker guarda arquivos em cache e exibe uma página própria quando não há conexão.
2. **Requisição:** cada ação do usuário (clicar, filtrar, enviar um formulário) vira uma requisição HTTPS para a aplicação hospedada no Microsoft Azure, dentro de um contêiner Docker.
3. **Middleware:** a requisição passa primeiro pela autenticação por cookie e pelo roteamento, que verificam se o usuário está logado e direcionam a chamada ao Controller correspondente.
4. **Controller:** concentra as regras de negócio em C#, como validar a quantidade, conferir a validade do anúncio, confirmar a retirada e gerar notificações. Dados sensíveis passam pela criptografia e pelo hash de senha antes de serem gravados.
5. **Banco de dados:** o Controller acessa o SQL Server por meio do Entity Framework Core (`AppDbContext`). A estrutura do banco é versionada por *migrations*, aplicadas automaticamente quando a aplicação inicia.
6. **Resposta:** o Controller envia o resultado à View Razor, que gera o HTML devolvido ao navegador. Em ações assíncronas, como o painel do carrinho e as notificações, o JavaScript atualiza apenas o trecho da tela afetado.
7. **Serviços em segundo plano:** rodam no próprio servidor, sem depender de ação do usuário, e geram os resumos periódicos enviados como notificações e aplicam as penalidades por denúncias.
8. **Integrações externas:** a localização do beneficiário vem da API de geolocalização do navegador, sempre com pedido de permissão. Endereço e telefone do estabelecimento abrem o Google Maps e o discador do aparelho.
