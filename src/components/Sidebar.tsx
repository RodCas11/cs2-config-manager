import { useI18n } from "../lib/i18n";

export default function Sidebar({
  sections,
  active,
  onSelect
}: {
  sections: { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
}) {
  const { t, lang, setLang } = useI18n();
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>{t("app.title")}</h1>
        <span className="pill">{lang === "pt" ? "autoexec local" : "local autoexec"}</span>
        <div className="lang-toggle">
          <button
            className={lang === "pt" ? "btn-primary" : "btn-ghost"}
            onClick={() => setLang("pt")}
            title={t("lang.pt")}
          >
            🇧🇷
          </button>
          <button
            className={lang === "en" ? "btn-primary" : "btn-ghost"}
            onClick={() => setLang("en")}
            title={t("lang.en")}
          >
            🇬🇧
          </button>
        </div>
      </div>
      <nav className="nav">
        {sections.map((section) => (
          <button
            key={section.id}
            className={active === section.id ? "nav-btn active" : "nav-btn"}
            onClick={() => onSelect(section.id)}
          >
            {section.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
