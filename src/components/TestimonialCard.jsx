import "./TestimonialCard.css";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <span className="testimonial-card__quote">“</span>
      <p>{testimonial.text}</p>
      <div className="testimonial-card__foot">
        <strong>{testimonial.name}</strong>
        <span>{"★".repeat(testimonial.rating)}</span>
      </div>
    </div>
  );
}
