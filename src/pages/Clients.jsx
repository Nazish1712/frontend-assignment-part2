import { useState } from "react";
import data from "../../data/workspace.json";

export function Clients({ items = data.items }) {
  const [clientId, setClientId] = useState("C01");
  const [filter, setFilter] = useState("all");
  const client = data.clients.find((item) => item.id === clientId);
  const clientItems = items.filter((item) => item.clientId === clientId);
  const waitingOnUs = clientItems.filter((item) => item.waitingOn === "us");
  const waitingOnClient = clientItems.filter((item) => item.waitingOn === "client");
  let shown = clientItems;

  if (filter === "us") shown = waitingOnUs;
  if (filter === "client") shown = waitingOnClient;

  return (
    <div>
      <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">Clients</h1>

      <div className="relative mt-4 inline-flex">
        <select
          className="absolute inset-0 cursor-pointer opacity-0"
          aria-label="Select client"
          value={clientId}
          onChange={(event) => {
            setClientId(event.target.value);
            setFilter("all");
          }}
        >
          {data.clients.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
          {client.name}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </div>

      <p className="mt-2 text-ink-soft">
        {client.contact} · {client.position}
      </p>

      <div className="mt-4 bg-sidebar px-4 py-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[10px] tracking-[0.14em] text-muted uppercase">Last client message</p>
          <p className="font-mono text-[11px] text-muted">{client.time}</p>
        </div>
        <p className="mt-2 font-serif text-[16px] leading-snug text-ink italic">“{client.lastMessage}”</p>
      </div>

      <div className="mt-5 flex gap-4 overflow-x-auto">
        <button type="button" className={`shrink-0 border-b-2 pb-2 ${filter === "all" ? "border-accent" : "border-transparent"}`} onClick={() => setFilter("all")}>
          All ({clientItems.length})
        </button>
        <button type="button" className={`shrink-0 border-b-2 pb-2 ${filter === "us" ? "border-accent" : "border-transparent"}`} onClick={() => setFilter("us")}>
          Waiting on us ({waitingOnUs.length})
        </button>
        <button type="button" className={`shrink-0 border-b-2 pb-2 ${filter === "client" ? "border-accent" : "border-transparent"}`} onClick={() => setFilter("client")}>
          On client ({waitingOnClient.length})
        </button>
      </div>

      {shown.length === 0 ? <p className="py-8 font-serif text-[16px] text-ink-soft italic">Nothing pending</p> : null}

      <div className="mt-2">
        {shown.map((item) => (
          <div key={item.id} className="grid grid-cols-[80px_minmax(0,1fr)_70px] items-baseline gap-3 border-b border-rule py-3">
            <p className="text-ink-soft">{item.module}</p>
            <p>{item.text}</p>
            <p className="text-right text-[10px] tracking-[0.12em] text-muted uppercase">{item.waitingOn === "us" ? "On us" : "On client"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
