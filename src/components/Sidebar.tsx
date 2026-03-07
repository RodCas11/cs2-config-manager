export default function Sidebar({
  sections,
  active,
  onSelect
}: {
  sections: { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="sidebar">
      <div>
        <h1>CS2 Config Manager</h1>
        <div className="badge">autoexec local</div>
      </div>
      <nav className="nav-list">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`nav-item ${active === section.id ? "active" : ""}`}
            onClick={() => onSelect(section.id)}
          >
            {section.label}
          </button>
        ))}
      </nav>
      <div className="nav-footer">100% local. Sem login, sem backend.</div>
    </aside>
  );
}
