import { Link } from "react-router-dom";
import shopInfo from "../data/shopInfo";
import products from "../data/products";
import categories from "../data/categories";
import { stats } from "../data/achievements";
import heroSlides from "../data/heroSlides";
import useLiveRates from "../hooks/useLiveRates";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import RateCard from "../components/RateCard";
import TrustSection from "../components/TrustSection";
import ShowroomSection from "../components/ShowroomSection";
import AchievementCard from "../components/AchievementCard";
import HeroSlider from "../components/HeroSlider";
import ProductMarquee from "../components/ProductMarquee";
import Reveal from "../components/Reveal";
import "./Home.css";

export default function Home() {
  const topSelling = products.filter((p) => p.topSelling).slice(0, 6);
  const { rates } = useLiveRates();

  return (
    <div>
      <HeroSlider slides={heroSlides} />

      <TrustSection />

      <ProductMarquee />

      {/* ABOUT */}
      <section className="section">
        <div className="container about-grid">
          <Reveal className="about-grid__image">
            <img src={shopInfo.showroomInterior} alt="Bhumkar Jewellers showroom interior" />
          </Reveal>
          <Reveal delay={120} className="about-grid__copy">
            <span className="eyebrow">About Us</span>
            <h2>आमची परंपरा, तुमचा विश्वास</h2>
            <p>
              For generations, {shopInfo.nameEn} has stood for trust, purity and elegance in every
              piece we craft. Every design that leaves our showroom carries our promise of
              authenticity, backed by BIS hallmarking and honest, transparent service.
            </p>
            <div className="about-grid__stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <strong className="shine-text">{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our Exclusive</span>
            <h2>Featured Collections</h2>
            <p className="sub">Explore jewellery crafted for every occasion — no prices, just pure craftsmanship.</p>
          </div>
          <div className="home-collections-grid">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={i * 60}>
                <CategoryCard category={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TOP SELLING PREVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Handpicked</span>
            <h2>Top Selling Jewellery</h2>
            <p className="sub">Our customers' most loved designs this season.</p>
          </div>
          <div className="home-products-grid">
            {topSelling.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="home-see-more reveal">
            <Link to="/top-selling" className="btn btn-dark">VIEW ALL TOP SELLING</Link>
          </div>
        </div>
      </section>

      {/* TODAY'S RATES PREVIEW */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Live Market Rates</span>
            <h2>Today's Gold &amp; Silver Rates</h2>
            <p className="sub">Last updated: {rates.lastUpdated}</p>
          </div>
          <div className="home-rates-grid">
            {rates.gold.map((g, i) => (
              <Reveal key={g.purity} delay={i * 70}>
                <RateCard title={`${g.purity} Gold`} karat={g.karat} rates={g.rates} />
              </Reveal>
            ))}
            <Reveal delay={240}>
              <RateCard title="999 Silver" rates={rates.silver.rates} highlight />
            </Reveal>
          </div>
          <div className="home-see-more reveal">
            <Link to="/todays-rates" className="btn btn-gold">VIEW TODAY'S RATES</Link>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS PREVIEW */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Trusted By Thousands</span>
            <h2>Our Achievements</h2>
          </div>
          <div className="home-achievements-grid">
            {stats.map((s, i) => (
              <AchievementCard key={s.label} value={s.value} label={s.label} labelMr={s.labelMr} icon={s.icon} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      <ShowroomSection />
    </div>
  );
}
