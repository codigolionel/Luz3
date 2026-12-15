import { whatsappLink } from "@/lib/whatsapp";
import pop from "@/assets/gallery-cakepops1.webp";
import ice from "@/assets/gallery-popsicles1.webp";
import floral from "@/assets/fondo-floral.webp";
import { ChevronRight } from "@/components/ui/BrandIcons";

export default function SweetTableBanner() {
  return (
    <aside aria-labelledby="mesa-dulce" className="relative z-10 mx-auto max-w-6xl px-5 md:px-6">
      <div className="pastry-card sweet-table-banner flex flex-col-reverse items-center gap-6 bg-[#f8e3df] bg-cover bg-center px-5 py-8 md:flex-row md:justify-between md:px-12 lg:px-16"
        style={{ backgroundImage: `linear-gradient(rgba(255, 248, 244, 0.72), rgba(255, 248, 244, 0.72)), url("${floral}")` }}>
        <div className="text-center md:text-left">
          <h2 id="mesa-dulce" className="section-title">
            Una mesa llena de <em className="font-script text-[1.14em] font-bold not-italic text-[#783ba5]">dulzura</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[38ch] text-lg font-semibold md:mx-0">
            Combiná cake pops e ice pops con los colores de tu fiesta.
          </p>
          <a className="order-cta mt-6" target="_blank" rel="noopener noreferrer"
            href={whatsappLink("¿Me pasás precios para una mesa dulce?")}>
            Armá tu mesa dulce <ChevronRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid w-full max-w-xs shrink-0 grid-cols-2 gap-3 md:w-2/5 lg:max-w-sm lg:gap-5">
          <img src={pop} alt="Cake pop rosa con una flor blanca" loading="lazy"
            className="pastry-shadow aspect-[3/4] w-full rounded-b-2xl rounded-t-full object-cover" />
          <img src={ice} alt="Ice pops artesanales decorados" loading="lazy"
            className="pastry-shadow mt-6 aspect-[3/4] w-full rounded-b-2xl rounded-t-full object-cover" />
        </div>
      </div>
    </aside>
  );
}
