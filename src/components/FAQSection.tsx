import OrderCTA from "@/components/OrderCTA";
import { useState } from "react";
import { ChevronDown } from "@/components/ui/BrandIcons";
import { motion } from "framer-motion";

// Texto propuesto para revisión de Romina, incluidos plazos, retiro y pagos.
const faqs = [
  {
    question: "¿Con cuánta anticipación debo hacer el pedido?",
    answer: "Lo ideal es consultar al menos una semana antes. Para diseños más elaborados, reservá con más tiempo.",
  },
  {
    question: "¿Puedo pedir una torta con un diseño específico o temática?",
    answer: "¡Sí! Mandame una foto de referencia o contame tu idea y armamos el diseño juntas.",
  },
  {
    question: "¿Hacen entregas a domicilio o solo retiro?",
    answer: "Podés coordinar el retiro en Ituzaingó. Si necesitás envío, consultame la disponibilidad y el costo.",
  },
  {
    question: "¿Cuál es el tamaño mínimo disponible y para cuántas porciones?",
    answer: "Contame para cuántas personas es y te recomiendo el tamaño. También podés elegir cupcakes, cake pops o ice pops.",
  },
  {
    question: "¿Cómo se confirma y abona el pedido?",
    answer: "El pedido se confirma con una seña del 50%. El 50% restante se abona al entregar.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="pt-12 md:pt-12 pb-2 md:pb-6 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <span className="section-kicker">Información Importante</span>
          <motion.h2
            className="section-title mt-3"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Preguntas Frecuentes
          </motion.h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                className="faq-item pastry-shadow bg-white/80 rounded-2xl hover:bg-white transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.07 }}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-6 py-7 md:py-5 text-left gap-4"
                >
                  <span className="font-serif text-xl md:text-lg text-chocolate leading-snug">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center shrink-0 transition-transform duration-500 bg-gold/5 ${isOpen ? "rotate-180" : ""}`}>
                    <ChevronDown className="w-4 h-4 text-gold" />
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-8 text-lg md:text-lg text-foreground/70 font-sans font-light leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <OrderCTA>Consultá por WhatsApp</OrderCTA>
      </div>
    </section>
  );
};

export default FAQSection;
