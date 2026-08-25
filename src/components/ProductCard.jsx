import { Link } from "react-router-dom";
import shopInfo from "../data/shopInfo";
import StockBadge from "./StockBadge";
import Icon from "./Icon";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const enquiryMsg = encodeURIComponent(`Hi, I'm interested in "${product.name}" (Purity: ${product.purity}). Could you share more details?`);

  return (
    <div className="product-card">
      <div className="product-card__badge">{product.hallmark}</div>
      {product.topSelling && <div className="product-card__ribbon">Bestseller</div>}
      <Link to={`/product/${product.id}`} className="product-card__image">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-card__body">
        <span className="product-card__category">{product.metalType} · {product.subCategory}</span>
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>

        <div className="product-card__specs">
          <div className="product-card__spec">
            <span>Purity</span>
            <strong>{product.purity}</strong>
          </div>
          <div className="product-card__spec">
            <span>Gross Wt</span>
            <strong>{product.grossWeight}</strong>
          </div>
          <div className="product-card__spec">
            <span>Net Wt</span>
            <strong>{product.netWeight}</strong>
          </div>
          <div className="product-card__spec">
            <span>Stone</span>
            <strong>{product.stoneType !== "-" ? product.stoneType : "None"}</strong>
          </div>
        </div>

        <div className="product-card__stockrow">
          <StockBadge status={product.availability} />
          {product.availability !== "Out of Stock" && (
            <span className="product-card__qty">{product.stockQuantity} pcs available</span>
          )}
        </div>

        <div className="product-card__actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline btn-sm btn-block">
            VIEW DETAILS <Icon name="arrowRight" size={15} />
          </Link>
          <div className="product-card__actions-row">
            <Link to={`/product/${product.id}`} className="btn btn-gold btn-sm product-card__enquire">
              ENQUIRE NOW
            </Link>
            <a
              className="product-card__wa"
              href={`https://wa.me/${shopInfo.whatsapp}?text=${enquiryMsg}`}
              target="_blank" rel="noreferrer"
              aria-label="Enquire on WhatsApp"
              title="Enquire on WhatsApp"
            >
              <Icon name="whatsapp" size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
