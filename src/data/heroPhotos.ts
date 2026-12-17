import type { HeroPhoto } from "@/components/PagePhotoHero";
import toldoBordoLoja from "@/assets/toldo_bordo_loja.webp";
import terracoToldoRetratil from "@/assets/terraco_toldo_retratil.webp";
import coberturaEstacionamento from "@/assets/cobertura_estacionamento.webp";
import toldoVerdeCafe from "@/assets/toldo_verde_cafe.webp";
import type { BlogPost } from "@/data/blogPosts";

const reference = "Imagem ilustrativa de aplicação, não identificação de obra ou endereço";
const existingGalleryPhotos: HeroPhoto[] = [
  { src: terracoToldoRetratil, alt: "Toldo retrátil protegendo a área externa de um café", caption: reference },
  { src: toldoBordoLoja, alt: "Toldo de lona bordô sobre a fachada de uma loja", caption: reference },
  { src: coberturaEstacionamento, alt: "Estrutura de cobertura translúcida sobre uma área de acesso", caption: reference },
  { src: toldoVerdeCafe, alt: "Toldo verde sombreando a entrada de um café", caption: reference },
];
export const homeGalleryPhotos = existingGalleryPhotos;

export function localityGalleryPhotos(cover: string): HeroPhoto[] {
  const featured = existingGalleryPhotos.find((item) => item.src === cover)
    ?? { src: cover, alt: "Modelo de toldo ou cobertura ilustrando as soluções desta página", caption: reference };
  return [featured, ...existingGalleryPhotos.filter((item) => item.src !== cover)].slice(0, 4);
}

export function blogHeroPhoto(post: BlogPost): HeroPhoto {
  return { src: post.cover.replace("/assets/blog/", "/assets/blog/hero/"), alt: post.coverAlt.split(" — Toldos em Curitiba")[0], caption: "Imagem ilustrativa do artigo" };
}
