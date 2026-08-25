import "./StockBadge.css";

export default function StockBadge({ status }) {
  const cls =
    status === "In Stock" ? "in" : status === "Limited Stock" ? "limited" : "out";
  return <span className={`stock-badge stock-badge--${cls}`}>{status}</span>;
}
