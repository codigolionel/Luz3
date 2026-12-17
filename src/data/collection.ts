import cakeClassic from "@/assets/hero-cakes1.webp";
import cupcake from "@/assets/gallery-cupcakes1.webp";
import cakePop from "@/assets/gallery-cakepops1.webp";
import oreo from "@/assets/chocolate-covered-oreos1.webp";
import icePop from "@/assets/gallery-popsicles1.webp";

type ProductShowcase = {
  title: string;
  inquiry: string;
  description: string;
  image: string;
  color: string;
};

export const products: ProductShowcase[] = [
  {
    title: "Tortas",
    inquiry: "¿Me pasás precios de tortas?",
    description:
      "Capas suaves y rellenos caseros preparados a mano, con decoraciones delicadas y ese toque artesanal de pastelería de barrio.",
    image: cakeClassic,
    color: "bg-[#f38b66]",
  },
  {
    title: "Cupcake",
    inquiry: "¿Me pasás precios de cupcakes?",
    description:
      "Pequeños bocados esponjosos con toppings cremosos y detalles únicos, ideales para compartir momentos dulces y especiales.",
    image: cupcake,
    color: "bg-lilac",
  },
  {
    title: "Cake pop",
    inquiry: "¿Me pasás precios de cake pops?",
    description:
      "Bizcochuelo húmedo cubierto en chocolate y decorado a mano, combinando sabor casero y presentación divertida.",
    image: cakePop,
    color: "bg-[#f8b2cc]",
  },
  {
    title: "Oreo",
    inquiry: "¿Me pasás precios de Oreos bañadas?",
    description:
      "Galletitas bañadas en chocolate con terminaciones artesanales y diseños dulces que hacen cada pieza distinta y especial.",
    image: oreo,
    color: "bg-[#9fb64a]",
  },
  {
    title: "Ice pop",
    inquiry: "¿Me pasás precios de ice pops?",
    description:
      "Paletas heladas artesanales con sabores frescos, colores suaves y una presentación pensada para disfrutar algo rico y simple.",
    image: icePop,
    color: "bg-[#7eb6ab]",
  },
];
