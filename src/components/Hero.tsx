import { whatsappLink } from "@/lib/whatsapp";
import { ChevronRight } from "@/components/ui/BrandIcons";
import small from "@/assets/pastel-hero-640.webp";
import medium from "@/assets/pastel-hero-960.webp";
import cake from "@/assets/pastel-hero-1254.webp";
import "./Hero.css";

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
            Una torta única,<br /> para un momento{" "}
            <em>especial</em>
          </h1>
          <p>
            Diseños únicos para cada festejo. Tortas, cupcakes, popcakes y más — con amor artesanal.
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
