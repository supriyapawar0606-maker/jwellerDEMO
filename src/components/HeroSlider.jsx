import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import "./HeroSlider.css";

const AUTO_MS = 5500;

export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const goTo = useCallback(
    (i) => setIndex(((i % slides.length) + slides.length) % slides.length),
    [slides.length]
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused) return undefined;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTO_MS);
    return () => clearInterval(timerRef.current);
  }, [paused, slides.length]);

  return (
    <section
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slider__bg" />
      <div
        className="hero-slider__track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s) => (
          <div className="hero-slide" key={s.id}>
            <div className="container hero-slide__inner">
              <div className="hero-slide__copy">
                {s.badge && <span className="hero-slide__promo">{s.badge}</span>}
                <span className="mr hero-slide__eyebrow">{s.eyebrow}</span>
                <h1>
                  <span className="mr">{s.titleMr}</span>{" "}
                  <span className="shine-text mr">{s.titleGold}</span>
                </h1>
                <p className="hero-slide__sub">{s.subtitle}</p>
                <div className="hero-slide__actions">
                  <Link to={s.ctaPrimary.to} className="btn btn-gold">
                    {s.ctaPrimary.label.toUpperCase()}
                  </Link>
                  <Link to={s.ctaSecondary.to} className="btn btn-outline">
                    {s.ctaSecondary.label.toUpperCase()}
                  </Link>
                </div>
              </div>
              <div className="hero-slide__art">
                <div className="hero-slide__ring float" />
                <div className="hero-slide__frame">
                  <img src={s.image} alt={s.titleGold} />
                  <span className="hero-slide__shine" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="hero-slider__nav hero-slider__nav--prev" onClick={prev} aria-label="Previous slide">
        <Icon name="chevronLeft" size={22} />
      </button>
      <button className="hero-slider__nav hero-slider__nav--next" onClick={next} aria-label="Next slide">
        <Icon name="chevronRight" size={22} />
      </button>

      <div className="hero-slider__dots">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={`hero-slider__dot ${i === index ? "is-active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
