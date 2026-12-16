import { reservationLink, whatsappLink } from "@/lib/whatsapp";
import { useState, useEffect, useRef, useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Checkmark } from "@/components/ui/BrandIcons";
import ProductCard from "@/components/sections/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useIsMobile } from "@/hooks/use-mobile";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { Product } from "@/data/types";
import { getCategoryButtonColors } from "@/data/categoryColors";

import { previews } from "@/data/categoryPreviews";
import "./CatalogFilters.css";

const ALL_LABEL = "Todos";
const HIDDEN_CATEGORIES = new Set(["Oreos Bañadas"]);

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState(ALL_LABEL);
  const { products: allProducts } = useProducts();
  const didAutoSelectRef = useRef(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const didPushModalStateRef = useRef(false);
  const isModalOpenRef = useRef(false);

  const headerRef = useScrollReveal<HTMLDivElement>();
  const filtersRef = useScrollReveal<HTMLDivElement>({ delay: 120 });

  /* ── Filtered products (memoized) ── */
  const filteredProducts = useMemo(() => {
    const visibleProducts = allProducts.filter(
      (p) => !HIDDEN_CATEGORIES.has(p.category)
    );

    return activeCategory === ALL_LABEL
      ? visibleProducts
      : visibleProducts.filter((p) => p.category === activeCategory);
  }, [activeCategory, allProducts]);

  const showAdjacentProduct = (direction: number) => {
    if (!activeProduct || filteredProducts.length < 2) return;
    const index = filteredProducts.findIndex((product) => product.id === activeProduct.id);
    if (index < 0) return;
    setDirection(direction);
    setActiveProduct(filteredProducts[(index + direction + filteredProducts.length) % filteredProducts.length]);
  };

  /* ── Derive unique categories from data ── */
  const categories = useMemo(
    () => [
      ...Array.from(
        new Set(allProducts.map((p) => p.category).filter((c) => !HIDDEN_CATEGORIES.has(c)))
      ),
      ALL_LABEL,
    ],
    [allProducts]
  );

  // Default to the category in hash, or the first real category (eg: "Tortas") once products load.
  useEffect(() => {
    const handleSetCategory = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (categories.includes(customEvent.detail)) {
        setActiveCategory(customEvent.detail);
      }
    };
    window.addEventListener("setCategory", handleSetCategory);

    const hash = window.location.hash;
    if (hash.includes("?category=")) {
      const cat = decodeURIComponent(hash.split("?category=")[1]);
      if (categories.includes(cat)) {
        didAutoSelectRef.current = true;
        setActiveCategory(cat);
      }
    } else if (!didAutoSelectRef.current) {
      const firstCategory = categories.find((c) => c !== ALL_LABEL);
      if (firstCategory) {
        didAutoSelectRef.current = true;
        setActiveCategory(firstCategory);
      }
    }

    return () => window.removeEventListener("setCategory", handleSetCategory);
  }, [categories]);

  useEffect(() => {
    if (!activeProduct) return;

    // Let the browser back button close the modal (mobile expected behavior).
    // We don't change the URL, we only push a new history entry.
    if (!didPushModalStateRef.current) {
      history.pushState({ __productsModal: true }, "");
      didPushModalStateRef.current = true;
    }

    isModalOpenRef.current = true;

    const onPopState = () => {
      if (!isModalOpenRef.current) return;
      didPushModalStateRef.current = false;
      isModalOpenRef.current = false;
      setActiveProduct(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
      if (e.key === "ArrowLeft") showAdjacentProduct(-1);
      if (e.key === "ArrowRight") showAdjacentProduct(1);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
      document.body.style.overflow = "";
      isModalOpenRef.current = false;
    };
  }, [activeProduct, filteredProducts]);

  const closeActiveProduct = () => {
    // If we pushed a history entry for the modal, go back so the browser history
    // stays consistent and the user can keep navigating normally.
    if (didPushModalStateRef.current) {
      didPushModalStateRef.current = false;
      isModalOpenRef.current = false;
      setActiveProduct(null);
      history.back();
      return;
    }

    isModalOpenRef.current = false;
    setActiveProduct(null);
  };

  return (
    <section
      id="catalogo"
      className="relative overflow-hidden bg-cream pt-20 md:pt-48 pb-24 md:pb-32"
    >
      {/* ── Decorative background elements ── */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-rose/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-[400px] w-[400px] rounded-full bg-gold/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="container relative z-10 mx-auto px-6">
        {/* ── Section Header ── */}
        <div ref={headerRef} className="mb-8 md:mb-10 text-center">
          <span className="section-kicker">
            Catálogo
          </span>
          <h2 className="section-title mt-3">
            Nuestros Productos
          </h2>

          <div className="my-6" />

          <p className="mx-auto max-w-xl font-sans text-lg font-light leading-relaxed text-foreground/60 md:text-base lg:text-lg">
            Cada creación es elaborada artesanalmente con ingredientes premium.
            Descubrí nuestra selección y encontrá la pieza perfecta para tu
            momento especial.
          </p>
        </div>

        {/* ── Category Filters ── */}
        <p id="catalog-instructions" className="mb-4 text-center text-base font-bold text-chocolate text-balance md:text-lg">
          Elegí una categoría para ver los productos
        </p>
        <div ref={filtersRef} className="catalog-filters" role="group" aria-labelledby="catalog-instructions">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              aria-controls="catalog-results"
              onClick={() => setActiveCategory(cat)}
            >
              <span className="relative" aria-hidden="true">
                <span className="catalog-preview">
                  {cat === ALL_LABEL ? (
                    Object.values(previews).map((src) => <img key={src} src={src} alt="" loading="lazy" />)
                  ) : (
                    <img src={previews[cat] ?? allProducts.find((p) => p.category === cat)?.image} alt="" loading="lazy" />
                  )}
                </span>
                {activeCategory === cat && (
                  <Checkmark className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-primary p-1 text-white ring-2 ring-white md:h-6 md:w-6" />
                )}
              </span>
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-9 mb-6 flex items-baseline justify-between gap-3 md:mt-12 md:mb-8" aria-live="polite" aria-atomic="true">
          <h3 className="font-serif text-2xl md:text-4xl text-chocolate">
            {activeCategory === ALL_LABEL ? "Todos los productos" : activeCategory}
          </h3>
          <span className="shrink-0 font-sans text-sm md:text-base font-semibold text-chocolate/80">
            {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
          </span>
        </div>

        {/* ── Product Grid ── */}
        <motion.div
          id="catalog-results"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-5 xl:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                delay={isMobile ? 0 : (index % 4) * 0.07}
                reducedMotion={!!reducedMotion}
                onOpen={setActiveProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── Product Modal ── */}
        <AnimatePresence>
          {activeProduct ? (
            <motion.div
              className="fixed inset-0 z-[120]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button
                type="button"
                className="absolute inset-0 bg-black/65 backdrop-blur-sm"
                aria-label="Cerrar"
                onClick={closeActiveProduct}
              />

              <motion.div
                data-lenis-prevent
                className="absolute inset-0 flex items-center justify-center p-4 sm:p-6"
                initial={{ y: 12, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 10, opacity: 0, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 520, damping: 44 }}
              >
                <div className="relative flex w-full max-w-lg md:max-w-3xl max-h-[90vh] min-h-0 flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10 md:max-h-[85vh] md:flex-row">
                  <button
                    type="button"
                    onClick={closeActiveProduct}
                    aria-label="Cerrar"
                    className="absolute right-2 top-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-chocolate focus-visible:outline focus-visible:outline-2 focus-visible:outline-chocolate"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/80 shadow-sm backdrop-blur"><X className="h-4 w-4" /></span>
                  </button>

                  <div className="flex w-full shrink-0 flex-col md:w-1/2">
                  <div className="relative h-[52vh] w-full overflow-hidden bg-cream md:h-[calc(85vh-3rem)]"
                    onTouchStart={(event) => { const touch = event.touches[0]; touchStart.current = { x: touch.clientX, y: touch.clientY }; }}
                    onTouchEnd={(event) => {
                      const start = touchStart.current;
                      touchStart.current = null;
                      if (!start) return;
                      const touch = event.changedTouches[0];
                      const dx = touch.clientX - start.x;
                      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(touch.clientY - start.y)) showAdjacentProduct(dx < 0 ? 1 : -1);
                    }}>
                    <AnimatePresence initial={false} custom={direction}>
                    <motion.img data-photo="pastry"
                      key={activeProduct.id}
                      src={activeProduct.image}
                      alt={activeProduct.title}
                      className="absolute inset-0 h-full w-full object-cover"
                      initial={{ opacity: 0, x: reducedMotion ? 0 : direction * 35 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: reducedMotion ? 0 : direction * -35 }}
                      transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeInOut" }}
                    />
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    {filteredProducts.length > 1 && (
                      <>
                        <button type="button" onClick={() => showAdjacentProduct(-1)} aria-label="Imagen anterior" className="absolute left-3 bottom-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-chocolate shadow-md"><ChevronLeft className="h-5 w-5" /></button>
                        <button type="button" onClick={() => showAdjacentProduct(1)} aria-label="Imagen siguiente" className="absolute right-3 bottom-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-chocolate shadow-md"><ChevronRight className="h-5 w-5" /></button>
                      </>
                    )}
                  </div>
                  {filteredProducts.length > 1 && (
                    <p className="bg-white px-5 pt-4 pb-2 text-center font-sans text-sm font-semibold text-chocolate/75">Deslizá la imagen para ver más</p>
                  )}
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6 sm:p-7 md:w-1/2">
                    <h3 className="font-serif text-2xl font-semibold leading-tight text-chocolate sm:text-3xl">
                      {activeProduct.title}
                    </h3>

                    <p className="mt-4 font-sans text-sm font-light leading-relaxed text-foreground/70 sm:text-base">
                      {activeProduct.description}
                    </p>

                    <div className="mt-8">
                      <a
                        href={reservationLink(activeProduct.title)}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-base font-semibold text-white hover:text-white focus:text-white active:text-white transition-colors lg:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate ${getCategoryButtonColors(activeProduct.category)}`}
                        onClick={closeActiveProduct}
                      >
                        Reservá ya <ChevronRight className="h-4 w-4 shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <p className="font-serif text-lg italic text-chocolate/60 md:text-xl">
            ¿No encontrás lo que buscás?
          </p>
          <a
            href={whatsappLink("¿Te puedo contar mi idea?")}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-10 py-4 font-sans text-base font-bold tracking-wide text-white shadow-lg shadow-chocolate/20 transition-all duration-300 hover:bg-chocolate hover:shadow-rose/20"
          >
            Contame tu idea y lo armamos. <ChevronRight className="h-4 w-4 shrink-0" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
