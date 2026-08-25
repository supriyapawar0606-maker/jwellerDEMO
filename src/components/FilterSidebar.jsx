import "./FilterSidebar.css";
import categories from "../data/categories";

export default function FilterSidebar({ filters, setFilters }) {
  const purities = ["22K", "18K", "925 Silver"];
  const availabilities = ["In Stock", "Limited Stock", "Out of Stock"];

  const toggle = (key, val) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === val ? "" : val,
    }));
  };

  const reset = () => setFilters({ category: "", purity: "", availability: "" });

  return (
    <aside className="filter-sidebar">
      <div className="filter-sidebar__head">
        <h4>Filters</h4>
        <button onClick={reset} className="filter-sidebar__reset">Reset All</button>
      </div>

      <div className="filter-sidebar__group">
        <h5>Category</h5>
        <label className="filter-sidebar__option">
          <input type="radio" checked={filters.category === ""} onChange={() => toggle("category", "")} />
          All Categories
        </label>
        {categories.map((c) => (
          <label key={c.id} className="filter-sidebar__option">
            <input
              type="radio"
              checked={filters.category === c.id}
              onChange={() => toggle("category", c.id)}
            />
            {c.name}
          </label>
        ))}
      </div>

      <div className="filter-sidebar__group">
        <h5>Purity</h5>
        {purities.map((p) => (
          <label key={p} className="filter-sidebar__option">
            <input
              type="checkbox"
              checked={filters.purity === p}
              onChange={() => toggle("purity", p)}
            />
            {p}
          </label>
        ))}
      </div>

      <div className="filter-sidebar__group">
        <h5>Availability</h5>
        {availabilities.map((a) => (
          <label key={a} className="filter-sidebar__option">
            <input
              type="checkbox"
              checked={filters.availability === a}
              onChange={() => toggle("availability", a)}
            />
            {a}
          </label>
        ))}
      </div>
    </aside>
  );
}
