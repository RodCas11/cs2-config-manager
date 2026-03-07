import { useEffect, useState } from "react";
import { useI18n } from "../lib/i18n";

export default function PresetsSection({
  onApply
}: {
  onApply: (values: Record<string, string>) => void;
}) {
  const [presets, setPresets] = useState<
    { id: string; name: string; values: Record<string, string> }[]
  >([]);
  const { lang } = useI18n();

  useEffect(() => {
    fetch("/presets.json")
      .then((res) => res.json())
      .then((data) => setPresets(data.presets ?? []));
  }, []);

  return (
    <div className="grid-2">
      {presets.map((preset) => (
        <div key={preset.id} className="card" style={{ boxShadow: "none" }}>
          <h4>{preset.name}</h4>
          <button className="btn-primary" onClick={() => onApply(preset.values)}>
            {lang === "pt" ? "Aplicar" : "Apply"}
          </button>
        </div>
      ))}
    </div>
  );
}
