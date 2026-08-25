// Lightweight inline SVG icon set — avoids extra dependencies, all icons
// inherit color via currentColor so they can be tinted with CSS.
const paths = {
  shield: "M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z",
  users: "M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2 20c0-3.3 3.1-6 7-6s7 2.7 7 6v1H2v-1Zm13-4.9c2.9.5 5 2.6 5 4.9v1h-3v-1c0-1.8-.8-3.4-2-4.9Z",
  gem: "m3 8 4-5h10l4 5-9 12L3 8Zm3.1-.6h11.8M8.4 3l1.7 5-2 .1M15.6 3l-1.7 5 2 .1",
  badgeCheck: "M12 2 4.5 5v6.2C4.5 15.9 7.6 20 12 22c4.4-2 7.5-6.1 7.5-10.8V5L12 2Zm-2.7 9.6 1.9 1.9 3.6-4.2",
  trophy: "M8 3h8v3a4 4 0 0 1-4 4 4 4 0 0 1-4-4V3ZM5 4H3v2a4 4 0 0 0 4 4M19 4h2v2a4 4 0 0 1-4 4M12 10v4m0 0c-2 0-3.2 1.2-3.2 3H15.2c0-1.8-1.2-3-3.2-3Zm-4 7h8",
  medal: "M12 15.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm0 0-2.8 6.5L12 20l2.8 2-2.8-6.5M9 4.5 6 2M15 4.5l3-2.5",
  star: "m12 2 3.1 6.6 7.2.9-5.3 5 1.5 7.2L12 18l-6.5 3.7L7 14.5l-5.3-5 7.2-.9L12 2Z",
  crown: "m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Zm2 13h14",
  shop: "M3 9 4.5 3h15L21 9M3 9v11a1 1 0 0 0 1 1h4v-6h8v6h4a1 1 0 0 0 1-1V9M3 9h18",
  refresh: "M4 4v5h5M20 20v-5h-5M4.6 15a8 8 0 0 0 13.8 2.3M19.4 9A8 8 0 0 0 5.6 6.7",
  tag: "M20.6 12.6 12.7 20.5a2 2 0 0 1-2.8 0l-6.4-6.4a2 2 0 0 1 0-2.8L11.4 3.3a2 2 0 0 1 1.4-.6H19a2 2 0 0 1 2 2v5.6a2 2 0 0 1-.4 1.6Z M16.5 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  diamondSpark: "m3 8 4-5h10l4 5-9 12L3 8Z M19.5 3.5l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5L17.4 5.6l1.5-.6.6-1.5Z",
  chevronLeft: "m15 5-7 7 7 7",
  chevronRight: "m9 5 7 7-7 7",
  whatsapp: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm5.1 12.7c-.2.6-1.2 1.2-1.7 1.3-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.6-.1l.6-.7c.2-.2.4-.3.6-.2l1.6.8c.2.1.3.2.4.3.1.2.1.7-.1 1.3Z",
  arrowRight: "M5 12h14m-6-6 6 6-6 6",
};

export default function Icon({ name, size = 24, className = "", strokeWidth = 1.6 }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
