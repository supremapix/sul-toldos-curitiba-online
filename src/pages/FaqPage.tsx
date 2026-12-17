import PolycarbonateGuide from "@/components/PolycarbonateGuide";
import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import SiteLayout from "@/components/SiteLayout";
import { MessageCircle, Phone, Search, ChevronDown, ChevronUp } from "lucide-react";
import { openWhatsapp } from "@/utils/whatsapp";

const BLOCOS = [
  { id: "tipos", label: "Tipos de Toldos" },
  { id: "precos", label: "Preços e Orçamento" },
  { id: "instalacao", label: "Instalação & Horários" },
  { id: "manutencao", label: "Manutenção & Lonas" },
  { id: "regioes", label: "Regiões Atendidas" },
];

interface FaqItem {
  q: string;
  a: string;
  bloco: string;
}

const FAQ_DATA: FaqItem[] = [
  // BLOCO 1: TIPOS
  { bloco: "tipos", q: "Qual a diferença entre toldo retrátil e fixo para comércios?", a: "O toldo retrátil articulado permite estender ou recolher o toldo conforme as condições climáticas, ideal para áreas de mesas de restaurantes e calçadas. O toldo fixo de fachada é instalado permanentemente, proporcionando proteção contínua de vitrines e entradas." },
  { bloco: "tipos", q: "O que é toldo em lona acrílica premium?", a: "A lona acrílica é um tecido de fibra acrílica pigmentada em massa, oferecendo altíssima resistência a desbotamento por sol e barreira térmica eficiente, ideal para restaurantes elegantes e boutiques de alto padrão." },
  { bloco: "tipos", q: "O que é toldo capota comercial?", a: "O toldo capota é um modelo clássico semicircular, muito comum em fachadas de farmácias e confeitarias. Pode ser fixo ou retrátil manual por cordas, garantindo visual marcante de placa de rua." },
  { bloco: "tipos", q: "Qual a diferença entre policarbonato alveolar e compacto?", a: "O policarbonato compacto é maciço; o alveolar tem canais internos. A escolha não depende só da aparência. Se você quer luz numa garagem ou passagem, compare cor, transparência, espessura e fabricante das chapas que aparecem em cada proposta. Peça que o orçamento diga se inclui estrutura, fixação, arremates e escoamento da água. A empresa que fará a instalação deve avaliar o apoio existente e indicar o material apropriado ao local." },
  
  // BLOCO 2: PRECOS
  { bloco: "precos", q: "Quanto custa um toldo comercial por metro quadrado?", a: "Nossos toldos fixos comerciais em lona vinílica partem de R$ 220/m². Toldos retráteis manuais a partir de R$ 250/m² e coberturas em policarbonato a partir de R$ 240/m². O preço final varia de acordo com as dimensões, material e fixação necessária." },
  { bloco: "precos", q: "A visita técnica e as medidas são gratuitas?", a: "Confirme com a empresa se a visita é necessária, se atende ao seu endereço e se a avaliação ou o deslocamento têm custo. Fotos e medidas aproximadas ajudam na primeira conversa." },
  { bloco: "precos", q: "Quais as formas de pagamento disponíveis para PJ?", a: "Oferecemos faturamento em boleto bancário para empresas, parcelamento facilitado em até 12x no cartão de crédito corporativo, e desconto de 10% para pagamentos à vista via PIX." },
  { bloco: "precos", q: "A lona personalizada com logotipo já está incluída no preço?", a: "Sim, para projetos de fachada comercial sob medida, a impressão digital de alta definição ou o recorte digital em alta aderência da logomarca da sua marca é incluída na cotação conforme solicitado." },

  // BLOCO 3: INSTALACAO
  { bloco: "instalacao", q: "Vocês instalam fora do horário comercial?", a: "Depende da disponibilidade da empresa e das regras do local. Antes de fechar, confirme a janela de montagem, quem libera o acesso e se há custo adicional." },
  { bloco: "instalacao", q: "Quanto tempo demora o processo de instalação?", a: "Peça prazos separados para medição, fabricação e montagem. Informe se a instalação precisa acontecer antes de uma inauguração ou fora do expediente e solicite a previsão por escrito." },
  { bloco: "instalacao", q: "Os toldos comerciais requerem alvará da prefeitura?", a: "Toldos fixos que avançam sobre calçadas públicas podem requerer autorização de fachada em algumas regiões de Curitiba. Nós orientamos nossos clientes corporativos sobre a melhor altura de instalação." },

  // BLOCO 4: MANUTENCAO
  { bloco: "manutencao", q: "Vocês realizam a troca de lona de toldos antigos?", a: "Sim! Se a sua estrutura metálica antiga de ferro ou alumínio está em boas condições, nós trocamos apenas a lona desbotada ou rasgada por uma novíssima com as cores e logo atualizados da sua empresa, gerando economia expressiva." },
  { bloco: "manutencao", q: "Como devo limpar a lona do toldo comercial?", a: "Recomenda-se lavar a lona a cada 3 meses apenas com água fria sob pressão, detergente neutro e escova de cerdas macias. Nunca utilize cloro ou produtos abrasivos, pois removem a camada protetora contra UV." },
  { bloco: "manutencao", q: "Qual a durabilidade de uma cobertura comercial?", a: "Estruturas metálicas de aço galvanizado ou alumínio duram mais de 20 anos. Nossas lonas vinílicas Sansuy duram de 5 a 8 anos e as lonas acrílicas importadas duram de 8 a 12 anos sob sol e chuva constantes." },

  // BLOCO 5: REGIOES
  { bloco: "regioes", q: "Quais cidades da região metropolitana de Curitiba vocês atendem?", a: "Consulte o anunciante pelo nome do município e pelo CEP. Confirme a disponibilidade e eventuais custos de deslocamento antes de marcar a visita." },
  { bloco: "regioes", q: "Atendem todos os bairros de Curitiba?", a: "Informe o bairro, o CEP e o tipo de instalação. Atendimento, preço e prazo precisam ser confirmados pela empresa que fizer o orçamento." }
];

