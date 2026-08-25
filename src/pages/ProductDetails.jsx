import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import categories from "../data/categories";
import shopInfo from "../data/shopInfo";
import StockBadge from "../components/StockBadge";
import ProductGrid from "../components/ProductGrid";
import NotFound from "./NotFound";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return <NotFound />;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const enquiryMsg = encodeURIComponent(`Hi, I'm interested in "${product.name}" (Purity: ${product.purity}). Could you share more details?`);
  const categoryName = categories.find((c) => c.id === product.category)?.name || product.category;

  const specs = [
    ["Category", categoryName],
    ["Metal Type", product.metalType],
    ["Purity", product.purity],
    ["Gross Weight", product.grossWeight],
    ["Net Weight", product.netWeight],
    ["Stone Weight", product.stoneWeight],
    ["Stone Type", product.stoneType],
    ["BIS Hallmark", product.hallmark],
  ];

  return (
    <div className="section product-details">
      <div className="container">
        <p className="product-details__crumbs">
          <Link to="/collections">Collections</Link> / <Link to={`/collections/${product.category}`}>{categoryName}</Link> / {product.name}
        </p>

        <div className="product-details__grid">
          <div className="product-details__gallery">
            <div className="product-details__main-image">
              <img src={product.images[activeImg]} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div className="product-details__thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    className={i === activeImg ? "active" : ""}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-details__info">
            <h1>{product.name}</h1>
            <StockBadge status={product.availability} />
            <p className="product-details__desc">{product.description}</p>

            <table className="product-details__specs">
              <tbody>
                {specs.map(([label, value]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="product-details__care">
              <h4>Jewellery Care</h4>
              <p>Store separately in a soft pouch, avoid contact with perfumes and water, and get gemstones checked periodically at our showroom.</p>
            </div>

            <div className="product-details__actions">
              <a
                className="btn btn-gold"
                href={`https://wa.me/${shopInfo.whatsapp}?text=${enquiryMsg}`}
                target="_blank" rel="noreferrer"
              >
                ENQUIRE NOW
              </a>
              <a className="btn btn-dark" href={`https://wa.me/${shopInfo.whatsapp}?text=${enquiryMsg}`} target="_blank" rel="noreferrer">
                WHATSAPP
              </a>
              <a className="btn btn-outline" href={`tel:${shopInfo.phoneDial}`}>CALL NOW</a>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="product-details__related">
            <h3>You May Also Like</h3>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </div>
  );
}
