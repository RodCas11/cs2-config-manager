import { Bind } from "../lib/profile";
import { useI18n } from "../lib/i18n";

export default function BindEditor({
  binds,
  onAdd,
  onRemove,
  onChange
}: {
  binds: Bind[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (index: number, next: Bind) => void;
}) {
  const { lang } = useI18n();
  return (
    <div className="grid-2">
      {binds.map((bind, index) => (
        <div key={`${bind.key}-${index}`} className="card" style={{ boxShadow: "none" }}>
          <div className="form-row">
            <label>{lang === "pt" ? "Tecla" : "Key"}</label>
            <input
              value={bind.key}
              placeholder={lang === "pt" ? "ex: mouse4" : "e.g.: mouse4"}
              onChange={(e) => onChange(index, { ...bind, key: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label>{lang === "pt" ? "Comando" : "Command"}</label>
            <input
              value={bind.command}
              placeholder={lang === "pt" ? "ex: slot7" : "e.g.: slot7"}
              onChange={(e) => onChange(index, { ...bind, command: e.target.value })}
            />
          </div>
          <div className="inline">
            <button className="btn-ghost" onClick={() => onRemove(index)}>
              {lang === "pt" ? "Remover" : "Remove"}
            </button>
          </div>
        </div>
      ))}
      <button className="btn-primary" onClick={onAdd}>
        {lang === "pt" ? "Adicionar Bind" : "Add Bind"}
      </button>
    </div>
  );
}
