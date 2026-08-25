import { Link } from "react-router-dom";
import useLiveRates from "../hooks/useLiveRates";
import BarIcon from "./BarIcon";
import "./RatesBar.css";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

// Prominent gold/silver rate strip shown right under the main nav —
// mirrors the classic jewellery-showroom "today's rate" board.
export default function RatesBar() {
  const { rates, status } = useLiveRates();

  return (
    <div className="rates-bar">
      <div className="container rates-bar__inner">
        {rates.gold.map((g) => (
          <div className="rates-bar__item" key={g.purity}>
            <BarIcon variant="gold" />
            <div>
              <span className="rates-bar__label">
                GOLD <em>{g.purity} ({g.karat})</em>
              </span>
              <strong className="rates-bar__price">{inr(g.rates["1g"])} / gram</strong>
            </div>
          </div>
        ))}

        <div className="rates-bar__item">
          <BarIcon variant="silver" />
          <div>
            <span className="rates-bar__label">
              SILVER <em>{rates.silver.code}</em>
            </span>
            <strong className="rates-bar__price">{inr(rates.silver.rates["1g"])} / gram</strong>
          </div>
        </div>

        <Link to="/todays-rates" className="rates-bar__updated">
          <span className="rates-bar__updated-label">
            <span className={`rates-bar__dot rates-bar__dot--${status}`} />
            {status === "fallback" ? "Rates Updated" : "Live Rates"}
          </span>
          <strong className="rates-bar__updated-date">{rates.lastUpdated}</strong>
          <span className="rates-bar__cta">View Today's Rates →</span>
        </Link>
      </div>
    </div>
  );
}
