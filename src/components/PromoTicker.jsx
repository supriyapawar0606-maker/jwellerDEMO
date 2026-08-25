import "./PromoTicker.css";

const messages = [
  "✨ 25+ Years of Trust & Purity",
  "💍 100% BIS Hallmarked Jewellery",
  "🔄 Lifetime Exchange on Gold",
  "🛡️ Certified & Transparent Pricing",
  "👑 New Bridal Collection Now Live",
  "📍 Visit Our Pune Showroom Today",
];

// Continuous scrolling announcement strip — classic retail/advertising touch.
export default function PromoTicker() {
  const track = [...messages, ...messages];
  return (
    <div className="promo-ticker">
      <div className="promo-ticker__track">
        {track.map((m, i) => (
          <span className="promo-ticker__item" key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}
