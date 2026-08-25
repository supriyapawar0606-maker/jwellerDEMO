import { stats, journey, certifications } from "../data/achievements";
import { awards, recognizedBy } from "../data/awards";
import testimonials from "../data/testimonials";
import AchievementCard from "../components/AchievementCard";
import AwardCard from "../components/AwardCard";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import "./Achievements.css";

const heroPendant =
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=75";

export default function Achievements() {
  const featured = testimonials[1] || testimonials[0];

  return (
    <div className="achievements-page">
      {/* HERO */}
      <section className="ach-hero">
        <div className="ach-hero__bg" />
        <div className="container ach-hero__inner">
          <div className="ach-hero__side ach-hero__side--left reveal">
            <div className="ach-trophy">
              <span className="ach-trophy__star">
                <Icon name="star" size={30} />
              </span>
              <span className="ach-trophy__cup">
                <Icon name="trophy" size={54} strokeWidth={1.3} />
              </span>
              <span className="ach-trophy__base" />
            </div>
          </div>

          <div className="ach-hero__copy reveal reveal-delay-1">
            <span className="ach-hero__rule" aria-hidden="true">✦</span>
            <span className="eyebrow">Our Honour, Your Trust</span>
            <h1>Our Achievements</h1>
            <p>A legacy of trust, quality and excellence since 1998.</p>
            <span className="ach-hero__rule" aria-hidden="true">✦</span>
          </div>

          <div className="ach-hero__side ach-hero__side--right reveal reveal-delay-2">
            <img src={heroPendant} alt="Handcrafted jewellery pendant" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section">
        <div className="container achievements-stats">
          {stats.map((s, i) => (
            <AchievementCard
              key={s.label}
              value={s.value}
              label={s.label}
              labelMr={s.labelMr}
              icon={s.icon}
              delay={i * 80}
            />
          ))}
        </div>
      </section>

      {/* AWARDS & RECOGNITIONS */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Since 1998</span>
            <h2>Awards &amp; Recognitions</h2>
          </div>
          <div className="ach-awards-panel reveal">
            <span className="ach-awards-panel__corner ach-awards-panel__corner--tl" />
            <span className="ach-awards-panel__corner ach-awards-panel__corner--br" />
            <div className="ach-awards-grid">
              {awards.map((a, i) => (
                <AwardCard key={a.title} title={a.title} year={a.year} icon={a.icon} delay={i * 70} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS STRIP */}
      <section className="ach-certs">
        <div className="container">
          <div className="ach-certs__head reveal">
            <span className="ach-certs__rule" />
            <h2>Our Certifications</h2>
            <span className="ach-certs__rule" />
          </div>
          <div className="ach-certs__grid">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 70} className="ach-certs__item">
                <Icon name={c.icon} size={26} />
                <div>
                  <strong>{c.title}</strong>
                  <p>{c.subtitle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR JOURNEY */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Since Generations</span>
            <h2>Our Journey</h2>
          </div>
          <div className="ach-journey">
            <span className="ach-journey__line" aria-hidden="true" />
            {journey.map((j, i) => (
              <Reveal key={j.year} delay={i * 90} className="ach-journey__item">
                <span className="ach-journey__node">
                  <Icon name={j.icon} size={22} />
                </span>
                <span className="ach-journey__year">{j.year}</span>
                <strong>{j.title}</strong>
                <p>{j.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RECOGNIZED BY + TESTIMONIAL */}
      <section className="section section--cream">
        <div className="container ach-split">
          <Reveal className="ach-recognized">
            <h3>Recognized By</h3>
            <div className="ach-recognized__grid">
              {recognizedBy.map((r) => (
                <div className="ach-recognized__item" key={r.name}>
                  <Icon name={r.icon} size={26} />
                  <strong>{r.name}</strong>
                  <span>{r.subtitle}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="ach-quote">
            <span className="ach-quote__mark">“</span>
            <h3>What Our Customers Say</h3>
            <p>{featured.text}</p>
            <div className="ach-quote__stars">{"★".repeat(featured.rating)}</div>
            <strong>— {featured.name}</strong>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
