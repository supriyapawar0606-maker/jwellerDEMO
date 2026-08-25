import Reveal from "./Reveal";
import Icon from "./Icon";
import "./AwardCard.css";

export default function AwardCard({ title, year, icon, delay = 0 }) {
  return (
    <Reveal delay={delay} className="award-card">
      <span className="award-card__medal">
        <span className="award-card__medal-ring">
          <Icon name={icon} size={30} />
        </span>
      </span>
      <strong className="award-card__title">{title}</strong>
      <span className="award-card__year">{year}</span>
    </Reveal>
  );
}
