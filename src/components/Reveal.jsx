import useReveal from "../hooks/useReveal";

// Wraps any content and fades/slides it up when scrolled into view.
export default function Reveal({ children, className = "", as: Tag = "div", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`io-hidden ${visible ? "io-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
