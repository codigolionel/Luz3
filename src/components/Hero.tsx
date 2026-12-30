import { whatsappLink } from "@/lib/whatsapp";
import { ChevronRight } from "@/components/ui/BrandIcons";
import "./Hero.css";

const cake = "/images/torta-rosa-merengues-mariposas-1254.webp";
const small = "/images/torta-rosa-merengues-mariposas-640.webp";
const medium = "/images/torta-rosa-merengues-mariposas-960.webp";

export default function Hero() {
  return (
    <section className="pastry-hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-art">
          <img src={cake} alt="Torta rosa con merengues y mariposas" fetchPriority="high"
            width="1254" height="1254"
            srcSet={`${small} 640w, ${medium} 960w, ${cake} 1254w`}
            sizes="(max-width: 767px) 100vw, (max-width: 1440px) 55vw, 792px" />
        </div>
        <div className="hero-copy">
          <h1 id="hero-title">
            Una Torta única,<br /> para un momento{" "}
            <em>especial</em>
          </h1>
          <p>
            Tortas personalizadas, cupcakes y popcakes hechos a pedido, con dedicación en cada detalle.
          </p>
          <a className="order-cta" target="_blank" rel="noopener noreferrer"
            href={whatsappLink("¿Cómo puedo pedir una torta personalizada?")}>
            Pedí tu torta<ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
