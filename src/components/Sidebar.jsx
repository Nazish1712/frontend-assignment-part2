const MODULES = ["Projects", "Clients", "Finance", "Hiring", "Sales"];

function Nav() {
  return (
    <nav>
      <span className="block py-[3px] text-ink">Home</span>

      <p className="mt-[22px] mb-2 text-[10px] tracking-[0.14em] text-muted uppercase">Workspace</p>
      {MODULES.map((label) => (
        <span key={label} className="block py-[3px] text-ink-soft">
          {label}
        </span>
      ))}
    </nav>
  );
}

export function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="hidden w-[218px] shrink-0 border-r border-rule bg-sidebar px-[22px] py-[34px] md:flex md:min-h-screen md:flex-col">
        <div className="mb-5 border-b border-rule pb-3.5 font-serif text-[19px] italic">Workspace</div>
        <Nav />
        <div className="mt-auto border-t border-rule pt-4">
          <span className="block py-[3px] text-ink-soft">Design system</span>
        </div>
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
            <div className="flex min-h-[calc(100%-53px)] flex-col px-4 py-6">
              <Nav />
              <div className="mt-auto border-t border-rule pt-4">
                <span className="block py-[3px] text-ink-soft">Design system</span>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