const FaqPage = () => {
  const [activeBloco, setActiveBloco] = useState<string>("todos");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let items = FAQ_DATA;
    if (activeBloco !== "todos") {
      items = items.filter(f => f.bloco === activeBloco);
    }
    if (search.trim()) {
      const s = search.toLowerCase();
      items = items.filter(f => f.q.toLowerCase().includes(s) || f.a.toLowerCase().includes(s));
    }
    return items;
  }, [activeBloco, search]);

  const handleWhatsApp = () => {
    openWhatsapp("Olá! Tenho uma dúvida sobre toldos comerciais. Podem me ajudar?");
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_DATA.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Perguntas Frequentes sobre Toldos Comerciais em Curitiba</title>
        <meta name="description" content="Compare toldos comerciais e coberturas em Curitiba: saiba o que pedir no orçamento e como verificar materiais, instalação e atendimento com cada empresa." />
        <meta name="keywords" content="toldos comerciais curitiba, toldo para loja curitiba, toldo para restaurante curitiba, conserto de toldos curitiba, coberturas curitiba" />
        <link rel="canonical" href="https://www.sultoldos.app.br/faq" />
        <meta property="og:title" content="Dúvidas Frequentes | Toldos Comerciais Curitiba" />
        <meta property="og:description" content="Tudo sobre toldos comerciais, coberturas, lona com logotipo e troca de lona para empresas. Confira como consultar um orçamento." />
        <meta property="og:url" content="https://www.sultoldos.app.br/faq" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <SiteLayout photoHero={{ items: ["Dúvidas técnicas", "Orçamento", "Instalação", "Manutenção de toldos"] }} mainClassName="sul-inner-page">

        {/* Hero */}
        <section className="sul-inner-hero py-20 bg-[#1C1F22] text-[#F4EFE6] border-b border-border">
          <div className="max-w-[1200px] mx-auto px-6 text-center">
            <span className="inline-block bg-[#F2B705] text-[#1C1F22] font-sans font-extrabold text-[10px] md:text-xs tracking-[0.2em] uppercase px-3 py-1.5 mb-6 rounded-[2px]">
              CENTRAL DE AJUDA
            </span>
            <h1 
              className="text-4xl md:text-6xl font-extrabold uppercase leading-tight tracking-tight mb-4 text-[#F4EFE6]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Dúvidas Técnicas & Preços de Toldos
            </h1>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Consulte nossa central de respostas para esclarecer dúvidas frequentes sobre projetos comerciais de lona com marca, policarbonato, instalação flexível e prazos de atendimento.
            </p>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              
              {/* Search input */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Pesquisar dúvida..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-border rounded-[2px] text-sm text-[#1C1F22] focus:ring-1 focus:ring-[#C8361D] focus:border-[#C8361D] outline-none"
                />
              </div>

              {/* Segmented Filter Buttons */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center md:justify-end">
                <button
                  onClick={() => setActiveBloco("todos")}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer ${
                    activeBloco === "todos" 
                      ? "bg-[#C8361D] text-white" 
                      : "bg-gray-100 text-[#1C1F22] hover:bg-gray-200"
                  }`}
                >
                  Todos
                </button>
                {BLOCOS.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setActiveBloco(b.id)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer ${
                      activeBloco === b.id 
                        ? "bg-[#C8361D] text-white" 
                        : "bg-gray-100 text-[#1C1F22] hover:bg-gray-200"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Accordion List */}
        <section className="py-16">
          <div className="max-w-[800px] mx-auto px-6">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-sm">
                Nenhuma pergunta encontrada com o termo "{search}".
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      className="bg-white border border-border rounded-[2px] overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-5 text-left font-bold text-sm uppercase tracking-wide text-[#1C1F22] hover:text-[#C8361D] transition-colors"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        <span>{item.q}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-[#C8361D]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                      </button>
                      
                      {isOpen && (
                        <div className="px-5 pb-5 pt-0 text-xs text-gray-600 leading-relaxed border-t border-gray-50 animate-fade-in">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>



        {/* CTA Section */}
        <section className="py-20 bg-[#1C1F22] text-[#F4EFE6] border-t border-border">
          <div className="max-w-[1200px] mx-auto px-6 text-center">
            <h2 
              className="text-3xl md:text-5xl font-extrabold uppercase leading-tight tracking-tight mb-4 text-[#F4EFE6]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Sua Dúvida Não Está Listada?
            </h2>
            <p className="text-sm text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed">
              Fale direto com a nossa gerência técnica e comercial de fabricação. Agendamento rápido de orçamentos e visitas por telefone ou WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleWhatsApp}
                className="bg-[#C8361D] hover:bg-[#C8361D]/90 text-white font-extrabold text-xs uppercase tracking-widest py-5 px-8 rounded-[2px] transition-all cursor-pointer"
              >
                Falar com Engenheiro no WhatsApp
              </button>
              <a 
                href="tel:+5541998000366"
                className="bg-[#2A2D30] hover:bg-[#3E4246] border-2 border-[#F2B705] text-[#F2B705] hover:text-white font-extrabold text-xs uppercase tracking-widest py-5 px-8 rounded-[2px] transition-all shadow-md inline-flex items-center justify-center"
              >
                Ligar: (41) 99800-0366
              </a>
            </div>
          </div>
        </section>

        <PolycarbonateGuide scope="faq" />
      </SiteLayout>
    </>
  );
};

export default FaqPage;
