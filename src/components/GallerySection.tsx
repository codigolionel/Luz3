import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "@/components/ui/BrandIcons";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./GallerySection.css";
import { ElegantDivider } from "@/components/ui/ElegantDivider";

import galBack from "@/assets/gal-back.webp";

import amongUs from "@/assets/among-us.webp";
import batman from "@/assets/batman.webp";
import bautistaAuto from "@/assets/bautista-auto.webp";
import benraiza from "@/assets/Benraiza.webp";
import egresados from "@/assets/egresados.webp";
import fernet2 from "@/assets/fernet2.webp";
import harryPotter from "@/assets/harry-Potter.webp";
import laura from "@/assets/laura.webp";
import maciel from "@/assets/Maciel.webp";
import minions from "@/assets/minions.webp";

const images: { src: string; alt: string; fit?: "contain" | "cover"; className?: string }[] = [
  { src: minions, alt: "personajes minions" },
  { src: harryPotter, alt: "harry-Potter" },
  { src: batman, alt: "Batman", fit: "cover" },
  { src: amongUs, alt: "personaje rojo 3D", fit: "cover" },
  { src: bautistaAuto, alt: "Aauto azul con nombre" },
  { src: egresados, alt: "Gorro egresado mas estrella" },
  { src: benraiza, alt: "lavarropas con muñeco" },
  { src: laura, alt: "útiles escolares coloridos" },
  { src: maciel, alt: "Piolín y personajes Looney Tunes" },
  { src: fernet2, alt: "lata de Fernet realista", fit: "cover" },
];

const GallerySection = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  const close = () => setLightboxIndex(null);
  const prev = useCallback(() => setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null)), []);
  const next = useCallback(() => setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null)), []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, prev, next]);

  return (
    <section id="gallery" className="pt-16 pb-14 md:pt-20 md:pb-20 bg-white text-chocolate relative overflow-hidden">
      {/* Background image (parallax-like fixed on md+) */}
      <div
        className="gallery-atmosphere pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${galBack})` }}
        aria-hidden="true"
      />

      {/* Darken for contrast */}
      <div
        className="gallery-wash pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-12 relative">
        <div className="text-center mb-16 md:mb-20 relative z-10">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Galería
          </motion.h2>
          <ElegantDivider />
        </div>

        <div className="gallery-composition relative z-10 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <motion.button
              key={i}
              type="button"
              aria-label={`Ampliar foto: ${img.alt}`}
              className="gallery-piece group"
              onClick={() => setLightboxIndex(i)}
              initial={reducedMotion ? false : { opacity: 0.5, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <img data-photo="pastry"
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <span className="gallery-open" aria-hidden="true">Ver detalle <ChevronRight className="h-4 w-4" /></span>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 md:mt-14 flex justify-center relative z-10">
          <a
            href="https://www.facebook.com/luz.de.rosa.2025"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-primary px-10 py-4 font-sans text-base font-bold tracking-wide text-white shadow-lg shadow-chocolate/20 transition-colors hover:bg-chocolate hover:shadow-rose/20"
          >
            Ver mas Productos en Facebook
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {
        lightboxIndex !== null && createPortal(
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Imagen ampliada de la galería"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center"
            onClick={close}
          >
            <button
              aria-label="Cerrar imagen"
              onClick={(e) => { e.stopPropagation(); close(); }}
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" strokeWidth={1} />
            </button>

            <button
              aria-label="Imagen anterior"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-10 h-10" strokeWidth={1} />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.img data-photo="pastry"
                key={lightboxIndex}
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeInOut" }}
                className="max-h-[80dvh] max-w-[90vw] object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            <button
              aria-label="Imagen siguiente"
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <ChevronRight className="w-10 h-10" strokeWidth={1} />
            </button>

          </motion.div>,
          document.body
        )
      }
    </section >
  );
};

export default GallerySection;
