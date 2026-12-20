# 1. Documentação de Contexto

## Introdução

O desperdício de produtos ainda adequados ao consumo representa um desafio significativo ao longo das cadeias de abastecimento global e nacional [1]. Dados do Pacto Contra a Fome indicam que milhões de toneladas de alimentos são desperdiçadas anualmente no Brasil, em diferentes etapas do ciclo produtivo e comercial [2]. Embora existam iniciativas importantes, como bancos de alimentos e instituições solidárias, há oportunidades para utilizar a tecnologia como meio de ampliar a conexão entre estabelecimentos comerciais e a população.

Diante desse cenário, este projeto propõe a **Pague Zero**, uma plataforma digital de redistribuição solidária. Seu **principal objetivo é contribuir para a redução do desperdício** no setor varejista, especialmente em supermercados e drogarias [3], promovendo, consequentemente, a assistência social. A solução busca estabelecer um canal ágil para que produtos próximos ao vencimento, que ainda mantenham suas condições de segurança e qualidade, sejam destinados aos beneficiários elegíveis.

## Problema

O problema central que este projeto busca solucionar é a **dificuldade de conectar, em tempo hábil, estabelecimentos que possuem produtos próximos ao vencimento, mas ainda adequados ao uso, a potenciais beneficiários e instituições aptas a recebê-los, evitando o descarte de itens que ainda podem ser aproveitados.**

No contexto varejista, a proximidade da data de validade frequentemente resulta no descarte de produtos que ainda apresentam condições adequadas de consumo ou utilização. Para itens sujeitos a regulamentações específicas, como alimentos, medicamentos e insumos veterinários, sua destinação exige cuidados relacionados à segurança, à rastreabilidade e às condições de armazenamento. Atualmente, entraves burocráticos e receios relacionados à responsabilidade legal podem desestimular a doação direta por parte dos estabelecimentos comerciais, contribuindo para o desperdício [7].

## Objetivos

**Objetivo Geral**

Desenvolver uma aplicação web que facilite a redistribuição segura de produtos próximos ao vencimento e ainda adequados ao uso, conectando estabelecimentos comerciais a beneficiários e entidades parceiras, com o propósito de contribuir para a redução do desperdício.

**Objetivos Específicos**

* **Otimizar a conexão direta:** Facilitar a integração entre estabelecimentos comerciais, beneficiários e entidades parceiras para a redistribuição de produtos próximos ao vencimento.
* **Garantir a rastreabilidade e a segurança:** Proporcionar maior controle e segurança no processo de doação, permitindo acompanhar a disponibilização, reserva e retirada dos produtos.
* **Estabelecer critérios de elegibilidade:** Assegurar que o recebimento dos produtos respeite os critérios de elegibilidade definidos pela plataforma.
* **Promover a transparência e a gestão de dados:** Disponibilizar informações consolidadas sobre as doações realizadas, permitindo o acompanhamento das ações pelos estabelecimentos participantes.


## Justificativa

A criação do Pague Zero justifica-se pela necessidade ambiental e social de reduzir o desperdício e redistribuir produtos que, de outra forma, seriam descartados pelos estabelecimentos comerciais. A iniciativa é amparada pela **Lei nº 15.224/2025**<sup>4</sup>, que instituiu a Política Nacional de Combate à Perda e ao Desperdício de Alimentos e prevê o incentivo ao uso de aplicativos e plataformas digitais para conectar doadores e beneficiários. Os medicamentos, por sua vez, estão sujeitos a regulamentações sanitárias específicas, cabendo ao estabelecimento doador avaliar e assegurar que sua disponibilização esteja em conformidade com as normas vigentes.

Soluções tradicionais, como os bancos de alimentos, desempenham um papel fundamental, porém podem enfrentar limitações logísticas na coleta de pequenos volumes de produtos com prazos de validade reduzidos (ex.: 2 a 5 dias). O Pague Zero atua como uma solução complementar, permitindo que o beneficiário realize a **retirada direta** no estabelecimento doador, reduzindo a necessidade de transporte intermediário.

A plataforma oferece benefícios para todos os envolvidos:
1. **Para os estabelecimentos comerciais:** Redução dos custos operacionais relacionados ao descarte e à destinação de resíduos, além do fortalecimento da responsabilidade social corporativa por meio de ações rastreáveis.
2. **Para os beneficiários de alimentos:** Acesso facilitado, digno e ágil a produtos essenciais disponíveis em sua região.
3. **Para os beneficiários de medicamentos:** Possibilidade de acesso a medicamentos, respeitando as restrições sanitárias, os requisitos de supervisão e a retenção de receita médica, quando aplicáveis e conforme as exigências do estabelecimento doador.

A aplicação vai além de um simples classificado digital, incorporando mecanismos de controle de volume, monitoramento dos prazos de validade e adequação às exigências legais e sanitárias aplicáveis a cada categoria de produto.

## Público-alvo e Questões Éticas

O sistema contempla dois perfis distintos, orientados por regras de negócio que refletem o compromisso com a responsabilidade social, a proteção de dados e a distribuição ética dos produtos:

1. **Estabelecimentos Comerciais:** Varejistas, como supermercados e drogarias, interessados em reduzir o descarte de produtos.
   * *Garantia ética e legal:* O estabelecimento não seleciona os beneficiários com base em critérios subjetivos ou discriminatórios. Além disso, permanece sob sua responsabilidade garantir que os produtos disponibilizados estejam adequados ao uso e dentro do prazo de validade no momento da retirada.

2. **Beneficiários (Pessoas Físicas):** Usuários que acessam a plataforma para consultar, selecionar e reservar produtos de acordo com suas necessidades. O acesso às doações está condicionado aos critérios de elegibilidade definidos pelo estabelecimento doador. Essas condições são apresentadas no momento da seleção, sendo sua verificação realizada presencialmente pelo próprio estabelecimento. Entre os critérios possíveis estão: apresentação do CadÚnico, comprovação de inscrição em programas sociais, apresentação de documentos como CPF, receita médica ou ausência de restrições para retirada. As condições são estabelecidas individualmente por cada estabelecimento doador [5].
   * *Garantia ética (LGPD e democratização):* A plataforma realiza o gerenciamento das informações dos beneficiários, restringindo o acesso dos estabelecimentos comerciais a dados pessoais, como CPF completo, histórico financeiro e demais informações sensíveis, em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD) [6]. O processo de retirada ocorre por meio da validação de um código gerado pelo sistema. Além disso, são estabelecidos limites de cotas por usuário, com o objetivo de evitar a concentração de doações e promover a distribuição mais equilibrada dos produtos disponíveis.
