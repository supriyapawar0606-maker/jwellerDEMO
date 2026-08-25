import "./HeroBanner.css";

// Generic sub-page hero: title, optional Marathi line, and a background image.
export default function HeroBanner({ title, titleMr, subtitle, image }) {
  return (
    <section className="hero-banner" style={image ? { backgroundImage: `linear-gradient(90deg, rgba(36,21,18,0.88), rgba(59,23,31,0.55)), url(${image})` } : undefined}>
      <div className="container hero-banner__inner reveal">
        <h1>{title}</h1>
        {titleMr && <p className="hero-banner__mr mr">{titleMr}</p>}
        {subtitle && <p className="hero-banner__sub">{subtitle}</p>}
      </div>
    </section>
  );
}
