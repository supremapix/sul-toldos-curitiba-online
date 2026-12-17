import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import "./PagePhotoHero.css";

export type HeroPhoto = { src: string; alt: string; caption?: string };
export type PagePhotoHeroProps = { photos?: readonly HeroPhoto[]; items: readonly string[] };
const wrap = (index: number, length: number) => (index + length) % length;

export default function PagePhotoHero({ photos = [], items }: PagePhotoHeroProps) {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = useRef<HTMLButtonElement>(null);
  const galleryId = useId();
  const photo = selected !== null ? photos[selected] : undefined;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const scrollTo = (index: number) => {
    const el = track.current;
    if (!el || photos.length < 2) return;
    el.scrollTo({ left: el.clientWidth * wrap(index, photos.length), behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section className="sul-photohero" aria-label={photos.length ? "Galeria da página e destaques" : "Destaques da página"}>
      <Dialog.Root open={!!photo} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {!!photos.length && <div className="sul-photohero-frame">
          <div id={galleryId} ref={track} className="sul-photohero-track"
            onScroll={(event) => {
              const el = event.currentTarget;
              if (el.clientWidth) setActive(Math.min(photos.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                const next = wrap(active + (event.key === "ArrowLeft" ? -1 : 1), photos.length);
                const nextButton = track.current?.children[next] as HTMLButtonElement | undefined;
                nextButton?.focus({ preventScroll: true });
                scrollTo(next);
              }
            }}>
            {photos.map((item, index) => <button key={item.src} type="button" className="sul-photohero-slide"
              tabIndex={active === index ? 0 : -1}
              aria-label={`Ampliar imagem ${index + 1}: ${item.alt}`}
              onClick={(event) => { trigger.current = event.currentTarget; setSelected(index); }}>
              <img src={item.src} alt={item.alt} loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined} decoding="async" draggable={false} />
            </button>)}
          </div>
        </div>}
        <Dialog.Portal>
          {photo && <>
            <Dialog.Overlay className="sul-photohero-overlay" />
            <Dialog.Content className="sul-photohero-dialog"
              onOpenAutoFocus={(event) => { event.preventDefault(); close.current?.focus(); }}
              onCloseAutoFocus={(event) => { event.preventDefault(); trigger.current?.focus({ preventScroll: true }); }}
              onKeyDown={(event) => {
                if (photos.length > 1 && selected !== null && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
                  event.preventDefault(); setSelected(wrap(selected + (event.key === "ArrowLeft" ? -1 : 1), photos.length));
                }
              }}>
              <div className="sul-photohero-dialog-heading">
                <Dialog.Title>Imagem ampliada</Dialog.Title>
                <Dialog.Close ref={close} className="sul-photohero-icon" aria-label="Fechar imagem"><X size={22} aria-hidden="true" /></Dialog.Close>
              </div>
              <figure>
                <img src={photo.src} alt={photo.alt} />
                <Dialog.Description asChild>
                  <figcaption aria-live="polite">{photo.alt}{photo.caption ? ` · ${photo.caption}` : ""}</figcaption>
                </Dialog.Description>
              </figure>
              {photos.length > 1 && selected !== null && <div className="sul-photohero-dialog-nav" aria-label="Navegação da imagem ampliada">
                <button type="button" className="sul-photohero-icon" onClick={() => setSelected(wrap(selected - 1, photos.length))} aria-label="Imagem ampliada anterior"><ChevronLeft size={22} aria-hidden="true"/></button>
                <span>{selected + 1} / {photos.length}</span>
                <button type="button" className="sul-photohero-icon" onClick={() => setSelected(wrap(selected + 1, photos.length))} aria-label="Próxima imagem ampliada"><ChevronRight size={22} aria-hidden="true"/></button>
              </div>}
            </Dialog.Content>
          </>}
        </Dialog.Portal>
      </Dialog.Root>
      <div className="sul-photohero-strip">
        <ul className="sr-only" aria-label="Destaques">{items.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="sul-photohero-ticker" data-paused={paused} aria-hidden="true">
          <div className="sul-photohero-reel">
            {[0, 1].map((copy) => <div key={copy} className="sul-photohero-ticker-group">
              {items.map((item) => <span key={item}><i />{item}</span>)}
            </div>)}
          </div>
        </div>
        <div className="sul-photohero-controls">
          {photos.length > 1 && <>
            <button type="button" className="sul-photohero-icon" aria-controls={galleryId} aria-label="Imagem anterior" onClick={() => scrollTo(active - 1)}><ChevronLeft size={22} aria-hidden="true" /></button>
            <span className="sul-photohero-count" aria-live="polite">{active + 1} / {photos.length}</span>
            <button type="button" className="sul-photohero-icon" aria-controls={galleryId} aria-label="Próxima imagem" onClick={() => scrollTo(active + 1)}><ChevronRight size={22} aria-hidden="true" /></button>
          </>}
          {!!photos.length && <button type="button" className="sul-photohero-icon" aria-label="Ampliar imagem atual" onClick={(event) => { trigger.current = event.currentTarget; setSelected(active); }}><Maximize2 size={18} aria-hidden="true"/></button>}
          <button type="button" className="sul-photohero-icon sul-photohero-toggle" aria-label={paused ? "Retomar letreiro" : "Pausar letreiro"} onClick={() => setPaused(!paused)}>{paused ? <Play size={18} aria-hidden="true"/> : <Pause size={18} aria-hidden="true"/>}</button>
        </div>
      </div>
      {photos[active]?.caption && <p className="sul-photohero-credit">{photos[active].caption}</p>}
    </section>
  );
}
