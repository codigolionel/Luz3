import { Star, MessageCircle } from "@/components/ui/BrandIcons";
import { motion } from "framer-motion";

import avatarMariana from "@/assets/avatars/mariana-l.webp";
import avatarLucas from "@/assets/avatars/lucas-p.webp";
import avatarSofia from "@/assets/avatars/sofia-m.webp";
import avatarValeria from "@/assets/avatars/valeria-c.webp";
const testimonials = [
  {
    name: "Mariana L.",
    avatar: avatarMariana,
    text: "Las tortas más ricas que probé. Se nota el amor y la dedicación en cada detalle. ¡Totalmente recomendadas para cualquier evento!",
    rating: 5,
  },
  {
    name: "Lucas P.",
    avatar: avatarLucas,
    text: "El cake pop fue la estrella del cumpleaños. Increíble sabor y una presentación hermosa que a todos les encantó.",
    rating: 5,
  },
  {
    name: "Sofía M.",
    avatar: avatarSofia,
    text: "Todo impecable, la presentación de los ice pops es hermosa y el sabor superó nuestras expectativas. ¡Volveremos a pedir!",
    rating: 5,
  },
  {
    name: "Valeria C.",
    avatar: avatarValeria,
    text: "Pedí una mesa dulce para el baby shower y fue un éxito. Las oreos bañadas son una delicia total. ¡Súper recomendable!",
    rating: 5,
  },
];



const CommunitySection = () => {
  return (
    <section aria-labelledby="reviews-title" className="pt-20 pb-24 md:pt-28 md:pb-32 relative overflow-hidden bg-gradient-to-br from-cream via-white to-rose-light/20">
      <div className="container mx-auto px-6 relative z-10">

        {/* Title */}
        <div className="mb-9 md:mb-12 text-center">
          <span className="font-sans text-[0.8125rem] font-extrabold tracking-[0.14em] uppercase text-[#973859]">Lo que dicen mis clientes</span>
          <h2 id="reviews-title" className="mt-3 font-serif text-[clamp(2rem,4.2vw,3.75rem)] font-black leading-[1.1] text-balance text-chocolate">
            Las mejores palabras son las de ellos
          </h2>
          <p className="mt-4 font-sans text-base md:text-lg font-normal italic leading-relaxed text-chocolate/80 text-pretty">
            “Nada me da más satisfacción que ver la cara de felicidad cuando reciben su pedido.”
          </p>
        </div>

        {/* Testimonials */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="pastry-card bg-white p-8 md:p-10 relative group">
              <div className="absolute top-0 right-0 p-8 text-rose-light/30 group-hover:text-rose/20 transition-colors">
                <MessageCircle width="40" height="40" />
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-sans text-chocolate/80 font-light italic mb-8 relative z-10 leading-relaxed text-lg md:text-base">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={`Perfil de ${t.name}`}
                  className="h-10 w-10 rounded-full ring-2 ring-rose/20 bg-white object-cover"
                  loading="lazy"
                />
                <p className="font-serif font-bold text-chocolate uppercase tracking-wider text-xs">
                  {t.name}
                </p>
              </div>
            </div>
          ))}
        </motion.div>



      </div>
    </section>
  );
};

export default CommunitySection;
