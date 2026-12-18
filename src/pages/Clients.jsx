import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../../data/workspace.json";

export function Clients() {
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const shown = data.clients.filter((client) => {
    if (!term) return true;
    return `${client.name} ${client.contact}`.toLowerCase().includes(term);
  });

  return (
    <div>
      <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">Clients</h1>
      <input
        className="mt-5 w-full border border-rule bg-page px-2 py-1.5 text-[13px] text-ink"
        type="search"
        placeholder="Search clients..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {shown.length === 0 ? (
        <p className="py-8 font-serif text-[16px] text-ink-soft italic">No clients found</p>
      ) : (
        <div className="mt-4">
          <div className="grid grid-cols-[minmax(0,1fr)_1fr_52px] border-b border-rule py-2 text-[10px] tracking-[0.14em] text-muted uppercase md:grid-cols-[minmax(0,1fr)_180px_80px]">
            <span>Client</span>
            <span>Contact</span>
            <span className="text-right">Projects</span>
          </div>
          {shown.map((client) => {
            const projects = data.projects.filter((project) => project.clientId === client.id).length;
            return (
              <Link key={client.id} to={`/clients/${client.id}`} className="grid grid-cols-[minmax(0,1fr)_1fr_52px] items-center gap-2 border-b border-rule py-3 md:grid-cols-[minmax(0,1fr)_180px_80px]">
                <div className="min-w-0">
                  <p className="text-ink">{client.name}</p>
                  <p className="text-ink-soft">{client.category}</p>
                </div>
                <p className="text-ink-soft">{client.contact}</p>
                <p className="font-mono text-[11px] text-ink-soft md:text-right">{projects} ›</p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
