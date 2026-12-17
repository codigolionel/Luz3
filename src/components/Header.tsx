import { whatsappLink } from "@/lib/whatsapp";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";
import { FineMenu, X, ChevronDown, ChevronRight } from "@/components/ui/BrandIcons";
import { scrollToTarget } from "@/lib/smoothScroll";
import logo from "@/assets/logo-nuevo.webp";
import heroLogo from "@/assets/logo-blanco.webp";

type NavLink = {
  label: string;
  href: string;
  subLinks?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: "Inicio", href: "#" },
  { label: "Quién Soy", href: "#about" },
  {
    label: "Productos",
    href: "#catalogo",
    subLinks: [
      { label: "Tortas", href: "#catalogo?category=Tortas" },
      { label: "Cupcakes", href: "#catalogo?category=Cupcakes" },
      { label: "Popcakes", href: "#catalogo?category=Popcakes" },
      { label: "Ice Pop", href: "#catalogo?category=Ice Pop" },
    ],
  },
  { label: "Galería", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
];


const Header = () => {
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [collectionActive, setCollectionActive] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const desktopProductsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let previousY = window.scrollY;
    const touch = window.matchMedia("(pointer: coarse)");
    const collection = document.getElementById("products");
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const bounds = collection?.getBoundingClientRect();
      const inCollection = touch.matches && !!bounds &&
        bounds.top <= 80 && bounds.bottom >= window.innerHeight / 2;
      setCollectionActive(inCollection);
      if (inCollection) {
        setHidden(true);
        previousY = y;
        return;
      }
      if (y < 100) setHidden(false);
      else if (Math.abs(y - previousY) >= 4) {
        setHidden(y > previousY);
        previousY = y;
      }
      if (y < 100) previousY = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) setMobileProductsOpen(false);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const oldOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus());
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
      if (event.key !== "Tab") return;
      const items = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items?.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", handleKey);
    return () => { cancelAnimationFrame(frame); document.body.style.overflow = oldOverflow; document.removeEventListener("keydown", handleKey); trigger?.focus(); };
  }, [mobileOpen]);

  useEffect(() => {
    if (!productsOpen) return;
    const outside = (event: PointerEvent) => { if (!desktopProductsRef.current?.contains(event.target as Node)) setProductsOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setProductsOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [productsOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (query.matches) setMobileOpen(false); };
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileOpen(false);
    setProductsOpen(false);
    const id = href.slice(1).split("?")[0];
    if (href !== (window.location.hash || "#")) history.pushState(null, "", href);
    if (id === "catalogo") window.dispatchEvent(new Event("catalogNavigation"));
    requestAnimationFrame(() => {
      // Wait until the mobile dialog releases the scroll lock.
      requestAnimationFrame(() => { if (!id) scrollToTarget(0); else { const target = document.getElementById(id); if (target) scrollToTarget(target); } });
    });
  };

  return (
    <>
      <header
        className="site-header sticky top-0 z-50"
        data-scrolled={scrolled}
        data-hidden={collectionActive || (hidden && !mobileOpen)}
        style={collectionActive ? { visibility: "hidden", pointerEvents: "none" } : undefined}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-6">
          <a href="#" onClick={(event) => navigate(event, "#")} aria-label="Ir al inicio" className="shrink-0">
            <span className="site-header-logo relative block h-[72px] w-[72px]">
              <img src={logo} alt="Luz de Rosa" className="h-full w-full object-contain" />
              <img src={heroLogo} alt="" aria-hidden="true" className="site-header-logo-hero absolute inset-0 h-full w-full object-contain" />
            </span>
          </a>
          <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex xl:gap-3">
            {navLinks.map((link) => link.subLinks ? (
              <div ref={desktopProductsRef} key={link.label} className="relative">
                <button type="button" className="nav-link flex items-center gap-2" aria-expanded={productsOpen} aria-controls="desktop-products" onClick={() => setProductsOpen(!productsOpen)}>
                  {link.label}<ChevronDown className={productsOpen ? "h-3 w-3 rotate-180" : "h-3 w-3"} />
                </button>
                <AnimatePresence>
                {productsOpen && <motion.div
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : 6, pointerEvents: "none" }}
                  transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 0.65, 0.3, 1] }}
                  id="desktop-products" className="absolute left-0 top-full w-full pt-1">
                  {link.subLinks.map((sub) => (
                    <a key={sub.href} href={sub.href} onClick={(event) => navigate(event, sub.href)}
                      className="nav-label block whitespace-nowrap py-2 pl-4 text-left text-base">
                      {sub.label}
                    </a>
                  ))}
                </motion.div>}
                </AnimatePresence>
              </div>
            ) : <a key={link.href} href={link.href} onClick={(event) => navigate(event, link.href)} className="nav-link">{link.label}</a>)}
          </nav>
          <a href={whatsappLink("¿Cómo puedo pedir una torta?")} target="_blank" rel="noopener noreferrer" className="order-cta hidden shrink-0 lg:inline-flex">Pedí tu torta<ChevronRight className="h-4 w-4" /></a>
          <button ref={triggerRef} type="button" className="flex h-12 w-12 items-center justify-center rounded-xl bg-transparent text-chocolate hover:text-violet lg:hidden" aria-label="Abrir menú" aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen(true)}><FineMenu className="h-4 w-6" preserveAspectRatio="none" /></button>
        </div>
      </header>
      <AnimatePresence>
        {mobileOpen && <motion.div ref={panelRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menú de navegación" data-lenis-prevent className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-cream px-6 pb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="relative flex h-24 shrink-0 items-center justify-between">
            <img src={logo} alt="Luz de Rosa" className="h-20 w-auto" />
            <button type="button" onClick={() => setMobileOpen(false)} className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-chocolate" aria-label="Cerrar menú"><X className="h-5 w-5" /></button>
          </div>
          <nav aria-label="Navegación móvil" className="my-6 flex flex-col">
            {navLinks.map((link) => <div key={link.href} className="border-b border-violet/10 py-4">
              {link.subLinks ? (
                <>
                  <button type="button" className="nav-label flex w-full items-center justify-between text-left text-xl hover:text-rose" aria-expanded={mobileProductsOpen} aria-controls="mobile-products" onClick={() => setMobileProductsOpen((open) => !open)}>
                    {link.label}<ChevronDown className={`h-4 w-4 text-violet transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileProductsOpen && <motion.div id="mobile-products" className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}>
                      <div className="mt-4 flex flex-wrap gap-2 pb-1">
                        <a href={link.href} onClick={(event) => navigate(event, link.href)} className="nav-label rounded-xl bg-white px-4 py-2 text-base hover:bg-lilac">Ver catálogo</a>
                        {link.subLinks.map((sub) => <a key={sub.href} href={sub.href} onClick={(event) => navigate(event, sub.href)} className="nav-label rounded-xl bg-white px-4 py-2 text-base hover:bg-lilac">{sub.label}</a>)}
                      </div>
                    </motion.div>}
                  </AnimatePresence>
                </>
              ) : (
                <a href={link.href} onClick={(event) => navigate(event, link.href)} className="nav-label block text-xl hover:text-rose">{link.label}</a>
              )}
            </div>)}
          </nav>
          <a href={whatsappLink("¿Cómo puedo pedir una torta?")} target="_blank" rel="noopener noreferrer" className="order-cta mt-auto" onClick={() => setMobileOpen(false)}>Pedí tu torta por WhatsApp<ChevronRight className="h-4 w-4 shrink-0" /></a>
          <div className="mt-6 flex justify-center gap-4">
            <a href="https://www.instagram.com/luz_de_rosa_pasteleria" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-chocolate hover:text-rose"><Instagram className="h-5 w-5" /></a>
            <a href="https://www.facebook.com/luz.de.rosa.2025" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-chocolate hover:text-rose"><Facebook className="h-5 w-5" /></a>
          </div>
          <p className="mt-6 text-center text-sm text-chocolate/80">Romina Brito | Luz de Rosa</p>
        </motion.div>}
      </AnimatePresence>
    </>
  );
};
export default Header;

