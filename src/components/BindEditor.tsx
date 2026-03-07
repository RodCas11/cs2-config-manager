import { Bind } from "../lib/profile";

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
  return (
    <div className="grid-2">
      {binds.map((bind, index) => (
        <div key={`${bind.key}-${index}`} className="card" style={{ boxShadow: "none" }}>
          <div className="form-row">
            <label>Tecla</label>
            <input
              value={bind.key}
              placeholder="ex: mouse4"
              onChange={(e) => onChange(index, { ...bind, key: e.target.value })}
            />
          </div>
          <div className="form-row">
            <label>Comando</label>
            <input
              value={bind.command}
              placeholder="ex: slot7"
              onChange={(e) => onChange(index, { ...bind, command: e.target.value })}
            />
          </div>
          <div className="inline">
            <button className="btn-ghost" onClick={() => onRemove(index)}>Remover</button>
          </div>
        </div>
      ))}
      <button className="btn-primary" onClick={onAdd}>Adicionar Bind</button>
    </div>
  );
}
