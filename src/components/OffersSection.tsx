import OrderCTA from "@/components/OrderCTA";
import { motion } from "framer-motion";
import sweetProductsGroup from "@/assets/offers.webp";

const steps = [
  {
    step: 1,
    title: "Consultá por WhatsApp",
    desc: "Mandame un mensaje con tu idea, la fecha y para cuántas personas es. Con eso ya arrancamos.",
  },
  {
    step: 2,
    title: "Elegís diseño y sabor",
    desc: "Armamos juntos qué estilo y sabores. Te voy guiando para que quede justo como lo tenías en mente.",
  },
  {
    step: 3,
    title: "Acordamos fecha y retiro",
    desc: "Nos ponemos de acuerdo en todo y coordinamos cuándo y cómo lo querés recibir.",
  },
  {
    step: 4,
    title: "A disfrutar el pedido",
    desc: "¡Lo tenés! Con todos los detalles que pediste. Solo te queda elegir quién corta la torta.",
  },
] as const;

const CakeSketch = ({ step }: { step: number }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 160 140"
    className="pointer-events-none absolute -right-3 -top-4 -z-10 w-32 text-[#b54863] opacity-[0.16] sm:-right-2 sm:-top-6 sm:w-[55%] sm:max-w-40"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <g transform={step % 2 ? "rotate(8 80 70)" : "translate(160 0) scale(-1 1) rotate(-5 80 70)"}>
      {/* Bizcochuelo y capas de relleno */}
      <path d="M11 67 108 37Q137 42 149 68L52 96Z" fill="currentColor" fillOpacity=".22" />
      <path d="M11 67v34l41 29 97-29V68M52 96v34"/>
      <path d="m12 81 40 28 96-28v7l-96 28-40-28Z" fill="currentColor" fillOpacity=".32"/>
      <path d="m12 73 40 28 14-4q5-2 5 3c1 6 6 4 6-2q0-5 5-6l35-10q5-2 5 4c0 8 7 6 7-1q0-6 4-7l15-4"/>
      <path d="m59 122 4-1m18-5 2-1m14-4 4-1m12-3 2-1m17-5 5-2M87 97l4-1m12-3 4-1m-77 9 4 3m5-13 3 2M21 84l2 1"/>
      {/* Crema batida */}
      <path d="M75 56q-7-5 0-11c-2-7 12-7 10-16q12 4 12 14 10 6 2 13c13 12-33 17-31 6q0-4 7-6Z" fill="#fff"/>
      <path d="M75 56q22-3 22-13M75 45q13-2 15-11M70 64q23-1 29-8"/>
      <g transform={step > 2 ? "translate(-53 22) scale(.96)" : undefined}>
        {step % 2 ? (
          <>
            <path d="M113 41c-18-8-14 21 0 20 14 1 20-26 0-20Z" fill="currentColor" fillOpacity=".45"/>
            <path d="M113 44q-1-20 16-30m-23 35q0-4 4-5M117 27q-15 3-19-10 14-1 19 10Z"/>
          </>
        ) : (
          <>
            <path d="M109 40q-12 1-7 12t12 12q5 0 13-15 4-10-10-10Z" fill="currentColor" fillOpacity=".35"/>
            <path d="m113 41-8-7 8 2 4-7 1 8 9-1-10 6-4 4Zm-6 7v1m12-2v1m-5 4v1m-1 4v1"/>
          </>
        )}
      </g>
    </g>
  </svg>
);

const OffersSection = () => {
  return (
    <section className="offers-atmosphere py-16 md:py-24 overflow-hidden">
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
          <h2 className="mb-10 text-center text-balance font-sans text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.1] text-[#973859] md:mb-14">
            ¿Cómo hacer tu pedido?
          </h2>
          <ol className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <motion.li
                key={s.step}
                className="relative isolate mx-auto max-w-[25rem] pl-10 text-left sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0 sm:pl-0 sm:text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: (s.step - 1) * 0.12 }}
              >
                <CakeSketch step={s.step} />
                <div className="absolute left-0 top-1.5 grid size-7 place-items-center rounded-full border border-[#5bb4b5]/50 bg-transparent font-sans text-base font-bold leading-none text-[#5bb4b5] sm:static sm:mx-auto sm:size-8">
                  {s.step}
                </div>

                <h3 className="mt-1.5 text-balance font-sans text-lg font-bold tracking-normal leading-snug text-[#783ba5] sm:mt-3">
                  {s.title}
                </h3>

                <p className="mt-2 font-sans text-[0.9375rem] leading-relaxed text-pretty text-chocolate/85 sm:mx-auto sm:max-w-[32ch]">
                  {s.desc}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
        <OrderCTA question="¿Me ayudás a elegir una torta?">Diseñemos tu torta</OrderCTA>
      </div>
    </section>
  );
};

export default OffersSection;
