import { useEffect, useRef } from "react";
import { mountCollection } from "@/coleccion";
import "@/coleccion.css";

export default function ProductSection() {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => mountCollection(scene.current!), []);

  return (
    <section id="products" aria-label="La Colección">
      <div className="collection-pin">
        <div className="collection-stage" ref={scene}>
          <h2 aria-live="polite" />
          <div className="deck" />
          <article>
            <p />
            <a target="_blank" rel="noopener noreferrer">
              <span />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>
            </a>
          </article>
          <nav aria-label="Elegir especialidad" />
        </div>
      </div>
    </section>
  );
}

// REFERENCIA INACTIVA · La Colección original (cinco tarjetas)
// Grilla de 1, 2 o 5 columnas. Cada tarjeta combina foto ampliable, panel de color,
// título, consulta por WhatsApp y descripción. Los estilos compartidos siguen en src/index.css.
// Para restaurar, sustituir el componente activo y sus imports por el bloque siguiente sin los prefijos //.

// import { whatsappLink } from "@/lib/whatsapp";
// import OrderCTA from "@/components/OrderCTA";
// import { useState, useEffect, useCallback, useRef } from "react";
// import { createPortal } from "react-dom";
// import { useDialogFocus } from "@/hooks/useDialogFocus";
// import { X, ChevronLeft, ChevronRight, ArrowThinRight } from "@/components/ui/BrandIcons";
// import { motion } from "framer-motion";
// import cakeClassic from "@/assets/hero-cakes1.webp";
// import cupcake from "@/assets/gallery-cupcakes1.webp";
// import cakePop from "@/assets/gallery-cakepops1.webp";
// import oreo from "@/assets/chocolate-covered-oreos1.webp";
// import icePop from "@/assets/gallery-popsicles1.webp";
//
// type ProductShowcase = {
//   title: string;
//   inquiry: string;
//   description: string;
//   image: string;
//   color: string;
// };
//
// const products: ProductShowcase[] = [
//   {
//     title: "Torta",
//     inquiry: "¿Me pasás precios de tortas?",
//     description:
//       "Capas suaves y rellenos caseros preparados a mano, con decoraciones delicadas y ese toque artesanal de pastelería de barrio.",
//     image: cakeClassic,
//     color: "bg-[#f38b66]",
//   },
//   {
//     title: "Cupcake",
//     inquiry: "¿Me pasás precios de cupcakes?",
//     description:
//       "Pequeños bocados esponjosos con toppings cremosos y detalles únicos, ideales para compartir momentos dulces y especiales.",
//     image: cupcake,
//     color: "bg-lilac",
//   },
//   {
//     title: "Cake pop",
//     inquiry: "¿Me pasás precios de cake pops?",
//     description:
//       "Bizcochuelo húmedo cubierto en chocolate y decorado a mano, combinando sabor casero y presentación divertida.",
//     image: cakePop,
//     color: "bg-[#f8b2cc]",
//   },
//   {
//     title: "Oreo",
//     inquiry: "¿Me pasás precios de Oreos bañadas?",
//     description:
//       "Galletitas bañadas en chocolate con terminaciones artesanales y diseños dulces que hacen cada pieza distinta y especial.",
//     image: oreo,
//     color: "bg-[#9fb64a]",
//   },
//   {
//     title: "Ice pop",
//     inquiry: "¿Me pasás precios de ice pops?",
//     description:
//       "Paletas heladas artesanales con sabores frescos, colores suaves y una presentación pensada para disfrutar algo rico y simple.",
//     image: icePop,
//     color: "bg-[#7eb6ab]",
//   },
// ];
//
// const ProductSection = () => {
//   const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
//   const dialogRef = useRef<HTMLDivElement>(null);
//   const isOpen = lightboxIndex !== null;
//   useDialogFocus(isOpen, dialogRef);
//
//   const close = () => setLightboxIndex(null);
//   const prev = useCallback(() => setLightboxIndex((i) => (i !== null ? (i - 1 + products.length) % products.length : null)), []);
//   const next = useCallback(() => setLightboxIndex((i) => (i !== null ? (i + 1) % products.length : null)), []);
//
//   useEffect(() => {
//     if (!isOpen) return;
//     const handler = (e: KeyboardEvent) => {
//       if (e.key === "Escape") close();
//       if (e.key === "ArrowLeft") prev();
//       if (e.key === "ArrowRight") next();
//     };
//     document.addEventListener("keydown", handler);
//     return () => document.removeEventListener("keydown", handler);
//   }, [isOpen, prev, next]);
//
//   return (
//     <section id="products" className="pt-14 md:pt-32 pb-8 md:pb-12 bg-background relative overflow-hidden">
//       {/* Decorative large blurred circle behind */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose/5 rounded-full blur-3xl pointer-events-none" />
//
//       <div className="container mx-auto px-6 relative z-10">
//         <div className="text-center mb-16 md:mb-20">
//           <span className="section-kicker">Nuestras especialidades</span>
//           <motion.h2
//             className="section-title mt-3"
//             initial={{ opacity: 0, x: -40 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//           >
//             La Colección
//           </motion.h2>
//         </div>
//
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-7 gap-x-4">
//           {products.map((p, i) => (
//             <motion.div
//               key={p.title}
//               className="flex flex-col items-center"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.08 }}
//             >
//               <div
//                 className="pastry-card pastry-lift relative w-full h-full overflow-hidden bg-white cursor-pointer"
//                 onClick={() => setLightboxIndex(i)}
//               >
//                 <div className="flex h-full flex-col">
//                   {/* Top photo */}
//                   <button
//                     type="button"
//                     aria-label={`Ampliar foto: ${p.title}`}
//                     className="block h-64 md:h-72 shrink-0 w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-chocolate"
//                   >
//                     <img data-photo="pastry"
//                       src={p.image}
//                       alt={p.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover"
//                     />
//                   </button>
//
//                   <div className={`${p.color} pastry-panel collection-details relative -mt-5 flex-1 rounded-t-[1.25rem] px-6 py-7 text-chocolate lg:px-4 xl:px-6`}>
//                     <h3 className="mt-0 font-sans text-[clamp(1.625rem,18cqw,2.375rem)] leading-[1.05] tracking-tight text-chocolate">
//                       {p.title}
//                     </h3>
//
//                     <a
//                       href={whatsappLink(p.inquiry)}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label={`Consultar por ${p.title} en WhatsApp`}
//                       className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-bold text-chocolate border-b-2 border-chocolate/70 pb-1 hover:border-chocolate transition-colors"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       Consultar por {p.title}<ArrowThinRight className="h-4 w-4 -rotate-45" />
//                     </a>
//
//                     <p className="mt-5 font-sans text-lg md:text-base leading-relaxed text-chocolate/90">
//                       {p.description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//         <OrderCTA question="¿Qué dulces puedo pedir?">Pedí tus dulces por WhatsApp</OrderCTA>
//       </div>
//
//       {/* Lightbox */}
//       {lightboxIndex !== null && createPortal(
//         <div
//           ref={dialogRef}
//           role="dialog"
//           aria-modal="true"
//           aria-label="Imagen ampliada de la colección"
//           className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-300"
//           onClick={close}
//         >
//           <button
//             type="button"
//             aria-label="Cerrar imagen"
//             onClick={(e) => { e.stopPropagation(); close(); }}
//             className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors"
//           >
//             <X className="w-8 h-8" strokeWidth={1} />
//           </button>
//
//           <button
//             type="button"
//             aria-label="Imagen anterior"
//             onClick={(e) => { e.stopPropagation(); prev(); }}
//             className="absolute left-4 md:left-8 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors"
//           >
//             <ChevronLeft className="w-10 h-10" strokeWidth={1} />
//           </button>
//
//           <img data-photo="pastry"
//             src={products[lightboxIndex].image}
//             alt={products[lightboxIndex].title}
//             className="max-h-[85vh] max-w-[90vw] object-contain shadow-2xl animate-in zoom-in-95 duration-300 rounded-lg"
//             onClick={(e) => e.stopPropagation()}
//           />
//
//           <button
//             type="button"
//             aria-label="Imagen siguiente"
//             onClick={(e) => { e.stopPropagation(); next(); }}
//             className="absolute right-4 md:right-8 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors"
//           >
//             <ChevronRight className="w-10 h-10" strokeWidth={1} />
//           </button>
//
//           <div className="pointer-events-none absolute bottom-10 text-center w-full">
//             <p className="text-white font-serif italic text-2xl tracking-wide">
//               {products[lightboxIndex].title}
//             </p>
//             <p className="text-white/60 font-sans mt-2 max-w-xl mx-auto px-6 text-sm">
//               {products[lightboxIndex].description}
//             </p>
//           </div>
//         </div>,
//         document.body,
//       )}
//     </section>
//   );
// };
//
// export default ProductSection;
