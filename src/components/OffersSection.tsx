import OrderCTA from "@/components/OrderCTA";
import { motion } from "framer-motion";
import { Heart, Calendar, Sparkles, MessageCircle } from "@/components/ui/BrandIcons";
import sweetProductsGroup from "@/assets/offers.webp";

const steps = [
  {
    icon: MessageCircle,
    step: 1,
    title: "Consultá por WhatsApp",
    desc: "Mandame un mensaje con tu idea, la fecha y para cuántas personas es. Con eso ya arrancamos.",
  },
  {
    icon: Sparkles,
    step: 2,
    title: "Elegís diseño y sabor",
    desc: "Armamos juntos qué estilo y sabores. Te voy guiando para que quede justo como lo tenías en mente.",
  },
  {
    icon: Calendar,
    step: 3,
    title: "Acordamos fecha y retiro",
    desc: "Nos ponemos de acuerdo en todo y coordinamos cuándo y cómo lo querés recibir.",
  },
  {
    icon: Heart,
    step: 4,
    title: "A disfrutar el pedido",
    desc: "¡Lo tenés! Con todos los detalles que pediste. Solo te queda elegir quién corta la torta.",
  },
] as const;

const OffersSection = () => {
  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl text-center">
        {/* Top Header */}
        <div className="mb-10">
          <motion.h2
            className="text-balance font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal tracking-normal leading-[1.2] text-chocolate"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Tortas que se hacen <em className="text-[#973859]">a medida</em>, no en serie
          </motion.h2>
          <p className="section-description mt-4">
            Desde cumpleaños hasta bodas — cada pedido es único
          </p>
        </div>

        {/* Central Image */}
        <div className="flex justify-center mb-10">
          <img data-photo="pastry"
            src={sweetProductsGroup}
            alt="Grupo de tortas y dulces artesanales"
            className="w-full max-w-[620px] h-auto object-contain transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center">
          <span className="mb-3 text-balance font-serif text-[1.375rem] font-normal tracking-normal leading-snug text-[#973859] md:text-2xl">
            Hecho con tiempo, dedicación y mucho amor
          </span>
          <p className="section-description max-w-[52ch] text-pretty">
            Porque detrás de cada torta hay un festejo, una persona y un momento que no se repite. Por eso cada pedido lo trabajo como si fuera el mío.
          </p>
        </div>

        <div className="my-20 md:my-28">
          <h2 className="mb-10 text-center text-balance font-serif text-[clamp(2rem,4.2vw,3.75rem)] font-normal leading-[1.1] text-[#973859] md:mb-14">
            ¿Cómo hacer tu pedido?
          </h2>
          <ol className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <motion.li
                key={s.step}
                className="relative mx-auto max-w-[25rem] pl-10 text-left sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0 sm:pl-0 sm:text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: (s.step - 1) * 0.12 }}
              >
                <div className="flex items-center gap-3 font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[#5bb4b5] sm:justify-center">
                  <s.icon
                    className="absolute left-0 top-0 size-6 text-[#5bb4b5] sm:static"
                    viewBox="-1 -1 22 22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeLinejoin="round"
                  />
                  {s.step}
                </div>

                <h3 className="mt-1.5 text-balance font-serif text-xl font-normal tracking-normal leading-snug text-[#783ba5] sm:mt-3">
                  {s.title}
                </h3>

                <p className="mt-2 font-sans text-base leading-relaxed text-pretty text-chocolate/85 sm:mx-auto sm:max-w-[32ch]">
                  {s.desc}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
        <OrderCTA question="¿Me ayudás a elegir una torta?">Planeemos tu torta</OrderCTA>
      </div>
    </section>
  );
};

export default OffersSection;
