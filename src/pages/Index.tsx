import { homeGalleryPhotos } from "@/data/heroPhotos";
import PolycarbonateGuide from "@/components/PolycarbonateGuide";
import PartnerDirectory from '@/components/PartnerDirectory';
import ProjectGuide from '@/components/ProjectGuide';
import TornimecServices from '@/components/TornimecServices';
import { useEffect } from "react";
import EnhancedSEO from "@/components/EnhancedSEO";
import SiteLayout from "@/components/SiteLayout";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import { Segments } from "@/components/Segments";
import About from "@/components/About";
import InfiniteGallery from "@/components/InfiniteGallery";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import FaqHomeSection from "@/components/FaqHomeSection";
import { PREVIEW_FAQS } from "@/components/FaqHomeSection";
import AwningCalculator from "@/components/AwningCalculator";


const Index = () => {
  useEffect(() => {
    // Verificamos prefers-reduced-motion antes de iniciar animações
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.08 });

    // Observa todas as seções/cards com reveal-on-scroll
    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const structuredData = {"@context":"https://schema.org","@type":"Service","name":"Toldos e coberturas em Curitiba","areaServed":"Curitiba e região metropolitana"};
  const faqPageData = {"@type":"FAQPage","mainEntity":PREVIEW_FAQS.map((f)=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))};

  return (
    <>
      <EnhancedSEO
        title="Toldos em Curitiba | Guia de empresas e coberturas"
        description="Guia de toldos e coberturas em Curitiba: conheça soluções, materiais e contatos de empresas independentes. Escolha com quem conversar sobre seu projeto."
        keywords="toldos comerciais curitiba, toldo para loja curitiba, toldo para restaurante curitiba, policarbonato curitiba, coberturas curitiba, toldos retráteis curitiba, toldo preço m2, toldos comerciais, cobertura estacionamento, cortina rolo comercial, toldo lona comercial, orçamento grátis toldos"
        canonical="https://www.sultoldos.app.br/"
        structuredData={[structuredData, faqPageData]}
        isHomePage={true}
        location="Curitiba"
        service="toldos comerciais e coberturas"
      />
      
      <SiteLayout photoHero={{ photos: homeGalleryPhotos, items: ["Toldos em Curitiba", "Fachadas", "Coberturas", "Proteção solar", "Empresas independentes"] }}>
        <Hero />
        <PartnerDirectory />
        <ProjectGuide />
        <section className="sul-guide" aria-labelledby="sul-hq-home-title">
          <p className="sul-eyebrow">GUIA ILUSTRADO</p>
          <h2 id="sul-hq-home-title">Do primeiro contato ao toldo instalado</h2>
          <p className="sul-lead" style={{ marginTop: 16 }}>Veja o que enviar para o orçamento e o que conferir antes da instalação, em quatro quadrinhos.</p>
          <a className="sul-primary" style={{ marginTop: 18 }} href="/atendimento-em-quadrinhos">Ler o guia em quadrinhos</a>
        </section>
        <Services />
        <PolycarbonateGuide scope="home" />
        <TornimecServices />
        <Segments />
        <InfiniteGallery />
        <AwningCalculator />
        <About />
        <FaqHomeSection />
        <FAQ />
        <ContactForm />
      </SiteLayout>
    </>
  );
};

export default Index;
