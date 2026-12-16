import { whatsappLink } from "@/lib/whatsapp";
import promoCake from "@/assets/promo-cake.webp";
import damask from "@/assets/fondo-damasco.webp";
import { motion } from "framer-motion";
import { ElegantDivider } from "@/components/ui/ElegantDivider";
import { ChevronRight } from "@/components/ui/BrandIcons";

const PromoBanner = () => {
  return (
    <section className="date-banner relative overflow-hidden bg-[#f4d3d4] bg-cover bg-center py-12 md:py-16"
      style={{ backgroundImage: `linear-gradient(135deg, rgba(255, 248, 245, 0.66), rgba(255, 248, 245, 0.52)), url("${damask}")` }}>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="pastry-card bg-white border border-transparent p-8 md:p-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 text-center md:text-left">
              <span className="section-kicker">Tu fecha se viene</span>
              <h2 className="section-title mt-3">
                ¿Ya tenés la torta?
              </h2>
              <div className="flex justify-center md:justify-start">
                <ElegantDivider />
              </div>
              <p className="text-chocolate/80 font-sans font-light mt-4 text-lg leading-relaxed max-w-md mx-auto md:mx-0">
                Los pedidos se confirman con anticipación. Si tenés un festejo en puerta, no esperes, ¡escribime ahora y reservo tu fecha!
              </p>
              <a
                href={whatsappLink("¿Tenés disponibilidad para mi fecha?")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-8 px-10 py-4 bg-primary text-white text-base font-bold tracking-wide rounded hover:bg-chocolate transition-colors duration-300"
              >
                Escribime ahora <ChevronRight className="h-4 w-4 shrink-0" />
              </a>
            </div>

            <div className="flex-1 max-w-md relative">
              <div className="absolute inset-0 bg-gold/10 transform rotate-6 rounded-3xl" />
              <img data-photo="people"
                src={promoCake}
                alt="Torta de cumpleaños premium"
                loading="lazy"
                width={800}
                height={800}
                className="pastry-shadow relative rounded-2xl w-full object-cover aspect-[4/3] border-[6px] border-white"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
