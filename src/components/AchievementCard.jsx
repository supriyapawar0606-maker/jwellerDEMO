import Reveal from "./Reveal";
import Icon from "./Icon";
import "./AchievementCard.css";

export default function AchievementCard({ value, label, labelMr, icon, delay = 0 }) {
  return (
    <Reveal delay={delay} className="achievement-card">
      {icon && (
        <span className="achievement-card__icon">
          <Icon name={icon} size={26} />
        </span>
      )}
      <span className="achievement-card__value shine-text">{value}</span>
      <strong>{label}</strong>
      {labelMr && <p className="mr">{labelMr}</p>}
    </Reveal>
  );
}
