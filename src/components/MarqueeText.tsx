import "./MarqueeText.css";

const MarqueeText = () => (
  <div className="brand-marquee" aria-hidden="true">
    <div className="brand-marquee-track">
      {[0, 1].map((copy) => (
        <div key={copy} className="brand-marquee-group">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className="brand-marquee-item">
              Luz <i>de</i> Rosa
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default MarqueeText;
