import BindEditor from "../components/BindEditor";
import { Bind } from "../lib/profile";
import { useI18n } from "../lib/i18n";

export default function BindsSection({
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
  const conflicts = Object.entries(
    binds.reduce<Record<string, number>>((acc, bind) => {
      const key = bind.key.trim();
      if (!key) return acc;
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {})
  )
    .filter(([, count]) => count > 1)
    .map(([key]) => key);

  return (
    <div>
      <BindEditor binds={binds} onAdd={onAdd} onRemove={onRemove} onChange={onChange} />
      {conflicts.length > 0 && (
        <div className="notice" style={{ marginTop: 12 }}>
          {lang === "pt"
            ? `Conflito de binds nas teclas: ${conflicts.join(", ")}.`
            : `Bind conflicts on keys: ${conflicts.join(", ")}.`}
        </div>
      )}
      <div className="notice" style={{ marginTop: 12 }}>
        {lang === "pt"
          ? "Dica: use comandos como `slot7`, `slot8`, `use weapon_knife`, `drop`."
          : "Tip: use commands like `slot7`, `slot8`, `use weapon_knife`, `drop`."}
      </div>
    </div>
  );
}
