import { useState } from "react";
import { Button } from "../components/Button.jsx";
import { Card } from "../components/Card.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { Input } from "../components/Input.jsx";
import { StatusTag } from "../components/StatusTag.jsx";
import { Tabs } from "../components/Tabs.jsx";

const COLORS = [
  ["Page", "bg-page"],
  ["Sidebar", "bg-sidebar"],
  ["Rule", "bg-rule"],
  ["Ink", "bg-ink"],
  ["Ink soft", "bg-ink-soft"],
  ["Muted", "bg-muted"],
  ["Faint", "bg-faint"],
  ["Accent", "bg-accent"],
  ["Done", "bg-done"],
  ["Overdue", "bg-overdue"],
];

export function DesignSystem() {
  const [tab, setTab] = useState("all");
  const [text, setText] = useState("");

  return (
    <div>
      <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">Design system</h1>

      <h2 className="mt-8 font-serif text-[22px] font-normal">Colours</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {COLORS.map(([name, color]) => (
          <div key={name}>
            <div className={`h-12 border border-rule ${color}`} />
            <p className="mt-1 text-[12px] text-ink-soft">{name}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-serif text-[22px] font-normal">Type</h2>
      <p className="mt-3 font-serif text-[36px] leading-none">Page title</p>
      <p className="mt-2 font-serif text-[16px] text-ink-soft italic">Friday, November 20</p>
      <p className="mt-2 text-[13px]">Body text for lists and labels.</p>
      <p className="mt-2 font-mono text-[11px] text-muted">9:42 AM</p>
      <p className="mt-2 text-[10px] tracking-[0.14em] text-muted uppercase">Section label</p>

      <h2 className="mt-8 font-serif text-[22px] font-normal">Spacing</h2>
      <div className="mt-3 flex items-end gap-3">
        {[
          ["4", "h-1 w-4"],
          ["8", "h-2 w-8"],
          ["12", "h-3 w-12"],
          ["16", "h-4 w-16"],
          ["22", "h-[22px] w-[22px]"],
        ].map(([name, size]) => (
          <div key={name}>
            <div className={`bg-accent ${size}`} />
            <p className="mt-1 text-[12px] text-ink-soft">{name}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-serif text-[22px] font-normal">Components</h2>
      <div className="mt-4 flex flex-col gap-6">
        <Button active className="self-start px-3 py-2">
          Button
        </Button>
        <Input value={text} placeholder="Input" onChange={setText} />
        <div className="flex gap-4">
          <StatusTag waitingOn="us" />
          <StatusTag waitingOn="client" />
        </div>
        <Card label="Last client message" time="9:42 AM">
          <p className="font-serif text-[16px] italic">“Can we see the revised campaign video before today's call?”</p>
        </Card>
        <Tabs
          tabs={[
            { id: "all", label: "All", count: 5 },
            { id: "us", label: "Waiting on us", count: 3 },
          ]}
          value={tab}
          onChange={setTab}
        />
        <EmptyState>Nothing pending</EmptyState>
      </div>
    </div>
  );
}
