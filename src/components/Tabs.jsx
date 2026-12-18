import { Button } from "./Button.jsx";

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="flex gap-1 overflow-x-auto">
      {tabs.map((tab) => (
        <Button key={tab.id} active={value === tab.id} className={`shrink-0 px-3 py-3 text-[13px] ${value === tab.id ? "text-ink" : "text-muted"}`} onClick={() => onChange(tab.id)}>
          {tab.label}
          {tab.count !== undefined ? <span className="ml-1.5 font-mono text-[11px]">{tab.count}</span> : null}
        </Button>
      ))}
    </div>
  );
}
