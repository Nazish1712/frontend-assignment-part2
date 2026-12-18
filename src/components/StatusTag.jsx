export function StatusTag({ waitingOn }) {
  const ours = waitingOn === "us";
  return <span className={`text-[10px] tracking-[0.12em] uppercase ${ours ? "text-accent" : "text-ink"}`}>{ours ? "On us" : "On client"}</span>;
}
