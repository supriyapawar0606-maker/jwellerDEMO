import { Link, useParams } from "react-router-dom";
import categories from "../data/categories";
import products from "../data/products";
import HeroBanner from "../components/HeroBanner";
import ProductGrid from "../components/ProductGrid";
import NotFound from "./NotFound";

export default function CollectionDetail() {
  const { category } = useParams();
  const cat = categories.find((c) => c.id === category);

  if (!cat) return <NotFound />;

  const list = products.filter((p) => p.category === category);

  return (
    <div>
      <HeroBanner title={cat.name} titleMr={cat.nameMr} subtitle={cat.description} image={cat.image} />
      <section className="section">
        <div className="container">
          <p style={{ marginBottom: 24, fontSize: "0.85rem", color: "#6b5a52" }}>
            <Link to="/collections">Collections</Link> / {cat.name}
          </p>
          <ProductGrid products={list} />
        </div>
      </section>
    </div>
  );
}
