import { useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ViewControls } from "./components/Header.jsx";
import { WorkspaceContext } from "./utils/workspace.js";
import { Sidebar } from "./components/Sidebar.jsx";
import { Clients } from "./pages/Clients.jsx";
import { DesignSystem } from "./pages/DesignSystem.jsx";
import { Finance } from "./pages/Finance.jsx";
import { Hiring } from "./pages/Hiring.jsx";
import { Home } from "./pages/Home.jsx";
import { Projects } from "./pages/Projects.jsx";
import { Sales } from "./pages/Sales.jsx";

const ADMIN_PATHS = ["/finance", "/hiring", "/sales"];

function AdminRoute({ role, children }) {
  const location = useLocation();
  const blocked = role !== "admin" && ADMIN_PATHS.some((path) => location.pathname === path);
  if (blocked) return <Navigate to="/" replace />;
  return children;
}

export function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState("admin");

  const handleThemeChange = () => {
    const currentTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", currentTheme);
    setIsDark(currentTheme === "dark");
  };

  return (
    <WorkspaceContext.Provider value={{ role, setRole, isDark, onTheme: handleThemeChange }}>
      <div className="min-h-screen bg-page font-sans text-[13px] leading-[1.45] text-ink md:flex">
        <Sidebar role={role} open={menuOpen} onClose={() => setMenuOpen(false)} />
        <main className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 md:hidden">
            <button type="button" className="inline-flex items-center gap-2 font-serif text-[19px] italic" onClick={() => setMenuOpen(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              Workspace
            </button>
            <ViewControls />
          </div>
          <div className="px-4 py-6 md:px-11 md:pt-11 md:pb-16">
            <AdminRoute role={role}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/finance" element={<Finance />} />
                <Route path="/hiring" element={<Hiring />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/design-system" element={<DesignSystem />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AdminRoute>
          </div>
        </main>
      </div>
    </WorkspaceContext.Provider>
  );
}
