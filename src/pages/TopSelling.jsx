import { useMemo, useState } from "react";
import products from "../data/products";
import HeroBanner from "../components/HeroBanner";
import FilterSidebar from "../components/FilterSidebar";
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";
import "./ListingPage.css";

export default function TopSelling() {
  const [filters, setFilters] = useState({ category: "", purity: "", availability: "" });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popularity");

  const list = useMemo(() => {
    let result = products.filter((p) => p.topSelling || true); // top-selling page shows full catalogue, sorted with top-selling first
    if (filters.category) result = result.filter((p) => p.category === filters.category);
    if (filters.purity) result = result.filter((p) => p.purity === filters.purity);
    if (filters.availability) result = result.filter((p) => p.availability === filters.availability);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    const weightNum = (w) => parseFloat(w);
    switch (sort) {
      case "newest":
        result = [...result].sort((a, b) => b.id - a.id);
        break;
      case "weight-asc":
        result = [...result].sort((a, b) => weightNum(a.grossWeight) - weightNum(b.grossWeight));
        break;
      case "weight-desc":
        result = [...result].sort((a, b) => weightNum(b.grossWeight) - weightNum(a.grossWeight));
        break;
      default:
        result = [...result].sort((a, b) => (b.topSelling === true) - (a.topSelling === true));
    }
    return result;
  }, [filters, search, sort]);

  return (
    <div>
      <HeroBanner
        title="Top Selling Collection"
        titleMr="लोकप्रिय दागिन्यांचा खास संग्रह"
        image="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1600&q=70"
      />
      <section className="section listing-page">
        <div className="container listing-page__layout">
          <FilterSidebar filters={filters} setFilters={setFilters} />
          <div className="listing-page__main">
            <div className="listing-page__toolbar">
              <SearchBar value={search} onChange={setSearch} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="popularity">Sort: Popularity</option>
                <option value="newest">Sort: Newest</option>
                <option value="weight-asc">Sort: Weight Low to High</option>
                <option value="weight-desc">Sort: Weight High to Low</option>
              </select>
            </div>
            <p className="listing-page__count">Showing {list.length} of {products.length} designs</p>
            <ProductGrid products={list} />
          </div>
        </div>
      </section>
    </div>
  );
}
