import categories from "../data/categories";
import HeroBanner from "../components/HeroBanner";
import CategoryCard from "../components/CategoryCard";
import Reveal from "../components/Reveal";
import "./Collections.css";

export default function Collections() {
  return (
    <div>
      <HeroBanner
        title="Our Collections"
        subtitle="Explore our wide range of exquisite collections crafted with purity, precision and passion."
        image="https://images.unsplash.com/photo-1600721391776-b5cd0e0048f9?w=1600&q=70"
      />
      <section className="section">
        <div className="container collections-grid">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
