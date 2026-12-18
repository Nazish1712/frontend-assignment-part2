export function Button({ children, onClick, active = false, className = "" }) {
  return (
    <button type="button" onClick={onClick} className={`border-b-2 text-left ${active ? "border-accent text-ink" : "border-transparent"} ${className}`}>
      {children}
    </button>
  );
}
