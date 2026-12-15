interface OrderCTAProps { children: React.ReactNode; }
const OrderCTA = ({ children }: OrderCTAProps) => (
  <div className="mt-10 flex justify-center">
    <a className="order-cta" href="https://wa.me/5491125419191" target="_blank" rel="noopener noreferrer">{children}</a>
  </div>
);
export default OrderCTA;
