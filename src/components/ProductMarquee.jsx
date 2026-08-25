import { Link } from "react-router-dom";
import products from "../data/products";
import "./ProductMarquee.css";

// Continuous auto-scrolling strip of jewellery photography — an
// advertisement-style visual break between homepage sections.
export default function ProductMarquee() {
  const items = products.slice(0, 10);
  const track = [...items, ...items];

  return (
    <div className="product-marquee">
      <div className="product-marquee__track">
        {track.map((p, i) => (
          <Link to={`/product/${p.id}`} className="product-marquee__item" key={`${p.id}-${i}`}>
            <img src={p.images[0]} alt={p.name} loading="lazy" />
            <span>{p.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
