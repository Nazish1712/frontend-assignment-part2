import { NavLink } from "react-router-dom";
import { MODULES } from "../utils/constants.js";

function Item({ to, end, onClose, children }) {
  return (
    <NavLink to={to} end={end} onClick={onClose} className={({ isActive }) => `block py-[3px] ${isActive ? "text-ink" : "text-ink-soft"}`}>
      {children}
    </NavLink>
  );
}

function Nav({ role, onClose }) {
  const modules = MODULES.filter((item) => role === "admin" || !item.adminOnly);

  return (
    <nav>
      <Item to="/" end onClose={onClose}>
        Home
      </Item>

      <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Workspace</p>
      {modules.map((item) => (
        <Item key={item.path} to={item.path} onClose={onClose}>
          {item.label}
        </Item>
      ))}

      <div className="mt-[22px] border-t border-rule pt-3.5">
        <Item to="/design-system" onClose={onClose}>
          Design system
        </Item>
      </div>
    </nav>
  );
}

export function Sidebar({ role, open, onClose }) {
  return (
    <>
      <aside className="hidden w-[218px] shrink-0 border-r border-rule bg-sidebar px-[22px] py-[34px] md:block">
        <div className="mb-5 border-b border-rule pb-3.5 font-serif text-[19px] italic">Workspace</div>
        <Nav role={role} />
      </aside>

      {open ? (
        <div className="md:hidden">
          <button type="button" className="fixed inset-0 z-30 bg-ink/30" aria-label="Close menu" onClick={onClose} />
          <aside className="fixed inset-y-0 left-0 z-40 w-full overflow-y-auto bg-sidebar">
            <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3">
              <span className="font-serif text-[19px] italic">Workspace</span>
              <button type="button" className="text-[13px] text-muted" onClick={onClose}>
                Close
              </button>
            </div>
            <div className="px-4 py-6">
              <Nav role={role} onClose={onClose} />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
