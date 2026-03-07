import { useMemo, useState } from "react";
import { CvarsBase } from "../lib/profile";
import CvarTable from "../components/CvarTable";
import { useI18n } from "../lib/i18n";

export default function AdvancedSection({
  cvarsBase,
  values,
  customLines,
  onChange,
  onCustomLinesChange
}: {
  cvarsBase: CvarsBase;
  values: Record<string, string>;
  customLines: string[];
  onChange: (name: string, value: string) => void;
  onCustomLinesChange: (lines: string[]) => void;
}) {
  const [search, setSearch] = useState("");
  const { lang } = useI18n();

  const rows = useMemo(() => {
    const flat = cvarsBase.categories.flatMap((cat) => cat.items);
    if (!search) return flat;
    const term = search.toLowerCase();
    return flat.filter((row) =>
      [row.name, row.description, row.category].some((field) =>
        field.toLowerCase().includes(term)
      )
    );
  }, [cvarsBase, search]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <input
        placeholder={lang === "pt" ? "Buscar cvar por nome, descricao ou categoria" : "Search cvar by name, description or category"}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <CvarTable rows={rows} values={values} onChange={onChange} />
      <div className="form-row">
        <label>{lang === "pt" ? "Comandos extras (um por linha)" : "Extra commands (one per line)"}</label>
        <textarea
          value={customLines.join("\n")}
          onChange={(e) => onCustomLinesChange(e.target.value.split("\n"))}
        />
      </div>
    </div>
  );
}
