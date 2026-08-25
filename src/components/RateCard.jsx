import "./RateCard.css";

export default function RateCard({ title, karat, rates, highlight }) {
  return (
    <div className={`rate-card ${highlight ? "rate-card--highlight" : ""}`}>
      <div className="rate-card__head">
        <span className="rate-card__title">{title}</span>
        {karat && <span className="rate-card__karat">{karat}</span>}
      </div>
      <table>
        <tbody>
          {Object.entries(rates).map(([weight, value]) => (
            <tr key={weight}>
              <td>{weight}</td>
              <td>₹{value.toLocaleString("en-IN")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
