import { motion, useReducedMotion } from "framer-motion";
import { whatsappLink } from "@/lib/whatsapp";
import { ChevronRight } from "@/components/ui/BrandIcons";
import small from "@/assets/pastel-hero-640.webp";
import medium from "@/assets/pastel-hero-960.webp";
import cake from "@/assets/pastel-hero-1254.webp";
import "./Hero.css";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="pastry-hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-art">
          <motion.img src={cake} alt="Torta rosa con merengues y mariposas" fetchPriority="high"
            initial={reducedMotion ? false : { scale: 0.97, opacity: 0.08 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 4.2, ease }}
            width="1254" height="1254"
            srcSet={`${small} 640w, ${medium} 960w, ${cake} 1254w`}
            sizes="(max-width: 767px) 100vw, (max-width: 1440px) 55vw, 792px" />
        </div>
        <div className="hero-copy">
          <motion.h1 id="hero-title"
            initial={reducedMotion ? false : { opacity: 0.12, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 0.5, duration: reducedMotion ? 0 : 2.6, ease }}>
            Una torta única,<br /> para un momento{" "}
            <motion.em
              initial={reducedMotion ? false : { clipPath: "inset(-30% 108% -40% -10%)" }}
              animate={{ clipPath: "inset(-30% -12% -40% -10%)" }}
              transition={{ delay: reducedMotion ? 0 : 1.6, duration: reducedMotion ? 0 : 2.2, ease }}>
              especial
            </motion.em>
          </motion.h1>
          <motion.p
            initial={reducedMotion ? false : { opacity: 0.15, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 2.2, duration: reducedMotion ? 0 : 2, ease }}>
            Diseños únicos para cada festejo. Tortas, cupcakes, popcakes y más — con amor artesanal.
          </motion.p>
          <motion.a className="order-cta" target="_blank" rel="noopener noreferrer"
            initial={reducedMotion ? false : { y: -5 }}
            animate={{ y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 3.3, duration: reducedMotion ? 0 : 1.6, ease }}
            href={whatsappLink("¿Cómo puedo pedir una torta personalizada?")}>
            Pedí tu torta<ChevronRight className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
