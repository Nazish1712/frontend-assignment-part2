import { ROLES } from "../utils/constants.js";
import { useWorkspace } from "../utils/workspace.js";

function RoleMenu({ role, onRole }) {
  const current = ROLES.find((item) => item.value === role);

  return (
    <div className="relative inline-flex">
      <select className="absolute inset-0 cursor-pointer opacity-0" value={role} aria-label="View as" onChange={(event) => onRole(event.target.value)}>
        {ROLES.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      <span className="inline-flex items-center gap-1.5 border border-rule bg-page px-2 py-1.5 text-[13px] text-ink">
        {current.label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  );
}

function ThemeToggle({ isDark, onTheme }) {
  return (
    <button type="button" className="inline-flex items-center gap-1.5 border border-rule px-2 py-1.5 text-[13px]" onClick={onTheme}>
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
  );
}

export function ViewControls() {
  const { role, setRole, isDark, onTheme } = useWorkspace();

  return (
    <div className="flex items-center gap-2">
      <RoleMenu role={role} onRole={setRole} />
      <ThemeToggle isDark={isDark} onTheme={onTheme} />
    </div>
  );
}

export function PageHeading({ title, note }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">{title}</h1>
        {note ? <p className="mt-2 font-serif text-[16px] text-ink-soft italic">{note}</p> : null}
      </div>
      <div className="hidden md:block">
        <ViewControls />
      </div>
    </div>
  );
}
