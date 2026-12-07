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
];

export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
