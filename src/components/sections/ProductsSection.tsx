import { reservationLink, whatsappLink } from "@/lib/whatsapp";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Checkmark } from "@/components/ui/BrandIcons";
import ProductCard from "@/components/sections/ProductCard";
import { createPortal } from "react-dom";
import { products } from "@/services/productService";
import { useIsMobile } from "@/hooks/use-mobile";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import type { Product } from "@/data/types";
import { getCategoryButtonColors } from "@/data/categoryColors";

import { previews } from "@/data/categoryPreviews";
import "./CatalogFilters.css";

const ALL_LABEL = "Todos";
const HIDDEN_CATEGORIES = new Set(["Oreos Bañadas"]);

const visibleProducts = products.filter((product) => !HIDDEN_CATEGORIES.has(product.category));
const categories = [...new Set(visibleProducts.map((product) => product.category)), ALL_LABEL];
const defaultCategory = categories[0];
const previewImages = Object.values(previews);

function readCategory(hash: string) {
  const [section, query] = hash.split("?", 2);
  if (section !== "#catalogo") return null;

  const category = new URLSearchParams(query).get("category");
  return category && categories.includes(category) ? category : defaultCategory;
}

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState(() => readCategory(window.location.hash) ?? defaultCategory);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const animateCatalog = !isMobile && !reducedMotion;
  const fadeCategories = isMobile && !reducedMotion;
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isClosing = useRef(false);
  const isModalOpen = activeProduct !== null;

  const filteredProducts = useMemo(
    () => activeCategory === ALL_LABEL
      ? visibleProducts
      : visibleProducts.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const showAdjacentProduct = useCallback((step: number) => {
    if (filteredProducts.length < 2) return;

    setDirection(step);
    setActiveProduct((product) => {
      const index = filteredProducts.findIndex((entry) => entry.id === product?.id);
      return index < 0 ? product : filteredProducts[(index + step + filteredProducts.length) % filteredProducts.length];
    });
  }, [filteredProducts]);

  useEffect(() => {
    const syncCategory = () => {
      const category = readCategory(window.location.hash);
      if (category) setActiveCategory(category);
    };
    window.addEventListener("catalogNavigation", syncCategory);
    window.addEventListener("hashchange", syncCategory);
    window.addEventListener("popstate", syncCategory);

    // A hash with a query does not match the catalog's element ID.
    const frame = window.location.hash.startsWith("#catalogo?")
      ? requestAnimationFrame(() => document.getElementById("catalogo")?.scrollIntoView?.({ behavior: "instant" }))
      : undefined;

    return () => {
      window.removeEventListener("catalogNavigation", syncCategory);
      window.removeEventListener("hashchange", syncCategory);
      window.removeEventListener("popstate", syncCategory);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  const openProduct = (product: Product) => {
    isClosing.current = false;
    if (!history.state?.__productsModal) {
      history.pushState({ ...history.state, __productsModal: true }, "");
    }
    setActiveProduct(product);
  };

  const closeActiveProduct = useCallback(() => {
    if (isClosing.current) return;
    if (history.state?.__productsModal) {
      isClosing.current = true;
      history.back();
    } else {
      setActiveProduct(null);
    }
  }, []);

  useDialogFocus(isModalOpen, dialogRef);

  useEffect(() => {
    if (!isModalOpen) return;

    const onPopState = () => setActiveProduct(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeActiveProduct();
      if (event.key === "ArrowLeft") showAdjacentProduct(-1);
      if (event.key === "ArrowRight") showAdjacentProduct(1);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [isModalOpen, closeActiveProduct, showAdjacentProduct]);

  return (
    <section
      id="catalogo"
      className="relative overflow-hidden bg-cream pt-20 md:pt-48 pb-24 md:pb-32"
    >
      {/* ── Decorative background elements ── */}
      <div className="catalog-glow catalog-glow-rose pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full md:bg-rose/[0.04] md:blur-3xl" />
      <div className="catalog-glow catalog-glow-gold pointer-events-none absolute -right-32 bottom-20 h-[400px] w-[400px] rounded-full md:bg-gold/[0.06] md:blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="container relative z-10 mx-auto px-6">
        {/* ── Section Header ── */}
        <div className="mb-8 md:mb-10 text-center">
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
        <div className="catalog-filters" role="group" aria-labelledby="catalog-instructions">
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
                    previewImages.map((src) => <img key={src} src={src} alt="" loading="lazy" decoding="async" />)
                  ) : (
                    <img src={previews[cat] ?? visibleProducts.find((p) => p.category === cat)?.image} alt="" loading="lazy" decoding="async" />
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

        <div id="catalog-results">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={fadeCategories ? activeCategory : "catalog"}
              initial={fadeCategories ? { opacity: 0 } : false}
              animate={fadeCategories ? { opacity: 1, pointerEvents: "auto" } : undefined}
              exit={fadeCategories ? { opacity: 0, pointerEvents: "none" } : undefined}
              transition={{ opacity: { duration: 0.44, ease: "easeInOut" } }}
            >
              <div className="mt-9 mb-6 flex items-baseline justify-between gap-3 md:mt-12 md:mb-8" aria-live="polite" aria-atomic="true">
                <h3 className="font-serif text-2xl md:text-4xl text-chocolate">
                  {activeCategory === ALL_LABEL ? "Todos los productos" : activeCategory}
                </h3>
                <span className="shrink-0 font-sans text-sm md:text-base font-semibold text-chocolate/80">
                  {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-5 xl:gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      delay={(index % 4) * 0.07}
                      reducedMotion={!animateCatalog}
                      onOpen={openProduct}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Product Modal ── */}
        {createPortal(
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
                  aria-hidden="true"
                  tabIndex={-1}
                  onClick={closeActiveProduct}
                />

                <motion.div
                  data-lenis-prevent
                  className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 sm:p-6"
                  initial={{ y: 12, opacity: 0, scale: 0.98 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 10, opacity: 0, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 520, damping: 44 }}
                >
                  <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="product-dialog-title"
                    className="pointer-events-auto relative flex w-full max-w-lg md:max-w-3xl max-h-[90vh] min-h-0 flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10 md:max-h-[85vh] md:flex-row">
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
                        alt={activeProduct.imageAlt ?? activeProduct.title}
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
                    <h3 id="product-dialog-title" className="font-serif text-2xl font-semibold leading-tight text-chocolate sm:text-3xl">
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
        </AnimatePresence>,
        document.body,
        )}

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={animateCatalog ? { opacity: 0, y: 20 } : false}
          whileInView={animateCatalog ? { opacity: 1, y: 0 } : undefined}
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
            className="cta-gradient mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-10 py-4 font-sans text-base font-bold tracking-wide text-white shadow-lg shadow-chocolate/20 transition-all duration-300 hover:bg-chocolate hover:shadow-rose/20"
          >
            Contame tu idea y lo armamos. <ChevronRight className="h-4 w-4 shrink-0" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
