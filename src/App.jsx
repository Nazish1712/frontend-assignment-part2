import { useState } from "react";
import { Sidebar } from "./components/Sidebar.jsx";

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

export function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [menuOpen, setMenuOpen] = useState(false);

  const handleThemeChange = () => {
    const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("theme", nextTheme);
    setIsDark(nextTheme === "dark");
  };

  return (
    <div className="min-h-screen bg-page font-sans text-[13px] leading-[1.45] text-ink md:flex">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 md:hidden">
          <button type="button" className="inline-flex items-center gap-2 font-serif text-[19px] italic" onClick={() => setMenuOpen(true)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            Workspace
          </button>
          <ThemeToggle isDark={isDark} onTheme={handleThemeChange} />
        </div>

        <div className="px-4 py-6 md:px-11 md:pt-11 md:pb-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-[36px] leading-none font-normal md:text-[44px]">Home</h1>
              <p className="mt-2 font-serif text-[16px] text-ink-soft italic">Friday, November 20</p>
            </div>
            <div className="hidden md:block">
              <ThemeToggle isDark={isDark} onTheme={handleThemeChange} />
            </div>
          </div>

          <p className="mt-8 max-w-xl text-[13px] text-ink-soft">
            The Workspace shell is using the same cream page, sidebar, type, and light/dark colors as the All work screen. Module pages come next.
          </p>
        </div>
      </main>
    </div>
  );
}
