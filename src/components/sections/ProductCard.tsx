import { reservationLink } from "@/lib/whatsapp";
import { forwardRef } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import type { Product } from "@/data/types";
import { ChevronRight } from "@/components/ui/BrandIcons";
import { getCategoryButtonColors } from "@/data/categoryColors";

interface ProductCardProps {
  product: Product;
  index: number;
  onOpen?: (product: Product) => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (custom) => {
    const i = typeof custom === "number" ? custom : 0;
    return {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: i * 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    };
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

const ProductCard = forwardRef<HTMLElement, ProductCardProps>(function ProductCard({ product, index, onOpen }, ref) {
  const handleReserve = () => {
    window.open(reservationLink(product.title), "_blank", "noopener,noreferrer");
  };

  const handleOpen = () => onOpen?.(product);

  return (
    <motion.article
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="pastry-card pastry-lift group relative flex flex-col overflow-hidden bg-white cursor-pointer"
      onClick={handleOpen}
    >
      {/* ── Image Container ── */}
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <img data-photo="pastry"
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-110"
        />

        {/* Hover gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      </div>

      {/* ── Content ── */}
      <div className="pastry-panel relative -mt-5 flex flex-1 flex-col rounded-t-[1.25rem] bg-white p-5">
        <h3 className="font-serif text-xl font-bold leading-snug text-chocolate transition-colors duration-300 group-hover:text-rose md:text-xl">
          {product.title}
        </h3>

        <p className="flex-1 font-sans text-base font-normal leading-relaxed text-foreground/80">
          {product.description}
        </p>

        <div className="mt-4 border-t border-border/50 pt-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReserve();
            }}
            className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-sans text-base font-semibold text-chocolate transition-colors lg:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate ${getCategoryButtonColors(product.category)}`}
          >
            Reservá ya <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </motion.article>
  );
});

export default ProductCard;
