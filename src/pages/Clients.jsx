import { useState } from "react";
import { Card } from "../components/Card.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { StatusTag } from "../components/StatusTag.jsx";
import { Tabs } from "../components/Tabs.jsx";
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

      <div className="mt-4">
        <Card label="Last client message" time={client.time}>
          <p className="font-serif text-[16px] leading-snug text-ink italic">“{client.lastMessage}”</p>
        </Card>
      </div>

      <div className="mt-5">
        <Tabs
          tabs={[
            { id: "all", label: "All", count: clientItems.length },
            { id: "us", label: "Waiting on us", count: waitingOnUs.length },
            { id: "client", label: "On client", count: waitingOnClient.length },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </div>

      {shown.length === 0 ? <EmptyState>Nothing pending</EmptyState> : null}

      <div className="mt-2">
        {shown.map((item) => (
          <div key={item.id} className="grid grid-cols-[80px_minmax(0,1fr)_70px] items-baseline gap-3 border-b border-rule py-3">
            <p className="text-ink-soft">{item.module}</p>
            <p>{item.text}</p>
            <p className="text-right">
              <StatusTag waitingOn={item.waitingOn} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
