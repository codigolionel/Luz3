import promoCake from "@/assets/promo-cake.webp";
import { motion } from "framer-motion";
import { ElegantDivider } from "@/components/ui/ElegantDivider";

const PromoBanner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-turquoise/20 to-lilac/60 py-24 md:py-32">

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="bg-white border border-transparent rounded-[3rem] p-8 md:p-16 shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 text-center md:text-left">
              <span className="text-chocolate/60 text-xs font-semibold tracking-[0.3em] uppercase font-sans">Tu fecha se viene</span>
              <h2 className="font-serif text-4xl md:text-5xl text-chocolate mt-4 leading-tight">
                ¿Ya tenés la torta?
              </h2>
              <div className="flex justify-center md:justify-start">
                <ElegantDivider />
              </div>
              <p className="text-chocolate/80 font-sans font-light mt-4 text-lg leading-relaxed max-w-md mx-auto md:mx-0">
                Los pedidos se confirman con anticipación. Si tenés un festejo en puerta, no esperes, ¡escribime ahora y reservo tu fecha!
              </p>
              <a
                href="https://wa.me/5491125419191"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-8 px-10 py-4 bg-primary text-white text-base font-bold tracking-wide rounded hover:bg-chocolate transition-colors duration-300"
              >
                Escribime ahora
              </a>
            </div>

            <div className="flex-1 max-w-md relative">
              <div className="absolute inset-0 bg-gold/10 transform rotate-6 rounded-3xl" />
              <img data-photo="pastry"
                src={promoCake}
                alt="Torta de cumpleaños premium"
                loading="lazy"
                width={800}
                height={800}
                className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/3] border-[6px] border-white"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
