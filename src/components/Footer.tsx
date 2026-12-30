import { whatsappLink } from "@/lib/whatsapp";
import { scrollToTarget } from "@/lib/smoothScroll";
import { useEffect, useRef, useState } from "react";
import { Instagram, Facebook } from "lucide-react";
import { ChevronUp, Phone, Envelope } from "@/components/ui/BrandIcons";
import cartela from "@/assets/cartela-luz.webp";
import linelLogo from "@/assets/linel-logo.webp";

const navigation = [
  { id: "", label: "Inicio" },
  { id: "about", label: "Quién soy" },
  { id: "catalogo", label: "Productos" },
  { id: "gallery", label: "Galería" },
  { id: "faq", label: "Preguntas frecuentes" },
];

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loadMap, setLoadMap] = useState(false);
  const mapMountRef = useRef<HTMLDivElement | null>(null);
  const showRef = useRef(false);
  const tickingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        tickingRef.current = false;
        const next = window.scrollY > window.innerHeight * 0.75;
        if (next !== showRef.current) {
          showRef.current = next;
          setShowScrollTop(next);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = mapMountRef.current;
    if (!el || loadMap) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        if (anyVisible) {
          setLoadMap(true);
          obs.disconnect();
        }
      },
      // Start loading shortly before it becomes visible.
      { root: null, rootMargin: "300px 0px", threshold: 0.01 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMap]);

  const scrollToTop = () => {
    scrollToTarget(0);
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    scrollToTarget(el);
  };

  return (
    <footer className="site-footer relative mt-14 text-white">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <a href="#" aria-label="Luz de Rosa, volver al inicio"
          onClick={(event) => { event.preventDefault(); scrollToTop(); }}
          className="mx-auto block w-[min(72vw,19rem)]">
          <img src={cartela} alt="Pastelería artesanal Luz de Rosa" width="1200" height="643"
            className="h-auto w-full drop-shadow-md" loading="lazy" />
        </a>

        <div className="grid gap-8 py-9 text-center md:grid-cols-2 md:gap-10 md:py-12 md:text-left lg:grid-cols-[1.1fr_0.85fr_1.25fr]">
          <div>
            <h2 className="footer-heading">Contacto</h2>
            <address className="mb-4 flex flex-col items-center gap-2 not-italic md:items-start">
              <a className="footer-link inline-flex items-center gap-2 text-xl font-bold" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Phone className="h-4 w-4 shrink-0 text-[#a6e6e5]" />
                +54 9 11 2541 9191
              </a>
              <a className="footer-link inline-flex items-center gap-2 break-all" href="mailto:B_romina2024@hotmail.com">
                <Envelope className="h-4 w-4 shrink-0 text-[#a6e6e5]" />
                B_romina2024@hotmail.com
              </a>
            </address>
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <a
                href="https://www.instagram.com/luz_de_rosa_pasteleria?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                className="footer-social"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" strokeWidth={1.75} />
              </a>
              <a
                href="https://www.facebook.com/luz.de.rosa.2025"
                target="_blank"
                rel="noreferrer"
                className="footer-social"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" strokeWidth={1.75} />
              </a>
              <a
                href={whatsappLink()}
                className="footer-social"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.04 0C5.44 0 .06 5.38.06 11.99c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.62a11.9 11.9 0 0 0 5.84 1.49h.01c6.6 0 11.98-5.38 11.99-11.99A11.9 11.9 0 0 0 12.04 0Zm6.94 17.35c-.29.82-1.7 1.56-2.34 1.65-.58.09-1.34.13-2.17-.14-.5-.16-1.14-.37-1.96-.73-3.45-1.5-5.7-5.15-5.87-5.39-.17-.24-1.4-1.87-1.4-3.57 0-1.7.9-2.53 1.22-2.88.32-.35.7-.44.93-.44.24 0 .47 0 .67.01.22.01.5-.08.78.6.29.7 1 2.44 1.09 2.62.09.18.15.4.03.65-.12.24-.18.4-.35.62-.18.21-.37.47-.53.63-.18.18-.36.37-.15.72.22.35.97 1.6 2.09 2.59 1.44 1.28 2.65 1.67 3.02 1.86.37.18.58.15.8-.09.22-.24.92-1.08 1.17-1.45.25-.37.5-.3.84-.17.35.12 2.2 1.04 2.58 1.23.38.18.63.28.72.43.09.15.09.88-.2 1.7Z" />
                </svg>
              </a>
            </div>

          </div>

          <nav aria-label="Navegación del pie de página">
            <h2 className="footer-heading">Navegación</h2>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 md:block">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a className="footer-link inline-block py-2 md:py-1" href={`#${id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      if (id) scrollToId(id);
                      else scrollToTop();
                    }}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="footer-heading">Ituzaingó, Buenos Aires</h2>
            <div className="overflow-hidden rounded-2xl bg-white/10" ref={mapMountRef}>
              {loadMap ? (
                <iframe
                  src="https://maps.google.com/maps?q=Aguaribay%202678,%20B1714BYV%20Ituzaing%C3%B3,%20Provincia%20de%20Buenos%20Aires&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block"
                  title="Mapa de ubicación en Ituzaingó"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setLoadMap(true)}
                  className="w-full h-[150px] rounded-lg border border-white/20 bg-white/15 backdrop-blur-sm text-white/90 text-xs font-sans tracking-[0.14em] uppercase hover:bg-white/25 transition-colors"
                  aria-label="Cargar mapa"
                >
                  Ver mapa
                </button>
              )}
            </div>
            <a className="footer-link mt-3 inline-block text-sm underline underline-offset-4"
              href="https://www.google.com/maps/search/?api=1&amp;query=Aguaribay%202678%2C%20Ituzaing%C3%B3%2C%20Buenos%20Aires"
              target="_blank" rel="noopener noreferrer">
              Abrir en Google Maps
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-6 pb-24 text-center text-sm text-white/80 lg:flex-row lg:px-14 lg:pb-8">
          <p>© {new Date().getFullYear()} Luz de Rosa. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href="/politica-de-privacidad.html" target="_blank" rel="noopener noreferrer" className="footer-link">Política de privacidad</a>
            <a href="https://linel.com.ar" target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-0">
              <img src={linelLogo} alt="" width="28" height="28" className="h-7 w-7 object-contain" />
              Linel.com.ar
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full flex items-center justify-center bg-white/40 backdrop-blur-sm text-[#3a2a55] ring-1 ring-[#3a2a55]/25 shadow-sm hover:bg-white/70 focus-visible:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#783ba5] ${showScrollTop
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        tabIndex={showScrollTop ? 0 : -1}
        aria-label="Volver al inicio"
      >
        <ChevronUp className="w-5 h-5 text-[#3a2a55]" />
      </button>
    </footer>
  );
};

export default Footer;
