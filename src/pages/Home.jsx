import { useState } from "react";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { Input } from "../components/Input.jsx";
import { StatusTag } from "../components/StatusTag.jsx";
import { Tabs } from "../components/Tabs.jsx";
import data from "../../data/workspace.json";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MODULES = ["Projects", "Clients", "Finance", "Hiring", "Sales"];

export function Home({ items = data.items }) {
  const [focus, setFocus] = useState("all");
  const [module, setModule] = useState("all");
  const [search, setSearch] = useState("");
  const [clientId, setClientId] = useState("all");
  const term = search.trim().toLowerCase();
  const clients = Object.fromEntries(data.clients.map((client) => [client.id, client]));

  const matched = items.filter((item) => {
    if (clientId !== "all" && item.clientId !== clientId) return false;
    if (!term) return true;
    const client = clients[item.clientId];
    return `${item.text} ${item.module} ${client.name}`.toLowerCase().includes(term);
  });

  const waitingOnUs = matched.filter((item) => item.waitingOn === "us");
  const waitingOnClient = matched.filter((item) => item.waitingOn === "client");
  const counts = [
    ["all", "Attention", matched.length],
    ["us", "Waiting on us", waitingOnUs.length],
    ["client", "On client", waitingOnClient.length],
  ];
  const tabs = [
    ["all", "All", matched.length],
    ...MODULES.filter((name) => items.some((item) => item.module === name)).map((name) => [name, name, matched.filter((item) => item.module === name).length]),
  ];

  let shown = matched;
  if (focus === "us") shown = waitingOnUs;
  if (focus === "client") shown = waitingOnClient;
  if (module !== "all") shown = shown.filter((item) => item.module === module);

  return (
    <div>
      <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">Home</h1>
      <p className="mt-2 font-serif text-[16px] text-ink-soft italic">Friday, November 20</p>

      <section className="grid grid-cols-3 gap-3 py-5">
        {counts.map(([id, label, count]) => (
          <Button key={id} active={focus === id} className="pb-2" onClick={() => setFocus(id)}>
            <span className="block font-serif text-[28px] leading-none md:text-[32px]">{count}</span>
            <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">{label}</span>
          </Button>
        ))}
      </section>

      <Tabs tabs={tabs.map(([id, label, count]) => ({ id, label, count }))} value={module} onChange={setModule} />

      <div className="mt-4 flex flex-col gap-2">
        <Input value={search} placeholder="Search..." onChange={setSearch} />
        <div className="relative inline-flex self-start">
          <select className="absolute inset-0 cursor-pointer opacity-0" value={clientId} aria-label="Client" onChange={(event) => setClientId(event.target.value)}>
            <option value="all">All clients</option>
            {data.clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
          <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
            {clientId === "all" ? "All clients" : clients[clientId].name}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </div>
      </div>

      {shown.length === 0 ? (
        <EmptyState>No jobs found</EmptyState>
      ) : (
        <div className="mt-2">
          {shown.map((item) => {
            const client = clients[item.clientId];
            const [, month, day] = item.dueDate.split("-");
            const due = item.dueDate === data.today ? "Today" : `${MONTHS[Number(month) - 1]} ${Number(day)}`;
            const late = item.dueDate < data.today;
            return (
              <div key={item.id} className="grid items-center gap-1 border-b border-rule py-3 md:grid-cols-[minmax(0,1fr)_90px_80px] md:gap-4">
                <div className="min-w-0">
                  <p className="text-ink">{item.text}</p>
                  <p className="text-ink-soft">
                    {item.module} · {client.name}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 md:contents">
                  <StatusTag waitingOn={item.waitingOn} />
                  <span className={`due md:hidden ${late ? "is-overdue" : ""}`}>{due}</span>
                </div>
                <span className={`due hidden text-right md:block ${late ? "is-overdue" : ""}`}>{due}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
