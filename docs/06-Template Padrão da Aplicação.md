<p align="center">
  <img src="img/video.gif" alt="Template Padrão da Aplicação - Pague Zero" width="1600" />
</p>

# Template Padrão da Aplicação

Este documento define a **identidade visual e o layout padrão do Pague Zero**: o que cada cor significa, por que foi escolhida, como as cores se relacionam entre si, como elas se comportam nos modos claro e escuro, qual é a tipografia, o espaçamento e como cada componente é construído. Todas as páginas da aplicação (incluindo o Dashboard do estabelecimento) seguem estas regras.

> **Fonte dos valores.** Os valores deste documento devem estar alinhados à especificação aprovada do projeto e ao protótipo de alta fidelidade (`PagueZero.html`). Em caso de divergência, a equipe deve verificar os requisitos e validar a correção com a orientação da professora antes de atualizar qualquer artefato.

## Sumário

1. [Identidade da marca](#1-identidade-da-marca)
2. [Paleta de cores](#2-paleta-de-cores)
3. [Modo claro e modo escuro](#3-modo-claro-e-modo-escuro)
4. [Personalização individual da cor do menu (Dashboard)](#4-personalização-individual-da-cor-do-menu-dashboard)
5. [Psicologia das cores: o que cada cor faz o usuário sentir](#5-psicologia-das-cores-o-que-cada-cor-faz-o-usuário-sentir)
6. [Teoria das cores aplicada: como as cores se relacionam](#6-teoria-das-cores-aplicada-como-as-cores-se-relacionam)
7. [Proporção de uso das cores](#7-proporção-de-uso-das-cores)
8. [Acessibilidade e contraste](#8-acessibilidade-e-contraste)
9. [Tipografia](#9-tipografia)
10. [Espaçamento, raios, sombras e vidro](#10-espaçamento-raios-sombras-e-vidro)
11. [Layout e responsividade](#11-layout-e-responsividade)
12. [Componentes](#12-componentes)
13. [Telas (protótipos de alta fidelidade)](#13-telas-protótipos-de-alta-fidelidade)
14. [Tokens CSS para implementação](#14-tokens-css-para-implementação)
15. [Referências e links úteis](13-Referências.md)

---

## 1. Identidade da marca

### 1.1 Conceito

O **Pague Zero** é uma plataforma solidária de redistribuição: supermercados e drogarias disponibilizam produtos próximos do vencimento, e pessoas em situação de vulnerabilidade, adicionem ao carrinho e retiram esses itens, sem custo e sem opção de compra. O foco é **reduzir o desperdício**; a assistência social é a consequência direta.

O nome resume a ideia: o produto que perderia o valor comercial chega a quem precisa por **preço zero**. A identidade visual precisa traduzir quatro ideias ao mesmo tempo:

| Pilar | O que significa no produto | Como o visual responde |
| --- | --- | --- |
| **Confiança** | Alimentos e medicamentos exigem segurança, rastreabilidade e validade correta. | Verde como cor de marca, voucher azul como "comprovante", muito espaço em branco e leitura clara. |
| **Acolhimento e dignidade** | Parte do público está em situação de necessidade e não pode sentir que está usando algo "burocrático" ou "de caridade fria". | Cantos arredondados (formato de pílula), vidro translúcido leve, tom amigável e nenhuma cor agressiva fora dos alertas. |
| **Tempo** | A validade é o coração do sistema: quanto mais perto de vencer, mais urgente. | Escala quente (amarelo, laranja, vermelho) reservada só para o prazo. |
| **Simplicidade** | O usuário pode adicionar ao carrinho e retirar com poucos toques, muitas vezes no celular. | Poucas cores por tela, um botão principal por contexto e componentes iguais em todas as páginas. |

### 1.2 Logo e ícone

O ícone do Pague Zero é **animado**: duas setas formam um ciclo (a redistribuição), que se transforma em uma **sacola** (Mercado), depois em uma **cápsula** (Drogaria) e volta às setas, enquanto o **cifrão** gira e some e reaparece (o valor que é zerado). O ciclo completo dura 8 segundos.

<p align="center">
  <img src="img/PagueZero-logo-animado.gif" alt="Ícone animado do Pague Zero" width="380" />
</p>

O ícone aparece em dois tamanhos, sempre com a mesma animação:

- **Grande (220 px)**: telas de login e cadastro.
- **Pequeno (34 px)**: cabeçalho da Home, sempre rodando ao lado do nome da marca.

Existe ainda uma versão estática (círculo com as duas setas, 36 px) usada como reserva.

O nome da marca aparece ao lado do ícone em **Verde Pague Zero** (`#03A057`), com a fonte da aplicação em peso 800. Esse é o verde oficial da interface, **o mesmo do logo**.

| Elemento | Cor | Observação |
| --- | --- | --- |
| Texto "Pague Zero" ao lado do ícone | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` | **Verde oficial da interface** (cor primária). Igual nos dois temas. |
| Círculo do ícone (estático e animado) | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` | Mesmo verde da interface. O ícone animado lê o token `--pz-brand` do tema atual; `#03A057` é o valor de reserva. |
| Símbolos dentro do ícone | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | Setas, sacola, cápsula e cifrão em branco. |

> O produto usa **um único verde** em toda a interface e no logo. Isso evita "quase-verdes" competindo entre si e garante que o símbolo da marca e os botões sejam sempre reconhecidos como a mesma cor.

### 1.3 Princípios de uso da cor

1. **Verde é marca e ação.** Cabeçalho, menu ativo, botões principais, filtro ativo, ícones de confirmação e botões "Postar" e "Doar" quando habilitados. É um só tom (`--pz-brand`).
2. **Cores quentes falam de tempo.** Amarelo, laranja e vermelho aparecem para validade e atenção; fora disso, ficam em silêncio. As exceções são o amarelo e o laranja que identificam as categorias Mercado e Drogaria.
3. **Azul é do voucher.** O azul identifica o comprovante no carrinho e o histórico, e não é usado para mais nada.
4. **Nunca só cor.** Todo alerta traz também texto (por exemplo "Vence em 3 dias"), para quem tem daltonismo.
5. **O verde da marca não muda entre claro e escuro.** Mudam fundo, contêineres, texto, bordas, vidro e algumas tintas (seção 3).
6. **Um tom por cor.** Cada cor da interface tem **um único tom padrão** e, no máximo, **um tom secundário mais escuro** (hover e estado de espera). Não existem variantes extras da mesma cor, nem versões "para o escuro" (ver [seção 2](#2-paleta-de-cores)). Os cinzas ficam fora dessa regra.

---

## 2. Paleta de cores

### Regra de ouro: um tom por cor

Cada cor do produto tem **um tom padrão** e, no máximo, **um tom secundário mais escuro**, usado em hover, estado pressionado e estado de espera. Nada além disso: as cores **não** têm versões claras, versões para o modo escuro nem variantes por tela. As "tintas" de fundo (por exemplo `--pz-green-100`) não são tons novos: são **mistura do tom padrão com o fundo** (branco ou preto) e mudam apenas por serem fundo.

**Os cinzas ficam fora da regra.** Neutros (fundos, superfícies, bordas, textos) mudam por contêiner e por modo claro/escuro (ver [seção 2.6](#26-neutros)) e podem ter quantos tons forem necessários.

| Cor | Tom padrão | Tom secundário (mais escuro) | Papel |
| --- | --- | --- | --- |
| **Verde** | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` | ![#028046](https://img.shields.io/badge/%23028046-028046?style=flat-square) `#028046` | Marca, logo, ação, sucesso. |
| **Azul** | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` | Voucher e Histórico. |
| **Vermelho** | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | ![#A6281D](https://img.shields.io/badge/%23A6281D-A6281D?style=flat-square) `#A6281D` | Perigo, erro, urgência (até 5 dias), notificações. |
| **Amarelo** | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | ![#D9A404](https://img.shields.io/badge/%23D9A404-D9A404?style=flat-square) `#D9A404` | Mercado, estrelas, tarja "longe". |
| **Laranja** | ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` | ![#B85809](https://img.shields.io/badge/%23B85809-B85809?style=flat-square) `#B85809` | Drogaria, tarja "média". |

> **Só estas cinco cores pertencem ao produto.** A cor de destaque do editor do Dashboard é uma escolha livre de cada estabelecimento e **não** faz parte da paleta oficial (ver [seção 4](#4-personalização-individual-da-cor-do-menu-dashboard)).

### 2.1 Cor primária: o verde único

O Pague Zero tem **um único verde**, o **Verde Pague Zero**. Não há uma escala de verdes distintos: o que existe são o próprio verde, seu tom de hover e duas tintas suaves derivadas dele por mistura.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    g7["<b>Verde Pague Zero</b><br/>#03A057<br/>COR PRIMÁRIA"]
    g9["<b>Verde hover</b><br/>#028046<br/>hover e pressionado"]
    g1["<b>Tinta 12%</b><br/>#E1F4EB<br/>fundo suave (claro)"]
    g05["<b>Tinta 6%</b><br/>#F0F9F5<br/>fundo mais suave (claro)"]
    gd1["<b>Tinta 22%</b><br/>#012313<br/>fundo suave (escuro)"]
    gd05["<b>Tinta 12%</b><br/>#00130A<br/>fundo mais suave (escuro)"]
    g7 ~~~ g1
    g9 ~~~ g05
    g1 ~~~ gd1
    g05 ~~~ gd05
    style g7 fill:#03A057,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style g9 fill:#028046,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style g1 fill:#E1F4EB,stroke:#8B949E,stroke-width:1px,color:#16181C
    style g05 fill:#F0F9F5,stroke:#8B949E,stroke-width:1px,color:#16181C
    style gd1 fill:#012313,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style gd05 fill:#00130A,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Token | Cor | Função |
| --- | --- | --- |
| **`--pz-brand`** | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` (RGB 3, 160, 87) | **Cor primária e única.** Marca, logo, cabeçalho, botão primário, filtro ativo, ícones ativos, gráficos, sucesso ("Postar" e "Doar" habilitados). Igual em todos os temas. |
| `--pz-brand-hover` | ![#028046](https://img.shields.io/badge/%23028046-028046?style=flat-square) `#028046` | Tom secundário, mais escuro, para hover e estado pressionado. |
| `--pz-brand-ink` | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | Texto sobre fundo verde. |
| `--pz-green-100` | ![#E1F4EB](https://img.shields.io/badge/%23E1F4EB-E1F4EB?style=flat-square) `#E1F4EB` (claro) / ![#012313](https://img.shields.io/badge/%23012313-012313?style=flat-square) `#012313` (escuro) | Tinta de fundo: 12% de verde sobre branco no claro; 22% de verde sobre preto no escuro. |
| `--pz-green-50` | ![#F0F9F5](https://img.shields.io/badge/%23F0F9F5-F0F9F5?style=flat-square) `#F0F9F5` (claro) / ![#00130A](https://img.shields.io/badge/%2300130A-00130A?style=flat-square) `#00130A` (escuro) | Tinta ainda mais suave: 6% de verde sobre branco no claro; 12% sobre preto no escuro. |

**Nomes de compatibilidade.** Para não quebrar código anterior, os tokens `--pz-primary`, `--pz-green-700`, `--pz-green-600`, `--pz-green-vivid`, `--pz-green-400` e `--pz-primary-text` são apenas **apelidos de `--pz-brand`**, e `--pz-green-900` e `--pz-primary-hover` são apelidos de `--pz-brand-hover`. Todos resolvem para o mesmo verde. Ao criar telas novas, use `--pz-primary`, `--pz-primary-hover` e `--pz-primary-ink`. O PDF do relatório e os gráficos usam os mesmos tons (`#03A057` e `#028046`).

**Por que verde?** O verde é a cor universal da natureza, da esperança, e do alimento fresco, o que liga a identidade imediatamente ao tema. Remete a **ciclo e renovação** (dar nova utilidade ao que seria descartado), é culturalmente lido como "pode seguir" (semáforo e botões de confirmação) e é uma cor calmante, adequada a um público que pode estar em um momento delicado. O tom escolhido (`#03A057`, matiz 152°) é um verde **vivo e levemente azulado**: mais frio e sério que um verde-folha, o que reforça a confiança, e vivo o bastante para funcionar bem como cor de marca, de botão e de ícone sem trocar de tom entre os temas.

### 2.2 Cores de categoria

Cada tipo de estabelecimento tem uma cor própria, usada nos botões do menu da Home e nos selos da categoria. Cada uma tem uma **cor de texto escura** que garante leitura no modo claro.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    cm["<b>Mercado</b><br/>#F5B700<br/>categoria e estrela"]
    cmi["<b>Texto Mercado</b><br/>#362700<br/>texto sobre Mercado"]
    cd["<b>Drogaria</b><br/>#FF7A00<br/>categoria"]
    cdi["<b>Texto Drogaria</b><br/>#361C00<br/>texto sobre Drogaria"]
    style cm fill:#F5B700,stroke:#8B949E,stroke-width:1px,color:#16181C
    style cmi fill:#362700,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style cd fill:#FF7A00,stroke:#8B949E,stroke-width:1px,color:#16181C
    style cdi fill:#361C00,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Token | Cor | Uso | Contraste do par |
| --- | --- | --- | --- |
| `--pz-mercado` / `--pz-mercado-ink` | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` e ![#362700](https://img.shields.io/badge/%23362700-362700?style=flat-square) `#362700` | Botão **Mercado** do menu; estrelas de avaliação (`--pz-star`). Tom secundário do amarelo: `#D9A404`. | 8,05:1 |
| `--pz-drogaria` / `--pz-drogaria-ink` | ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` e ![#361C00](https://img.shields.io/badge/%23361C00-361C00?style=flat-square) `#361C00` | Botão **Drogaria** do menu. Tom secundário do laranja: `#B85809`. | 6,07:1 |

**Como a categoria aparece quando está ativa** (botões "Mercados" e "Drogarias" da ilha do menu):

| Modo | Mercado | Drogaria |
| --- | --- | --- |
| Claro | Fundo de vidro `rgba(245, 183, 0, 0.55)` com texto `#362700`. | Fundo de vidro `rgba(255, 122, 0, 0.55)` com texto `#361C00`. |
| Escuro | Fundo sólido ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` (o mesmo tom padrão) com texto branco e leve sombra. | Fundo sólido ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` (o mesmo tom padrão) com texto branco e leve sombra. |

O botão **Meus anúncios** (estabelecimento logado) usa o Verde Pague Zero **sólido**, e qualquer outro botão ativo do menu usa o verde em vidro (fundo `#03A057`, borda branca translúcida e brilho interno).

### 2.3 Escala de validade (as "tarjas")

A tarja de validade aparece sobre cada anúncio e usa a **temperatura da cor** para mostrar a urgência. É a regra mais importante do produto: quanto mais quente a cor, menos tempo resta.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    t1["<b>Tarja longe</b><br/>#F5B700<br/>mais de 30 dias"]
    t2["<b>Tarja média</b><br/>#FF7A00<br/>de 6 a 30 dias"]
    t3["<b>Tarja perto</b><br/>#E5383B<br/>até 5 dias"]
    style t1 fill:#F5B700,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style t2 fill:#FF7A00,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style t3 fill:#E5383B,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Situação | Cor | Token | Mensagem ao usuário |
| --- | --- | --- | --- |
| Vence em **mais de 30 dias** | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | `--pz-tarja-longe` | Há tempo, mas vale ficar de olho. |
| Vence em **6 a 30 dias** | ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` | `--pz-tarja-media` | Atenção: vale reservar logo. |
| Vence em **até 5 dias** (inclui vence hoje e vencido) | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | `--pz-tarja-perto` | Urgente: ação imediata. |

**Como a tarja é desenhada:**

- Formato de pílula, texto **branco em negrito** com uma sombra leve (`0 1px 2px rgba(0,0,0,0.25)`) para ajudar a leitura.
- Tamanho padrão de 0,85 rem; a variante pequena (`pz-tarja--sm`, usada nos cards compactos e no carrinho) tem 0,76 rem.
- Sobre fotos (carrossel de destaques), a tarja usa a variante de vidro suave (`pz-glass-soft`) com a cor da escala por trás.
- O texto é sempre escrito: **"Vence em N dias"**, **"Vence em 1 dia"** ou **"Vence hoje"**. A contagem é feita em dias inteiros até o fim do dia do vencimento.

> O verde **não** entra na escala de validade de propósito: ele é a cor da marca e da ação, e usá-lo também como "está tudo bem" faria a interface inteira parecer sempre segura. Aqui, até o prazo mais folgado já pede atenção, porque o produto está perto de vencer.

### 2.4 Voucher (assinatura visual do produto)

O **voucher** é o comprovante da reserva: é o que o beneficiário mostra para retirar o produto e o que o estabelecimento valida sem precisar ver dados pessoais. Por isso ele tem uma cor que **não se confunde com nenhuma outra** da interface. O azul segue a regra de um tom por cor: **`#2F5DFF` é o padrão** e **`#1E3FB0` é o secundário**, nos dois modos.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    v1["<b>Azul padrão</b><br/>#2F5DFF<br/>voucher, histórico,<br/>texto e ícone azul"]
    v2["<b>Azul secundário</b><br/>#1E3FB0<br/>voucher no modo escuro"]
    v3["<b>Tinta 14%</b><br/>#E2E8FF<br/>fundo dos filtros (claro)"]
    v4["<b>Texto do voucher</b><br/>#FFFFFF<br/>sobre o azul"]
    style v1 fill:#2F5DFF,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style v2 fill:#1E3FB0,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style v3 fill:#E2E8FF,stroke:#8B949E,stroke-width:1px,color:#16181C
    style v4 fill:#FFFFFF,stroke:#8B949E,stroke-width:1px,color:#16181C
```

| Token | Cor | Uso |
| --- | --- | --- |
| `--pz-voucher-bg` | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | Fundo do cartão de voucher no **modo claro**. |
| `--pz-voucher-bg-dark` | ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` | Fundo do voucher no **modo escuro** (tom secundário do azul). |
| `--pz-blue-700` / `--pz-blue-text` / `--pz-blue-ink` | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | Botão "Histórico" ativo, azul como texto ou ícone e texto dos filtros no claro. Mesmo tom nos dois modos. |
| `--pz-blue-100` | ![#E2E8FF](https://img.shields.io/badge/%23E2E8FF-E2E8FF?style=flat-square) `#E2E8FF` (claro) / `rgba(47,93,255,0.22)` (escuro) | **Tinta** do azul padrão (14% sobre branco no claro; 22% no escuro) usada como fundo dos filtros quando o Histórico está ativo. Não é um tom novo. |
| `--pz-voucher-ink` | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | Texto e número do voucher. |

**Partes do cartão de voucher:** rótulo em maiúsculas pequenas (0,74 rem), **número em fonte monoespaçada** (IBM Plex Mono, peso 600), validade e um botão de copiar em pílula (fundo branco a 18%). O raio do cartão é de 10 px.

### 2.5 Estados e feedback

| Estado | Cor | Aplicação |
| --- | --- | --- |
| **Sucesso / habilitado** | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` | Botão "Postar" e "Doar" prontos (opacidade total), confirmações. É o próprio Verde Pague Zero. |
| **Perigo / erro / urgência** | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` (secundário ![#A6281D](https://img.shields.io/badge/%23A6281D-A6281D?style=flat-square) `#A6281D`) | Erros de formulário, exclusão, botão "Cancelar" de risco, tarja de até 5 dias, selo de notificação não lida. O tom secundário `#A6281D` é usado no texto do botão "remover" no modo claro. |
| **Selo de notificação não lida** | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | Círculo com o número branco sobre o sino. Usa o mesmo vermelho de perigo (`--pz-danger`). |
| **Aviso** | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | Atenção leve, estrelas, tarja longa. |
| **Informação** | ![#E8E8E8](https://img.shields.io/badge/%23E8E8E8-E8E8E8?style=flat-square) `#E8E8E8` (claro) / ![#282828](https://img.shields.io/badge/%23282828-282828?style=flat-square) `#282828` (escuro) | Caixa informativa neutra, sem cor de marca. |

**Botões "Postar" e "Doar".** Enquanto o formulário não está válido, o botão fica **desabilitado** (opacidade 45%, o verde parece "fosco"). Quando todos os campos obrigatórios estão preenchidos, o botão passa a opacidade total e o verde fica pleno.

### 2.6 Neutros

Os neutros formam a maior parte da tela (ver [seção 7](#7-proporção-de-uso-das-cores)) e **são, junto com o vidro e algumas tintas, o que se adapta ao tema** (seção 3). Os cinzas **não seguem a regra de um tom por cor**.

**Modo claro**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    n1["<b>Fundo</b><br/>#FFFFFF<br/>--pz-bg"]
    n2["<b>Superfície</b><br/>#F2F2F2<br/>--pz-surface / campos"]
    n3["<b>Superfície 2</b><br/>#E8E8E8<br/>--pz-surface-2"]
    n4["<b>Borda</b><br/>#E2E2E2<br/>--pz-border"]
    n5["<b>Texto suave</b><br/>#4C5C54<br/>--pz-ink-soft"]
    n6["<b>Texto</b><br/>#12211A<br/>--pz-ink"]
    n1 ~~~ n4
    n2 ~~~ n5
    n3 ~~~ n6
    style n1 fill:#FFFFFF,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n2 fill:#F2F2F2,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n3 fill:#E8E8E8,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n4 fill:#E2E2E2,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n5 fill:#4C5C54,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style n6 fill:#12211A,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

**Modo escuro**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    d1["<b>Fundo</b><br/>#000000<br/>--pz-bg"]
    d2["<b>Campo</b><br/>#121212<br/>--pz-field-bg"]
    d3["<b>Superfície</b><br/>#1C1C1C<br/>--pz-surface"]
    d4["<b>Superfície 2</b><br/>#282828<br/>--pz-surface-2"]
    d5["<b>Borda</b><br/>#3A3A3A<br/>--pz-border"]
    d6["<b>Texto suave</b><br/>#A0A0A0<br/>--pz-ink-soft"]
    d7["<b>Texto</b><br/>#EDEDED<br/>--pz-ink"]
    d1 ~~~ d5
    d2 ~~~ d6
    d3 ~~~ d7
    style d1 fill:#000000,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d2 fill:#121212,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d3 fill:#1C1C1C,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d4 fill:#282828,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d5 fill:#3A3A3A,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d6 fill:#A0A0A0,stroke:#8B949E,stroke-width:1px,color:#16181C
    style d7 fill:#EDEDED,stroke:#8B949E,stroke-width:1px,color:#16181C
```

---

## 3. Modo claro e modo escuro

**A regra é simples: a cor da marca nunca muda.** O Verde Pague Zero (`#03A057`) é exatamente o mesmo nos dois modos, assim como o vermelho de perigo, o azul, as tarjas de validade e as cores-base de Mercado e Drogaria. Cada cor mantém **um único tom padrão** (e, no máximo, um tom secundário mais escuro) em ambos os temas. O que muda é a "tela" onde elas aparecem e alguns tons de apoio:

| Muda entre claro e escuro | Não muda |
| --- | --- |
| Fundo da página | Verde Pague Zero (`#03A057`) e seu hover (`#028046`) |
| Superfícies e contêineres (cartões, campos, painéis) | Cor do logo e do nome da marca |
| Cor do texto e do texto suave | Tarjas de validade |
| Bordas e sombras | Perigo (vermelho `#E5383B`) |
| Efeito de vidro (transparência e brilho) | Cores-base de Mercado (`#F5B700`) e Drogaria (`#FF7A00`) |
| Tintas do verde (`--pz-green-100` e `--pz-green-50`) | Azul padrão (`#2F5DFF`), usado como texto, ícone e botão "Histórico" |
| Fundo do voucher (`#2F5DFF` no claro, `#1E3FB0` no escuro) | Botões primário, "Postar" e "Doar" |
| Tinta dos filtros do Histórico e cor do texto desses filtros (azul no claro, branco no escuro) | |
| Botões Mercado e Drogaria ativos no menu (vidro translúcido no claro, sólidos no escuro) | |

**O azul não troca de tom.** O azul padrão (`#2F5DFF`) é o mesmo como texto ou ícone nos dois modos; sobre preto ele tem 4,13:1 (ver [seção 8](#8-acessibilidade-e-contraste)). O que muda no Histórico é só a **tinta de fundo** dos filtros e a cor do texto desses filtros, que no modo escuro é **branco**. O Verde Pague Zero também não precisa de troca: sobre preto ele tem 6,17:1 e continua legível como texto e ícone.

| Papel | Modo claro | Modo escuro |
| --- | --- | --- |
| Fundo da página | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` |
| Superfície (cartões, painéis) | ![#F2F2F2](https://img.shields.io/badge/%23F2F2F2-F2F2F2?style=flat-square) `#F2F2F2` | ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` |
| Superfície 2 (botão secundário, filtros) | ![#E8E8E8](https://img.shields.io/badge/%23E8E8E8-E8E8E8?style=flat-square) `#E8E8E8` | ![#282828](https://img.shields.io/badge/%23282828-282828?style=flat-square) `#282828` |
| Fundo de campo | ![#F2F2F2](https://img.shields.io/badge/%23F2F2F2-F2F2F2?style=flat-square) `#F2F2F2` | ![#121212](https://img.shields.io/badge/%23121212-121212?style=flat-square) `#121212` |
| Borda | ![#E2E2E2](https://img.shields.io/badge/%23E2E2E2-E2E2E2?style=flat-square) `#E2E2E2` | ![#3A3A3A](https://img.shields.io/badge/%233A3A3A-3A3A3A?style=flat-square) `#3A3A3A` |
| Texto | ![#12211A](https://img.shields.io/badge/%2312211A-12211A?style=flat-square) `#12211A` | ![#EDEDED](https://img.shields.io/badge/%23EDEDED-EDEDED?style=flat-square) `#EDEDED` |
| Texto suave | ![#4C5C54](https://img.shields.io/badge/%234C5C54-4C5C54?style=flat-square) `#4C5C54` | ![#A0A0A0](https://img.shields.io/badge/%23A0A0A0-A0A0A0?style=flat-square) `#A0A0A0` |
| Verde como texto/ícone | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` | ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` (igual) |
| Azul como texto/ícone | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` (igual) |
| Fundo do voucher | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` |
| Histórico: fundo dos filtros | ![#E2E8FF](https://img.shields.io/badge/%23E2E8FF-E2E8FF?style=flat-square) `#E2E8FF` (tinta de 14% do azul) | `rgba(47,93,255,0.22)` (tinta de 22% do azul) |
| Histórico: texto dos filtros | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` |
| Tinta verde de fundo (100) | ![#E1F4EB](https://img.shields.io/badge/%23E1F4EB-E1F4EB?style=flat-square) `#E1F4EB` | ![#012313](https://img.shields.io/badge/%23012313-012313?style=flat-square) `#012313` |
| Tinta verde mais suave (50) | ![#F0F9F5](https://img.shields.io/badge/%23F0F9F5-F0F9F5?style=flat-square) `#F0F9F5` | ![#00130A](https://img.shields.io/badge/%2300130A-00130A?style=flat-square) `#00130A` |
| Botão "remover" (texto) | ![#A6281D](https://img.shields.io/badge/%23A6281D-A6281D?style=flat-square) `#A6281D` (tom secundário do vermelho) | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` (vermelho padrão) |
| Vidro (fundo) | `rgba(255,255,255,0.55)` | `rgba(20,20,20,0.55)` |
| Vidro (borda) | `rgba(255,255,255,0.65)` | `rgba(255,255,255,0.12)` |

**Superfícies do Dashboard (telas de edição do estabelecimento):**

| Papel | Modo claro | Modo escuro |
| --- | --- | --- |
| Fundo de edição | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#121214](https://img.shields.io/badge/%23121214-121214?style=flat-square) `#121214` |
| Superfície | ![#F1F3F5](https://img.shields.io/badge/%23F1F3F5-F1F3F5?style=flat-square) `#F1F3F5` | ![#1E1E20](https://img.shields.io/badge/%231E1E20-1E1E20?style=flat-square) `#1E1E20` |
| Superfície 2 / campos | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#2A2A2C](https://img.shields.io/badge/%232A2A2C-2A2A2C?style=flat-square) `#2A2A2C` |
| Barra lateral | ![#F1F3F5](https://img.shields.io/badge/%23F1F3F5-F1F3F5?style=flat-square) `#F1F3F5` | ![#171719](https://img.shields.io/badge/%23171719-171719?style=flat-square) `#171719` |
| Texto | ![#16181C](https://img.shields.io/badge/%2316181C-16181C?style=flat-square) `#16181C` | ![#F2F2F7](https://img.shields.io/badge/%23F2F2F7-F2F2F7?style=flat-square) `#F2F2F7` |
| Linhas e bordas | `rgba(22,24,28,0.12)` | `rgba(255,255,255,0.14)` |
| Fundo da página pública | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` |

**Como o tema é ativado.** No Pague Zero (Home, carrinho, conta etc.) o tema escuro é ativado pelo atributo `data-theme="dark"` e o código só troca variáveis de neutros e tons de apoio. No Dashboard, o modo escuro é uma escolha **independente**, ativada pela classe `edit-dark-mode`, e só afeta as telas de edição (ver [seção 14](#14-tokens-css-para-implementação)). Em nenhum dos dois casos o verde da marca é redefinido.

---

## 4. Personalização individual da cor do menu (Dashboard)

No Dashboard, **cada estabelecimento escolhe a cor dos botões, destaques e ícones das próprias telas de edição e do menu**. A escolha fica em **Ajustes > Aparência > Cor do editor**.

### 4.1 Escopo

- Vale **somente para o editor** (telas de edição e menu do Dashboard) do usuário que a escolheu.
- **Não muda** o site público do estabelecimento, **nem** a Home do cliente, **nem** a identidade do Pague Zero.
- A cor escolhida **não faz parte da paleta oficial** (seção 2): é uma preferência individual e pode ser qualquer cor.
- Dentro do Dashboard, os tokens da interface (`--pz-primary`, `--pz-primary-hover`, `--pz-primary-ink`, `--pz-primary-text`, `--pz-field-bg`, `--pz-border` etc.) passam a apontar para a cor escolhida e para as superfícies de edição, então os mesmos componentes se recolorem sozinhos.
- O modo escuro e o vidro do editor mudam apenas fundo e superfícies, como na [seção 3](#3-modo-claro-e-modo-escuro); a cor escolhida permanece.

### 4.2 Opções

O seletor oferece **três opções**:

| Opção | Como funciona | Estado visual |
| --- | --- | --- |
| **Cor padrão** | Volta ao Verde Pague Zero (`#03A057`, secundário `#028046`, texto branco). **Vem ativada por padrão.** | Botão "Cor padrão" marcado (`aria-pressed="true"`) quando a cor atual é `#03A057`. |
| **Seletor livre** | `input type="color"` dentro de um **ícone redondo de arco-íris esmaecido** ("paleta aquarela"). **Aceita qualquer cor**, de qualquer matiz, saturação e luminosidade; não há lista fechada de opções. | **Anel** de seleção quando a cor é personalizada (diferente de `#03A057`). |
| **Preto e branco** ("mono") | Inverte as cores: no tema claro o destaque vira preto; no escuro, branco. | Botão "Preto e branco" marcado quando o valor salvo é `mono`. |

Clicar no seletor livre estando em "Preto e branco" retoma a última cor personalizada salva.

**Qualquer matiz é permitido.** A roda abaixo mostra que o seletor livre cobre toda a roda de cores (12 setores de 30°, modelo HSL). Nenhum setor é destacado porque nenhum é "oficial": para qualquer cor escolhida, o tom secundário e o texto sobre ela são calculados automaticamente (seções 4.4 e 4.5).

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF2C2C','pie2':'#FF9E2C','pie3':'#FFEB2C','pie4':'#B1DD2C','pie5':'#2CDD59','pie6':'#2CDDB1','pie7':'#2CB1DD','pie8':'#2C59FF','pie9':'#592CDD','pie10':'#B12CDD','pie11':'#DD2CB1','pie12':'#FF2C59','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho · 0°–30°" : 8.33
    "Laranja · 30°–60°" : 8.33
    "Amarelo · 60°–90°" : 8.33
    "Verde-limão · 90°–120°" : 8.33
    "Verde · 120°–150°" : 8.33
    "Verde-água · 150°–180°" : 8.33
    "Ciano · 180°–210°" : 8.33
    "Azul · 210°–240°" : 8.33
    "Azul-violeta · 240°–270°" : 8.33
    "Violeta · 270°–300°" : 8.33
    "Magenta · 300°–330°" : 8.33
    "Rosa-avermelhado · 330°–360°" : 8.33



```
---

## 5. Psicologia das cores: o que cada cor faz o usuário sentir

Cada cor foi escolhida para provocar uma **sensação específica** e reforçar a proposta do produto. A tabela de sentimentos usa como referência a roda "Psicologia das Cores" estudada pela equipe.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart LR
    ROOT["<b>O que a pessoa deve sentir</b><br/>Confiança · Acolhimento · Clareza · Urgência sem pânico"]
    V["<b>Verde</b><br/>#03A057<br/>cuidado, renovação, sucesso"]
    M["<b>Amarelo Mercado</b><br/>#F5B700<br/>alegria, dinamismo"]
    D["<b>Laranja Drogaria</b><br/>#FF7A00<br/>energia, calor, cuidado"]
    R["<b>Vermelho</b><br/>#E5383B<br/>urgência, energia"]
    A["<b>Azul Voucher</b><br/>#2F5DFF<br/>compromisso, estabilidade, fidelidade"]
    ROOT --> V
    ROOT --> M
    ROOT --> D
    ROOT --> R
    ROOT --> A
    style ROOT fill:#F6F8FA,stroke:#8B949E,stroke-width:1px,color:#16181C
    style V fill:#03A057,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style M fill:#F5B700,stroke:#8B949E,stroke-width:1px,color:#16181C
    style D fill:#FF7A00,stroke:#8B949E,stroke-width:1px,color:#16181C
    style R fill:#E5383B,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style A fill:#2F5DFF,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Cor | Sentimento associado | Papel no Pague Zero | Onde aparece |
| --- | --- | --- | --- |
| ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) **Verde** | Natureza, cura, renovação, prosperidade, relacionamento. No tom vivo e levemente azulado, vitalidade com credibilidade. | Identidade, ação principal e confirmação. Liga o produto ao ciclo do alimento e ao cuidado com as pessoas; também sinaliza que algo foi concluído ou está pronto para enviar. | Marca, logo, cabeçalho, botão primário, filtro ativo, "Postar" e "Doar" habilitados. |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) **Amarelo** | Alegria, satisfação, dinamismo, atenção. | Identifica Mercado e sinaliza prazo ainda folgado. | Botão Mercado, estrelas, tarja longa. |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) **Laranja** | Energia, entusiasmo, calor, cuidado. | Identifica Drogaria e pede para agir logo. | Botão Drogaria, tarja média. |
| ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) **Vermelho** | Urgência, energia, necessidade de ação imediata. | O único "alarme" do sistema, usado com moderação para ter impacto. | Tarja de até 5 dias, erros, exclusão, notificações não lidas. |
| ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) **Azul** | Serenidade, estabilidade, compromisso, fidelidade. | Representa o compromisso entre quem doa e quem retira: o voucher. | Cartão do voucher, histórico. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) **Branco e claros** | Clareza, simplicidade, liberdade, tranquilidade. | Mantém a leitura limpa e sem esforço, sem sobrecarregar. | Fundos, cartões, áreas de leitura. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) **Preto e escuros** | Força, elegância, sofisticação, conforto visual. | Modo escuro: reduz o brilho e economiza bateria em telas OLED. | Fundos e superfícies do modo escuro. |

**Sentimentos que a interface inteira busca provocar:**

- **Confiança**: o usuário lida com alimentos e medicamentos e precisa sentir que o ambiente é seguro e sério.
- **Esperança e acolhimento**: o visual deve ser positivo e receptivo, nunca frio nem burocrático.
- **Clareza de ação**: entender de relance o que é seguro, o que exige atenção e o que é urgente.
- **Urgência sem pânico**: itens perto de vencer chamam atenção sem causar ansiedade, com o vermelho reservado ao último estágio.

---

## 6. Teoria das cores aplicada: como as cores se relacionam

As cores do Pague Zero não foram sorteadas: elas se organizam em **relações previsíveis na roda de cores**. Esta seção mostra a roda e cada tipo de harmonia usando as cores reais do produto.

> **Sobre as rodas abaixo.** São rodas de 12 setores de 30° no modelo **HSL**, o mesmo que o CSS usa para telas. Os setores destacados (★) mostram a cor real do produto naquele ponto (ou uma extensão possível da harmonia); os apagados são o restante da roda. Como cada setor tem 30°, a correspondência é aproximada (± 15°); o matiz exato de cada cor vem escrito na legenda.

### 6.1 Onde cada cor do produto está na roda

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF7A00','pie2':'#F5B700','pie3':'#B1DD2C','pie4':'#59DD2C','pie5':'#2CDD59','pie6':'#03A057','pie7':'#2CB1DD','pie8':'#2F5DFF','pie9':'#592CDD','pie10':'#B12CDD','pie11':'#DD2CB1','pie12':'#E5383B','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "★ Drogaria #FF7A00 (29°) · 0°–30°" : 12.00
    "★ Mercado #F5B700 (45°) · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #03A057 (152°) · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "★ Voucher #2F5DFF (227°) · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "★ Perigo #E5383B (359°) · 330°–360°" : 11.89
```

| Cor | Matiz | Família |
| --- | --- | --- |
| ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) Perigo | 359° | Vermelho |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) Drogaria | 29° | Laranja |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) Mercado | 45° | Amarelo-alaranjado (âmbar) |
| ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) Verde Pague Zero (marca e logo) | 152° | Verde-primavera (entre o verde e o ciano) |
| ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) Voucher | 227° | Azul |

O Verde Pague Zero está perto do centro do setor 150°–180°: é um **verde vivo levemente azulado**, mais frio e sério que um verde-folha, o que reforça a sensação de confiança. O vermelho de perigo está do lado oposto da roda (cerca de 207° de distância), o que explica o contraste forte entre os dois.

### 6.2 Cores análogas: a base de conforto (verdes vizinhos)

**O que é:** cores lado a lado na roda. Combinam com facilidade porque quase não há contraste entre elas.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#A8A394','pie3':'#A3A894','pie4':'#99A894','pie5':'#2CB85A','pie6':'#03A057','pie7':'#1399B8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#A394A8','pie11':'#A894A3','pie12':'#A89499','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "Laranja-amarelado · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "★ Verde (extensão possível) · 120°–150°" : 11.96
    "★ Verde Pague Zero #03A057 · 150°–180°" : 11.95
    "★ Ciano (extensão possível) · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "Rosa-avermelhado · 330°–360°" : 11.89
```

**No Pague Zero:** o verde da marca, seu hover e as tintas suaves (todos do mesmo matiz) vivem nessa vizinhança. O resultado é **unidade, suavidade e coerência**: a interface parece uma coisa só. É a base de quase todas as telas. Os setores vizinhos (verde e ciano) ficam como extensões possíveis, por exemplo em gráficos.

**Cuidado:** como as análogas quase não contrastam entre si, nunca se usa verde sobre verde para comunicar estados diferentes.

### 6.3 Cores complementares: o contraste que chama atenção (verde × vermelho)

**O que é:** duas cores em lados opostos da roda. Geram o **maior contraste possível** entre si.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#A8A394','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#03A057','pie7':'#94A3A8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#A394A8','pie11':'#A894A3','pie12':'#E5383B','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "Laranja-amarelado · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #03A057 (152°) · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "★ Perigo #E5383B (359°) · 330°–360°" : 11.89
```

**No Pague Zero:** o vermelho de perigo fica no lado quase oposto ao verde da marca (cerca de 207° de distância). Como a interface é majoritariamente verde e neutra, o vermelho **salta aos olhos** quando aparece, e é por isso que ele é ideal para o alerta de "vence em até 5 dias". Quanto menos se usa, mais impacto tem.

**Cuidado importante:** verde e vermelho são justamente o par que pessoas com **daltonismo (deuteranopia e protanopia)** mais confundem. Por isso o produto **nunca depende só da cor**: toda tarja traz o número de dias em texto.

### 6.4 Complementares divididas: o alerta sem agressividade

**O que é:** em vez da cor oposta, usam-se as **duas vizinhas da oposta**. Mantém o contraste, com menos tensão.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF7A00','pie2':'#A8A394','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#03A057','pie7':'#94A3A8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#A394A8','pie11':'#DD2CB1','pie12':'#A89499','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "★ Drogaria #FF7A00 (29°) · 0°–30°" : 12.00
    "Laranja-amarelado · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #03A057 · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "★ Magenta (extensão possível) · 300°–330°" : 11.90
    "Rosa-avermelhado · 330°–360°" : 11.89
```

**No Pague Zero:** a região oposta ao verde (330°–360°) é "emoldurada" pelo laranja, de um lado, e pelo magenta, do outro. O laranja da Drogaria e da tarja média é a transição suave entre o amarelo e o vermelho, então a escala de urgência **amarelo → laranja → vermelho** nasce exatamente nessa região, sem saltar direto do verde para o vermelho. O magenta não faz parte da interface; fica apenas como a extensão natural da harmonia.

### 6.5 Tríade: equilíbrio vibrante (verde, âmbar e violeta)

**O que é:** três cores igualmente espaçadas (120°). Muito colorido e equilibrado ao mesmo tempo.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#F5B700','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#03A057','pie7':'#94A3A8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#9B4FD8','pie11':'#A894A3','pie12':'#A89499','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "★ Mercado #F5B700 (45°) · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #03A057 · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "★ Violeta (extensão possível) · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "Rosa-avermelhado · 330°–360°" : 11.89
```

**No Pague Zero:** o verde da marca e o âmbar do Mercado já formam dois vértices dessa tríade. O terceiro vértice (violeta) não faz parte da interface, mas é a escolha natural quando é preciso uma **terceira série em gráficos** ou ilustrações do Dashboard sem invadir as cores de alerta.

### 6.6 Retângulo (tetrádica): a combinação real do produto

**O que é:** quatro cores formadas por **dois pares de complementares**. É o esquema mais rico, mas exige disciplina para não virar bagunça.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#F5B700','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#03A057','pie7':'#94A3A8','pie8':'#2F5DFF','pie9':'#9994A8','pie10':'#A394A8','pie11':'#A894A3','pie12':'#E5383B','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "★ Mercado #F5B700 (45°) · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #03A057 (152°) · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "★ Voucher #2F5DFF (227°) · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "★ Perigo #E5383B (359°) · 330°–360°" : 11.89
```

**No Pague Zero:** as quatro cores principais do produto formam, de fato, um retângulo na roda:

- **Mercado (45°) ↔ Voucher (227°)**: complementares praticamente exatos (diferença de 182°). Por isso o voucher azul se destaca com força quando aparece ao lado de um item do Mercado.
- **Verde Pague Zero (152°) ↔ Perigo (359°)**: complementares aproximados (diferença de cerca de 207°).

A disciplina que mantém esse esquema organizado é a [proporção 60-30-10](#7-proporção-de-uso-das-cores): o verde domina, e as outras três aparecem em doses pequenas e com função fixa.

### 6.7 Monocromática: profundidade dentro do verde

**O que é:** uma só cor, variando **luminosidade e saturação**. É o esquema mais seguro e elegante.

**No Pague Zero:** o verde único se desdobra em **hover** (`#028046`, mais escuro) e em **tintas** feitas por mistura com o fundo: `#E1F4EB` e `#F0F9F5` no claro, `#012313` e `#00130A` no escuro (ver [seção 2.1](#21-cor-primária-o-verde-único)). Isso permite criar hierarquia (fundo, destaque, hover) **sem precisar de uma segunda cor**, e é o que mantém telas simples limpas. A mesma lógica vale para as outras cores: um tom padrão, um secundário mais escuro e tintas por mistura.

### 6.8 Temperatura: frias acalmam, quentes avisam

**O que é:** a roda se divide em lado **quente** (vermelhos, laranjas, amarelos) e lado **frio** (verdes azulados, azuis, violetas).

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF7A00','pie2':'#F5B700','pie3':'#B1DD2C','pie4':'#59DD2C','pie5':'#2CDD59','pie6':'#03A057','pie7':'#2CB1DD','pie8':'#2F5DFF','pie9':'#592CDD','pie10':'#B12CDD','pie11':'#DD2CB1','pie12':'#E5383B','pieStrokeColor':'#8B949E','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "★ Drogaria #FF7A00 (29°) · QUENTE" : 12.00
    "★ Mercado #F5B700 (45°) · QUENTE" : 11.99
    "Amarelo-esverdeado · 60°–90° · QUENTE" : 11.98
    "Verde-limão · 90°–120° · neutra" : 11.97
    "Verde · 120°–150° · neutra" : 11.96
    "★ Verde Pague Zero #03A057 (152°) · FRIA" : 11.95
    "Ciano · 180°–210° · FRIA" : 11.94
    "★ Voucher #2F5DFF (227°) · FRIA" : 11.93
    "Azul-violeta · 240°–270° · FRIA" : 11.92
    "Violeta · 270°–300° · neutra" : 11.91
    "Magenta · 300°–330° · neutra" : 11.90
    "★ Perigo #E5383B (359°) · QUENTE" : 11.89
```

**No Pague Zero:** a marca e o voucher ficam do lado **frio** (calma, confiança, serenidade) e a validade fica do lado **quente** (atenção, urgência). Assim, o usuário aprende de forma intuitiva: **o que é frio é seguro, o que é quente pede ação**.

### 6.9 Resumo: o que cada esquema faz no produto

| Esquema | Cores do Pague Zero | Efeito | Onde se vê |
| --- | --- | --- | --- |
| **Análogas** | Verde, hover e tintas | Unidade e conforto | Marca, cabeçalho, botões |
| **Complementares** | Verde × Vermelho | Contraste máximo para alerta | Tarja de até 5 dias, erros |
| **Complementares divididas** | Verde + Laranja | Alerta com transição suave | Escala de validade |
| **Tríade** | Verde + Âmbar (+ Violeta, extensão) | Equilíbrio vibrante | Gráficos do Dashboard |
| **Retângulo** | Âmbar, Verde, Azul, Vermelho | Riqueza com função fixa | Visão geral do produto |
| **Monocromática** | Verde, hover e tintas | Hierarquia sem ruído | Fundos, hover, estados |
| **Temperatura** | Frio (marca) × Quente (prazo) | Intuição imediata | Todas as telas |
| **Quadrada** | Não utilizada | Quatro cores igualmente espaçadas competiriam entre si | n/a |

---

## 7. Proporção de uso das cores

Para manter o equilíbrio visual, vale a regra **60-30-10**:

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#E8E8E8','pie2':'#03A057','pie3':'#F5B700','pieStrokeColor':'#8B949E','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','pieSectionTextSize':'18px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Neutros: fundos, cartões, leitura (60%)" : 60
    "Verde Pague Zero: marca e ações (30%)" : 30
    "Destaques, categorias e alertas (10%)" : 10
```

| Proporção | Cor | Onde aparece |
| --- | --- | --- |
| **60%** | Neutros (branco e cinzas no claro; preto e cinzas no escuro) | Fundos, áreas de leitura, cartões |
| **30%** | Verde Pague Zero | Cabeçalho, menu, botões principais, filtro ativo, confirmações |
| **10%** | Amarelo, laranja, vermelho e azul do voucher | Categorias, tarjas, alertas e voucher |

Como os alertas aparecem pouco, **quando aparecem têm muito mais impacto**.

---

## 8. Acessibilidade e contraste

O mínimo recomendado pela WCAG 2.1 é **4,5:1** para texto normal e **3:1** para texto grande (a partir de 18,7 px em negrito ou 24 px). Os valores abaixo foram **calculados** com a fórmula oficial de luminância relativa, usando as cores reais do protótipo.

| Fundo | Texto | Uso | Contraste | Resultado | Observação |
| --- | --- | --- | --- | --- | --- |
| ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057` | `#FFFFFF` | Botão primário, filtro ativo, menu ativo | **3,40:1** | ⚠️ AA só para texto grande | Ver pontos de atenção abaixo. |
| ![#028046](https://img.shields.io/badge/%23028046-028046?style=flat-square) `#028046` | `#FFFFFF` | Tom de hover do verde | **5,03:1** | ✅ AA | Passa no mínimo para texto normal. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | `#03A057` | Nome "Pague Zero" no claro (1,32 rem, peso 800) | **3,40:1** | ✅ AA texto grande | Texto grande e em negrito. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#03A057` | Verde como texto/ícone no escuro | **6,17:1** | ✅ AA | Sem necessidade de tom alternativo. |
| ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` | `#03A057` | Verde sobre superfície escura | **5,01:1** | ✅ AA | |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | `#362700` | Botão Mercado (claro) | **8,05:1** | ✅ AAA | Usar o texto escuro do par. |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` | `#361C00` | Botão Drogaria (claro) | **6,07:1** | ✅ AA | Usar o texto escuro do par. |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | `#FFFFFF` | Tarja longe; botão Mercado ativo no menu (escuro) | **1,80:1** | ❌ Reprovado | Ver pontos de atenção abaixo. |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` | `#FFFFFF` | Tarja média; botão Drogaria ativo no menu (escuro) | **2,61:1** | ❌ Reprovado | Ver pontos de atenção abaixo. |
| ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | `#FFFFFF` | Tarja de até 5 dias, botão de perigo, selo de notificação | **4,23:1** | ⚠️ AA só para texto grande | A tarja leva sempre o prazo escrito ("Vence em 3 dias"), nunca só a cor. |
| ![#A6281D](https://img.shields.io/badge/%23A6281D-A6281D?style=flat-square) `#A6281D` | `#FFFFFF` | Tom secundário do vermelho (hover) | **7,14:1** | ✅ AAA | |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | `#A6281D` | Botão "remover" (texto) no claro | **7,14:1** | ✅ AAA | |
| ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | `#FFFFFF` | Voucher (claro) | **5,08:1** | ✅ AA | Texto e número do voucher. |
| ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` | `#FFFFFF` | Voucher (escuro), tom secundário do azul | **8,78:1** | ✅ AAA | Contraste alto. |
| ![#E2E8FF](https://img.shields.io/badge/%23E2E8FF-E2E8FF?style=flat-square) `#E2E8FF` | `#2F5DFF` | Filtros do Histórico (claro) | **4,17:1** | ⚠️ AA só para texto grande | Ver pontos de atenção abaixo. |
| `#202A4E` (tinta de 22% sobre `#1C1C1C`) | `#FFFFFF` | Filtros do Histórico (escuro) | **13,98:1** | ✅ AAA | Texto branco. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | `#12211A` | Texto no modo claro | **16,69:1** | ✅ AAA | Leitura confortável. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | `#4C5C54` | Texto suave no modo claro | **7,08:1** | ✅ AAA | Para legendas e apoio. |
| ![#F2F2F2](https://img.shields.io/badge/%23F2F2F2-F2F2F2?style=flat-square) `#F2F2F2` | `#4C5C54` | Texto suave sobre superfície clara | **6,32:1** | ✅ AA | Ainda acima do mínimo. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#EDEDED` | Texto no modo escuro | **17,94:1** | ✅ AAA | Leitura confortável. |
| ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` | `#EDEDED` | Texto sobre superfície escura | **14,56:1** | ✅ AAA | Leitura confortável. |
| ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` | `#A0A0A0` | Texto suave no modo escuro | **6,52:1** | ✅ AA | Para legendas e apoio. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#2F5DFF` | Azul como texto/ícone no escuro | **4,13:1** | ⚠️ AA só para texto grande e ícones | Mesmo tom do claro; ver pontos de atenção abaixo. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#E5383B` | Perigo como texto no escuro (inclui "remover") | **4,96:1** | ✅ AA | Aceitável. |

**Regras que decorrem desses números:**

1. **Cor nunca é a única informação.** Todo estado de urgência traz texto ("Vence hoje") e, quando possível, a posição na lista.
2. **Cada preenchimento tem seu texto**: branco sobre verde, azul e vermelho; texto escuro (par `-ink`) sobre amarelo e laranja nos botões de categoria do modo claro.
3. **Um tom por cor também vale para o contraste**: o azul e o verde usam o mesmo tom nos dois modos, e o texto muda (por exemplo, branco no filtro do Histórico escuro) em vez de a cor ganhar uma versão alternativa.
4. **A cor de destaque do editor (Dashboard) escolhe sozinha o texto** (preto ou branco) pela luminância relativa, com limiar em 0,5 (ver [seção 4.5](#45-regras-de-contraste-do-texto)).
5. **Alvos de toque grandes**: botões com 48 px de altura, filtros com 40 px, botões do menu entre 34 e 44 px e botões redondos entre 40 e 52 px (encolhem junto com a largura do menu).
6. **Respeito a `prefers-reduced-motion`**: animações (como o ícone e os pop-ups) são reduzidas para quem pede menos movimento.
7. **Foco visível**: botões, links e campos mostram um contorno de 2 px na cor primária, com 2 px de afastamento, ao receber foco pelo teclado.

### Pontos de atenção do estado atual

Estes itens vêm direto do protótipo e ficam registrados para a equipe decidir se mantém ou ajusta antes da implementação final:

- **Texto branco sobre o verde `#03A057` (3,40:1).** Passa só como texto grande. Em botões e filtros, que usam 1,1 rem em peso 600, está abaixo de 4,5:1. O tom de hover (`#028046`, 5,03:1) passaria no mínimo.
- **Texto branco nas tarjas amarela (1,80:1) e laranja (2,61:1).** A sombra do texto ajuda um pouco, mas não resolve. Como a regra "nunca só cor" já é cumprida (o prazo vem escrito), o risco está na legibilidade do texto, não na informação.
- **Texto branco nos botões Mercado e Drogaria ativos do modo escuro (1,80:1 e 2,61:1).** Como agora usam os tons padrão (`#F5B700` e `#FF7A00`), o contraste do texto branco é o mesmo das tarjas. No modo claro esses botões usam o par escuro (`-ink`), que passa com folga.
- **Azul `#2F5DFF` como texto ou ícone no modo escuro (4,13:1 sobre preto; 3,35:1 sobre `#1C1C1C`).** Passa para ícones e texto grande, mas fica abaixo de 4,5:1 para texto pequeno. Ao manter um único tom de azul, esse é o custo.
- **Filtros do Histórico no modo claro (4,17:1).** Texto azul `#2F5DFF` sobre a tinta `#E2E8FF`.
- **Texto automático do editor com limiar 0,5.** Verde padrão (3,40:1) e as cores de luminância média que o usuário escolher (como laranjas e vermelhos) recebem texto branco abaixo de 4,5:1; cores muito claras, como o amarelo, recebem texto escuro (9,87:1). Escolher o texto de maior contraste (em vez de um limiar fixo) resolveria os casos restantes.

---

## 9. Tipografia

A aplicação usa a **mesma família do Dashboard**: **Roboto**, com alternativas do sistema caso não carregue. A Roboto (variável, pesos 100 a 900) e a IBM Plex Mono (pesos 500 e 600) são **embutidas no próprio arquivo**, então a aplicação não depende de fontes externas.

```css
font-family: Roboto, 'Noto Sans', 'Droid Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
```

| Uso | Peso | Observação |
| --- | --- | --- |
| Marca "Pague Zero" ao lado do ícone | 800 (extra-negrito) | Em Verde Pague Zero, 1,32 rem |
| Títulos (h1 a h4) | 700 (negrito) na aplicação; 600 (seminegrito) no Dashboard | Mesma família do texto |
| Botões | 600 | Estado ativo do menu e filtros em 700 |
| Rótulos de campo | 600 | Maiúsculas pequenas (0,85 rem, espaçamento de 0,03 em) |
| Texto corrido | 400 (regular) | Tamanho padrão de 1,1 rem e entrelinha de 1,45 |
| Código do voucher e números | Monoespaçada, peso 600 | Única exceção: facilita ler e digitar o código (`IBM Plex Mono`, com `Courier New` de reserva), com algarismos tabulares |

**Escala de tamanhos** (em `rem`, relativa ao tamanho de fonte do navegador, respeitando a preferência do usuário):

| Token | Tamanho | Uso típico |
| --- | --- | --- |
| `--pz-fs-xs` | 0,85 rem | Tarjas, rótulos de campo, mensagens de erro |
| `--pz-fs-sm` | 0,98 rem | Texto secundário, alertas, filtros |
| `--pz-fs-md` | 1,10 rem | Texto padrão, botões |
| `--pz-fs-lg` | 1,32 rem | Marca no cabeçalho, subtítulos |
| `--pz-fs-xl` | 1,72 rem | Títulos de tela |
| `--pz-fs-xxl` | 2,30 rem | Títulos de destaque |

---

## 10. Espaçamento, raios, sombras e vidro

**Espaçamento** (escala de base 4 px):

| Token | Valor | Uso |
| --- | --- | --- |
| `--pz-space-1` | 4 px | Folga mínima entre elementos |
| `--pz-space-2` | 8 px | Entre ícone e texto, entre pílulas |
| `--pz-space-3` | 12 px | Padding de cabeçalho e voucher, espaço entre cards |
| `--pz-space-4` | 16 px | Padding padrão de cartões |
| `--pz-space-5` | 24 px | Padding de botões, respiros |
| `--pz-space-6` | 32 px | Distância entre blocos, afastamento do aviso rápido |
| `--pz-space-7` | 48 px | Respiro de seções |

**Raios de borda** (cantos sempre arredondados: é parte do tom acolhedor):

| Token | Valor | Uso |
| --- | --- | --- |
| `--pz-radius-sm` | 10 px | Voucher, selos pequenos |
| `--pz-radius-md` | 16 px | Alertas, cards de anúncio, área de texto |
| `--radius-field` (Dashboard) | 16 px | Campos do Dashboard |
| `--radius-md` (Dashboard) | 18 px | Painéis de edição |
| `--pz-radius-lg` | 24 px | Cartões e painéis grandes, ilhas do cabeçalho em paisagem |
| `--radius-card` (Dashboard) | 32 px | Cartões do Dashboard |
| `--radius-avatar` (Dashboard) | 36% | Avatares |
| `--pz-radius-pill` | 999 px | Botões, **campos de texto**, filtros, tarjas, cabeçalho em retrato e menu (formato de pílula) |

**Sombras:**

| Token | Valor |
| --- | --- |
| `--pz-shadow-sm` | `0 2px 8px rgba(18, 33, 26, 0.08)` |
| `--pz-shadow-md` | `0 6px 20px rgba(18, 33, 26, 0.12)` |
| `--pz-glass-shadow` (claro) | `0 8px 32px rgba(18, 33, 26, 0.14)` |
| `--pz-glass-shadow` (escuro) | `0 8px 32px rgba(0, 0, 0, 0.6)` |

**Vidro (*liquid glass*).** Menu, aviso rápido, pop-ups e o cabeçalho em retrato usam fundo translúcido com desfoque (`blur 18 px`, saturação 160%), uma borda fina translúcida e um brilho interno na borda superior. Isso deixa o conteúdo "respirar" por trás e dá a sensação de leveza, sem criar barras sólidas pesadas sobre os anúncios. Existe ainda uma **variante suave** (`pz-glass-soft`: fundo branco a 28%, `blur 10 px`, saturação 140%) usada sobre fotos, como nas tarjas do carrossel.

**Barras de rolagem.** A rolagem funciona em todas as áreas, mas as barras ficam **ocultas** em toda a aplicação, para manter o visual limpo.

---

## 11. Layout e responsividade

O layout **não depende de larguras fixas em pixels**: ele muda pela **orientação da janela**. Se a largura for maior que a altura, é paisagem; se for menor ou igual (proporção largura/altura ≤ 1), é retrato. Isso cobre smartphone, tablet e desktop com a mesma lógica.

Todas as páginas compartilham a mesma estrutura: **cabeçalho** (marca, conta, notificações), **conteúdo** (a página selecionada) e **menu de navegação**.

**Paisagem (tablet e desktop)**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    R1["<b>Tela em paisagem</b><br/>largura maior que a altura<br/>tablet e desktop"]
    style R1 fill:#F6F8FA,stroke:#7D8590,stroke-width:1px,color:#16181C
    A1["<b>Painel administrativo</b><br/>1/4 da tela (25%)<br/>login, conta, gerência, doar"]
    style A1 fill:#E8E8E8,stroke:#7D8590,stroke-width:1px,color:#16181C
    H1["<b>Home</b><br/>3/4 da tela (75%)"]
    style H1 fill:#F2F2F2,stroke:#7D8590,stroke-width:1px,color:#16181C
    HD1["<b>Cabeçalho em ilhas</b><br/>faixa transparente, sem vidro<br/>marca à esquerda · conta à direita<br/>ilhas sólidas de 52 px"]
    style HD1 fill:#FFFFFF,stroke:#7D8590,stroke-width:1px,color:#16181C
    CT1["<b>Conteúdo</b><br/>anúncios, filtros<br/>e carrossel"]
    style CT1 fill:#FFFFFF,stroke:#7D8590,stroke-width:1px,color:#16181C
    MN1["<b>Menu central</b><br/>ilha flutuante de até 540 px<br/>sino, Mercados/Drogarias, lupa"]
    style MN1 fill:#E1F4EB,stroke:#7D8590,stroke-width:1px,color:#16181C
    R1 --> A1
    R1 --> H1
    H1 --> HD1
    H1 --> CT1
    H1 --> MN1
```

**Retrato (smartphone)**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    R2["<b>Tela em retrato</b><br/>largura menor ou igual à altura<br/>smartphone"]
    style R2 fill:#F6F8FA,stroke:#7D8590,stroke-width:1px,color:#16181C
    H2["<b>Home em tela cheia</b>"]
    style H2 fill:#F2F2F2,stroke:#7D8590,stroke-width:1px,color:#16181C
    A2["<b>Painel administrativo</b><br/>sobe como gaveta (0,28 s)<br/>tela cheia, com botão redondo de fechar"]
    style A2 fill:#E8E8E8,stroke:#7D8590,stroke-width:1px,color:#16181C
    HD2["<b>Cabeçalho</b><br/>pílula flutuante de vidro<br/>marca, conta e menu da Home"]
    style HD2 fill:#E1F4EB,stroke:#7D8590,stroke-width:1px,color:#16181C
    CT2["<b>Conteúdo</b><br/>anúncios, filtros<br/>e carrossel"]
    style CT2 fill:#FFFFFF,stroke:#7D8590,stroke-width:1px,color:#16181C
    MN2["<b>Menu inferior</b><br/>fixo no rodapé, em vidro<br/>botões redondos e ilha central"]
    style MN2 fill:#E1F4EB,stroke:#7D8590,stroke-width:1px,color:#16181C
    R2 --> H2
    R2 --> A2
    H2 --> HD2
    H2 --> CT2
    H2 --> MN2
```

| Dispositivo | Orientação | Comportamento |
| --- | --- | --- |
| Smartphone | Retrato | Home em tela cheia; área administrativa abre como gaveta de baixo para cima; cabeçalho é uma pílula flutuante de vidro; notificações abrem em tela cheia. |
| Tablet | Paisagem | Painel administrativo (25%) e Home (75%) lado a lado; cabeçalho em ilhas sólidas. |
| Desktop | Paisagem | Mesma divisão 25% e 75%, com mais espaço para a grade de anúncios; notificações abrem em um pop-up pequeno logo abaixo do sino. |

**Detalhes do cabeçalho:**

- **Retrato:** pílula flutuante de vidro, com 12 px de afastamento do topo e 16 px das laterais, cantos totalmente arredondados, borda e sombra de vidro.
- **Paisagem:** a faixa inteira fica **transparente, sem vidro, sem borda e sem sombra**. Só a **marca** (ícone e nome) e o **menu** (sino, Mercados/Drogarias, lupa) ganham, cada um, seu contêiner de **52 px de altura**, com fundo sólido na cor da página (`--pz-bg`) e cantos de 24 px. O botão de conta fica na ponta direita. O menu flutua na coluna central, com largura máxima de 540 px.

**Grade de anúncios:** até **4 colunas** (cada card com no mínimo 220 px), reduzindo para 3 e 2 conforme a tela estreita, **nunca menos de 2 colunas** (os cards "encolhem" em vez de quebrar). O espaço entre cards é de 12 px. A página de loja do estabelecimento usa sempre 2 colunas. O carrossel de destaques rola na horizontal, com encaixe suave e setas que só aparecem quando ainda há para onde rolar.

<p align="center">
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Template padrão em smartphone, orientação retrato" width="260" />
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Template padrão em tablet, orientação paisagem" width="420" />
</p>
<p align="center">
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Template padrão em desktop, orientação paisagem" width="700" />
</p>

---

## 12. Componentes

Todos os componentes seguem os mesmos tokens: cantos arredondados, cores com função fixa e texto sempre legível sobre o preenchimento.

| Componente | Especificação | Quando usar |
| --- | --- | --- |
| **Botão primário** | Altura 48 px, formato pílula, padding lateral de 24 px, fundo ![#03A057](https://img.shields.io/badge/%2303A057-03A057?style=flat-square) `#03A057`, texto branco. Hover e pressionado: `#028046`. Pressionado: escala 0,98. Desabilitado: opacidade 45%. | Ação principal da tela (um por contexto). |
| **Botão "Postar" / "Doar"** | Mesmo formato e mesmo verde. **Desabilitado**: opacidade 45% (verde fosco). **Habilitado**: opacidade total. | Enviar quando o formulário está válido. |
| **Botão secundário** | Altura 48 px, pílula, fundo `--pz-surface-2`, texto `--pz-ink`. | Ações de apoio ("Voltar", "Cancelar"). |
| **Botão de urgência** | Pílula, fundo ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` (hover `#A6281D`), texto branco. Desabilitado: opacidade 45%. | Exclusão, "Cancelar" de risco e ações irreversíveis, com moderação. |
| **Botão discreto** | Sem fundo, texto suave sublinhado. | Links de apoio dentro de formulários. |
| **Botão "Continuar com Google"** | Fundo `--pz-surface`, borda `--pz-border`, centralizado, largura ajustada ao texto (mínimo de 260 px, nunca estoura a tela); o texto quebra entre "Continuar" e "com Google". O botão "Entrar" tem a mesma largura. | Login e cadastro. |
| **Filtro (pílula)** | Altura 40 px, pílula, fundo `--pz-surface-2`, texto suave. **Ativo:** fundo Verde Pague Zero e texto branco. Filtros de lista (Local, Estabelecimento, Categoria etc.) mostram o valor escolhido com uma setinha. | Filtrar a lista de anúncios. |
| **Botões do menu (Mercados, Drogarias, Meus anúncios)** | Pílula de 34 a 44 px de altura, texto de 0,76 a 1,1 rem (encolhem com a largura do menu). **Ativo:** vidro verde; Mercado e Drogaria usam suas cores (ver [seção 2.2](#22-cores-de-categoria)); "Meus anúncios" usa verde sólido. | Navegar entre as listas da Home. |
| **Botão redondo do menu** | Círculo de 40 a 52 px, ícone de 16 a 22 px. | Sino, conta, lupa e ações do menu. |
| **Tarja de validade** | Pílula, texto de 0,85 rem em negrito (0,76 rem na versão pequena), texto branco com sombra leve. Cor pela [escala de validade](#23-escala-de-validade-as-tarjas), sempre com o número de dias em texto. | Sobre cada anúncio. |
| **Voucher** | Fundo ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` no claro e `#1E3FB0` no escuro, texto branco, raio 10 px, código em fonte monoespaçada, botão de copiar em pílula. | Comprovante da reserva e da retirada. |
| **Campo de formulário** | Rótulo em maiúsculas pequenas (0,85 rem, peso 600, texto suave); campo em **formato de pílula** com borda de 1 px, fundo `--pz-field-bg` e padding de 12 × 16 px. A área de texto longo ("Observações") tem cantos de 16 px, não tem alça de redimensionar e cresce conforme o usuário escreve. **Erro:** borda e mensagem em ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B`. | Cadastros, login, anúncio. |
| **Caixa de erro** | Raio 16 px, fundo vermelho a 12% de opacidade, texto ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B`. | Falhas e validações. |
| **Caixa informativa** | Raio 16 px, fundo `--pz-surface-2`, texto suave. | Avisos neutros. |
| **Aviso rápido (toast)** | Pílula de vidro centralizada, a 32 px acima da base, aparece e some sozinho em 0,2 s. | Confirmações ("Reserva feita"). |
| **Selo de notificação** | Círculo de 16 px (mínimo), cor ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` (`--pz-danger`), número branco de 0,72 rem, no canto do sino. | Notificações não lidas. |
| **Pop-up de notificações** | Em paisagem, pop-up pequeno logo abaixo do sino, com a opção de limpar notificações. Em retrato, abre em tela cheia. | Lista de notificações. |
| **Card de anúncio** | Raio 16 px, foto, nome, estabelecimento, quantidade, tarja de validade e botão "+" na mesma linha; encolhe junto com a largura do card. | Home, loja do estabelecimento, carrinho. |
| **Cabeçalho** | Retrato: pílula flutuante de vidro. Paisagem: faixa transparente com ilhas sólidas de 52 px. Marca à esquerda, conta e sino. | Todas as páginas. |
| **Menu de navegação** | Vidro; botões redondos de até 52 px e uma "ilha" central, flutuando sobre o conteúdo (menu inferior em retrato, ilha central no topo em paisagem). | Todas as páginas. |
| **Seletor de cor do editor** | Três controles em **Ajustes > Aparência > Cor do editor**: botão "Cor padrão" (verde), ícone redondo de arco-íris esmaecido com o seletor livre (aceita qualquer cor) e botão "Preto e branco". Ver [seção 4](#4-personalização-individual-da-cor-do-menu-dashboard). | Personalizar a cor do editor do estabelecimento. |
| **Ícones** | Estilo simples e minimalista (traço), herdando a cor do texto do contexto (nunca com cor fixa dentro do SVG). | Reconhecimento rápido das ações. |

<!-- COLE_AQUI: captura dos componentes (botões, filtros, tarjas, voucher, campos, caixas) -->
<p align="center">
  <img width="1000" height="100" alt="imagem de botoes" src="https://github.com/user-attachments/assets/ae1e719e-93e3-4d47-96d2-953606fb753b" />

</p>

---

## 13. Telas (protótipos de alta fidelidade)

As telas abaixo seguem este template.

### Entrada e Home: login, cadastros e grade de anúncios
Login e cadastro dos perfis previstos no escopo (beneficiário e estabelecimento), com o ícone animado em destaque, ao lado da Home, com grade de anúncios, filtros, menu Mercados/Drogarias, carrossel de destaques, tarjas de validade e menu flutuante. A imagem traz ainda a paleta de cores aplicada em cada elemento da tela.

<img width="5517" height="3612" alt="2_ Home_ Mercados (Modo claro)" src="https://github.com/user-attachments/assets/eb3fc1d6-79ab-410d-a127-60dfcfa2b00f" />

### Anúncio e loja do estabelecimento
Detalhe do produto, perfil público e loja do estabelecimento.

<img width="5517" height="3612" alt="Anúncio e loja do estabelecimento (1)" src="https://github.com/user-attachments/assets/bf99dce1-2b9d-427d-895b-c179b1d9cb93" />

### Carrinho e histórico
Visualização dos itens adicionados ao carrinho e consulta do histórico.

<img width="1839" height="1204" alt="Group 20" src="https://github.com/user-attachments/assets/69efdf7f-a052-4aa6-9fe2-1873acfc2898" />

### Notificações
Lista e pop-up de notificações.

<img width="5517" height="3612" alt="Notificação" src="https://github.com/user-attachments/assets/48a525d8-9275-4927-a202-56c6a72956eb" />

### Conta
Visualização, edição e exclusão da conta.

<img width="5517" height="3612" alt="Conta" src="https://github.com/user-attachments/assets/9eda9933-bd58-460b-8e34-856e7f57c86a" />

### Doar (retirada)
Etapa de retirada dos itens, respeitando a privacidade dos dados do beneficiário.

<img width="5517" height="3612" alt="Doar (retirada) (2)" src="https://github.com/user-attachments/assets/f40e719e-e117-4225-86fd-71e9f3fe2287" />

### Painel do estabelecimento e gerência de produtos
Cadastro de produtos, quantidades, validade e relatórios.

<img width="5517" height="3612" alt="Painel do estabelecimento" src="https://github.com/user-attachments/assets/0b067efe-35bd-46d3-9a92-caa72fd670bb" />

### Dashboard do estabelecimento (página pública e editor)
Página do estabelecimento e editor com cor de destaque personalizáve.

<img width="5517" height="3612" alt="Dashboard do estabelecimento" src="https://github.com/user-attachments/assets/5261ecf9-f444-4fb2-8f7e-376f4f95138b" />

---

## 14. Tokens CSS para implementação

Esta é a referência única para o front-end (C#/Razor com CSS em `wwwroot`). **Nenhuma cor de marca é redefinida no modo escuro**; só os neutros, o vidro, as tintas e a tinta do azul do Histórico. Cada cor tem **um tom padrão e, no máximo, um secundário mais escuro**.

```css
:root {
  /* ---------- Marca: UM ÚNICO VERDE (padrão #03A057 | secundário #028046) ---------- */
  --pz-brand:        #03A057;   /* COR PRIMÁRIA (marca, logo, botões, cabeçalho, sucesso) */
  --pz-brand-rgb:    3, 160, 87;
  --pz-brand-hover:  #028046;   /* secundário: hover / pressionado */
  --pz-brand-ink:    #FFFFFF;   /* texto sobre fundo verde */

  /* Tintas do verde (mistura com o fundo) */
  --pz-green-100: color-mix(in srgb, var(--pz-brand) 12%, #FFFFFF);   /* #E1F4EB */
  --pz-green-50:  color-mix(in srgb, var(--pz-brand) 6%,  #FFFFFF);   /* #F0F9F5 */

  /* Apelidos de compatibilidade: todos resolvem para o verde único */
  --pz-primary:       var(--pz-brand);
  --pz-primary-hover: var(--pz-brand-hover);
  --pz-primary-ink:   var(--pz-brand-ink);
  --pz-primary-text:  var(--pz-brand);        /* verde usado como texto/ícone */
  --pz-green-900:     var(--pz-brand-hover);
  --pz-green-700:     var(--pz-brand);
  --pz-green-600:     var(--pz-brand);        /* logo */
  --pz-green-vivid:   var(--pz-brand);        /* sucesso / ação habilitada */
  --pz-green-400:     var(--pz-brand);

  /* ---------- Amarelo (padrão #F5B700 | secundário #D9A404) e Laranja (padrão #FF7A00 | secundário #B85809) ---------- */
  --pz-mercado:       #F5B700;
  --pz-mercado-ink:   #362700;
  --pz-drogaria:      #FF7A00;
  --pz-drogaria-ink:  #361C00;
  --pz-star:          #F5B700;

  /* ---------- Validade (tarjas): reaproveitam os tons padrão ---------- */
  --pz-tarja-longe:   #F5B700;   /* mais de 30 dias */
  --pz-tarja-media:   #FF7A00;   /* 6 a 30 dias */
  --pz-tarja-perto:   #E5383B;   /* até 5 dias */

  /* ---------- Azul (padrão #2F5DFF | secundário #1E3FB0): Voucher e Histórico ---------- */
  --pz-voucher-bg:      #2F5DFF;
  --pz-voucher-bg-dark: #1E3FB0;
  --pz-voucher-ink:     #FFFFFF;
  --pz-blue-700:        #2F5DFF;
  --pz-blue-100:        color-mix(in srgb, #2F5DFF 14%, #FFFFFF);   /* #E2E8FF: tinta do azul padrão */
  --pz-blue-ink:        #2F5DFF;
  --pz-blue-text:       #2F5DFF;   /* azul usado como texto/ícone */

  /* ---------- Vermelho (padrão #E5383B | secundário #A6281D) ---------- */
  --pz-danger:        #E5383B;   /* também o selo de notificação */

  /* ---------- Neutros (modo claro): fora da regra de um tom por cor ---------- */
  --pz-bg:         #FFFFFF;
  --pz-surface:    #F2F2F2;
  --pz-surface-2:  #E8E8E8;
  --pz-field-bg:   #F2F2F2;
  --pz-border:     #E2E2E2;
  --pz-ink:        #12211A;
  --pz-ink-soft:   #4C5C54;

  /* ---------- Vidro ---------- */
  --pz-glass-bg:        rgba(255, 255, 255, 0.55);
  --pz-glass-border:    rgba(255, 255, 255, 0.65);
  --pz-glass-highlight: rgba(255, 255, 255, 0.9);
  --pz-glass-blur:      18px;
  --pz-glass-shadow:    0 8px 32px rgba(18, 33, 26, 0.14);

  /* ---------- Tipografia ---------- */
  --pz-font-body:    Roboto, 'Noto Sans', 'Droid Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  --pz-font-display: var(--pz-font-body);
  --pz-font-mono:    'IBM Plex Mono', 'Courier New', monospace;   /* só no código do voucher e em números */
  --pz-fs-xs: 0.85rem;  --pz-fs-sm: 0.98rem;  --pz-fs-md: 1.1rem;
  --pz-fs-lg: 1.32rem;  --pz-fs-xl: 1.72rem;  --pz-fs-xxl: 2.3rem;

  /* ---------- Espaçamento, raios e sombras ---------- */
  --pz-space-1: 4px;  --pz-space-2: 8px;  --pz-space-3: 12px; --pz-space-4: 16px;
  --pz-space-5: 24px; --pz-space-6: 32px; --pz-space-7: 48px;
  --pz-radius-sm: 10px; --pz-radius-md: 16px; --pz-radius-lg: 24px; --pz-radius-pill: 999px;
  --pz-shadow-sm: 0 2px 8px rgba(18, 33, 26, 0.08);
  --pz-shadow-md: 0 6px 20px rgba(18, 33, 26, 0.12);

  /* ---------- Layout ---------- */
  --pz-admin-width: 25%;
  --pz-home-width:  75%;
  --pz-menu-height: 72px;

  /* ---------- Editor (Dashboard): cor livre, personalizável por usuário (padrão = verde da marca) ---------- */
  --color-accent:          #03A057;   /* editAccent: qualquer hex escolhido; "mono" = #16181C (claro) / #FFFFFF (escuro) */
  --color-accent-dark:     #028046;   /* mapa EDIT_ACCENT_DARK_BY_BASE (só as 5 cores do produto); qualquer outra cor: canais RGB x 0,78 */
  --color-accent-ink:      #FFFFFF;   /* #16181C quando a luminância relativa da cor passa de 0,5 */
  --color-accent-rgb:      3, 160, 87;
  --color-accent-dark-rgb: 2, 128, 70;

  /* ---------- Dashboard: formas e cores base ---------- */
  --color-card:    #FFFFFF;
  --color-ink:     #16181C;
  --color-sienna:  #E5383B;                 /* perigo no Dashboard (mesmo vermelho padrão) */
  --edit-logout-ink: #A6281D;               /* "remover"/"sair" no claro: tom secundário do vermelho */
  --color-line:    rgba(22, 24, 28, 0.12);
  --radius-card:   32px;
  --radius-lg:     24px;
  --radius-md:     18px;
  --radius-field:  16px;
  --radius-pill:   999px;
  --radius-avatar: 36%;
}

/* ---------- Modo escuro: SOMENTE neutros, vidro e tintas ---------- */
[data-theme="dark"] {
  --pz-bg:         #000000;
  --pz-surface:    #1C1C1C;
  --pz-surface-2:  #282828;
  --pz-field-bg:   #121212;
  --pz-border:     #3A3A3A;
  --pz-ink:        #EDEDED;
  --pz-ink-soft:   #A0A0A0;

  /* O verde da marca (--pz-brand) NÃO muda: é o mesmo tom exato. */
  --pz-green-100:  color-mix(in srgb, var(--pz-brand) 22%, #000000);   /* #012313 */
  --pz-green-50:   color-mix(in srgb, var(--pz-brand) 12%, #000000);   /* #00130A */

  /* Azul: o tom padrão (#2F5DFF) é o mesmo; só a tinta dos filtros e o texto deles mudam */
  --pz-blue-700:   #2F5DFF;
  --pz-blue-100:   rgba(47, 93, 255, 0.22);
  --pz-blue-ink:   #FFFFFF;   /* texto do filtro Histórico no escuro */
  --pz-blue-text:  #2F5DFF;
  /* .pz-voucher { background: var(--pz-voucher-bg-dark); } */

  --pz-glass-bg:        rgba(20, 20, 20, 0.55);
  --pz-glass-border:    rgba(255, 255, 255, 0.12);
  --pz-glass-highlight: rgba(255, 255, 255, 0.08);
  --pz-glass-shadow:    0 8px 32px rgba(0, 0, 0, 0.6);
}

/* ---------- Dashboard: modo escuro independente (só telas de edição) ---------- */
body.edit-dark-mode {
  --home-bg:        #000000;
  --home-page-bg:   #000000;
  --edit-bg:        #121214;
  --edit-surface:   #1E1E20;
  --edit-surface-2: #2A2A2C;
  --edit-input-bg:  #2A2A2C;
  --edit-sidebar:   #171719;
  --edit-ink:       #F2F2F7;
  --edit-line:      rgba(255, 255, 255, 0.14);
  --edit-logout-ink:#E5383B;   /* vermelho padrão no escuro */
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
}
```

---
