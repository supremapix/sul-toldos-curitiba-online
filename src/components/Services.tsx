import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight, LayoutGrid, Store, FileText, Landmark, RefreshCw, Layers, ShieldCheck, MessageCircle, Building2 } from "lucide-react";
import { openWhatsapp } from "@/utils/whatsapp";

import toldoBordoLoja from "@/assets/toldo_bordo_loja.webp";
import terracoToldoRetratil from "@/assets/terraco_toldo_retratil.webp";
import coberturaEstacionamento from "@/assets/cobertura_estacionamento.webp";
import toldoVerdeCafe from "@/assets/toldo_verde_cafe.webp";
import cortinasPvcCristal from "@/assets/cortinas_pvc_cristal.webp";
import coberturaMetalicaDoca from "@/assets/cobertura_metalica_doca.webp";
import instalacaoToldoTerracota from "@/assets/instalacao_toldo_terracota.webp";
import mezaninosImg from "@/assets/mezaninos.webp";

interface ServiceItem {
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  priceFrom: string;
  images: string[];
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
  whatsappNumber?: string;
  whatsappDisplay?: string;
  whatsappUrl?: string;
}

export const Services = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const services: ServiceItem[] = [
    {
      title: "Toldo de Fachada para Loja (Fixo/Capota)",
      seoTitle: "Toldo de Fachada para Loja Curitiba | Toldos Comerciais",
      seoDescription: "Toldo fixo ou capota para lojas, farmácias e vitrines em Curitiba. Estrutura rígida sob medida a partir de R$ 220/m².",
      description: "Toldos rígidos e capotas no formato arco ou trapézio, perfeitos para a entrada de lojas e farmácias. Protege sua vitrine do sol e da chuva direta com altíssima elegância.",
      priceFrom: "A partir de R$ 220/m²",
      images: [toldoBordoLoja, toldoVerdeCafe],
      features: ["Lona de alta resistência UV", "Estrutura metálica com pintura epóxi", "Opção de acabamento reto ou ondulado"],
      icon: Store
    },
    {
      title: "Toldo Retrátil para Restaurantes e Bares",
      seoTitle: "Toldo Retrátil para Restaurantes e Bares em Curitiba | Toldos Comerciais",
      seoDescription: "Toldo retrátil de braço articulado ou pivotante para restaurantes e bares em Curitiba. Expanda sua área útil com lona de alta qualidade.",
      description: "Sistemas articulados modernos que abrem e fecham conforme a necessidade do clima. Perfeito para cobrir mesas externas e calçadas de bares, cafés e restaurantes.",
      priceFrom: "A partir de R$ 220/m²",
      images: [terracoToldoRetratil, toldoVerdeCafe],
      features: ["Braços articulados importados", "Acionamento manual ou automatizado", "Proteção térmica contra o calor do sol"],
      icon: Layers
    },
    {
      title: "Toldo Personalizado com Logomarca",
      seoTitle: "Toldo com Logomarca e Comunicação Visual Curitiba | Toldos Comerciais",
      seoDescription: "Toldo comercial personalizado com o logotipo da sua empresa. Comunicação visual e proteção integradas.",
      description: "Integração total entre proteção de fachada e identidade de marca. Impressão digital de alta resolução diretamente sobre a lona vinílica ou acrílica.",
      priceFrom: "A partir de R$ 220/m²",
      images: [toldoBordoLoja, toldoVerdeCafe],
      features: ["Impressão UV de alta definição", "Recorte eletrônico de letras", "Alta fidelidade de cores de marca"],
      icon: FileText
    },
    {
      title: "Cobertura em Policarbonato para Estacionamentos",
      seoTitle: "Cobertura em Policarbonato para Áreas Comerciais Curitiba | Toldos Comerciais",
      seoDescription: "Cobertura de policarbonato alveolar ou compacto para estacionamentos, entradas e corredores de empresas.",
      description: "Estruturas transparentes ou translúcidas de alta resistência a impactos. Perfeitas para coberturas de garagens corporativas, estacionamentos e acessos de condomínios.",
      priceFrom: "A partir de R$ 220/m²",
      images: [coberturaEstacionamento, coberturaMetalicaDoca],
      features: ["Policarbonato com barreira anti-UV", "Estrutura tubular com pintura especial", "Garantia contra amarelamento e impacto"],
      icon: LayoutGrid,
      whatsappNumber: "5541998000366",
      whatsappDisplay: "(41) 99800-0366"
    },
    {
      title: "Toldo Cortina/Fechamento para Áreas Externas",
      seoTitle: "Toldo Cortina e Fechamento de PVC Cristal Curitiba | Toldos Comerciais",
      seoDescription: "Toldo cortina rolo transparente em PVC cristal para fechamento de áreas externas de restaurantes e bares.",
      description: "Fechamento vertical retrátil em PVC cristal transparente. Garante conforto térmico e proteção contra ventos fortes ou chuva fina na calçada do seu restaurante.",
      priceFrom: "A partir de R$ 220/m²",
      images: [cortinasPvcCristal, terracoToldoRetratil],
      features: ["PVC cristal transparente importado", "Bordas reforçadas em lona colorida", "Sistema de travas inferiores seguras"],
      icon: Landmark,
      whatsappNumber: "5541998000366",
      whatsappDisplay: "(41) 99800-0366"
    },
    {
      title: "Cobertura de Galpão e Carga/Descarga",
      seoTitle: "Coberturas Industriais e Áreas de Carga Curitiba | Toldos Comerciais",
      seoDescription: "Cobertura de galpões comerciais e áreas de carga e descarga em Curitiba. Proteção metálica e lona reforçada.",
      description: "Projetos robustos e de grandes vãos para docas, áreas de carga e descarga de indústrias, comércios e galpões de distribuição.",
      priceFrom: "A partir de R$ 220/m²",
      images: [coberturaMetalicaDoca, coberturaEstacionamento],
      features: ["Vãos livres calculados para caminhões", "Telhas sanduíche termoacústicas", "Pintura industrial anticorrosiva"],
      icon: ShieldCheck,
      whatsappNumber: "5541996646761",
      whatsappDisplay: "(41) 99664-6761",
      whatsappUrl: "https://wa.me/5541996646761?text=Ol%C3%A1!%20Vi%20o%20an%C3%BAncio%20da%20Engeum%20Engenharia%20pela%20Suprema%20M%C3%ADdia%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
    },
    {
      title: "Coberturas com Estruturas Metálicas e Mezaninos",
      seoTitle: "Coberturas Metálicas e Mezaninos Curitiba | Toldos Comerciais",
      seoDescription: "Fabricação e montagem de coberturas metálicas pesadas, mezaninos comerciais e estruturas em aço sob medida em Curitiba e RMC.",
      description: "Projetos completos de engenharia estrutural para mezaninos comerciais, galpões e coberturas metálicas reforçadas. Maximize a área útil e a capacidade operacional da sua empresa com estruturas em aço galvanizado calculadas por especialistas.",
      priceFrom: "Sob Medida / Projeto",
      images: ["https://img.supremasite.com.br/mezaninos.webp", mezaninosImg, coberturaMetalicaDoca],
      features: ["Vigas de aço galvanizado estrutural", "Mezaninos para ampliação de piso útil", "Pintura epóxi anticorrosiva de alto rendimento", "Acompanhamento técnico e cálculo de carga"],
      icon: Building2,
      whatsappNumber: "5541996646761",
      whatsappDisplay: "(41) 99664-6761",
      whatsappUrl: "https://wa.me/5541996646761?text=Ol%C3%A1!%20Vi%20o%20an%C3%BAncio%20da%20Engeum%20Engenharia%20pela%20Suprema%20M%C3%ADdia%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
    },
    {
      title: "Manutenção e Troca de Lona para Empresas",
      seoTitle: "Reforma de Toldos e Troca de Lona Curitiba | Toldos Comerciais",
      seoDescription: "Manutenção profissional de toldos, pintura de estrutura metálica e troca de lona desgastada para empresas em Curitiba.",
      description: "Renovação completa da fachada do seu comércio sem precisar fabricar uma estrutura nova. Trocamos sua lona rasgada ou desbotada por uma lona novíssima.",
      priceFrom: "A partir de R$ 220/m²",
      images: [instalacaoToldoTerracota, toldoBordoLoja],
      features: ["Avaliação técnica da estrutura atual", "Remoção e descarte da lona antiga", "Pintura e lubrificação de engrenagens"],
      icon: RefreshCw,
      whatsappNumber: "5541998000366",
      whatsappDisplay: "(41) 99800-0366"
    }
  ];

  const nextImage = () => {
    if (selectedService) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedService.images.length);
    }
  };

  const prevImage = () => {
    if (selectedService) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedService.images.length) % selectedService.images.length);
    }
  };

  return (
    <section id="services" className="py-20 bg-[#1C1F22] text-[#F4EFE6] border-b border-border reveal-on-scroll">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#C8361D] font-sans font-bold text-xs tracking-[0.2em] uppercase block mb-3">
            SERVIÇOS ANUNCIADOS · CONTATO IDENTIFICADO
          </span>
          <h2 
            className="font-sans font-extrabold uppercase leading-tight tracking-tight mb-4 text-[#F4EFE6]"
            style={{ 
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(1.75rem, 7vw, 3rem)"
            }}
          >
            Toldos e Coberturas Industriais & Comerciais
          </h2>
          <p className="text-base text-gray-400 max-w-3xl leading-relaxed">
            Conheça opções de toldos e coberturas. Os botões direcionam ao contato indicado no serviço; a seção Tornimec tem atendimento próprio. Imagens de aplicação são ilustrativas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              tabIndex={0} role="button" aria-label={`Ver detalhes: ${service.title}`}
              onKeyDown={(e) => {if(e.target===e.currentTarget && (e.key==='Enter' || e.key===' ')){e.preventDefault();setSelectedService(service);setCurrentImageIndex(0)}}}
              className="relative bg-white/5 border border-white/10 hover:border-[#C8361D] rounded-[2px] transition-all duration-200 group cursor-pointer flex flex-col justify-between overflow-hidden reveal-on-scroll"
              onClick={() => { setSelectedService(service); setCurrentImageIndex(0); }}
            >
              <div>
                {/* Image Section */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={service.images[0]}
                    alt={service.seoTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {/* Subtle Price Overlay */}
                  <div className="absolute bottom-3 left-3 bg-[#1C1F22] px-2 py-1 text-xs border border-white/10 rounded-[2px] font-mono text-[#F2B705] font-bold">
                    {service.priceFrom}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <service.icon className="w-5 h-5 text-[#C8361D]" />
                    <h3 
                      className="text-lg font-bold text-[#F4EFE6] uppercase tracking-wide group-hover:text-[#C8361D] transition-colors"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 relative z-10">
                {service.whatsappDisplay && (
                  <div className="flex items-center justify-between text-[11px] font-bold text-gray-300 bg-white/5 px-2.5 py-1.5 rounded-[2px] mb-2.5 border border-white/10">
                    <span className="text-gray-400">WhatsApp direto:</span>
                    <span className="text-[#25D366] flex items-center gap-1 font-mono">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {service.whatsappDisplay}
                    </span>
                  </div>
                )}
                {service.whatsappNumber === "5541996646761" && (<p data-engeum-duvidas className="mt-3 text-sm leading-relaxed">Dúvidas? <a href="https://engeumengenharia.com.br/" target="_blank" rel="noopener noreferrer" style={{textDecoration:"underline"}}>Site oficial da Engeum</a> · <a href="mailto:contato@engeumengenharia.com.br" style={{textDecoration:"underline",overflowWrap:"anywhere"}}>contato@engeumengenharia.com.br</a></p>)}
                <Button
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    if (service.whatsappUrl) {
                      window.open(service.whatsappUrl, "_blank", "noopener,noreferrer");
                    } else {
                      openWhatsapp(`Olá! Gostaria de um orçamento para: ${service.title}`, service.whatsappNumber);
                    }
                  }}
                  className="w-full bg-[#C8361D] text-white text-xs font-bold tracking-wider uppercase py-2.5 rounded-[2px] transition-all cursor-pointer relative overflow-hidden z-10 btn-fill-hover flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  SOLICITAR ORÇAMENTO
                </Button>
              </div>

              {/* Red hover bar at card base */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#C8361D] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>

        {/* Faixa de Prova Concreta CTA */}
        <div id="toldo-fachada-acessos" className="scroll-mt-24 mt-16 bg-[#F4EFE6] text-[#1C1F22] rounded-[2px] p-8 md:p-12 border border-border flex flex-col md:flex-row justify-between items-center gap-8 text-left">
          <div className="max-w-2xl">
            <span className="text-[#C8361D] font-bold text-xs tracking-[0.2em] uppercase block mb-2">ANTES DE PEDIR O ORÇAMENTO</span>
            <h3 
              className="text-2xl md:text-3xl font-extrabold uppercase leading-tight tracking-tight mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Toldo para loja: o que pode limitar a instalação?
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Antes de escolher um toldo para sua fachada em Curitiba, fotografe a entrada de frente e de lado, com porta, placa e calçada visíveis. Em um modelo retrátil, mostre de quanto espaço você precisa quando ele estiver aberto; em um modelo fixo, verifique como ficam a entrada, a passagem e o escoamento da água.
            </p>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              Se o imóvel for alugado, em condomínio ou sujeito a regras de preservação, confirme as autorizações aplicáveis antes de contratar. Use o <a href="#calculator" className="underline underline-offset-4">calculador de medidas</a> só para estimar: a empresa instaladora precisa validar o vão e os apoios no local.
            </p>
          </div>
          <button
            onClick={() => openWhatsapp("Olá, gostaria de solicitar uma visita técnica para orçamento de toldo comercial!")}
            className="w-full max-w-full md:w-auto bg-[#C8361D] hover:bg-[#C8361D]/90 text-white font-extrabold text-sm uppercase tracking-wider px-6 py-4 rounded-[2px] transition-all cursor-pointer"
          >
            Consultar visita técnica
          </button>
        </div>

      </div>

      {/* Service Gallery Popup */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 animate-fade-in"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-[#1C1F22] text-[#F4EFE6] border border-white/10 rounded-[2px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gallery with navigation */}
            <div className="relative">
              <img
                src={selectedService.images[currentImageIndex]}
                alt={`${selectedService.seoTitle} - Foto ${currentImageIndex + 1}`}
                className="w-full h-[300px] md:h-[400px] object-cover transition-opacity duration-300"
              />

              {/* Nav arrows */}
              {selectedService.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 transition-colors cursor-pointer"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 transition-colors cursor-pointer"
                    aria-label="Próxima foto"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {selectedService.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentImageIndex ? "bg-[#C8361D] scale-125" : "bg-white/50"}`}
                    aria-label={`Ver foto ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="p-6 md:p-8 text-left">
              <h3 
                className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-[#F4EFE6] mb-1"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {selectedService.title}
              </h3>
              <p className="text-[#F2B705] font-mono font-bold text-lg mb-3">{selectedService.priceFrom}</p>
              
              {selectedService.whatsappDisplay && (
                <div className="inline-flex items-center gap-2 bg-[#25D366]/10 border border-[#25D366]/30 px-3 py-1.5 rounded-[2px] text-xs font-bold text-[#25D366] mb-4">
                  <MessageCircle className="w-4 h-4" />
                  Atendimento WhatsApp: {selectedService.whatsappDisplay}
                </div>
              )}

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {selectedService.description}
              </p>

              <ul className="space-y-2.5 mb-8">
                {selectedService.features.map((f, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-[#C8361D] mr-3 flex-shrink-0 rounded-full" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    if (selectedService.whatsappUrl) {
                      window.open(selectedService.whatsappUrl, "_blank", "noopener,noreferrer");
                    } else {
                      openWhatsapp(
                        `Olá, me interessei pelo serviço: ${selectedService.title}. Gostaria de um orçamento!`,
                        selectedService.whatsappNumber
                      );
                    }
                  }}
                  className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold py-3.5 px-6 rounded-[2px] text-center text-sm uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  ORÇAMENTO VIA WHATSAPP {selectedService.whatsappDisplay ? `(${selectedService.whatsappDisplay})` : ""}
                </button>
                <a
                  href="tel:+5541998000366"
                  className="flex-1 border border-white/20 hover:bg-white/5 text-[#F4EFE6] font-extrabold py-3.5 px-6 rounded-[2px] text-center text-sm uppercase tracking-wider transition-colors flex items-center justify-center"
                >
                  📞 LIGAR AGORA
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
