import Reveal from "./Reveal";
import "./TrustSection.css";

const items = [
  { icon: "◆", title: "BIS Hallmarked", subtitle: "100% Certified Jewellery" },
  { icon: "✓", title: "Purity You Can Trust", subtitle: "22K & 18K Hallmarked" },
  { icon: "↻", title: "Lifetime Exchange", subtitle: "On Gold Jewellery" },
  { icon: "▣", title: "Transparent Making", subtitle: "No Hidden Charges" },
  { icon: "🛈", title: "Traditional Craftsmanship", subtitle: "Designed with Care" },
];

export default function TrustSection() {
  return (
    <section className="trust-section">
      <div className="container trust-section__grid">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 80} className="trust-item">
            <span className="trust-item__icon">{it.icon}</span>
            <div>
              <strong>{it.title}</strong>
              <p>{it.subtitle}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
