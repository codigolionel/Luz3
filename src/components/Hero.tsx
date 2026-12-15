import { ChevronRight } from "@/components/ui/BrandIcons";
import small from "@/assets/hero-torta-640.webp";
import cake from "@/assets/hero-torta-1280.webp";
import large from "@/assets/hero-torta-1672.webp";
import mobileSmall from "@/assets/hero-mobile-480.webp";
import mobileLarge from "@/assets/hero-mobile-941.webp";
import "./Hero.css";

const message = encodeURIComponent("¡Hola! Quiero consultar por una torta personalizada.");

export default function Hero() {
  return (
    <section className="pastry-hero hero-cake" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-art">
          <picture>
            <source media="(max-width: 767px)" srcSet={`${mobileSmall} 480w, ${mobileLarge} 941w`} sizes="100vw" />
          <img data-photo="pastry" src={cake} alt="Torta rosa con merengues y mariposas" fetchPriority="high"
            srcSet={`${small} 640w, ${cake} 1280w, ${large} 1672w`}
            sizes="(max-width: 767px) 100vw, 70vw" />
          </picture>
        </div>
        <div className="hero-copy">
          <h1 id="hero-title">Una torta única, para un momento <em>especial</em></h1>
          <p>Diseños únicos para cada festejo. Tortas, cupcakes, popcakes y más — con amor artesanal.</p>
          <a className="order-cta" target="_blank" rel="noopener noreferrer"
            href={`https://wa.me/5491125419191?text=${message}`}>
            Pedí tu torta<ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
