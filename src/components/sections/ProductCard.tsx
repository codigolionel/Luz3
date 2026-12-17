import { reservationLink } from "@/lib/whatsapp";
import { forwardRef } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import type { Product } from "@/data/types";
import { ChevronRight } from "@/components/ui/BrandIcons";
import { getCategoryButtonColors } from "@/data/categoryColors";

interface ProductCardProps {
  product: Product;
  delay: number;
  reducedMotion: boolean;
  onOpen: (product: Product) => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      opacity: { delay, duration: 0.48, ease: "easeOut" },
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

const photoVariants: Variants = {
  hidden: { scale: 1.075 },
  visible: (delay: number) => ({
    scale: 1,
    transition: { delay, duration: 1.25, ease: [0.25, 0.8, 0.3, 1] },
  }),
};

const ProductCard = forwardRef<HTMLElement, ProductCardProps>(function ProductCard({ product, delay, reducedMotion, onOpen }, ref) {
  const handleReserve = () => {
    window.open(reservationLink(product.title), "_blank", "noopener,noreferrer");
  };

  const handleOpen = () => onOpen(product);

  return (
    <motion.article
      ref={ref}
      custom={delay}
      variants={cardVariants}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.06 }}
      exit={reducedMotion ? undefined : "exit"}
      className="pastry-card pastry-lift group relative flex flex-col overflow-hidden bg-white cursor-pointer"
      onClick={handleOpen}
    >
      {/* ── Image Container ── */}
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <motion.div className="h-full" variants={photoVariants} custom={delay}>
          <img data-photo="pastry"
            src={product.image}
            alt={product.imageAlt ?? product.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </motion.div>
        <button
          type="button"
          aria-label={`Ver detalle de ${product.title}`}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-chocolate"
          onClick={(event) => {
            event.stopPropagation();
            handleOpen();
          }}
        />

        {/* Hover gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      </div>

      {/* ── Content ── */}
      <div className="pastry-panel relative -mt-4 flex flex-1 flex-col rounded-t-[1.25rem] bg-white p-5 lg:p-4">
        <h3 className="font-serif text-lg font-bold leading-snug text-chocolate transition-colors duration-300 group-hover:text-rose md:text-xl">
          {product.title}
        </h3>

        <p className="flex-1 font-sans text-base font-normal leading-relaxed text-chocolate">
          {product.description}
        </p>

        <div className="mt-4 border-t border-border/50 pt-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReserve();
            }}
            className={`inline-flex min-h-12 w-auto max-w-full items-center justify-center gap-1 rounded-full px-5 py-3 font-sans text-base font-bold text-white hover:text-white focus:text-white active:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate ${getCategoryButtonColors(product.category)}`}
          >
            Reservá ya <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </motion.article>
  );
});

export default ProductCard;
