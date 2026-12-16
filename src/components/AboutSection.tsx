import OrderCTA from "@/components/OrderCTA";
import logo from "@/assets/logo-nuevo.webp";
import { motion } from "framer-motion";
import { ElegantDivider } from "@/components/ui/ElegantDivider";

const AboutSection = () => {
  return (
    <section id="about" className="py-10 md:py-10 bg-background relative overflow-hidden">
      {/* Decorative floral-like blurred background blob */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <motion.div
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="pastry-card relative overflow-hidden bg-white p-2 border-8 border-white">
              <div className="flex w-full aspect-[3/4] items-center justify-center rounded-xl bg-gradient-to-br from-[#f5dce6] via-[#f0e2ed] to-[#d7eeee] px-8 text-center font-sans text-base leading-relaxed text-chocolate/80">
                Foto de Romina pendiente de envío
              </div>
            </div>
          </motion.div>

          <div className="lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0">
            <span className="section-kicker">Quién soy</span>

            <motion.h2
              className="section-title mt-3"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Mi verdadera Pasión
            </motion.h2>
            <div className="flex justify-center lg:justify-start">
              <ElegantDivider />
            </div>

            <motion.p
              className="text-foreground/80 font-sans font-light mt-2 text-lg leading-relaxed"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              Hago <span className="font-serif italic text-chocolate font-medium">tortas</span> que cuentan historias. Cada pieza la pienso para vos, con <strong className="font-bold text-chocolate">ingredientes frescos</strong> y ese toque artesanal que marca la diferencia. <br></br>Porque cada festejo merece <strong className="font-bold text-chocolate">algo único</strong> — no una torta más, sino una especial para ese momento.<br></br>
              Desde el diseño hasta el último detalle, le pongo el mismo <strong className="font-bold text-chocolate">cuidado y amor</strong> a cada pedido, sea un cumpleaños, una boda o cualquier festejo que valga la pena recordar.
            </motion.p>
            <div className="mt-8 text-center lg:mt-14 lg:text-left text-chocolate">
              <p className="font-script text-4xl leading-tight text-[#783ba5] md:text-[2.65rem]">Romina Brito</p>
              <p className="mt-1 font-sans text-sm font-normal text-chocolate/80">Creadora de tortas y dulces personalizados</p>
            </div>
            <div className="mt-4 flex justify-center lg:justify-start">
              <img
                src={logo}
                alt="Luz de Rosa"
                className="h-14 md:h-16 w-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <OrderCTA question="¿Me ayudás a armar mi pedido?">Contame qué querés festejar</OrderCTA>
      </div >
    </section >
  );
};

export default AboutSection;

