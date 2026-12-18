export function Input({ value, onChange, placeholder }) {
  return <input className="w-full border border-rule bg-page px-2 py-1.5 text-[13px] text-ink" type="search" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />;
}
