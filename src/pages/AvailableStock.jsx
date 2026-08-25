import { useMemo, useState } from "react";
import products from "../data/products";
import categories from "../data/categories";
import HeroBanner from "../components/HeroBanner";
import StockBadge from "../components/StockBadge";
import "./AvailableStock.css";

export default function AvailableStock() {
  const [categoryFilter, setCategoryFilter] = useState("all");

  const counts = useMemo(() => {
    const byCategory = {};
    categories.forEach((c) => {
      byCategory[c.id] = products.filter((p) => p.category === c.id).length;
    });
    return byCategory;
  }, []);

  const totalWeight = useMemo(
    () => products.reduce((sum, p) => sum + parseFloat(p.grossWeight), 0).toFixed(2),
    []
  );

  const list = useMemo(() => {
    if (categoryFilter === "all") return products;
    return products.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <div>
      <HeroBanner
        title="Available Jewellery Stock"
        subtitle="Check our current stock availability across all categories."
        image="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1600&q=70"
      />

      <section className="section--tight">
        <div className="container stock-summary">
          {categories.slice(0, 4).map((c) => (
            <div key={c.id} className="stock-summary__card">
              <strong>{counts[c.id] || 0}</strong>
              <span>{c.name}</span>
            </div>
          ))}
          <div className="stock-summary__card">
            <strong>{products.length}</strong>
            <span>Total Designs</span>
          </div>
          <div className="stock-summary__card">
            <strong>{totalWeight} g</strong>
            <span>Total Weight (Approx)</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stock-list__toolbar">
            <h3>Stock List</h3>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="stock-table__wrap">
            <table className="stock-table">
              <thead>
                <tr>
                  <th>Sr.</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Purity</th>
                  <th>Gross Wt</th>
                  <th>Net Wt</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p, i) => (
                  <tr key={p.id}>
                    <td>{i + 1}</td>
                    <td>{p.name}</td>
                    <td>{categories.find((c) => c.id === p.category)?.name || p.category}</td>
                    <td>{p.purity}</td>
                    <td>{p.grossWeight}</td>
                    <td>{p.netWeight}</td>
                    <td>{p.stockQuantity}</td>
                    <td><StockBadge status={p.availability} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="stock-list__count">Showing {list.length} of {products.length} products</p>
        </div>
      </section>
    </div>
  );
}
