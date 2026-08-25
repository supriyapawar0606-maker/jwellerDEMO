import "./LoadingSpinner.css";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="loader">
      <span className="loader__ring" />
      <p>{label}</p>
    </div>
  );
}
