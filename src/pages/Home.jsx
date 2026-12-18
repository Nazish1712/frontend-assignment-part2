import { useState } from "react";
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
          <button key={id} type="button" className={`border-b-2 pb-2 text-left ${focus === id ? "border-accent" : "border-transparent"}`} onClick={() => setFocus(id)}>
            <span className="block font-serif text-[28px] leading-none md:text-[32px]">{count}</span>
            <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">{label}</span>
          </button>
        ))}
      </section>

      <div className="flex gap-1 overflow-x-auto">
        {tabs.map(([id, label, count]) => (
          <button key={id} type="button" className={`shrink-0 border-b-2 px-3 py-3 text-[13px] ${module === id ? "border-accent text-ink" : "border-transparent text-muted"}`} onClick={() => setModule(id)}>
            {label} <span className="ml-1.5 font-mono text-[11px]">{count}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <input className="w-full border border-rule bg-page px-2 py-1.5 text-[13px] text-ink" type="search" placeholder="Search..." value={search} onChange={(event) => setSearch(event.target.value)} />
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
        <p className="py-8 font-serif text-[16px] text-ink-soft italic">No jobs found</p>
      ) : (
        <div className="mt-2">
          {shown.map((item) => {
            const client = clients[item.clientId];
            const [, month, day] = item.dueDate.split("-");
            const due = item.dueDate === data.today ? "Today" : `${MONTHS[Number(month) - 1]} ${Number(day)}`;
            return (
              <div key={item.id} className="grid items-center gap-1 border-b border-rule py-3 md:grid-cols-[minmax(0,1fr)_90px_80px] md:gap-4">
                <div className="min-w-0">
                  <p className="text-ink">{item.text}</p>
                  <p className="text-ink-soft">
                    {item.module} · {client.name}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 md:contents">
                  <span className="text-[10px] tracking-[0.12em] text-muted uppercase">{item.waitingOn === "us" ? "On us" : "On client"}</span>
                  <span className={`due md:hidden ${item.dueDate < data.today ? "is-overdue" : ""}`}>{due}</span>
                </div>
                <span className={`due hidden text-right md:block ${item.dueDate < data.today ? "is-overdue" : ""}`}>{due}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
