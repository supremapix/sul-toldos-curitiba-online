import { blogHeroPhoto } from "@/data/heroPhotos";
import { Link } from "react-router-dom";
import EnhancedSEO from "@/components/EnhancedSEO";
import SiteLayout from "@/components/SiteLayout";
import { blogPosts } from "@/data/blogPosts";

const BlogHub = () => {
  return (
    <>
      <EnhancedSEO
        title="Blog | Toldos em Curitiba — Guias de toldos e coberturas"
        description="Guias completos sobre toldos e coberturas em Curitiba: como escolher entre retrátil e fixo, preços por m², materiais e como pedir o orçamento."
        canonical="https://www.sultoldos.app.br/blog"
        ogImage="https://www.sultoldos.app.br/share-toldos.jpg"
      />

      <SiteLayout photoHero={{ photos: blogPosts.map(blogHeroPhoto), items: ["Blog de toldos em Curitiba", "Guias de escolha", "Materiais", "Orçamento"] }} mainClassName="sul-inner-page">
        <section className="sul-inner-hero py-20 border-b border-border">
          <div className="max-w-[1200px] mx-auto px-6 text-center">
            <span className="inline-block bg-[#F2B705] text-[#1C1F22] font-sans font-extrabold text-[10px] md:text-xs tracking-[0.2em] uppercase px-3 py-1.5 mb-6 rounded-[2px]">
              Blog
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold uppercase leading-tight tracking-tight mb-4">
              Blog — Guias de toldos e coberturas <span>em Curitiba</span>
            </h1>
            <p className="text-sm max-w-2xl mx-auto leading-relaxed">
              Artigos completos para decidir com segurança: modelos, preços de
              referência, materiais e o passo a passo do orçamento — tudo com
              os dados publicados neste guia.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white border border-border rounded-[2px] overflow-hidden"
                >
                  <Link to={`/blog/${post.slug}`} aria-label={post.title}>
                    <img
                      src={post.cover}
                      alt={post.coverAlt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      style={{ display: "block", width: "100%", height: "auto" }}
                    />
                  </Link>
                  <div className="p-6">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-3">
                      {post.dateLabel}
                    </p>
                    <h2
                      className="text-2xl font-extrabold uppercase leading-tight mb-3 text-[#1C1F22]"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      <Link
                        to={`/blog/${post.slug}`}
                        className="hover:text-[#C8361D] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">
                      {post.description}
                    </p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 bg-[#C8361D] hover:bg-[#C8361D]/90 text-white px-6 py-3 rounded-[2px] text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      Ler artigo
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="max-w-5xl mx-auto mt-12 bg-[#1C1F22] text-[#F4EFE6] rounded-[2px] p-8 text-center">
              <h2
                className="text-2xl md:text-3xl font-extrabold uppercase leading-tight mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Já sabe o que precisa? Peça o orçamento
              </h2>
              <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed mb-6">
                Envie fotos do local e as medidas aproximadas. A visita
                técnica é gratuita — e você também pode ver como funciona o
                atendimento em quadrinhos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  className="inline-flex items-center gap-2 bg-[#C8361D] hover:bg-[#C8361D]/90 text-white px-8 py-4 rounded-[2px] text-xs font-bold uppercase tracking-wider transition-all"
                  href="https://wa.me/5541998000366?text=Ol%C3%A1!%20Li%20o%20blog%20e%20quero%20um%20or%C3%A7amento%20de%20toldo."
                >
                  WhatsApp: (41) 99800-0366
                </a>
                <Link
                  to="/atendimento-em-quadrinhos"
                  className="inline-flex items-center gap-2 border border-gray-500 hover:border-[#F4EFE6] text-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#1C1F22] px-8 py-4 rounded-[2px] text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Ver o guia em quadrinhos
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SiteLayout>
    </>
  );
};

export default BlogHub;
