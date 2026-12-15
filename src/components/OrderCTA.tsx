import { whatsappLink } from "@/lib/whatsapp";
import { ChevronRight } from "@/components/ui/BrandIcons";

interface OrderCTAProps { children: React.ReactNode; question?: string; }
const OrderCTA = ({ children, question }: OrderCTAProps) => (
  <div className="mt-10 flex justify-center">
    <a className="order-cta" href={whatsappLink(question)} target="_blank" rel="noopener noreferrer">{children}<ChevronRight className="h-4 w-4 shrink-0" /></a>
  </div>
);
export default OrderCTA;
