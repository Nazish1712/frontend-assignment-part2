export function StatusTag({ waitingOn }) {
  return <span className="text-[10px] tracking-[0.12em] text-muted uppercase">{waitingOn === "us" ? "On us" : "On client"}</span>;
}
