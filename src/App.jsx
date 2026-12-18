import { useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { Clients } from "./pages/Clients.jsx";
import { DesignSystem } from "./pages/DesignSystem.jsx";
import { Finance } from "./pages/Finance.jsx";
import { Hiring } from "./pages/Hiring.jsx";
import { Home } from "./pages/Home.jsx";
import { Projects } from "./pages/Projects.jsx";
import { Sales } from "./pages/Sales.jsx";
import data from "../data/workspace.json";

export function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(() => localStorage.getItem("role") || "admin");
  const modules = role === "admin" ? ["Projects", "Clients", "Finance", "Hiring", "Sales"] : ["Projects", "Clients"];
  const items = role === "editor" ? data.items.filter((item) => item.module === "Projects" || item.module === "Clients") : data.items;

  const handleThemeChange = () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    setIsDark(next === "dark");
  };

  const handleRole = (next) => {
    localStorage.setItem("role", next);
    setRole(next);
  };

  return (
    <div className="min-h-screen bg-page font-sans text-[13px] leading-[1.45] text-ink md:flex">
      {menuOpen ? <button type="button" className="fixed inset-0 z-30 bg-ink/30 md:hidden" aria-label="Close menu" onClick={() => setMenuOpen(false)} /> : null}

      <aside className={`${menuOpen ? "fixed inset-y-0 left-0 z-40 w-full" : "hidden"} overflow-y-auto bg-sidebar px-4 py-6 md:static md:block md:w-[218px] md:shrink-0 md:border-r md:border-rule md:px-[22px] md:py-[34px]`}>
        <div className="mb-5 flex items-center justify-between border-b border-rule pb-3.5 md:block">
          <span className="font-serif text-[19px] italic">Workspace</span>
          <button type="button" className="text-[13px] text-muted md:hidden" onClick={() => setMenuOpen(false)}>
            Close
          </button>
        </div>
        <nav>
          <NavLink to="/" end onClick={() => setMenuOpen(false)} className={({ isActive }) => `block py-[3px] ${isActive ? "text-ink" : "text-ink-soft"}`}>
            Home
          </NavLink>
          <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Workspace</p>
          {modules.map((label) => (
            <NavLink key={label} to={`/${label.toLowerCase()}`} onClick={() => setMenuOpen(false)} className={({ isActive }) => `block py-[3px] ${isActive ? "text-ink" : "text-ink-soft"}`}>
              {label}
            </NavLink>
          ))}
          <div className="mt-[22px] border-t border-rule pt-3.5">
            <NavLink to="/design-system" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block py-[3px] ${isActive ? "text-ink" : "text-ink-soft"}`}>
              Design system
            </NavLink>
          </div>
        </nav>
      </aside>

      <main className="relative min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 md:absolute md:top-11 md:right-11 md:z-10 md:border-0 md:p-0">
          <button type="button" className="inline-flex items-center gap-2 font-serif text-[19px] italic md:hidden" onClick={() => setMenuOpen(true)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            Workspace
          </button>
          <div className="flex items-center gap-2">
            <div className="relative inline-flex">
              <select className="absolute inset-0 cursor-pointer opacity-0" value={role} aria-label="View as" onChange={(event) => handleRole(event.target.value)}>
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
              </select>
              <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
                {role === "admin" ? "Admin" : "Editor"}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </div>
            <button type="button" className="inline-flex items-center gap-1.5 border border-rule px-2 py-1.5 text-[13px]" onClick={handleThemeChange}>
              {isDark ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" />
                </svg>
              )}
              {isDark ? "Light" : "Dark"}
            </button>
          </div>
        </div>

        <div className="px-4 py-6 md:px-11 md:pt-11 md:pb-16">
          <Routes>
            <Route path="/" element={<Home items={items} />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/clients" element={<Clients items={items} />} />
            {role === "admin" ? (
              <>
                <Route path="/finance" element={<Finance />} />
                <Route path="/hiring" element={<Hiring />} />
                <Route path="/sales" element={<Sales />} />
              </>
            ) : null}
            <Route path="/design-system" element={<DesignSystem />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
