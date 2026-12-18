export function Card({ label, time, children }) {
  return (
    <div className="bg-sidebar px-4 py-3">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[10px] tracking-[0.14em] text-muted uppercase">{label}</p>
        {time ? <p className="font-mono text-[11px] text-muted">{time}</p> : null}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}
