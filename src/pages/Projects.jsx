import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../../data/workspace.json";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const STATUS = { in_progress: "In progress", in_review: "In review", done: "Completed" };
const clients = Object.fromEntries(data.clients.map((client) => [client.id, client]));

function dueLabel(iso) {
  if (iso === data.today) return "Today";
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function Projects() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [clientId, setClientId] = useState("all");
  const term = search.trim().toLowerCase();

  const matched = data.projects.filter((project) => {
    if (clientId !== "all" && project.clientId !== clientId) return false;
    if (!term) return true;
    const client = clients[project.clientId];
    return `${project.title} ${client.name} ${project.id}`.toLowerCase().includes(term);
  });

  const shown = matched
    .filter((project) => filter === "all" || project.status === filter)
    .sort((a, b) => {
      if ((a.status === "done") !== (b.status === "done")) return a.status === "done" ? 1 : -1;
      return a.dueDate.localeCompare(b.dueDate);
    });

  const counts = [
    ["all", "All", matched.length],
    ["in_progress", "In progress", matched.filter((project) => project.status === "in_progress").length],
    ["in_review", "Review", matched.filter((project) => project.status === "in_review").length],
    ["done", "Done", matched.filter((project) => project.status === "done").length],
  ];

  return (
    <div>
      <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">Projects</h1>

      <section className="grid grid-cols-4 gap-3 py-5">
        {counts.map(([id, label, count]) => (
          <button key={id} type="button" className={`border-b-2 pb-2 text-left ${filter === id ? "border-accent" : "border-transparent"}`} onClick={() => setFilter(id)}>
            <span className="block font-serif text-[28px] leading-none md:text-[32px]">{count}</span>
            <span className="mt-1 block text-[10px] tracking-[0.14em] text-muted uppercase">{label}</span>
          </button>
        ))}
      </section>

      <div className="flex flex-col gap-2">
        <input className="w-full border border-rule bg-page px-2 py-1.5 text-[13px] text-ink" type="search" placeholder="Search projects..." value={search} onChange={(event) => setSearch(event.target.value)} />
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
        <p className="py-8 font-serif text-[16px] text-ink-soft italic">No projects found</p>
      ) : (
        <div className="mt-2">
          {shown.map((project) => {
            const client = clients[project.clientId];
            const done = project.status === "done";
            const late = !done && project.dueDate < data.today;
            return (
              <details key={project.id} className="border-b border-rule">
                <summary className="cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden">
                  <div className="grid items-center gap-1 md:grid-cols-[minmax(0,1fr)_140px_80px] md:gap-4">
                    <div className="min-w-0">
                      <p className={done ? "text-faint line-through" : "text-ink"}>{project.title}</p>
                      <Link className="text-ink-soft" to={`/clients/${client.id}`} onClick={(event) => event.stopPropagation()}>
                        {client.name}
                      </Link>
                    </div>
                    <div className="flex items-center justify-between gap-3 md:contents">
                      <span className={`status-mark ${project.status}`}>{STATUS[project.status]}</span>
                      <span className={`due md:hidden ${late ? "is-overdue" : ""}`}>{dueLabel(project.dueDate)}</span>
                    </div>
                    <span className={`due hidden text-right md:block ${late ? "is-overdue" : ""}`}>{dueLabel(project.dueDate)}</span>
                  </div>
                </summary>
                <div className="flex flex-wrap gap-x-6 gap-y-1 pb-3 text-[12px] text-ink-soft">
                  <span className="font-mono text-[11px] text-faint">{project.id}</span>
                  <span>{project.nextAction || "No next action"}</span>
                  <span>{project.waitingOn === "us" ? "Waiting on us" : project.waitingOn === "client" ? "Waiting on client" : "Completed"}</span>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </div>
  );
}
