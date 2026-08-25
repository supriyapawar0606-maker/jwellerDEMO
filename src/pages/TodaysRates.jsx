import useLiveRates from "../hooks/useLiveRates";
import RateCard from "../components/RateCard";
import Reveal from "../components/Reveal";
import "./TodaysRates.css";

export default function TodaysRates() {
  const { rates, status, refresh } = useLiveRates();

  return (
    <div>
      <section className="rates-hero">
        <div className="container reveal">
          <h1>Today's Gold &amp; Silver Rates</h1>
          <div className="rates-hero__meta">
            <span>Last Updated: {rates.lastUpdated}</span>
            {status === "live" && <span className="rates-hero__live">● Live</span>}
            {status === "loading" && <span className="rates-hero__loading">● Fetching live rates…</span>}
            {status === "fallback" && <span className="rates-hero__fallback">● Showing demo rates — live feed unavailable</span>}
            <button className="rates-hero__refresh" onClick={refresh} type="button">
              ⟳ Refresh
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container rates-grid">
          <Reveal className="rates-grid__gold">
            <h3>Gold Rates (Per Gram)</h3>
            <div className="rates-grid__gold-cards">
              {rates.gold.map((g) => (
                <RateCard key={g.purity} title={`${g.purity} Gold`} karat={g.karat} rates={g.rates} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="rates-grid__silver">
            <h3>Silver Rate (999 Pure Silver)</h3>
            <RateCard title="Silver" rates={rates.silver.rates} highlight />
          </Reveal>
        </div>

        <div className="container">
          <div className="rates-note reveal">
            <p>{rates.note}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
