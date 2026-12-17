import OrderCTA from "@/components/OrderCTA";
import flavorVanilla from "@/assets/ingredientes-para-pasteleria.webp";
import flavorChoco from "@/assets/preparacion-torta-artesanal.webp";
import flavorRedvelvet from "@/assets/porcion-torta-frambuesas.webp";
import { motion } from "framer-motion";

const features = [
  {
    title: "Ingredientes frescos, sin conservantes",
    description: "Productos de calidad, seleccionados para que cada bocado sea rico y natural.",
    image: flavorVanilla,
    imageAlt: "Huevos, harina, manteca, leche y limones sobre la mesa de preparación",
    bgClass: "bg-[#f38b66]"
  },
  {
    title: "Diseño personalizado para cada ocasión",
    description: "Desde cumpleaños hasta baby showers, cada torta es única.",
    image: flavorChoco,
    imageAlt: "Aplicación a mano de una cobertura clara sobre una torta redonda",
    bgClass: "bg-[#f8b2cc]"
  },
  {
    title: "Elaboración artesanal y profesionalismo",
    description: "Hecho a mano con dedicación, como en una pastelería de barrio de toda la vida.",
    image: flavorRedvelvet,
    imageAlt: "Porción de torta de capas con relleno claro y frambuesas",
    bgClass: "bg-[#7eb6ab]"
  },
];

const FlavorsSection = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2
            className="section-title mb-4"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            De la idea al resultado final
          </motion.h2>
          <p className="text-chocolate/80 text-lg lg:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            No es solo hornear. Es escuchar lo que necesitás, diseñarlo y hacerlo realidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className={`${feature.bgClass} pastry-card h-full relative overflow-hidden flex flex-col group bg-gradient-to-br from-white/15 to-transparent`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.12 }}
            >
              <div className="px-6 py-8 md:px-4 lg:px-6 xl:px-7">
                <h3 className="font-serif text-[1.625rem] md:text-[1.3125rem] lg:text-2xl xl:text-[1.625rem] font-black leading-[1.15] tracking-tight text-balance text-chocolate">
                  {feature.title}
                </h3>
                <p className="mt-4 font-sans text-base font-normal leading-relaxed text-pretty text-chocolate">
                  {feature.description}
                </p>
              </div>

              <div className="pastry-panel relative mt-auto w-full h-64 md:h-72 shrink-0 overflow-hidden rounded-t-[1.25rem]">
                <img data-photo="ingredients"
                  src={feature.image}
                  alt={feature.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
        <OrderCTA question="¿Qué sabores de torta tenés?">Elegí tu torta por WhatsApp</OrderCTA>
      </div>
    </section>
  );
};

export default FlavorsSection;
