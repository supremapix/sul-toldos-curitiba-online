export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  cover: string;
  coverAlt: string;
  intro: string[];
  sections: BlogSection[];
  faq: BlogFaq[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "toldo-retratil-ou-fixo-qual-escolher-curitiba",
    title: "Toldo retrátil ou fixo: qual escolher em Curitiba? Guia completo",
    description:
      "Compare toldo retrátil articulado, toldo fixo e cobertura em policarbonato em Curitiba: preços a partir de R$ 220/m², quando escolher cada modelo e como pedir o orçamento.",
    date: "2026-12-06",
    dateLabel: "6 de dezembro de 2026",
    cover: "/assets/blog/capa-toldo-retratil-ou-fixo.svg",
    coverAlt:
      "Fachada de comércio em Curitiba com toldo fixo e toldo retrátil — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "Curitiba pede um toldo que aguente chuva forte, vento e sol intenso — às vezes tudo no mesmo dia. Por isso a escolha entre toldo retrátil e toldo fixo não é só estética: ela define quanto do espaço você usa, quanto protege e quanto gasta com manutenção ao longo dos anos.",
      "Neste guia, comparamos os modelos mais instalados em comércios de Curitiba — toldo fixo, toldo retrátil articulado e cobertura em policarbonato — com os preços de referência publicados neste guia, para você decidir com os dados na mão antes de pedir o orçamento.",
    ],
    sections: [
      {
        heading: "A escolha certa começa pelo uso do espaço",
        paragraphs: [
          "Antes de comparar modelos, responda: o que o toldo precisa cobrir e quando? Uma vitrine precisa de proteção contínua, todos os dias. Uma área de mesas de restaurante precisa de sombra no almoço e de céu aberto à noite. Uma garagem ou passagem precisa de luz natural sem abrir mão da proteção contra a chuva.",
          "Em Curitiba, some a isso o clima: chuvas frequentes, rajadas de vento e grande variação térmica. A estrutura precisa suportar água acumulada e variação de temperatura sem perder resistência — por isso os projetos sob medida levam em conta o local, a fixação disponível e o uso real do espaço.",
        ],
      },
      {
        heading: "Toldo fixo: proteção contínua para vitrines e entradas",
        paragraphs: [
          "O toldo fixo é instalado permanentemente sobre vitrines, portas e entradas. Ele protege o vidro do sol direto, reduz o calor interno e mantém a fachada sempre coberta — sem precisar abrir ou fechar nada.",
          "É o modelo mais indicado para lojas, farmácias, confeitarias, clínicas e qualquer comércio que precisa de proteção todos os dias. Os toldos fixos comerciais em lona vinílica partem de R$ 220/m², conforme a referência publicada neste guia. O preço final varia de acordo com as dimensões, o material e a fixação necessária.",
          "Na fachada, a lona pode receber a logomarca da empresa impressa em alta definição — em projetos de fachada comercial sob medida, a impressão digital ou o recorte da logomarca já está incluída na cotação, conforme solicitado.",
        ],
        list: [
          "Melhor para: vitrines, entradas, fachadas e proteção permanente",
          "Vantagem: proteção contínua, sem operação diária",
          "Material: lona vinílica, estrutura em aço galvanizado ou alumínio",
          "Preço de referência: a partir de R$ 220/m²",
        ],
      },
      {
        heading: "Toldo retrátil articulado: flexibilidade para bares e restaurantes",
        paragraphs: [
          "O toldo retrátil articulado permite estender ou recolher a cobertura conforme o clima e o movimento. Aberto, ele amplia a área de mesas na calçada; recolhido, devolve a fachada e a luz natural ao salão.",
          "É o modelo preferido de restaurantes, bares e cafés de Curitiba, que usam a calçada como extensão do salão. Os toldos retráteis manuais partem de R$ 250/m² e os automáticos partem de R$ 380/m², conforme os valores de referência deste guia.",
          "Os toldos retráteis articulados e os fechamentos verticais em lona transparente são ideais para expandir o espaço útil do salão sem obra — e o fechamento vertical em PVC cristal, a partir de R$ 220/m², protege contra vento e chuva mantendo a visibilidade.",
        ],
        list: [
          "Melhor para: restaurantes, bares, cafés e áreas de mesas",
          "Vantagem: abre e fecha conforme o clima e o movimento",
          "Material: lona acrílica ou vinílica, braços articulados",
          "Preço de referência: manual a partir de R$ 250/m²; automático a partir de R$ 380/m²",
        ],
      },
      {
        heading: "Cobertura em policarbonato: luz natural com proteção UV",
        paragraphs: [
          "A cobertura em policarbonato protege da chuva sem fechar a luz natural. É a escolha mais comum para garagens, passagens, entradas de clínicas e escritórios e áreas de convivência que precisam ficar claras.",
          "Existem dois tipos: o policarbonato compacto, que é maciço, e o alveolar, que tem canais internos. A escolha não depende só da aparência — compare cor, transparência, espessura e fabricante das chapas em cada proposta, e peça que o orçamento diga se inclui estrutura, fixação, arremates e escoamento da água. As coberturas em policarbonato partem de R$ 240/m².",
        ],
        list: [
          "Melhor para: garagens, passagens, entradas e áreas que precisam de luz",
          "Vantagem: proteção contra chuva com entrada de luz natural",
          "Material: policarbonato alveolar ou compacto, estrutura metálica",
          "Preço de referência: a partir de R$ 240/m²",
        ],
      },
      {
        heading: "Comparativo rápido: retrátil, fixo ou policarbonato",
        paragraphs: [
          "Resumindo os valores de referência publicados neste guia — o preço final de cada projeto varia conforme dimensões, material e fixação, e deve ser confirmado no orçamento:",
        ],
        list: [
          "Toldo fixo em lona vinílica: a partir de R$ 220/m² — proteção contínua",
          "Toldo retrátil articulado manual: a partir de R$ 250/m² — abre e fecha",
          "Toldo retrátil automático: a partir de R$ 380/m² — acionamento motorizado",
          "Cobertura em policarbonato: a partir de R$ 240/m² — luz natural com proteção UV",
          "Fechamento vertical em PVC cristal: a partir de R$ 220/m² — proteção lateral transparente",
        ],
      },
      {
        heading: "Como pedir o orçamento sem erro",
        paragraphs: [
          "O primeiro passo não precisa de visita: envie fotos do local e as medidas aproximadas. Com isso, a empresa consegue dizer se o projeto é viável, qual modelo faz sentido e qual é a faixa de preço.",
          "Depois, confirme na visita técnica gratuita o que está incluído no valor: estrutura, fixação, arremates, escoamento da água, impressão da logomarca e prazo de fabricação e montagem. Peça os prazos separados para medição, fabricação e montagem — e, se a instalação precisa acontecer antes de uma inauguração ou fora do expediente, avise antes e solicite a previsão por escrito.",
          "Toldos fixos que avançam sobre calçadas públicas podem requerer autorização de fachada em algumas regiões de Curitiba — confirme esse ponto com a empresa antes de fechar.",
        ],
      },
    ],
    faq: [
      {
        q: "Qual a diferença entre toldo retrátil e fixo para comércios?",
        a: "O toldo retrátil articulado permite estender ou recolher o toldo conforme as condições climáticas, ideal para áreas de mesas de restaurantes e calçadas. O toldo fixo de fachada é instalado permanentemente, proporcionando proteção contínua de vitrines e entradas.",
      },
      {
        q: "Quanto custa um toldo retrátil em Curitiba?",
        a: "Os toldos retráteis manuais partem de R$ 250/m² e os automáticos partem de R$ 380/m², conforme os valores de referência deste guia. O preço final varia de acordo com as dimensões, o material e a fixação necessária — confirme o valor total no orçamento.",
      },
      {
        q: "Toldo fixo precisa de alvará da prefeitura?",
        a: "Toldos fixos que avançam sobre calçadas públicas podem requerer autorização de fachada em algumas regiões de Curitiba. A empresa orienta os clientes corporativos sobre a melhor altura de instalação.",
      },
      {
        q: "Qual o melhor toldo para restaurantes e bares?",
        a: "Os toldos retráteis articulados e os fechamentos verticais em lona transparente são ideais para expandir o espaço útil do salão, protegendo as mesas da chuva e do vento sem fechar a vista.",
      },
      {
        q: "Fazem manutenção ou troca de lona em estruturas antigas?",
        a: "Sim. Se a estrutura metálica antiga de ferro ou alumínio está em boas condições, é possível trocar apenas a lona desbotada ou rasgada por uma novinha, com as cores e o logo atualizados da empresa — além de reformas completas, lubrificação de engrenagens e pintura de ferragens.",
      },
    ],
  },
  {
    slug: "quanto-custa-toldo-em-curitiba-preco-m2",
    title: "Quanto custa um toldo em Curitiba? Preço por m² e o que muda o valor",
    description:
      "Preços de referência de toldos em Curitiba: fixo a partir de R$ 220/m², retrátil manual a partir de R$ 250/m² e policarbonato a partir de R$ 240/m². Veja o que muda o valor final.",
    date: "2026-12-06",
    dateLabel: "6 de dezembro de 2026",
    cover: "/assets/blog/capa-quanto-custa-toldo.svg",
    coverAlt:
      "Medição de toldo em Curitiba com trena — preço a partir de R$ 220/m², Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "A primeira pergunta de quem vai instalar um toldo em Curitiba é sempre a mesma: quanto custa por metro quadrado? A resposta curta está neste guia — toldos fixos comerciais em lona vinílica partem de R$ 220/m² — mas o valor final de um projeto depende do modelo, do material, do tamanho e das condições de instalação.",
      "Neste artigo, reunimos os preços de referência publicados neste guia e explicamos, item por item, o que faz o valor subir ou cair — para você pedir o orçamento sabendo exatamente o que comparar.",
    ],
    sections: [
      {
        heading: "Preços de referência do guia",
        paragraphs: [
          "Os valores abaixo são as referências publicadas neste guia para projetos comerciais em Curitiba e região metropolitana. Eles servem para comparar modelos — o preço final de cada projeto varia conforme dimensões, material e fixação, e deve ser confirmado no orçamento:",
        ],
        list: [
          "Toldo fixo comercial em lona vinílica: a partir de R$ 220/m²",
          "Toldo retrátil articulado manual: a partir de R$ 250/m²",
          "Toldo retrátil automático: a partir de R$ 380/m²",
          "Cobertura em policarbonato alveolar: a partir de R$ 240/m²",
          "Fechamento vertical em PVC cristal: a partir de R$ 220/m²",
        ],
      },
      {
        heading: "O que muda o valor final",
        paragraphs: [
          "Dois toldos com o mesmo tamanho podem ter preços bem diferentes. Os fatores que mais pesam no orçamento são:",
        ],
        list: [
          "Tamanho e área: quanto maior a área, maior o consumo de lona e estrutura — mas o preço por m² tende a cair em projetos grandes.",
          "Material da lona: lona vinílica é a referência de entrada; a lona acrílica premium, com fibra pigmentada em massa, resiste mais ao desbotamento e custa mais.",
          "Estrutura: aço galvanizado ou alumínio, com espessura e fixação dimensionadas para o local e para o vento da região.",
          "Acionamento: o retrátil manual parte de R$ 250/m²; o automático, com motor, parte de R$ 380/m².",
          "Logomarca impressa: em projetos de fachada comercial sob medida, a impressão digital de alta definição da logomarca já está incluída na cotação, conforme solicitado.",
          "Instalação: altura, acesso ao local, necessidade de montagem fora do horário comercial e deslocamento podem alterar o custo — confirme antes de fechar.",
        ],
      },
      {
        heading: "Como funciona o orçamento",
        paragraphs: [
          "O orçamento começa com fotos do local e medidas aproximadas — não é preciso esperar a visita para ter uma primeira faixa de preço. A visita técnica é gratuita e serve para confirmar as medidas exatas, avaliar a fixação disponível e fechar o que está incluído.",
          "Na hora de comparar propostas, peça que o orçamento diga, por escrito, o que está incluído: estrutura, fixação, arremates, escoamento da água, impressão da logomarca e os prazos separados de medição, fabricação e montagem. Propostas sem esses itens não são comparáveis.",
        ],
      },
      {
        heading: "Formas de pagamento",
        paragraphs: [
          "Para empresas, as condições publicadas neste guia são: faturamento em boleto bancário, parcelamento em até 12x no cartão de crédito corporativo e desconto de 10% para pagamentos à vista via PIX. Confirme as condições com a empresa no momento do orçamento.",
        ],
      },
      {
        heading: "Durabilidade: o custo ao longo dos anos",
        paragraphs: [
          "O preço por m² é só parte da conta. Uma lona barata que desbota em dois anos sai mais cara do que uma lona de qualidade que dura uma década. As referências de durabilidade publicadas neste guia são: lonas vinílicas Sansuy de 5 a 8 anos, lonas acrílicas importadas de 8 a 12 anos sob sol e chuva constantes, e estruturas metálicas de aço galvanizado ou alumínio com mais de 20 anos.",
          "Os serviços contam com garantia por escrito em contrato de até 5 anos para as partes metálicas estruturais. Para manter a lona, lave a cada 3 meses apenas com água fria, detergente neutro e escova de cerdas macias — nunca use cloro ou produtos abrasivos, pois removem a camada protetora contra UV.",
        ],
      },
    ],
    faq: [
      {
        q: "Quanto custa um toldo comercial por metro quadrado?",
        a: "Os toldos fixos comerciais em lona vinílica partem de R$ 220/m². Toldos retráteis manuais partem de R$ 250/m² e coberturas em policarbonato partem de R$ 240/m². O preço final varia de acordo com as dimensões, o material e a fixação necessária.",
      },
      {
        q: "A visita técnica e as medidas são gratuitas?",
        a: "Sim, a visita técnica de medição é gratuita. Antes de agendar, confirme se a avaliação inicial pode ser feita por fotos, se a visita presencial é necessária e se existe taxa de deslocamento.",
      },
      {
        q: "Quais as formas de pagamento disponíveis para PJ?",
        a: "Faturamento em boleto bancário para empresas, parcelamento em até 12x no cartão de crédito corporativo e desconto de 10% para pagamentos à vista via PIX.",
      },
      {
        q: "A lona personalizada com logotipo já está incluída no preço?",
        a: "Sim, para projetos de fachada comercial sob medida, a impressão digital de alta definição ou o recorte digital em alta aderência da logomarca já está incluída na cotação, conforme solicitado.",
      },
      {
        q: "Qual a durabilidade de uma cobertura comercial?",
        a: "Estruturas metálicas de aço galvanizado ou alumínio duram mais de 20 anos. As lonas vinílicas Sansuy duram de 5 a 8 anos e as lonas acrílicas importadas duram de 8 a 12 anos sob sol e chuva constantes.",
      },
    ],
  },
  {
    slug: "policarbonato-alveolar-ou-compacto-qual-escolher-curitiba",
    title: "Policarbonato alveolar ou compacto em Curitiba: qual escolher",
    description:
      "Alveolar ou compacto? Compare transparência, resistência e preço da cobertura de policarbonato em Curitiba a partir de R$ 240/m² e escolha certo.",
    date: "2026-12-07",
    dateLabel: "7 de dezembro de 2026",
    cover: "/assets/blog/capa-policarbonato-alveolar-compacto.svg",
    coverAlt:
      "Cobertura de policarbonato sobre garagem em Curitiba — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "A cobertura de policarbonato protege da chuva sem fechar a luz natural — por isso é a escolha mais comum para garagens, passagens e entradas de comércios em Curitiba. Mas na hora de fechar o projeto aparece a dúvida: chapa alveolar ou chapa compacta?",
      "A diferença está na seção da chapa: o policarbonato compacto é maciço, e o alveolar possui canais internos. Neste guia, comparamos os dois com os critérios publicados neste guia — vão, uso, estrutura, transparência e preço de referência — para você decidir com os dados na mão antes de pedir o orçamento.",
    ],
    sections: [
      {
        heading: "O que muda entre alveolar e compacto",
        paragraphs: [
          "O policarbonato compacto tem seção maciça, como uma chapa sólida. O policarbonato alveolar possui canais internos ao longo da chapa. Essa diferença de seção muda a aparência, a passagem de luz e o comportamento da cobertura — por isso a escolha não depende só do aspecto da chapa.",
          "Antes de decidir, compare a aparência, a passagem de luz e as especificações do fabricante de cada modelo. A escolha depende do vão a cobrir, do uso do espaço e da estrutura disponível — e não só do preço por metro quadrado.",
        ],
      },
      {
        heading: "Compare antes de decidir: vão, uso e estrutura",
        paragraphs: [
          "O primeiro passo é medir o vão e entender o uso: uma garagem precisa de proteção contínua contra chuva e granizo; uma passagem precisa de luz natural o dia todo; a entrada de uma clínica ou escritório precisa de aparência limpa e acabamento cuidadoso.",
          "Com o vão e o uso definidos, compare cor, transparência, espessura e fabricante das chapas em cada proposta. Peça que o orçamento diga se inclui estrutura, fixação, arremates e escoamento da água — sem esses itens, duas propostas não são comparáveis.",
        ],
        list: [
          "Vão: a distância a cobrir define a chapa e a estrutura necessárias",
          "Uso: garagem, passagem, entrada ou área de convivência",
          "Estrutura: aço galvanizado ou alumínio, dimensionada para o local",
          "Ficha técnica: cor, transparência, espessura e fabricante da chapa",
        ],
      },
      {
        heading: "Dilatação: um detalhe que não pode faltar no projeto",
        paragraphs: [
          "As chapas de policarbonato se expandem e contraem com a temperatura. Por isso a instalação precisa seguir a ficha do fabricante para fixação, folgas e acessórios — sem a folga correta, a chapa pode empenar ou forçar a estrutura com o tempo.",
          "Na visita técnica, confirme como o projeto prevê a dilatação: quais acessórios serão usados, como fica o escoamento da água e qual é a garantia contra amarelamento e intempéries. São perguntas simples que evitam dor de cabeça depois da obra pronta.",
        ],
      },
      {
        heading: "Preço de referência e garantia",
        paragraphs: [
          "As coberturas em policarbonato partem de R$ 240/m², conforme a referência publicada neste guia. O preço final varia conforme o vão, a espessura e o tipo da chapa, a estrutura e a fixação necessária — confirme o valor total no orçamento.",
          "As coberturas em policarbonato contam com garantia contra amarelamento e intempéries por até 10 anos, e as estruturas metálicas contam com garantia por escrito em contrato de até 5 anos. Confirme as condições de garantia no momento do orçamento.",
        ],
        list: [
          "Cobertura em policarbonato: a partir de R$ 240/m²",
          "Garantia contra amarelamento e intempéries: até 10 anos",
          "Estruturas metálicas: garantia por escrito em contrato de até 5 anos",
        ],
      },
      {
        heading: "Onde a cobertura de policarbonato é mais usada",
        paragraphs: [
          "Em Curitiba, as coberturas de policarbonato são mais usadas em garagens, passagens, entradas de clínicas e escritórios e áreas de convivência que precisam ficar claras. A proteção contra a chuva vem sem fechar a luz natural — o que mantém o ambiente agradável durante o dia.",
          "Para comércios, a cobertura também valoriza a fachada: a entrada coberta protege clientes da chuva e mantém a vitrine visível. Combine com a visita técnica gratuita para confirmar as medidas exatas e a fixação ideal na fachada da sua empresa.",
        ],
      },
      {
        heading: "Como pedir o orçamento sem erro",
        paragraphs: [
          "O orçamento começa com fotos do local e medidas aproximadas — não é preciso esperar a visita para ter uma primeira faixa de preço. A visita técnica é gratuita e serve para confirmar as medidas exatas e fechar o que está incluído.",
          "Peça que o orçamento diga, por escrito, o que está incluído: estrutura, fixação, arremates, escoamento da água e os prazos separados de medição, fabricação e montagem. E confirme como o projeto prevê a dilatação das chapas, seguindo a ficha do fabricante.",
        ],
      },
    ],
    faq: [
      {
        q: "Qual a diferença entre policarbonato alveolar e compacto?",
        a: "O policarbonato compacto tem seção maciça, como uma chapa sólida. O policarbonato alveolar possui canais internos ao longo da chapa. Essa diferença muda a aparência, a passagem de luz e o comportamento da cobertura.",
      },
      {
        q: "Qual dos dois deixa passar mais luz?",
        a: "Depende do modelo, da cor e da espessura da chapa. Compare a ficha técnica do fabricante e peça para ver uma amostra antes de decidir — a transparência varia entre os modelos e as cores disponíveis.",
      },
      {
        q: "A cobertura de policarbonato amarela com o tempo?",
        a: "As coberturas em policarbonato contam com garantia contra amarelamento e intempéries por até 10 anos, conforme as condições publicadas neste guia. Confirme as condições de garantia no momento do orçamento.",
      },
      {
        q: "É preciso prever dilatação na instalação?",
        a: "Sim. As chapas de policarbonato se expandem e contraem com a temperatura, e a instalação precisa seguir a ficha do fabricante para fixação, folgas e acessórios.",
      },
      {
        q: "Quanto custa uma cobertura de policarbonato em Curitiba?",
        a: "As coberturas em policarbonato partem de R$ 240/m², conforme a referência publicada neste guia. O preço final varia conforme o vão, a espessura e o tipo da chapa, a estrutura e a fixação necessária.",
      },
    ],
  },
  {
    slug: "troca-de-lona-de-toldo-em-curitiba-quando-trocar",
    title: "Troca de lona de toldo em Curitiba: quando trocar e quanto economiza",
    description:
      "Lona desbotada ou rasgada? Veja quando vale trocar só a lona do toldo em Curitiba, a economia de até 50% e como pedir o orçamento.",
    date: "2026-12-07",
    dateLabel: "7 de dezembro de 2026",
    cover: "/assets/blog/capa-troca-de-lona-toldo.svg",
    coverAlt:
      "Troca de lona de toldo de loja em Curitiba — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "A lona do toldo desbotou, rasgou ou perdeu a cor? Antes de trocar o toldo inteiro, vale avaliar a troca só da lona: quando a estrutura metálica está em boas condições, é possível trocar apenas a lona desbotada ou rasgada por uma novinha, com as cores e o logo atualizados da empresa.",
      "Neste guia, explicamos quando a troca de lona vale a pena para o seu comércio em Curitiba, quanto dá para economizar e o que vem incluído no serviço — com os dados publicados neste guia, sem surpresa no orçamento.",
    ],
    sections: [
      {
        heading: "Os sinais de que a lona pede troca",
        paragraphs: [
          "A lona é a parte do toldo que mais sofre com sol e chuva. Os sinais mais comuns de que chegou a hora da troca são o desbotamento, que deixa a fachada com aspecto de descuido, e os rasgos, que comprometem a proteção contra chuva e a imagem do comércio.",
          "Também vale avaliar a troca quando a logomarca na lona já não representa a empresa — mudança de nome, de cores ou de identidade visual. A lona nova é a oportunidade de atualizar a comunicação visual da fachada sem trocar a estrutura.",
        ],
        list: [
          "Lona desbotada pelo sol, com cores apagadas",
          "Rasgos ou desgaste que comprometem a proteção",
          "Logomarca desatualizada na fachada",
          "Lona com manchas que não saem na limpeza",
        ],
      },
      {
        heading: "Trocar a lona ou o toldo inteiro?",
        paragraphs: [
          "A decisão depende do estado da estrutura metálica. Se a estrutura de ferro ou alumínio está em boas condições, a troca só da lona é o caminho: você preserva a estrutura antiga e renova a cobertura e a comunicação visual.",
          "A economia é relevante: ao preservar a estrutura metálica, a troca de lona oferece uma economia de até 50% sobre um toldo novo. A visita técnica gratuita avalia o estado da estrutura e confirma se a troca só da lona é viável para o seu comércio.",
        ],
        list: [
          "Estrutura em boas condições: troque só a lona",
          "Economia de até 50% sobre um toldo novo",
          "Lona nova com cores e logo atualizados da empresa",
          "A visita técnica gratuita confirma a viabilidade",
        ],
      },
      {
        heading: "O que a troca de lona inclui",
        paragraphs: [
          "A troca de lona é feita sob medida para a sua estrutura, com impressão digital UV de alta resolução do logotipo da empresa — ou recorte digital em película vinílica de alta aderência sobre a lona, conforme o projeto.",
          "Além da lona nova, o serviço inclui reformas completas quando necessário: lubrificação de engrenagens, pintura de ferragens e revisão da estrutura. Tudo para o toldo voltar a funcionar como novo, sem obra na fachada.",
        ],
      },
      {
        heading: "Quanto dura a lona nova",
        paragraphs: [
          "A durabilidade depende do material escolhido. As referências publicadas neste guia são: lonas vinílicas Sansuy de 5 a 8 anos e lonas acrílicas importadas de 8 a 12 anos sob sol e chuva constantes. As estruturas metálicas de aço galvanizado ou alumínio duram mais de 20 anos.",
          "Os serviços contam com garantia por escrito em contrato de até 5 anos para as partes metálicas estruturais. Na hora de escolher o material, compare a durabilidade com o preço — uma lona de qualidade que dura uma década sai mais barata do que uma lona barata que desbota em dois anos.",
        ],
      },
      {
        heading: "Como cuidar da lona depois da troca",
        paragraphs: [
          "A manutenção da lona é simples e faz diferença na durabilidade: lave a cada 3 meses apenas com água fria, detergente neutro e escova de cerdas macias. Nunca use cloro ou produtos abrasivos, pois removem a camada protetora contra UV.",
          "Com a limpeza em dia, a lona nova mantém a cor e a proteção por muito mais tempo — e a fachada do seu comércio continua vendendo todos os dias.",
        ],
      },
      {
        heading: "Como pedir o orçamento",
        paragraphs: [
          "O orçamento começa com fotos do local e medidas aproximadas — não é preciso esperar a visita para ter uma primeira faixa de preço. A visita técnica é gratuita e serve para confirmar as medidas exatas, avaliar o estado da estrutura e fechar o que está incluído.",
          "A montagem é flexível: a instalação pode ser agendada inclusive aos fins de semana ou fora do horário de expediente comercial, para não interromper o atendimento do seu comércio. Confirme no orçamento o que está incluído — lona, impressão da logomarca, fixação e prazo de fabricação e montagem.",
        ],
      },
    ],
    faq: [
      {
        q: "Quando vale trocar só a lona em vez do toldo inteiro?",
        a: "Quando a estrutura metálica de ferro ou alumínio está em boas condições. Nesse caso, é possível trocar apenas a lona desbotada ou rasgada por uma novinha, com as cores e o logo atualizados da empresa. A visita técnica gratuita avalia o estado da estrutura e confirma a viabilidade.",
      },
      {
        q: "Quanto economiza a troca de lona?",
        a: "Ao preservar a estrutura metálica antiga, a troca de lona oferece uma economia de até 50% sobre um toldo novo, conforme a referência publicada neste guia.",
      },
      {
        q: "A logomarca pode ser refeita na lona nova?",
        a: "Sim. A lona nova recebe a impressão digital UV de alta resolução do logotipo da empresa, ou o recorte digital em película vinílica de alta aderência sobre a lona, conforme o projeto.",
      },
      {
        q: "Quanto tempo dura a lona nova?",
        a: "As lonas vinílicas Sansuy duram de 5 a 8 anos e as lonas acrílicas importadas duram de 8 a 12 anos sob sol e chuva constantes. As estruturas metálicas de aço galvanizado ou alumínio duram mais de 20 anos.",
      },
      {
        q: "Como cuidar da lona depois da troca?",
        a: "Lave a cada 3 meses apenas com água fria, detergente neutro e escova de cerdas macias. Nunca use cloro ou produtos abrasivos, pois removem a camada protetora contra UV.",
      },
    ],
  },
  {
    slug: "cobertura-para-garagem-em-curitiba-policarbonato-ou-lona",
    title: "Cobertura para garagem em Curitiba: policarbonato ou lona?",
    description:
      "Cobertura para garagem e passagem em Curitiba: policarbonato a partir de R$ 240/m² ou toldo fixo a partir de R$ 220/m², vantagens de cada um e como orçar.",
    date: "2026-12-08",
    dateLabel: "8 de dezembro de 2026",
    cover: "/assets/blog/capa-cobertura-garagem-curitiba.svg",
    coverAlt:
      "Garagem em Curitiba com cobertura em policarbonato translúcido sobre o carro — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "Quem procura cobertura para garagem em Curitiba geralmente quer três coisas ao mesmo tempo: proteger o carro da chuva e do sol, não escurecer a entrada da casa ou da empresa e não transformar a garagem em um forno nos dias quentes. É exatamente aí que a escolha do material faz diferença.",
      "Neste guia, comparamos as duas soluções mais instaladas em garagens e passagens — a cobertura em policarbonato e o toldo fixo em lona — com os preços de referência publicados neste guia, para você decidir antes de pedir o orçamento. Se ainda está comparando modelos, veja também o guia [toldo retrátil ou fixo: qual escolher em Curitiba](/blog/toldo-retratil-ou-fixo-qual-escolher-curitiba).",
    ],
    sections: [
      {
        heading: "O que a cobertura da garagem precisa resolver em Curitiba",
        paragraphs: [
          "Curitiba alterna chuva forte, vento e sol intenso, às vezes no mesmo dia. A cobertura da garagem precisa suportar água acumulada e variação de temperatura sem perder resistência, escoar a água para o lugar certo e proteger o veículo sem fechar a luz natural da entrada.",
          "Antes de comparar materiais, observe o local: a garagem é aberta ou fechada nas laterais? A passagem precisa continuar clara durante o dia? Existe parede ou estrutura disponível para fixação? Essas respostas pesam mais do que o preço por metro quadrado isolado — e são conferidas na visita técnica gratuita.",
        ],
        list: [
          "Proteção contra chuva, sol direto e sujeira sobre o veículo",
          "Luz natural na garagem, na passagem e na entrada",
          "Escoamento da água sem cair sobre a calçada ou o vizinho",
          "Estrutura e fixação adequadas ao local, sob medida",
        ],
      },
      {
        heading: "Cobertura em policarbonato: luz natural com proteção UV",
        paragraphs: [
          "A cobertura em policarbonato protege da chuva sem fechar a luz natural, com proteção UV. É a escolha mais comum para garagens, passagens, entradas de clínicas e escritórios e áreas de convivência que precisam ficar claras — a garagem continua iluminada durante o dia, sem depender de lâmpada acesa.",
          "Existem dois tipos de chapa: o policarbonato alveolar, que tem canais internos, e o compacto, que é maciço. A escolha não depende só da aparência: compare cor, transparência, espessura e fabricante das chapas em cada proposta, como detalhamos no artigo [policarbonato alveolar ou compacto: qual escolher](/blog/policarbonato-alveolar-ou-compacto-qual-escolher-curitiba). As coberturas em policarbonato partem de R$ 240/m², conforme a referência publicada neste guia.",
        ],
        list: [
          "Melhor para: garagens, passagens e entradas que precisam de luz",
          "Vantagem: proteção contra chuva com entrada de luz natural",
          "Material: policarbonato alveolar ou compacto, estrutura metálica",
          "Preço de referência: a partir de R$ 240/m²",
        ],
      },
      {
        heading: "Toldo fixo em lona: sombra total e custo menor por m²",
        paragraphs: [
          "O toldo fixo em lona vinílica é instalado permanentemente e cria sombra total sobre a vaga. Para quem quer o carro totalmente protegido do sol — por exemplo, em garagens de comércios, estacionamentos e áreas de carga — ele é a solução direta, com o menor preço de referência deste guia: toldos fixos comerciais em lona vinílica partem de R$ 220/m².",
          "A contrapartida é a luz: a lona fecha a entrada de luz natural, e a garagem fica mais escura durante o dia. Em compensação, a lona pode receber a logomarca da empresa impressa em alta definição, o que transforma a cobertura da garagem ou da entrada em parte da fachada comercial. Veja os valores completos no artigo [quanto custa um toldo em Curitiba](/blog/quanto-custa-toldo-em-curitiba-preco-m2).",
        ],
        list: [
          "Melhor para: sombra total, garagens comerciais e áreas de carga",
          "Vantagem: proteção contínua e menor preço por m²",
          "Material: lona vinílica, estrutura em aço galvanizado ou alumínio",
          "Preço de referência: a partir de R$ 220/m²",
        ],
      },
      {
        heading: "Comparativo rápido para garagem e passagem",
        paragraphs: [
          "Resumindo os valores de referência publicados neste guia — o preço final de cada projeto varia conforme dimensões, material e fixação, e deve ser confirmado no orçamento:",
        ],
        list: [
          "Cobertura em policarbonato: a partir de R$ 240/m² — luz natural com proteção UV",
          "Toldo fixo em lona vinílica: a partir de R$ 220/m² — sombra total, proteção contínua",
          "Estruturas metálicas de aço galvanizado ou alumínio: durabilidade de mais de 20 anos",
          "Lonas vinílicas Sansuy: 5 a 8 anos; lonas acrílicas importadas: 8 a 12 anos",
        ],
      },
      {
        heading: "Atendimento em Curitiba e na região metropolitana",
        paragraphs: [
          "As empresas listadas neste guia atendem Curitiba inteira — do Centro ao Pinheirinho, do Batel ao Boqueirão, no Água Verde, no Portão, no CIC e no Santa Felicidade — e as cidades da região metropolitana, como São José dos Pinhais, Colombo, Pinhais, Araucária e Campo Largo. Cada empresa responde pelo próprio orçamento, prazo e garantia, então compare as propostas com os mesmos itens incluídos.",
          "Se a estrutura antiga da garagem ainda está firme, nem sempre é preciso começar do zero: quando a estrutura metálica está em boas condições, é possível trocar apenas a lona desbotada ou rasgada, com economia de até 50% sobre um toldo novo, como explicamos no artigo sobre [troca de lona de toldo em Curitiba](/blog/troca-de-lona-de-toldo-em-curitiba-quando-trocar).",
        ],
      },
      {
        heading: "Como pedir o orçamento da cobertura sem erro",
        paragraphs: [
          "O primeiro passo não precisa de visita: envie fotos da garagem ou da passagem e as medidas aproximadas pelo WhatsApp. Com isso, a empresa consegue dizer se o projeto é viável, qual material faz sentido e qual é a faixa de preço.",
          "Depois, confirme na visita técnica gratuita o que está incluído no valor: estrutura, fixação, arremates e escoamento da água. Peça que a proposta diga a espessura e o fabricante das chapas de policarbonato ou o tipo de lona, e os prazos separados para medição, fabricação e montagem. Dúvidas gerais estão reunidas na [página de perguntas frequentes](/faq).",
        ],
      },
    ],
    faq: [
      {
        q: "Qual é a melhor cobertura para garagem em Curitiba?",
        a: "Depende do uso: a cobertura em policarbonato, a partir de R$ 240/m², protege da chuva mantendo a luz natural; o toldo fixo em lona vinílica, a partir de R$ 220/m², dá sombra total com o menor preço por m². A visita técnica gratuita confirma qual solução cabe no local.",
      },
      {
        q: "Quanto custa uma cobertura de garagem em policarbonato?",
        a: "As coberturas em policarbonato partem de R$ 240/m², conforme a referência publicada neste guia. O preço final varia de acordo com as dimensões, a espessura e o fabricante das chapas, a estrutura e a fixação necessária.",
      },
      {
        q: "Cobertura de policarbonato escurece a garagem?",
        a: "Não: o policarbonato protege da chuva e do sol com proteção UV sem fechar a luz natural, por isso é a escolha mais comum para garagens, passagens e entradas que precisam ficar claras durante o dia.",
      },
      {
        q: "Dá para aproveitar a estrutura antiga da garagem?",
        a: "Se a estrutura metálica antiga de ferro ou alumínio está em boas condições, é possível trocar apenas a lona desbotada ou rasgada por uma nova, com economia de até 50% sobre um toldo novo, conforme a referência publicada neste guia.",
      },
      {
        q: "A visita técnica para medir a garagem é gratuita?",
        a: "Sim, a visita técnica é gratuita e sem compromisso. Antes dela, envie fotos do local e as medidas aproximadas para a empresa avaliar a viabilidade e a faixa de preço.",
      },
    ],
  },
  {
    slug: "fechamento-vertical-pvc-cristal-em-curitiba",
    title: "Fechamento vertical em PVC cristal em Curitiba: guia completo",
    description:
      "Fechamento vertical em PVC cristal em Curitiba a partir de R$ 220/m²: protege mesas e varandas do vento e da chuva sem fechar a vista. Veja quando usar.",
    date: "2026-12-08",
    dateLabel: "8 de dezembro de 2026",
    cover: "/assets/blog/capa-fechamento-vertical-pvc-cristal.svg",
    coverAlt:
      "Área de mesas de restaurante em Curitiba protegida por fechamento vertical em PVC cristal transparente — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "Em Curitiba, o vento e a chuva lateral são o que mais esvazia área externa de restaurante, bar e café. O fechamento vertical em PVC cristal resolve esse problema sem obra: ele fecha as laterais da área de mesas com uma lona transparente que protege contra vento e chuva mantendo a visibilidade de quem está dentro e de quem passa na rua.",
      "Neste guia, explicamos quando o fechamento vertical faz sentido, quanto custa a partir dos valores de referência publicados neste guia e como ele se combina com o toldo retrátil articulado. Para comparar os modelos de cobertura, veja também [toldo retrátil ou fixo: qual escolher em Curitiba](/blog/toldo-retratil-ou-fixo-qual-escolher-curitiba).",
    ],
    sections: [
      {
        heading: "O que é o fechamento vertical em PVC cristal",
        paragraphs: [
          "O fechamento vertical é uma cortina de lona transparente em PVC cristal instalada nas laterais de uma área coberta — a calçada de um restaurante, a varanda de um café, a lateral de uma garagem ou de uma área de convivência. Ele funciona como uma parede transparente removível: protege do vento e da chuva que entra de lado, sem fechar a vista nem a luz natural.",
          "É diferente de uma parede de alvenaria ou de vidro fixo: o fechamento em PVC cristal expande o espaço útil do salão sem obra, pode ser recolhido quando o tempo abre e não altera a fachada de forma permanente.",
        ],
      },
      {
        heading: "Quando ele vale a pena para bares e restaurantes",
        paragraphs: [
          "Os toldos retráteis articulados e os fechamentos verticais em lona transparente são ideais para expandir o espaço útil do salão, protegendo as mesas da chuva e do vento sem fechar a vista. Na prática, a combinação funciona assim: o retrátil cobre por cima e abre ou fecha conforme o clima e o movimento; o fechamento vertical protege as laterais nos dias de vento e chuva lateral.",
          "Para o comércio, o ganho é direto: as mesas da calçada continuam utilizáveis em dias em que, sem proteção lateral, os clientes pediriam para entrar ou iriam embora. Em bairros de grande movimento gastronômico, como no Batel, no Centro, no Água Verde e no Santa Felicidade, essa diferença aparece no faturamento dos dias de chuva.",
        ],
        list: [
          "Melhor para: restaurantes, bares, cafés e áreas de mesas na calçada",
          "Vantagem: protege do vento e da chuva lateral sem fechar a vista",
          "Material: lona transparente em PVC cristal",
          "Preço de referência: a partir de R$ 220/m²",
        ],
      },
      {
        heading: "Quanto custa o fechamento vertical em PVC cristal",
        paragraphs: [
          "O fechamento vertical em PVC cristal parte de R$ 220/m², conforme o valor de referência publicado neste guia. O preço final varia de acordo com as dimensões, a fixação necessária e o sistema de abertura escolhido — por isso o orçamento precisa ser feito sobre as medidas reais do local.",
          "Para montar o conjunto completo da área externa, some os valores de referência: toldo retrátil manual a partir de R$ 250/m², retrátil automático a partir de R$ 380/m² e fechamento vertical em PVC cristal a partir de R$ 220/m². O comparativo completo de preços está no artigo [quanto custa um toldo em Curitiba](/blog/quanto-custa-toldo-em-curitiba-preco-m2).",
        ],
      },
      {
        heading: "PVC cristal ou lona comum nas laterais?",
        paragraphs: [
          "A lona comum fecha a lateral por completo: protege, mas escurece o ambiente e esconde o salão de quem passa na rua — justamente o contrário do que um restaurante quer. O PVC cristal é transparente, então mantém a visibilidade nos dois sentidos e a entrada de luz natural, como uma vitrine protegida.",
          "É a mesma lógica da cobertura em policarbonato nas garagens e passagens: proteger sem escurecer. Se o seu caso é cobertura por cima com luz natural, veja o guia de [cobertura para garagem em Curitiba](/blog/cobertura-para-garagem-em-curitiba-policarbonato-ou-lona) e o comparativo [policarbonato alveolar ou compacto](/blog/policarbonato-alveolar-ou-compacto-qual-escolher-curitiba).",
        ],
      },
      {
        heading: "Cuidados e manutenção do PVC cristal",
        paragraphs: [
          "Como as demais lonas, o PVC cristal pede limpeza periódica para manter a transparência: lave a cada 3 meses apenas com água fria, detergente neutro e escova de cerdas macias. Nunca use cloro ou produtos abrasivos, pois eles removem a camada protetora contra UV e aceleram o desgaste do material.",
          "Se o fechamento ou o toldo antigo já estão desbotados ou rasgados, mas a estrutura metálica está em boas condições, é possível trocar apenas a lona, com economia de até 50% sobre um toldo novo — veja quando vale a pena no artigo sobre [troca de lona de toldo em Curitiba](/blog/troca-de-lona-de-toldo-em-curitiba-quando-trocar).",
        ],
      },
      {
        heading: "Como pedir o orçamento do fechamento vertical",
        paragraphs: [
          "Envie fotos da área de mesas ou da varanda e as medidas aproximadas das laterais pelo WhatsApp. Com isso, a empresa avalia a viabilidade, o sistema de abertura e a faixa de preço antes da visita.",
          "Na visita técnica gratuita, confirme o que está incluído no valor: material, fixação, arremates e prazo de fabricação e montagem. Se a instalação precisa acontecer fora do expediente do restaurante, avise antes e solicite a previsão por escrito. Outras dúvidas estão na [página de perguntas frequentes](/faq).",
        ],
      },
    ],
    faq: [
      {
        q: "Quanto custa o fechamento vertical em PVC cristal em Curitiba?",
        a: "O fechamento vertical em PVC cristal parte de R$ 220/m², conforme o valor de referência publicado neste guia. O preço final varia conforme as dimensões, a fixação e o sistema de abertura — confirme o valor total no orçamento.",
      },
      {
        q: "O fechamento vertical protege mesmo do vento e da chuva?",
        a: "Sim: ele fecha as laterais da área coberta com lona transparente em PVC cristal, protegendo as mesas do vento e da chuva lateral sem fechar a vista nem a luz natural.",
      },
      {
        q: "Precisa de obra para instalar o fechamento vertical?",
        a: "Não. Os fechamentos verticais em lona transparente expandem o espaço útil do salão sem obra e podem ser recolhidos quando o tempo abre, sem alterar a fachada de forma permanente.",
      },
      {
        q: "Ele combina com toldo retrátil articulado?",
        a: "Sim, é a combinação mais usada por restaurantes, bares e cafés: o toldo retrátil articulado cobre por cima e abre ou fecha conforme o clima, e o fechamento vertical protege as laterais. O retrátil manual parte de R$ 250/m² e o automático, de R$ 380/m².",
      },
      {
        q: "Como limpar o PVC cristal sem danificar?",
        a: "Lave a cada 3 meses apenas com água fria, detergente neutro e escova de cerdas macias. Nunca use cloro ou produtos abrasivos, pois removem a camada protetora contra UV.",
      },
    ],
  },
  {
    slug: "toldo-para-varanda-em-curitiba-retratil-ou-fixo",
    title: "Toldo para varanda em Curitiba: retrátil ou fixo?",
    description:
      "Toldo para varanda em Curitiba: retrátil manual a partir de R$ 250/m², automático R$ 380/m² e fixo R$ 220/m². Veja qual modelo combina com a sua varanda.",
    date: "2026-12-09",
    dateLabel: "9 de dezembro de 2026",
    cover: "/assets/blog/capa-toldo-varanda-curitiba.svg",
    coverAlt:
      "Varanda de apartamento em Curitiba com toldo retrátil articulado sobre mesa e cadeiras — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "A varanda é o espaço que mais muda com um toldo em Curitiba: ela deixa de ser um canto quente demais no verão e molhado demais na chuva para virar área de estar, de trabalho e de refeições o ano inteiro. A dúvida mais comum é o modelo — retrátil ou fixo?",
      "Neste guia, comparamos as opções mais instaladas em varandas de apartamentos e casas de Curitiba, com os preços de referência publicados neste guia, para você decidir antes de pedir o orçamento. Se ainda está comparando modelos em geral, veja também o guia [toldo retrátil ou fixo: qual escolher em Curitiba](/blog/toldo-retratil-ou-fixo-qual-escolher-curitiba).",
    ],
    sections: [
      {
        heading: "O que a varanda pede no clima de Curitiba",
        paragraphs: [
          "Curitiba alterna chuva forte, vento e sol intenso, às vezes no mesmo dia. Na varanda, isso significa sol direto sobre os móveis em parte do dia, chuva de vento molhando o piso e variação térmica que pede sombra sem fechar a luz da sala.",
          "Antes de comparar modelos, observe três pontos: para que lado a varanda recebe sol, se existe parede ou estrutura firme para fixação e se você quer abrir e fechar a cobertura conforme o momento ou prefere proteção permanente, sem operação diária. Essas respostas são conferidas na visita técnica gratuita.",
        ],
        list: [
          "Sombra sobre mesa, cadeiras e plantas nas horas de sol direto",
          "Proteção contra chuva de vento sem fechar a luz natural",
          "Fixação adequada à parede ou à estrutura da varanda, sob medida",
          "Abertura total quando você quer céu aberto e vista livre",
        ],
      },
      {
        heading: "Toldo retrátil articulado: o queridinho das varandas",
        paragraphs: [
          "O toldo retrátil articulado estende e recolhe a lona conforme o clima e o uso. Aberto, ele cria sombra sobre a mesa e protege a varanda; recolhido, devolve a vista e a luz natural à sala. É o modelo mais pedido para varandas de apartamentos e áreas gourmet em Curitiba.",
          "Os toldos retráteis manuais partem de R$ 250/m² e os automáticos partem de R$ 380/m², conforme os valores de referência deste guia. O preço final varia de acordo com as dimensões, o material da lona e a fixação necessária — por isso o orçamento sob medida é indispensável.",
        ],
        list: [
          "Melhor para: varandas de apartamentos, áreas gourmet e terraços",
          "Vantagem: abre e fecha conforme o clima e o momento",
          "Material: lona acrílica ou vinílica, braços articulados",
          "Preço de referência: manual a partir de R$ 250/m²; automático a partir de R$ 380/m²",
        ],
      },
      {
        heading: "Toldo fixo e cobertura em policarbonato na varanda",
        paragraphs: [
          "Quando a varanda precisa de proteção contínua — por exemplo, para proteger móveis, plantas e o piso todos os dias, sem abrir e fechar nada — o toldo fixo em lona vinílica é a solução direta, a partir de R$ 220/m². A contrapartida é a luz: a lona cria sombra total e a varanda fica mais escura durante o dia.",
          "Já a cobertura em policarbonato, a partir de R$ 240/m², protege da chuva mantendo a luz natural, com proteção UV. Ela combina com varandas que funcionam como extensão da sala e precisam continuar claras, como explicamos no artigo [cobertura para garagem em Curitiba: policarbonato ou lona](/blog/cobertura-para-garagem-em-curitiba-policarbonato-ou-lona) — a lógica de escolha é a mesma para varandas e passagens.",
        ],
        list: [
          "Toldo fixo em lona vinílica: a partir de R$ 220/m² — sombra total, proteção contínua",
          "Cobertura em policarbonato: a partir de R$ 240/m² — chuva fora, luz natural dentro",
          "Fechamento vertical em PVC cristal: a partir de R$ 220/m² — vento e chuva sem fechar a vista",
        ],
      },
      {
        heading: "E o vento e a chuva lateral na varanda?",
        paragraphs: [
          "Em varandas abertas, a chuva de vento entra pela lateral mesmo com o toldo aberto. Para esses casos, o fechamento vertical em PVC cristal protege contra vento e chuva mantendo a visibilidade, a partir de R$ 220/m² — ele pode complementar o toldo retrátil e transformar a varanda em um espaço utilizável também nos dias frios de Curitiba. Veja os detalhes no artigo [fechamento vertical em PVC cristal em Curitiba](/blog/fechamento-vertical-pvc-cristal-em-curitiba).",
        ],
      },
      {
        heading: "Atendimento em Curitiba e na região metropolitana",
        paragraphs: [
          "As empresas listadas neste guia atendem Curitiba inteira — do Centro ao Pinheirinho, do Batel ao Boqueirão, no Água Verde, no Portão, no CIC e no Santa Felicidade — e as cidades da região metropolitana, como São José dos Pinhais, Colombo, Pinhais, Araucária e Campo Largo. Cada empresa responde pelo próprio orçamento, prazo e garantia, então compare as propostas com os mesmos itens incluídos.",
          "A durabilidade também entra na conta: lonas vinílicas Sansuy duram de 5 a 8 anos, lonas acrílicas importadas de 8 a 12 anos e estruturas metálicas mais de 20 anos. A limpeza da lona é simples: a cada 3 meses, com água fria, detergente neutro e escova macia — nunca cloro ou produtos abrasivos.",
        ],
      },
      {
        heading: "Como pedir o orçamento do toldo da varanda",
        paragraphs: [
          "O primeiro passo não precisa de visita: envie fotos da varanda e as medidas aproximadas pelo WhatsApp. Com isso, a empresa consegue dizer se o projeto é viável, qual modelo faz sentido e qual é a faixa de preço. Veja os valores completos no artigo [quanto custa um toldo em Curitiba](/blog/quanto-custa-toldo-em-curitiba-preco-m2).",
          "Depois, confirme na visita técnica gratuita o que está incluído no valor: estrutura, fixação, arremates e escoamento da água. Peça que a proposta diga o tipo de lona e os prazos separados para medição, fabricação e montagem. Dúvidas gerais estão reunidas na [página de perguntas frequentes](/faq).",
        ],
      },
    ],
    faq: [
      {
        q: "Qual é o melhor toldo para varanda de apartamento em Curitiba?",
        a: "O toldo retrátil articulado é o mais pedido para varandas: ele abre para criar sombra e recolhe para devolver a vista e a luz natural. Os manuais partem de R$ 250/m² e os automáticos de R$ 380/m², conforme a referência publicada neste guia.",
      },
      {
        q: "Quanto custa um toldo para varanda em Curitiba?",
        a: "Os valores de referência deste guia são: toldo fixo em lona vinílica a partir de R$ 220/m², retrátil manual a partir de R$ 250/m², retrátil automático a partir de R$ 380/m² e cobertura em policarbonato a partir de R$ 240/m². O preço final varia conforme dimensões, material e fixação.",
      },
      {
        q: "Toldo de varanda protege da chuva de vento?",
        a: "O toldo protege por cima; para a chuva que entra pela lateral, o fechamento vertical em PVC cristal, a partir de R$ 220/m², protege contra vento e chuva mantendo a visibilidade da varanda.",
      },
      {
        q: "A visita técnica para medir a varanda é gratuita?",
        a: "Sim, a visita técnica é gratuita e sem compromisso. Antes dela, envie fotos da varanda e as medidas aproximadas para a empresa avaliar a viabilidade e a faixa de preço.",
      },
      {
        q: "Quanto tempo dura a lona do toldo da varanda?",
        a: "Lonas vinílicas Sansuy duram de 5 a 8 anos e lonas acrílicas importadas de 8 a 12 anos. A limpeza a cada 3 meses, com água fria, detergente neutro e escova macia, ajuda a conservar o material.",
      },
    ],
  },
  {
    slug: "toldo-para-fachada-comercial-com-logomarca-curitiba",
    title: "Toldo para fachada comercial com logomarca em Curitiba",
    description:
      "Toldo para fachada comercial em Curitiba a partir de R$ 220/m², com logomarca impressa na lona: proteja a vitrine, reduza o calor e divulgue a sua loja.",
    date: "2026-12-09",
    dateLabel: "9 de dezembro de 2026",
    cover: "/assets/blog/capa-toldo-fachada-comercial-curitiba.svg",
    coverAlt:
      "Fachada de loja em Curitiba com toldo fixo comercial de lona vermelha sobre a vitrine — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "Na fachada de uma loja em Curitiba, o toldo trabalha em três frentes ao mesmo tempo: protege a vitrine do sol e da chuva, reduz o calor dentro do salão e divulga a empresa para quem passa na calçada — principalmente quando a logomarca vai impressa na lona.",
      "Neste guia, mostramos como escolher o toldo de fachada comercial com os preços de referência publicados neste guia, o que pedir no orçamento e como a impressão da logomarca entra no projeto. Para comparar modelos, veja também [toldo retrátil ou fixo: qual escolher em Curitiba](/blog/toldo-retratil-ou-fixo-qual-escolher-curitiba).",
    ],
    sections: [
      {
        heading: "Por que a fachada comercial pede um toldo",
        paragraphs: [
          "Vitrine com sol direto desbota produtos, esquenta o salão e afasta quem está na calçada. Em Curitiba, some a chuva frequente: sem cobertura, a entrada da loja molha, o piso escorrega e o cliente não para para olhar a vitrine.",
          "O toldo fixo instalado permanentemente sobre vitrines, portas e entradas resolve os três problemas de uma vez: sombra contínua, entrada protegida e uma superfície grande e visível para a identidade da empresa, sem precisar abrir ou fechar nada durante o expediente.",
        ],
        list: [
          "Proteção da vitrine contra sol direto, chuva e desbotamento",
          "Menos calor dentro do salão e mais conforto para o cliente",
          "Entrada e calçada em frente à loja sempre cobertas",
          "Logomarca visível para quem passa a pé ou de carro",
        ],
      },
      {
        heading: "Toldo fixo com logomarca: o padrão das lojas",
        paragraphs: [
          "O toldo fixo comercial em lona vinílica parte de R$ 220/m², conforme a referência publicada neste guia, e é o modelo mais indicado para lojas, farmácias, confeitarias, clínicas e qualquer comércio que precisa de proteção todos os dias.",
          "Na fachada, a lona pode receber a logomarca da empresa impressa em alta definição — em projetos de fachada comercial sob medida, a impressão digital ou o recorte da logomarca já está incluída na cotação, conforme solicitado. Envie o arquivo da logomarca junto com as fotos da fachada para a empresa montar a proposta completa.",
        ],
        list: [
          "Melhor para: vitrines, entradas, fachadas e proteção permanente",
          "Vantagem: proteção contínua e divulgação da marca na lona",
          "Material: lona vinílica, estrutura em aço galvanizado ou alumínio",
          "Preço de referência: a partir de R$ 220/m²",
        ],
      },
      {
        heading: "E quando o comércio usa a calçada com mesas?",
        paragraphs: [
          "Restaurantes, bares e cafés que usam a calçada como extensão do salão costumam preferir o toldo retrátil articulado: aberto, ele amplia a área de mesas; recolhido, devolve a fachada e a luz natural. Os retráteis manuais partem de R$ 250/m² e os automáticos de R$ 380/m².",
          "Para os dias de vento e chuva, o fechamento vertical em PVC cristal, a partir de R$ 220/m², protege as mesas mantendo a visibilidade da rua, como detalhamos no artigo [fechamento vertical em PVC cristal em Curitiba](/blog/fechamento-vertical-pvc-cristal-em-curitiba).",
        ],
      },
      {
        heading: "Estrutura antiga na fachada: trocar só a lona?",
        paragraphs: [
          "Se a fachada já tem uma estrutura metálica firme, nem sempre é preciso começar do zero: quando a estrutura antiga de ferro ou alumínio está em boas condições, é possível trocar apenas a lona desbotada ou rasgada por uma nova — já com a logomarca atualizada — com economia de até 50% sobre um toldo novo. Veja quando vale a pena no artigo sobre [troca de lona de toldo em Curitiba](/blog/troca-de-lona-de-toldo-em-curitiba-quando-trocar).",
        ],
      },
      {
        heading: "Atendimento em Curitiba e na região metropolitana",
        paragraphs: [
          "As empresas listadas neste guia atendem Curitiba inteira — do Centro ao Pinheirinho, do Batel ao Boqueirão, no Água Verde, no Portão, no CIC e no Santa Felicidade — e as cidades da região metropolitana, como São José dos Pinhais, Colombo, Pinhais, Araucária e Campo Largo. Cada empresa responde pelo próprio orçamento, prazo e garantia, então compare as propostas com os mesmos itens incluídos.",
          "Para empresas, as condições publicadas neste guia incluem boleto para pessoa jurídica, parcelamento em até 12x no cartão corporativo e 10% de desconto à vista via PIX, com nota fiscal em todas as obras e garantia por escrito em contrato de até 5 anos nas partes metálicas.",
        ],
      },
      {
        heading: "Como pedir o orçamento da fachada sem erro",
        paragraphs: [
          "Envie fotos da fachada, as medidas aproximadas da vitrine e o arquivo da logomarca pelo WhatsApp. Com isso, a empresa avalia a viabilidade, o modelo indicado e a faixa de preço. Veja os valores completos no artigo [quanto custa um toldo em Curitiba](/blog/quanto-custa-toldo-em-curitiba-preco-m2).",
          "Na visita técnica gratuita, confirme o que está incluído: estrutura, fixação, arremates, escoamento da água e a impressão da logomarca. Peça os prazos separados para medição, fabricação e montagem — a montagem pode ser flexível, inclusive em fins de semana e fora do horário comercial, conforme a empresa. Dúvidas gerais estão na [página de perguntas frequentes](/faq).",
        ],
      },
    ],
    faq: [
      {
        q: "Quanto custa um toldo para fachada comercial em Curitiba?",
        a: "O toldo fixo comercial em lona vinílica parte de R$ 220/m², conforme a referência publicada neste guia. O preço final varia de acordo com as dimensões, o material e a fixação necessária.",
      },
      {
        q: "A logomarca impressa na lona está incluída no preço?",
        a: "Em projetos de fachada comercial sob medida, a impressão digital ou o recorte da logomarca já está incluída na cotação, conforme solicitado. Envie o arquivo da logomarca junto com as fotos da fachada para a empresa montar a proposta.",
      },
      {
        q: "Toldo fixo ou retrátil para a fachada da loja?",
        a: "Para vitrines e entradas que precisam de proteção todos os dias, o toldo fixo a partir de R$ 220/m² é o padrão. Para bares e restaurantes que usam a calçada com mesas, o retrátil manual a partir de R$ 250/m² ou o automático a partir de R$ 380/m² dá flexibilidade conforme o clima.",
      },
      {
        q: "Dá para aproveitar a estrutura antiga da fachada?",
        a: "Se a estrutura metálica antiga está em boas condições, é possível trocar apenas a lona desbotada ou rasgada por uma nova, com economia de até 50% sobre um toldo novo, conforme a referência publicada neste guia.",
      },
      {
        q: "A visita técnica para medir a fachada é gratuita?",
        a: "Sim, a visita técnica é gratuita e sem compromisso, com visitas de segunda a sábado. Antes dela, envie fotos da fachada e as medidas aproximadas para a empresa avaliar a viabilidade e a faixa de preço.",
      },
    ],
  },
  {
    slug: "toldo-para-area-gourmet-e-churrasqueira-curitiba",
    title: "Toldo para área gourmet e churrasqueira em Curitiba",
    description:
      "Toldo para área gourmet em Curitiba: retrátil a partir de R$ 250/m², automático R$ 380/m² e policarbonato R$ 240/m². Veja o modelo certo.",
    date: "2026-12-10",
    dateLabel: "10 de dezembro de 2026",
    cover: "/assets/blog/capa-toldo-area-gourmet-curitiba.svg",
    coverAlt:
      "Área gourmet com churrasqueira de tijolos em Curitiba coberta por toldo retrátil articulado de lona bege sobre mesa de madeira — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "A área gourmet é onde a família se reúne em Curitiba — e também o espaço que mais sofre com o clima da cidade: sol forte sobre a mesa no almoço de domingo, chuva de vento no meio do churrasco e frio à noite. O toldo certo transforma esse canto em área de uso o ano inteiro.",
      "Neste guia, mostramos qual modelo combina com a área gourmet e a churrasqueira, com os preços de referência publicados neste guia. Se a sua dúvida é mais ampla, comece pelo comparativo [toldo retrátil ou fixo: qual escolher em Curitiba](/blog/toldo-retratil-ou-fixo-qual-escolher-curitiba).",
    ],
    sections: [
      {
        heading: "O que a área gourmet pede em Curitiba",
        paragraphs: [
          "Diferente da varanda, a área gourmet concentra mesa grande, cadeiras, bancada e a churrasqueira — tudo que precisa ficar protegido sem fechar a circulação do ar. Fumaça e calor da churrasqueira precisam sair, e a sombra precisa cobrir quem está sentado, não só a bancada.",
          "Antes de comparar modelos, observe: a cobertura vai ficar sobre a mesa ou sobre todo o espaço? Existe parede firme para fixação? E você quer abrir o céu nos dias bonitos ou prefere proteção permanente? Essas respostas são conferidas na visita técnica gratuita.",
        ],
        list: [
          "Sombra sobre a mesa e as cadeiras nas horas de sol direto",
          "Proteção contra chuva sem prender a fumaça da churrasqueira",
          "Abertura total nos dias de céu aberto, quando o clima ajuda",
          "Fixação sob medida na parede ou na estrutura existente",
        ],
      },
      {
        heading: "Toldo retrátil articulado: o mais pedido p/ área gourmet",
        paragraphs: [
          "O toldo retrátil articulado estende e recolhe a lona conforme o momento: aberto, cria sombra sobre a mesa e protege o churrasco da chuva; recolhido, devolve o céu aberto e a ventilação total para a fumaça sair. É o modelo mais instalado em áreas gourmet e terraços de casas em Curitiba.",
          "Os retráteis manuais partem de R$ 250/m² e os automáticos partem de R$ 380/m², conforme os valores de referência deste guia. O preço final varia de acordo com as dimensões, o material da lona e a fixação necessária — por isso o orçamento sob medida é indispensável.",
        ],
        list: [
          "Melhor para: áreas gourmet, terraços e espaços de convivência",
          "Vantagem: abre e fecha conforme o clima e o uso do espaço",
          "Material: lona acrílica ou vinílica, braços articulados",
          "Preço de referência: manual a partir de R$ 250/m²; automático a partir de R$ 380/m²",
        ],
      },
      {
        heading: "Cobertura em policarbonato e toldo fixo na área gourmet",
        paragraphs: [
          "Quando a área gourmet é usada todos os dias — como extensão da cozinha, por exemplo — a cobertura permanente faz mais sentido. A cobertura em policarbonato, a partir de R$ 240/m², protege da chuva mantendo a luz natural, com proteção UV, e combina com espaços que precisam continuar claros.",
          "Já o toldo fixo em lona vinílica, a partir de R$ 220/m², entrega sombra total e proteção contínua pelo menor investimento por metro quadrado. A lógica de escolha entre os dois é a mesma que detalhamos no artigo [cobertura para garagem em Curitiba: policarbonato ou lona](/blog/cobertura-para-garagem-em-curitiba-policarbonato-ou-lona).",
        ],
        list: [
          "Cobertura em policarbonato: a partir de R$ 240/m² — chuva fora, luz natural dentro",
          "Toldo fixo em lona vinílica: a partir de R$ 220/m² — sombra total, proteção contínua",
          "Fechamento vertical em PVC cristal: a partir de R$ 220/m² — vento e chuva sem fechar a vista",
        ],
      },
      {
        heading: "Vento, chuva lateral e noites frias",
        paragraphs: [
          "Em áreas gourmet abertas, a chuva de vento entra pela lateral mesmo com a cobertura aberta, e o frio das noites de Curitiba encurta o churrasco. O fechamento vertical em PVC cristal protege contra vento e chuva mantendo a visibilidade, a partir de R$ 220/m², e pode complementar o toldo retrátil. Veja os detalhes no artigo [fechamento vertical em PVC cristal em Curitiba](/blog/fechamento-vertical-pvc-cristal-em-curitiba).",
        ],
      },
      {
        heading: "Atendimento em Curitiba e na região metropolitana",
        paragraphs: [
          "As empresas listadas neste guia atendem Curitiba inteira — do Centro ao Pinheirinho, do Batel ao Boqueirão, no Água Verde, no Portão, no CIC e no Santa Felicidade — e as cidades da região metropolitana, como São José dos Pinhais, Colombo, Pinhais, Araucária e Campo Largo. Cada empresa responde pelo próprio orçamento, prazo e garantia, então compare as propostas com os mesmos itens incluídos.",
          "A durabilidade também entra na conta: lonas vinílicas Sansuy duram de 5 a 8 anos, lonas acrílicas importadas de 8 a 12 anos e estruturas metálicas mais de 20 anos. A limpeza da lona é simples: a cada 3 meses, com água fria, detergente neutro e escova macia — nunca cloro ou produtos abrasivos, como mostramos no guia de [manutenção e limpeza de toldo em Curitiba](/blog/manutencao-e-limpeza-de-toldo-em-curitiba).",
        ],
      },
      {
        heading: "Como pedir o orçamento da área gourmet",
        paragraphs: [
          "O primeiro passo não precisa de visita: envie fotos da área gourmet e as medidas aproximadas pelo WhatsApp. Com isso, a empresa consegue dizer se o projeto é viável, qual modelo faz sentido e qual é a faixa de preço. Veja os valores completos no artigo [quanto custa um toldo em Curitiba](/blog/quanto-custa-toldo-em-curitiba-preco-m2).",
          "Depois, confirme na visita técnica gratuita o que está incluído no valor: estrutura, fixação, arremates e escoamento da água. Peça que a proposta diga o tipo de lona e os prazos separados para medição, fabricação e montagem. Dúvidas gerais estão reunidas na [página de perguntas frequentes](/faq).",
        ],
      },
    ],
    faq: [
      {
        q: "Qual é o melhor toldo para área gourmet com churrasqueira?",
        a: "O toldo retrátil articulado é o mais pedido: aberto, ele cria sombra sobre a mesa e protege da chuva; recolhido, devolve o céu aberto e a ventilação para a fumaça sair. Os manuais partem de R$ 250/m² e os automáticos de R$ 380/m², conforme a referência publicada neste guia.",
      },
      {
        q: "Quanto custa cobrir a área gourmet em Curitiba?",
        a: "Os valores de referência deste guia são: toldo fixo em lona vinílica a partir de R$ 220/m², cobertura em policarbonato a partir de R$ 240/m², retrátil manual a partir de R$ 250/m² e retrátil automático a partir de R$ 380/m². O preço final varia conforme dimensões, material e fixação.",
      },
      {
        q: "A cobertura prende a fumaça da churrasqueira?",
        a: "No toldo retrátil, basta recolher a lona durante o uso intenso da churrasqueira para ventilar o espaço. Na visita técnica gratuita, a empresa avalia a posição da churrasqueira e o modelo mais adequado para o seu espaço.",
      },
      {
        q: "Como proteger a área gourmet do vento e da chuva lateral?",
        a: "O fechamento vertical em PVC cristal, a partir de R$ 220/m², protege contra vento e chuva mantendo a visibilidade, e pode complementar o toldo retrátil nas noites frias de Curitiba.",
      },
      {
        q: "A visita técnica para medir a área gourmet é gratuita?",
        a: "Sim, a visita técnica é gratuita e sem compromisso. Antes dela, envie fotos do espaço e as medidas aproximadas para a empresa avaliar a viabilidade e a faixa de preço.",
      },
    ],
  },
  {
    slug: "manutencao-e-limpeza-de-toldo-em-curitiba",
    title: "Manutenção e limpeza de toldo em Curitiba: guia completo",
    description:
      "Como limpar e cuidar do toldo em Curitiba: limpeza a cada 3 meses com água fria e detergente neutro, durabilidade da lona e quando trocar só a lona.",
    date: "2026-12-10",
    dateLabel: "10 de dezembro de 2026",
    cover: "/assets/blog/capa-manutencao-limpeza-toldo-curitiba.svg",
    coverAlt:
      "Profissional lavando a lona de um toldo com escova macia e mangueira em varanda em Curitiba — Toldos em Curitiba, (41) 99800-0366",
    intro: [
      "Um toldo bem cuidado dura anos a mais em Curitiba — e o cuidado é mais simples do que parece. A rotina publicada neste guia é direta: limpeza a cada 3 meses, com água fria, detergente neutro e escova macia. Nada de cloro ou produtos abrasivos.",
      "Neste guia, reunimos a manutenção completa: como limpar cada tipo de lona, o que observar na estrutura, a durabilidade esperada de cada material e quando vale trocar só a lona em vez do toldo inteiro.",
    ],
    sections: [
      {
        heading: "Limpeza da lona: a cada 3 meses, do jeito certo",
        paragraphs: [
          "A limpeza da lona é simples e deve ser feita a cada 3 meses: água fria, detergente neutro e escova macia. Enxágue bem para não deixar resíduo de detergente e deixe a lona secar aberta antes de recolher o toldo retrátil — recolher a lona molhada favorece mofo e manchas.",
          "Nunca use cloro, água sanitária ou produtos abrasivos: eles atacam o tratamento da lona, desbotam a cor e encurtam a vida útil do material. Escovas duras e jatos de alta pressão de perto também podem danificar a trama da lona e as costuras.",
        ],
        list: [
          "Frequência: a cada 3 meses",
          "Produtos: água fria e detergente neutro",
          "Ferramenta: escova macia, sem esfregar com força",
          "Nunca: cloro, produtos abrasivos ou escova dura",
          "Depois: enxaguar bem e secar com a lona aberta",
        ],
      },
      {
        heading: "Quanto tempo dura cada lona e a estrutura",
        paragraphs: [
          "A durabilidade publicada neste guia é: lonas vinílicas Sansuy duram de 5 a 8 anos, lonas acrílicas importadas de 8 a 12 anos e estruturas metálicas mais de 20 anos. A cobertura em policarbonato tem garantia de até 10 anos, conforme o material.",
          "Ou seja: na maioria dos casos, a estrutura sobrevive a duas ou três lonas. Por isso a manutenção preventiva — limpeza regular e inspeção das fixações — é o que separa um toldo que dura décadas de um que precisa ser refeito inteiro.",
        ],
      },
      {
        heading: "O que inspecionar na estrutura e na fixação",
        paragraphs: [
          "A cada limpeza, aproveite para olhar a estrutura: parafusos e fixações firmes na parede, braços articulados abrindo e fechando sem travar, costuras da lona íntegras e escoamento da água sem empoçar sobre a cobertura. Em Curitiba, o vento forte é o maior teste da fixação — qualquer folga deve ser corrigida antes que vire dano.",
          "Se o toldo é retrátil, recolha a lona em ventos muito fortes: a lona aberta funciona como uma vela e força os braços e a fixação. Esse cuidado simples evita o reparo mais comum dos toldos retráteis.",
        ],
        list: [
          "Fixações e parafusos firmes, sem folga na parede",
          "Braços articulados abrindo e fechando sem travar",
          "Costuras da lona íntegras, sem rasgos nas bordas",
          "Água escoando sem empoçar sobre a cobertura",
          "Lona recolhida em ventos muito fortes",
        ],
      },
      {
        heading: "Lona desbotada ou rasgada: trocar só a lona",
        paragraphs: [
          "Quando a lona chega ao fim da vida útil, nem sempre é preciso trocar o toldo inteiro: se a estrutura antiga de ferro ou alumínio está em boas condições, é possível trocar apenas a lona desbotada ou rasgada por uma nova, com economia de até 50% sobre um toldo novo. Detalhamos os sinais e a conta no artigo sobre [troca de lona de toldo em Curitiba](/blog/troca-de-lona-de-toldo-em-curitiba-quando-trocar).",
          "Para empresas e comércios, a troca de lona também é a hora de atualizar a logomarca impressa na fachada, como mostramos no guia do [toldo para fachada comercial com logomarca](/blog/toldo-para-fachada-comercial-com-logomarca-curitiba).",
        ],
      },
      {
        heading: "Atendimento em Curitiba e na região metropolitana",
        paragraphs: [
          "As empresas listadas neste guia atendem Curitiba inteira — do Centro ao Pinheirinho, do Batel ao Boqueirão, no Água Verde, no Portão, no CIC e no Santa Felicidade — e as cidades da região metropolitana, como São José dos Pinhais, Colombo, Pinhais, Araucária e Campo Largo. Cada empresa responde pelo próprio orçamento, prazo e garantia.",
          "Se o seu toldo está na varanda, veja também o guia [toldo para varanda em Curitiba: retrátil ou fixo](/blog/toldo-para-varanda-em-curitiba-retratil-ou-fixo); se ele cobre a área gourmet, o guia do [toldo para área gourmet e churrasqueira](/blog/toldo-para-area-gourmet-e-churrasqueira-curitiba) traz os cuidados de uso desse espaço.",
        ],
      },
      {
        heading: "Quando chamar a empresa em vez de fazer sozinho",
        paragraphs: [
          "Limpeza e inspeção visual você faz em casa. Já folga na fixação, braço articulado travando, lona rasgada ou estrutura com ferrugem pedem avaliação profissional: envie fotos do problema pelo WhatsApp e a empresa orienta se é reparo, troca de lona ou um toldo novo — com os preços de referência do artigo [quanto custa um toldo em Curitiba](/blog/quanto-custa-toldo-em-curitiba-preco-m2).",
          "A visita técnica é gratuita e sem compromisso. Dúvidas gerais sobre modelos, preços e prazos estão reunidas na [página de perguntas frequentes](/faq).",
        ],
      },
    ],
    faq: [
      {
        q: "De quanto em quanto tempo devo limpar o toldo?",
        a: "A cada 3 meses, com água fria, detergente neutro e escova macia. Enxágue bem e deixe a lona secar aberta antes de recolher o toldo retrátil.",
      },
      {
        q: "Posso usar cloro ou água sanitária na lona do toldo?",
        a: "Não. Nunca use cloro ou produtos abrasivos na lona: eles atacam o tratamento do material, desbotam a cor e encurtam a vida útil. O correto é água fria com detergente neutro e escova macia.",
      },
      {
        q: "Quanto tempo dura a lona de um toldo em Curitiba?",
        a: "Lonas vinílicas Sansuy duram de 5 a 8 anos e lonas acrílicas importadas de 8 a 12 anos. As estruturas metálicas duram mais de 20 anos, e a cobertura em policarbonato tem garantia de até 10 anos, conforme o material.",
      },
      {
        q: "Vale a pena trocar só a lona do toldo antigo?",
        a: "Se a estrutura metálica antiga está em boas condições, trocar apenas a lona desbotada ou rasgada sai com economia de até 50% sobre um toldo novo, conforme a referência publicada neste guia.",
      },
      {
        q: "Preciso recolher o toldo retrátil no vento forte?",
        a: "Sim. Em ventos muito fortes, recolha a lona: aberta, ela funciona como uma vela e força os braços articulados e a fixação na parede.",
      },
    ],
  },
];

export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
