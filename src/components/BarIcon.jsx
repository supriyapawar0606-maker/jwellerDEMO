// Small filled ingot/bar-stack icon used in the rates strip.
export default function BarIcon({ variant = "gold", size = 34 }) {
  const isGold = variant === "gold";
  const top = isGold ? "#f3d98b" : "#eef1f3";
  const mid = isGold ? "#d8b45a" : "#c9ced3";
  const dark = isGold ? "#a97e1f" : "#8b9298";

  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <ellipse cx="20" cy="33" rx="15" ry="3.4" fill={dark} opacity="0.25" />
      <polygon points="9,27 31,27 27,21 13,21" fill={mid} stroke={dark} strokeWidth="0.6" />
      <polygon points="13,21 27,21 24,25.5 16,25.5" fill={top} opacity="0.8" />
      <polygon points="11,20 29,20 25,14 15,14" fill={mid} stroke={dark} strokeWidth="0.6" />
      <polygon points="15,14 25,14 22.5,18 17.5,18" fill={top} opacity="0.85" />
    </svg>
  );
}
