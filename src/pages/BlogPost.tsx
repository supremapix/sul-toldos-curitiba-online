import { blogHeroPhoto } from "@/data/heroPhotos";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import EnhancedSEO from "@/components/EnhancedSEO";
import SiteLayout from "@/components/SiteLayout";
import { blogPosts, getBlogPost } from "@/data/blogPosts";


const renderInlineLinks = (text: string) => {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    if (!match) return part;
    return (
      <Link
        key={i}
        to={match[2]}
        className="font-bold text-[#C8361D] underline underline-offset-2 hover:no-underline"
      >
        {match[1]}
      </Link>
    );
  });
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  if (!post) {
    return (
      <>
        <EnhancedSEO
          title="Artigo não encontrado | Toldos em Curitiba"
          description="Este artigo não foi encontrado. Veja todos os artigos do blog de toldos e coberturas em Curitiba."
          canonical="https://www.sultoldos.app.br/blog"
        />
        <SiteLayout mainClassName="sul-inner-page">
          <section className="py-20">
            <div className="max-w-[800px] mx-auto px-6 text-center">
              <h1 className="text-4xl font-extrabold uppercase mb-4">
                Artigo não encontrado
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                O artigo que você procurou não existe ou foi movido. Veja
                todos os artigos do blog.
              </p>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-[#C8361D] text-white px-8 py-4 rounded-[2px] text-xs font-bold uppercase tracking-wider"
              >
                Ver todos os artigos
              </Link>
            </div>
          </section>
        </SiteLayout>
      </>
    );
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `https://www.sultoldos.app.br${post.cover}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: "Toldos em Curitiba · Guia de empresas",
      url: "https://www.sultoldos.app.br/",
    },
    publisher: {
      "@type": "Organization",
      name: "Toldos em Curitiba · Guia de empresas",
      url: "https://www.sultoldos.app.br/",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.sultoldos.app.br/blog/${post.slug}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const related = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <EnhancedSEO
        title={`${post.title} | Toldos em Curitiba`}
        description={post.description}
        canonical={`https://www.sultoldos.app.br/blog/${post.slug}`}
        structuredData={articleSchema}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <SiteLayout mainClassName="sul-inner-page" photoHero={{ photos: [blogHeroPhoto(post)], items: [post.title, "Guia de toldos em Curitiba"] }}>
        <article>
          <section className="sul-inner-hero py-16 border-b border-border">
            <div className="max-w-[900px] mx-auto px-6 text-center">
              <span className="inline-block bg-[#F2B705] text-[#1C1F22] font-sans font-extrabold text-[10px] md:text-xs tracking-[0.2em] uppercase px-3 py-1.5 mb-6 rounded-[2px]">
                Blog — {post.dateLabel}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight tracking-tight mb-4">
                {post.title}
              </h1>
              <p className="text-sm max-w-2xl mx-auto leading-relaxed">
                {post.description}
              </p>
            </div>
          </section>

          <section className="py-12">
            <div className="max-w-[900px] mx-auto px-6">
              <img
                src={post.cover}
                alt={post.coverAlt}
                width={1200}
                height={900}
                style={{ display: "block", width: "100%", height: "auto" }}
                className="rounded-[2px] border border-border"
              />
              <p className="text-xs text-gray-500 mt-3">
                Imagem ilustrativa — Toldos em Curitiba · (41) 99800-0366 ·
                Rua Mandirituba, 1875, Curitiba/PR.
              </p>
            </div>
          </section>

          <section className="pb-8">
            <div className="max-w-[800px] mx-auto px-6">
              {post.intro.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base text-[#1C1F22] leading-relaxed mb-5"
                >
                  {renderInlineLinks(paragraph)}
                </p>
              ))}

              {post.sections.map((section) => (
                <div key={section.heading} className="mt-10">
                  <h2
                    className="text-3xl font-extrabold uppercase leading-tight tracking-tight mb-4 text-[#1C1F22]"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-base text-[#1C1F22] leading-relaxed mb-5"
                    >
                      {renderInlineLinks(paragraph)}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="list-disc pl-6 mb-5 space-y-2">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="text-base text-[#1C1F22] leading-relaxed"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section className="py-12 bg-white border-y border-border">
            <div className="max-w-[800px] mx-auto px-6">
              <h2
                className="text-3xl font-extrabold uppercase leading-tight tracking-tight mb-6 text-[#1C1F22]"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Perguntas frequentes
              </h2>
              <div className="space-y-4">
                {post.faq.map((item) => (
                  <div
                    key={item.q}
                    className="bg-[#F9F7F1] border border-border rounded-[2px] p-5"
                  >
                    <h3 className="text-base font-bold text-[#1C1F22] mb-2">
                      {item.q}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="max-w-[800px] mx-auto px-6">
              <div className="bg-[#1C1F22] text-[#F4EFE6] rounded-[2px] p-8 text-center">
                <h2
                  className="text-2xl md:text-3xl font-extrabold uppercase leading-tight mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Peça o orçamento do seu toldo
                </h2>
                <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed mb-6">
                  Envie fotos do local e as medidas aproximadas. A visita
                  técnica é gratuita e sem compromisso.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a
                    className="inline-flex items-center gap-2 bg-[#C8361D] hover:bg-[#C8361D]/90 text-white px-8 py-4 rounded-[2px] text-xs font-bold uppercase tracking-wider transition-all"
                    href="https://wa.me/5541998000366?text=Ol%C3%A1!%20Li%20o%20artigo%20do%20blog%20e%20quero%20um%20or%C3%A7amento%20de%20toldo."
                  >
                    WhatsApp: (41) 99800-0366
                  </a>
                  <Link
                    to="/faq"
                    className="inline-flex items-center gap-2 border border-gray-500 hover:border-[#F4EFE6] text-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#1C1F22] px-8 py-4 rounded-[2px] text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    Ver todas as dúvidas
                  </Link>
                </div>
              </div>

              {related.length > 0 ? (
                <div className="mt-12">
                  <h2
                    className="text-2xl font-extrabold uppercase leading-tight tracking-tight mb-5 text-[#1C1F22]"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    Leia também
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {related.map((item) => (
                      <article
                        key={item.slug}
                        className="bg-white border border-border rounded-[2px] overflow-hidden"
                      >
                        <Link
                          to={`/blog/${item.slug}`}
                          aria-label={item.title}
                        >
                          <img
                            src={item.cover}
                            alt={item.coverAlt}
                            width={1200}
                            height={900}
                            loading="lazy"
                            style={{
                              display: "block",
                              width: "100%",
                              height: "auto",
                            }}
                          />
                        </Link>
                        <div className="p-5">
                          <h3 className="text-lg font-extrabold uppercase leading-tight text-[#1C1F22]">
                            <Link
                              to={`/blog/${item.slug}`}
                              className="hover:text-[#C8361D] transition-colors"
                            >
                              {item.title}
                            </Link>
                          </h3>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}

              <p className="text-center mt-10">
                <Link
                  to="/blog"
                  className="text-sm font-bold uppercase tracking-wider text-[#C8361D] hover:underline"
                >
                  ← Voltar para o blog
                </Link>
              </p>
            </div>
          </section>
        </article>
      </SiteLayout>
    </>
  );
};

export default BlogPost;
