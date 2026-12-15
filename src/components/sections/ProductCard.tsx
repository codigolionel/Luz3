import { forwardRef } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import type { Product } from "@/data/types";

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
    const messageText =
      `Hola, quiero hacer una reserva.\n\n` +
      `Algo como :` + ` ${product.title}\n\n`;
    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/5491125419191?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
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
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-md shadow-black/[0.04] ring-1 ring-black/[0.04] transition-shadow duration-500 hover:shadow-xl hover:shadow-rose/10 hover:ring-rose/20 cursor-pointer"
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
      <div className="flex flex-1 flex-col p-5 pt-4">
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
            className="inline-flex items-center justify-center rounded-full bg-white border border-rose w-full px-4 py-3 font-sans text-base font-bold tracking-wide text-rose shadow-sm transition-colors hover:bg-rose hover:text-white"
          >
            RESERVA YA
          </button>
        </div>
      </div>
    </motion.article>
  );
});

export default ProductCard;
